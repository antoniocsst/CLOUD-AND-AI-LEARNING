# Módulo 2 · Virtualización de cómputo

**Tiempo estimado:** 2 sesiones de ~1 hora
**Al terminar sabrás:** los tipos de hipervisor, cómo se virtualizan la CPU, la memoria y la E/S, cómo dimensionar vCPUs y RAM, y cómo funcionan FusionCompute, la alta disponibilidad (HA) y la migración en vivo.

Viene del [Módulo 1](modulo-01-fundamentos-cloud.md), donde vimos que el **hipervisor** es el que divide un servidor físico en varias VMs. Ahora abrimos esa caja.

---

## 1. Dos tipos de hipervisor

```mermaid
flowchart TB
    subgraph T1["Tipo 1 · Bare-metal (el de la nube)"]
        direction TB
        A1["VM"] & A2["VM"] & A3["VM"] --> H1["Hipervisor"]
        H1 --> HW1["Hardware"]
    end
    subgraph T2["Tipo 2 · Hosted (el de tu laptop)"]
        direction TB
        B1["VM"] & B2["VM"] --> H2["Hipervisor"]
        H2 --> OS2["Sistema operativo (Windows / macOS)"]
        OS2 --> HW2["Hardware"]
    end
```

| | Tipo 1 (bare-metal) | Tipo 2 (hosted) |
|---|---|---|
| Se instala sobre | El hardware directamente | Un sistema operativo normal |
| Rendimiento | Alto | Menor (una capa más) |
| Uso típico | Centros de datos y nube | Laboratorios y pruebas |
| Ejemplos | **Huawei FusionCompute**, VMware ESXi, KVM, Hyper-V | VirtualBox, VMware Workstation |

**Analogía de redes:** el tipo 1 es como el sistema operativo de un router (VRP en Huawei, IOS XE en Cisco) corriendo directo en el hardware. El tipo 2 es como un router virtual (eNSP, GNS3, EVE-NG) corriendo dentro de tu PC: sirve para practicar, no para producción.

> **KVM + QEMU:** KVM es un módulo del kernel de Linux que lo convierte en hipervisor tipo 1, y QEMU emula los dispositivos (disco, tarjeta de red) de cada VM. **FusionCompute está basado en KVM**, igual que OpenStack y muchas nubes públicas. Aprender uno te sirve para todos.

---

## 2. ¿Cómo se virtualiza cada recurso?

El examen HCIA pregunta por tres: **CPU, memoria y E/S**.

### 2.1 CPU

Una CPU tiene "anillos" de privilegio: el sistema operativo vive en el anillo 0 (el más poderoso) y las aplicaciones en el 3. El problema: si el hipervisor ya ocupa el anillo 0, ¿dónde corre el sistema operativo de la VM? Hay tres soluciones:

| Técnica | Idea sencilla | ¿Modifica el SO invitado? |
|---|---|---|
| **Virtualización completa** (traducción binaria) | El hipervisor "intercepta y traduce" las instrucciones peligrosas | No |
| **Paravirtualización** | El SO invitado sabe que es virtual y le pide las cosas al hipervisor (*hypercalls*) | Sí |
| **Asistida por hardware** (Intel VT-x, AMD-V) | La CPU trae un modo especial para VMs, sin traducir nada | No (la más usada hoy) |

### 2.2 Memoria

Cada VM cree que tiene su propia RAM empezando en la dirección 0. El hipervisor mantiene una **tabla de traducción** de "memoria de la VM" a "memoria física real", igual que una tabla NAT traduce direcciones privadas a públicas.

```mermaid
flowchart LR
    V["Dirección virtual<br/>(aplicación)"] --> G["Dirección física<br/>de la VM"] --> P["Dirección física<br/>real del host"]
```

Hoy esa doble traducción la hace el hardware (Intel EPT, AMD NPT), así que es rápida.

### 2.3 E/S (disco y red)

