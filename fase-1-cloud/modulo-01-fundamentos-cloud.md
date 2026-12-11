# Módulo 1 · La nube explicada para alguien de redes

⏱️ **Tiempo estimado:** 2 sesiones de ~1 hora
🎯 **Al terminar sabrás:** qué es la nube, qué es la virtualización, los modelos IaaS / PaaS / SaaS, y cómo calcular la disponibilidad de un servicio (una pregunta clásica del HCIA y del día a día en redes).

---

## 1. La idea en una frase

> **La nube es usar servidores, almacenamiento y red de un centro de datos como si fueran un servicio: pides lo que necesitas, lo usas y pagas por lo que consumes.**

Piénsalo como la luz eléctrica: no construyes una planta de energía en tu casa, te conectas a la red y pagas por kWh. En la nube no compras servidores: los "alquilas" por hora, por GB o por petición.

### Las 5 características que definen la nube (NIST)

Estas aparecen en el examen. Para recordarlas, piensa en un buen proveedor de internet:

| Característica | Qué significa | Analogía de redes |
|---|---|---|
| **Autoservicio bajo demanda** | Creas recursos tú mismo desde un portal o API, sin llamar a nadie | Como subir el ancho de banda desde una app, sin abrir ticket |
| **Acceso amplio por red** | Se usa por internet o VPN desde cualquier dispositivo | Tu NMS accesible desde cualquier lugar |
| **Pool de recursos** | Muchos clientes comparten el mismo hardware, aislados entre sí | Como varios clientes en un mismo PE con VRFs separadas |
| **Elasticidad rápida** | Creces o decreces en minutos | Como un LAG al que agregas miembros cuando sube el tráfico |
| **Servicio medido** | Todo se mide y se cobra por uso | Como la tarificación por tráfico consumido |

---

## 2. Virtualización: el corazón de la nube

Sin virtualización no hay nube. La idea: **un servidor físico se divide en varias máquinas virtuales (VMs)**, cada una con su propio sistema operativo, como si fueran servidores independientes.

Quien hace esa magia es el **hipervisor** (en Huawei: **FusionCompute**, basado en KVM; en otros vendors: VMware ESXi, Hyper-V, KVM).

```mermaid
flowchart TB
    subgraph Fisico["🖥️ Servidor físico"]
        HW["Hardware: CPU · RAM · Disco · NIC"]
        HV["Hipervisor (FusionCompute / KVM / ESXi)"]
        VM1["VM 1<br/>Linux + Web"]
        VM2["VM 2<br/>Windows + BD"]
        VM3["VM 3<br/>Linux + IA"]
        HW --> HV
        HV --> VM1
        HV --> VM2
        HV --> VM3
    end
```

💡 **Tú ya conoces esta idea.** Una VRF o una VLAN es "virtualización de red": un solo equipo físico se comporta como varios routers o switches aislados. El hipervisor hace lo mismo con servidores.

### ¿Por qué ahorra dinero? Una ecuación sencilla

Muchos servidores físicos pasan casi todo el día ociosos (10–20 % de uso). Si los convertimos en VMs y los juntamos en pocos servidores, usamos mejor el hardware.

Si tienes $N$ servidores con uso promedio $u$ y quieres que cada host físico trabaje como máximo a $u_{obj}$ (para dejar margen):

$$
N_{hosts} = \left\lceil \frac{N \cdot u}{u_{obj}} \right\rceil
$$

Los corchetes $\lceil \ \rceil$ significan "redondear hacia arriba" (no puedes comprar 1.8 servidores).

**Ejemplo:** 10 servidores al 15 % de uso, y no queremos pasar del 80 % por host:

$$
N_{hosts} = \left\lceil \frac{10 \times 0.15}{0.80} \right\rceil = \lceil 1.875 \rceil = 2
$$

👉 De **10 servidores** pasamos a **2**. Menos energía, menos espacio en rack, menos puertos de switch.

> Simplificación: asumimos servidores iguales y que el uso se suma tal cual. En la vida real también se mira RAM, disco y picos de tráfico, pero la idea es la misma.

---

