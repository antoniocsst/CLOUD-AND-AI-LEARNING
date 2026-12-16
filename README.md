# Cloud + IA para redes Datacom

Ruta de estudio para aprender Cloud, Machine Learning e IA y aplicarlos a proyectos de redes datacom, en equipos **Huawei** y de **cualquier otro fabricante** (Cisco, Juniper, Nokia...).

Aquí no se estudia leyendo capítulos largos: **se aprende construyendo**. Cada tema se convierte en **misiones** cortas donde montas algo, lo pruebas y a veces lo rompes a propósito para ver qué pasa.

> Regla de oro: **una misión por sesión**. Si una semana no se puede, no pasa nada: se retoma donde quedó.

**Tu tablero:** [PROGRESO.md](PROGRESO.md) (puntos, rango y misiones cumplidas).  
**Repaso en el iPhone:** [Repaso cloud en 5 minutos](https://claude.ai/artifact/Pw1vCTBqdSvGctTXGXvc7v) (fuente en [repaso/index.html](repaso/index.html)).  
**Misión actual:** [Misión 3.1 · Tres formas de guardar un byte](misiones/bloque-03-almacenamiento/mision-3-1-tres-formas-de-guardar.md)

---

## Cómo funciona el juego

```mermaid
flowchart LR
    B["Briefing<br/>5 min de idea clave"] --> M["Misión<br/>30-40 min con las manos"]
    M --> C["Checkpoint<br/>preguntas tipo examen"]
    C --> T["Tablero<br/>sumas puntos"]
    T --> R["Reto final<br/>del bloque"]
```

| Pieza | Qué es | Duración | Puntos |
|---|---|---|---|
| **Misión** | Un objetivo concreto que haces en el navegador: ejecutar, medir, romper, arreglar | 45-60 min | 10 |
| **Checkpoint** | 4-5 preguntas tipo certificación al final de cada misión, con respuestas plegadas | incluido | +5 si aciertas todas al primer intento |
| **Reto final del bloque** | Un caso real de diseño que junta todo el bloque, más un quiz cronometrado | 60-90 min | 30 |
| **Repaso en el iPhone** | Tarjetas y quiz de 5 minutos para el bus, la fila o antes de dormir | 5 min | +2 por sesión (máx. 10 por bloque) |

Cada bloque tiene 3 o 4 misiones y un reto final. Ritmo sugerido: **2 o 3 misiones por semana** y el reto el fin de semana.

### Rangos

| Puntos | Rango |
|---|---|
| 0 | Becario de NOC |
| 60 | Operador de nube |
| 150 | Técnico cloud |
| 250 | Ingeniero cloud junior |
| 400 | Ingeniero cloud (listo para el simulacro HCIA-Cloud) |
| 600 | Ingeniero cloud + IA |

---

## Herramientas: todo en el navegador

En tu PC no hace falta instalar nada. Todo funciona desde el navegador:

| Herramienta | Para qué la usamos | Cuenta necesaria |
|---|---|---|
| [Google Colab](https://colab.research.google.com/) | Una VM Linux gratis en la nube con Python: comandos, cálculos, simulaciones y, más adelante, ML | Cuenta de Google |
| [Kaggle](https://www.kaggle.com/) | Datasets reales y notebooks gratis para las fases de datos y ML | Cuenta de Kaggle (gratis) |
| [GitHub](https://github.com/) (este repo) | Leer las misiones, marcar el tablero y guardar tus notas | La que ya tienes |
| Consolas web de nube (Huawei Cloud, AWS, Azure) | Montar recursos reales con capa gratuita, desde la misión 3.4 en adelante | Opcional; suelen pedir tarjeta |
| Shell en el navegador (CloudShell de AWS / Azure Cloud Shell) | Una terminal sin instalar nada, dentro de la nube | Requiere la cuenta de nube |

**Tu iPhone** sirve para el repaso: la [página de tarjetas y quiz](https://claude.ai/artifact/Pw1vCTBqdSvGctTXGXvc7v) se abre desde la app de Claude o Safari y guarda tu avance en el propio teléfono. También puedes leer las misiones en la app de GitHub.

---

## Meta de certificación

| Orden | Certificación | Examen vigente* | Por qué |
|---|---|---|---|
| **1ª (en curso)** | **HCIA-Cloud Computing** | H13-511 V5.5 | Lo más cercano a tu experiencia en redes: virtualización, almacenamiento, redes virtuales y nube. Es la base sobre la que corre la IA. |
| 2ª | **HCIA-AI** | H13-311 V4.0 | Fundamentos de ML, deep learning y herramientas de IA de Huawei (MindSpore, ModelArts). |
| Opcional después | HCIP-Cloud Service / HCIP-AI | - | Solo cuando el proyecto práctico lo pida. |

\* Versiones verificadas en diciembre de 2026 con fuentes de terceros. Antes de pagar el examen, confirma la versión en el portal oficial: [Huawei Talent - Certificación](https://e.huawei.com/en/talent/cert/).

---

## El mapa

```mermaid
flowchart LR
    F1["Fase 1<br/>Fundamentos Cloud<br/>meta: HCIA-Cloud"] --> F2["Fase 2<br/>Python y datos<br/>de red"]
    F2 --> F3["Fase 3<br/>Machine Learning<br/>meta: HCIA-AI"]
    F3 --> F4["Fase 4<br/>Proyecto real:<br/>IA para tu red"]
```

### Fase 1 · Fundamentos Cloud (en curso)

| Bloque | Tema | Formato | Estado |
|---|---|---|---|
| 1 | La nube explicada para alguien de redes | [Lectura](fase-1-cloud/modulo-01-fundamentos-cloud.md) | Cumplido |
| 2 | Virtualización de cómputo (hipervisores, VMs, FusionCompute) | [Lectura](fase-1-cloud/modulo-02-virtualizacion-computo.md) | Cumplido |
| 3 | Almacenamiento (bloque, archivo, objeto; RAID; SAN/NAS) | [Misiones](misiones/bloque-03-almacenamiento/README.md) | **En curso** |
| 4 | Redes virtuales (vSwitch, VLAN/VXLAN, SDN) | Misiones | Bloqueado |
| 5 | Servicios de Huawei Cloud (ECS, VPC, OBS, EVS) | Misiones con consola real | Bloqueado |
| 6 | Contenedores y Kubernetes en un vistazo | Misiones | Bloqueado |
| 7 | Simulacro HCIA-Cloud Computing | Examen de práctica | Bloqueado |

Los bloques 1 y 2 se hicieron como lecturas y siguen sirviendo de consulta.

### Lo que viene después (se detalla al llegar)

| Fase | Qué construyes | Herramientas |
|---|---|---|
| **2. Python y datos de red** | Un cuaderno que lee métricas de interfaces (de un dataset o de tus exportaciones SNMP/telemetría) y las convierte en tablas y gráficas | Colab, Kaggle |
| **3. Machine Learning** | Modelos que predicen el uso de un enlace y detectan tráfico raro; competencia amistosa en Kaggle | Colab, Kaggle, ModelArts (opcional) |
| **4. Proyecto aplicado** | Detección de anomalías en tu red o un asistente de IA para configuraciones multi-vendor | Lo que pida el proyecto |

---

## Cómo usar este repositorio

1. Abre el [tablero](PROGRESO.md) y entra a la misión actual.
2. Lee el briefing, haz la misión en Colab (o donde indique) y responde el checkpoint.
3. Marca la casilla en el tablero y suma tus puntos.
4. En ratos libres, repasa en el iPhone.
5. Dudas: pregúntalas directamente o abre un *issue*.

Las ecuaciones usan LaTeX (`$...$`) y los diagramas usan Mermaid: GitHub los muestra directamente.