| Técnica | Cómo funciona | Rendimiento |
|---|---|---|
| **Emulación completa** | QEMU imita una tarjeta de red real (por ejemplo e1000) | Bajo |
| **Paravirtualizada (virtio)** | Driver especial en la VM que habla directo con el hipervisor | Bueno |
| **Paso directo (PCI passthrough / SR-IOV)** | La VM usa una tarjeta física (o un trozo de ella) sin intermediarios | Casi nativo |

**SR-IOV** te va a sonar en redes: es lo que usan las funciones de red virtualizadas (NFV, como un vRouter o un vFirewall) para alcanzar decenas de Gbps dentro de una VM.

---

## 3. Dimensionar CPU y memoria: las ecuaciones

### 3.1 CPUs lógicas del host

Un servidor tiene sockets, cada socket tiene núcleos, y cada núcleo puede tener 2 hilos (Hyper-Threading):

$$
CPU_{lógicas} = \text{sockets} \times \text{núcleos por socket} \times \text{hilos por núcleo}
$$

**Ejemplo:** 2 sockets × 16 núcleos × 2 hilos = **64 CPUs lógicas**.

### 3.2 Sobresuscripción de vCPU (*overcommit*)

Como casi nunca todas las VMs usan el 100 % de su CPU a la vez, se pueden repartir más vCPUs que CPUs lógicas. Igual que un ISP vende más ancho de banda del que tiene en el uplink (*oversubscription*):

$$
r_{CPU} = \frac{\sum vCPU_{asignadas}}{CPU_{lógicas}}
$$

| Tipo de carga | Ratio típico |
|---|---|
| Bases de datos, NFV, IA | 1:1 (sin sobresuscribir) |
| Servidores generales | 2:1 a 4:1 |
| Escritorios virtuales | hasta 8:1 o más |

**Ejemplo:** con 64 CPUs lógicas y un ratio de 3:1, puedes asignar hasta $64 \times 3 = 192$ vCPUs, es decir, **48 VMs de 4 vCPUs**.

### 3.3 Memoria: con cuidado

La RAM se sobresuscribe mucho menos, porque cuando se acaba, todo se vuelve lento. Las técnicas para "estirarla" son:

- **Balloon (globo):** un driver dentro de la VM "infla un globo" que ocupa RAM que la VM no usa, y el hipervisor se la presta a otra VM.
- **Compartición de páginas (KSM):** si 10 VMs tienen el mismo Linux, las páginas idénticas se guardan una sola vez.
- **Swap del hipervisor:** pasar memoria a disco. Es el último recurso porque es lentísimo.

Regla práctica para saber cuántas VMs caben, dejando RAM para el propio hipervisor:

$$
N_{VMs} = \left\lfloor \frac{RAM_{host} - RAM_{hipervisor}}{RAM_{por\ VM}} \right\rfloor
$$

Los corchetes $\lfloor\ \rfloor$ significan "redondear hacia abajo" (media VM no sirve).

**Ejemplo:** host de 512 GB, el hipervisor se reserva 16 GB, VMs de 16 GB:

$$
N_{VMs} = \left\lfloor \frac{512 - 16}{16} \right\rfloor = \lfloor 31 \rfloor = 31 \text{ VMs}
$$

---

## 4. FusionCompute: la virtualización de Huawei

FusionCompute tiene dos piezas principales. Si vienes de VMware, la equivalencia ayuda:

```mermaid
flowchart TB
    ADM["Administrador<br/>(portal web)"] --> VRM
    VRM["VRM<br/>Virtualization Resource Management<br/>el cerebro: gestiona todo"]
    VRM --> CNA1["CNA 1<br/>Computing Node Agent<br/>host con hipervisor"]
    VRM --> CNA2["CNA 2"]
    VRM --> CNA3["CNA 3"]
    CNA1 --- VMa["VMs"]
    CNA2 --- VMb["VMs"]
    CNA3 --- VMc["VMs"]
```