## 3. Los modelos de servicio: IaaS, PaaS y SaaS

La diferencia es **cuánto gestionas tú y cuánto gestiona el proveedor**. La analogía de la pizza 🍕 funciona muy bien:

```mermaid
flowchart LR
    A["🏠 On-premise<br/>Haces la pizza en casa:<br/>todo es tuyo"] --> B["🧱 IaaS<br/>Compras la masa lista:<br/>tú pones el resto"]
    B --> C["🛠️ PaaS<br/>Pizza para hornear:<br/>solo la horneas"]
    C --> D["📦 SaaS<br/>Pizza a domicilio:<br/>solo comes"]
```

| Capa | On-premise | IaaS | PaaS | SaaS |
|---|:-:|:-:|:-:|:-:|
| Aplicación y datos | 👤 Tú | 👤 Tú | 👤 Tú | ☁️ Proveedor |
| Runtime / middleware | 👤 Tú | 👤 Tú | ☁️ Proveedor | ☁️ Proveedor |
| Sistema operativo | 👤 Tú | 👤 Tú | ☁️ Proveedor | ☁️ Proveedor |
| Virtualización | 👤 Tú | ☁️ Proveedor | ☁️ Proveedor | ☁️ Proveedor |
| Servidores, almacenamiento, **red** | 👤 Tú | ☁️ Proveedor | ☁️ Proveedor | ☁️ Proveedor |

**Ejemplos (Huawei y otros):**

| Modelo | Huawei Cloud | Otros vendors |
|---|---|---|
| IaaS | ECS (servidores virtuales), EVS (discos), VPC (redes) | AWS EC2, Azure VMs, Google Compute Engine |
| PaaS | ModelArts (entrenar modelos de IA), CCE (Kubernetes) | AWS SageMaker, Azure ML, Google Vertex AI |
| SaaS | WeLink | Gmail, Microsoft 365, Zoom |

📌 Para tu objetivo de **IA aplicada a redes**, el más útil será **PaaS** (ModelArts o similares): te dan el entorno para entrenar modelos sin montar servidores con GPU.

### Modelos de despliegue

- **Nube pública:** compartida, del proveedor (Huawei Cloud, AWS…).
- **Nube privada:** solo para tu organización, en tu centro de datos (Huawei FusionCloud / FusionCompute, OpenStack, VMware).
- **Nube híbrida:** una mezcla de ambas, conectadas por VPN o enlace dedicado. Aquí tu experiencia en redes vale oro.

---

## 4. Disponibilidad: matemática que ya usas en redes

Cuando un proveedor promete "**99.9 % de disponibilidad**" (SLA), ¿cuánto tiempo puede estar caído? Esta parte conecta directamente con el diseño de redes redundantes.

### 4.1 Disponibilidad de un equipo

$$
A = \frac{MTBF}{MTBF + MTTR}
$$

- **MTBF** (*Mean Time Between Failures*): tiempo promedio entre fallas.
- **MTTR** (*Mean Time To Repair*): tiempo promedio en repararlo.

**Ejemplo:** un router con MTBF = 50 000 h y MTTR = 4 h:

$$
A = \frac{50\,000}{50\,000 + 4} \approx 0.99992 = 99.992\,\%
$$

### 4.2 De porcentaje a tiempo caído

Un año tiene $365 \times 24 = 8760$ horas:

$$
\text{Tiempo caído al año} = (1 - A) \times 8760 \text{ h}
$$

| Disponibilidad | "Nueves" | Caída máxima al año |
|---|:-:|---|
| 99 % | 2 | 87.6 horas (~3.6 días) |
| 99.9 % | 3 | 8.76 horas |
| 99.99 % | 4 | ~52.6 minutos |
| 99.999 % | 5 | ~5.3 minutos |

### 4.3 Equipos en serie: el eslabón más débil

Si el tráfico **debe pasar por todos** los equipos (sin redundancia), todos tienen que funcionar a la vez:

```mermaid
flowchart LR
    U["👤 Usuario"] --> R["Router<br/>99.9 %"] --> S["Switch<br/>99.9 %"] --> SV["Servidor<br/>99.5 %"]
```