| Huawei FusionCompute | VMware | OpenStack / KVM | Rol |
|---|---|---|---|
| **CNA** | ESXi | Nodo compute (nova + KVM) | Ejecuta las VMs |
| **VRM** | vCenter | Controlador (nova, neutron…) | Gestiona hosts, VMs, red y almacenamiento |
| Clúster | Clúster | Availability zone / aggregate | Grupo de hosts que comparten recursos |

Es el mismo patrón que **SDN**: un controlador central (VRM, como iMaster NCE) y muchos nodos que ejecutan (CNA, como los switches).

### 4.1 Funciones clave (salen en el examen)

| Función | Qué hace | Analogía de redes |
|---|---|---|
| **HA** (alta disponibilidad) | Si un host cae, sus VMs arrancan solas en otro host | Como VRRP: otro equipo toma el rol |
| **Migración en vivo** | Mueve una VM encendida a otro host sin cortar el servicio | Como un *hitless* switchover |
| **DRS** (planificación dinámica de recursos) | Mueve VMs automáticamente para equilibrar la carga | Como el balanceo de carga en ECMP |
| **DPM** (gestión de energía) | Apaga hosts cuando hay poca carga y los enciende cuando sube | Como apagar puertos ociosos (EEE) |
| **Snapshot** | "Foto" de la VM para volver atrás | Como guardar la configuración antes de un cambio |

---

## 5. Matemática de la HA: reservar capacidad

Para que la HA funcione, los hosts que quedan deben tener espacio para las VMs del host que cae. Si tienes $n$ hosts iguales y quieres tolerar la caída de $f$ de ellos:

$$
\text{Capacidad utilizable} = \frac{n - f}{n}
$$

| Hosts en el clúster ($n$) | Tolerar 1 caída ($f = 1$) |
|---|---|
| 2 | 50 % utilizable |
| 4 | 75 % utilizable |
| 8 | 87.5 % utilizable |

Por eso los clústeres grandes son más eficientes: con 2 hosts desperdicias la mitad, con 8 solo un octavo. Es la misma lógica del diseño **N+1** en fuentes de poder o en tarjetas de línea.

---

## 6. Migración en vivo: aquí manda la red

Migrar una VM encendida significa copiar su RAM por la red **mientras sigue funcionando**. El método más común es la **pre-copia**:

```mermaid
sequenceDiagram
    participant O as Host origen
    participant D as Host destino
    O->>D: Ronda 1: copia toda la RAM
    Note over O: Mientras tanto, la VM sigue<br/>escribiendo ("ensucia" páginas)
    O->>D: Ronda 2: copia solo las páginas sucias
    O->>D: Ronda 3: aún menos páginas sucias
    Note over O,D: Cuando queda muy poco:
    O->>D: Pausa breve, copia lo último y el estado de CPU
    D->>D: La VM continúa aquí
```

Sea $M$ la RAM de la VM, $B$ el ancho de banda de la red de migración y $D$ la velocidad a la que la VM "ensucia" memoria. Cada ronda copia lo que se ensució durante la anterior, así que cada ronda es más corta por un factor:

$$
r = \frac{D}{B}
$$

El tiempo total es una serie geométrica:

$$
T_{total} \approx \frac{M}{B}\left(1 + r + r^2 + \cdots\right) = \frac{M}{B} \cdot \frac{1}{1 - r}
$$

**Solo converge si $D < B$.** Si la VM escribe en memoria más rápido de lo que la red puede copiar, la migración nunca termina. ¡Por eso la red de migración necesita buen ancho de banda!

**Ejemplo:** VM de 16 GB, red de 10 Gbps (≈ 1.25 GB/s), la VM ensucia 0.25 GB/s:

$$
\frac{M}{B} = \frac{16}{1.25} = 12.8 \text{ s}, \qquad r = \frac{0.25}{1.25} = 0.2
$$

$$
T_{total} \approx 12.8 \times \frac{1}{1 - 0.2} = 12.8 \times 1.25 = 16 \text{ s}
$$

La VM sigue funcionando esos 16 s, y la pausa final suele ser de milisegundos.

> **Simplificación:** asumimos que $D$ es constante y que no hay compresión. Los hipervisores reales comprimen páginas y limitan las rondas, pero la intuición es la misma: **más ancho de banda = migraciones más rápidas y seguras**.

---

## 7. Resumen en un vistazo

```mermaid
mindmap
  root((Módulo 2<br/>Virtualización))
    Hipervisores
      Tipo 1 bare-metal
      Tipo 2 hosted
      KVM y QEMU
    Qué se virtualiza
      CPU VT-x AMD-V
      Memoria EPT NPT
      E/S virtio SR-IOV
    Dimensionar
      CPUs lógicas
      Ratio de vCPU
      RAM por VM
    FusionCompute
      VRM cerebro
      CNA hosts
    Funciones
      HA n menos f entre n
      Migración en vivo D menor que B
      DRS DPM Snapshot
```

---

## 8. Ejercicios

**1.** ¿FusionCompute es un hipervisor tipo 1 o tipo 2? ¿Y VirtualBox?

<details><summary>Ver respuesta</summary>

FusionCompute es tipo 1 (bare-metal, basado en KVM). VirtualBox es tipo 2 (corre sobre un sistema operativo).

</details>

**2.** Un host tiene 2 sockets de 24 núcleos con Hyper-Threading. Con un ratio de 2:1, ¿cuántas VMs de 8 vCPUs caben?

<details><summary>Ver respuesta</summary>

$2 \times 24 \times 2 = 96$ CPUs lógicas. Con 2:1 son $192$ vCPUs. $192 / 8 = 24$ VMs.

</details>

**3.** En FusionCompute, ¿qué componente gestiona todo el entorno y cuál ejecuta las VMs?

<details><summary>Ver respuesta</summary>

VRM gestiona (como vCenter). CNA ejecuta las VMs (como ESXi).

</details>

**4.** Tienes un clúster de 5 hosts y quieres tolerar la caída de 1. ¿Qué porcentaje de la capacidad puedes usar?

<details><summary>Ver respuesta</summary>

$(5 - 1)/5 = 0.8 = 80\,\%$

</details>

**5.** Una VM de 32 GB se migra por un enlace de 10 Gbps (≈ 1.25 GB/s) y ensucia memoria a 0.5 GB/s. ¿Cuánto tarda aproximadamente? ¿Y si la red fuera de 1 Gbps (≈ 0.125 GB/s)?

<details><summary>Ver respuesta</summary>

Con 10 Gbps: $M/B = 32/1.25 = 25.6$ s y $r = 0.5/1.25 = 0.4$, así que $T \approx 25.6 / 0.6 \approx 42.7$ s.

Con 1 Gbps: $D = 0.5 > B = 0.125$, así que $r > 1$ y **la migración no converge**. Habría que usar una red más rápida o pausar la VM (migración en frío).

</details>

**6. (Para pensar)** Una VM de vFirewall necesita 20 Gbps. ¿Qué técnica de virtualización de E/S elegirías y por qué?

<details><summary>Ver respuesta</summary>

SR-IOV (o PCI passthrough), porque da rendimiento casi nativo. A cambio, la migración en vivo se complica, porque la VM queda atada a una tarjeta física.

</details>

---

## 9. Para practicar (opcional, sin instalar nada)

- Abre un cuaderno nuevo en [Google Colab](https://colab.research.google.com/) y ejecuta `!nproc; grep -c processor /proc/cpuinfo; free -h`. Estás dentro de una VM en la nube de Google: cuenta sus vCPUs y su RAM, y aplica las fórmulas de este módulo.
- [Huawei Enterprise Support](https://support.huawei.com/enterprise/en/): busca "FusionCompute" para ver los manuales de producto (en inglés).

**Siguiente:** el Bloque 3 (almacenamiento) ya se trabaja en formato misiones: [misiones/bloque-03-almacenamiento](../misiones/bloque-03-almacenamiento/README.md).