$$
A_{serie} = A_1 \times A_2 \times \cdots \times A_n
$$

$$
A_{serie} = 0.999 \times 0.999 \times 0.995 \approx 0.9930 = 99.30\,\%
$$

😮 ¡El conjunto es **peor** que cualquier equipo por separado! Son unas **61 horas** de caída al año.

### 4.4 Equipos en paralelo: el poder de la redundancia

Si hay **dos caminos** y basta con que funcione uno (como dos enlaces con VRRP, un LAG o dos uplinks):

```mermaid
flowchart LR
    A["Sitio A"] -- "Enlace 1 (99 %)" --> B["Sitio B"]
    A -- "Enlace 2 (99 %)" --> B
```

El servicio solo cae si **fallan los dos a la vez**:

$$
A_{paralelo} = 1 - (1 - A_1)(1 - A_2)\cdots(1 - A_n)
$$

$$
A_{paralelo} = 1 - (1 - 0.99)(1 - 0.99) = 1 - 0.0001 = 0.9999 = 99.99\,\%
$$

🚀 Dos enlaces "malos" de 99 % juntos dan **99.99 %**: de 3.6 días de caída a menos de 1 hora al año.

> **Idea clave para la nube:** los proveedores logran SLAs altos no con equipos perfectos, sino con **redundancia** (zonas de disponibilidad, réplicas de datos, balanceadores). Es exactamente lo que ya haces al diseñar redes.

---

## 5. Resumen en un vistazo

```mermaid
mindmap
  root((Módulo 1<br/>Cloud))
    Qué es
      Servicio bajo demanda
      Pago por uso
      5 características NIST
    Virtualización
      Hipervisor
      VMs
      Consolidación
    Modelos de servicio
      IaaS
      PaaS
      SaaS
    Despliegue
      Pública
      Privada
      Híbrida
    Disponibilidad
      MTBF y MTTR
      Serie multiplica
      Paralelo suma redundancia
```

---

## 6. Ejercicios ✍️

Intenta resolverlos antes de abrir las respuestas.

**1.** Un servicio en la nube tiene un SLA de 99.95 %. ¿Cuántas horas al año puede estar caído como máximo?

<details><summary>Ver respuesta</summary>

$(1 - 0.9995) \times 8760 = 0.0005 \times 8760 = 4.38$ horas al año.

</details>

**2.** Tienes dos firewalls en alta disponibilidad (activo/standby), cada uno con 99.5 % de disponibilidad. ¿Cuál es la disponibilidad del par?

<details><summary>Ver respuesta</summary>

$1 - (1 - 0.995)^2 = 1 - 0.000025 = 0.999975 \approx 99.9975\,\%$

</details>

**3.** Clasifica como IaaS, PaaS o SaaS: (a) Huawei ECS, (b) Gmail, (c) Huawei ModelArts.

<details><summary>Ver respuesta</summary>

(a) IaaS · (b) SaaS · (c) PaaS

</details>

**4.** Tienes 20 servidores físicos al 10 % de uso. Quieres virtualizarlos sin pasar del 70 % por host. ¿Cuántos hosts necesitas?

<details><summary>Ver respuesta</summary>

$\lceil (20 \times 0.10) / 0.70 \rceil = \lceil 2.86 \rceil = 3$ hosts.

</details>

**5. (Para pensar 🤔)** En tu red actual, busca un punto donde el tráfico pase por equipos **en serie** sin redundancia. Calcula su disponibilidad aproximada y piensa qué pasaría si duplicaras el equipo más débil.

---

## 7. Para profundizar (opcional)

- [Huawei Talent – catálogo de certificaciones](https://e.huawei.com/en/talent/cert/) (busca HCIA-Cloud Computing).
- [Definición de cloud computing del NIST (SP 800-145)](https://csrc.nist.gov/publications/detail/sp/800-145/final), solo 3 páginas.

⏭️ **Próximo módulo:** [Virtualización de cómputo a fondo](modulo-02-virtualizacion-computo.md): tipos de hipervisor, cómo se reparte la CPU y la RAM entre VMs, y una primera mirada a FusionCompute.
