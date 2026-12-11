# ☁️🤖 Cloud + IA para redes Datacom

Ruta de estudio **gradual** para aprender Cloud, Machine Learning e IA y aplicarlos a proyectos de redes datacom, en equipos **Huawei** y de **cualquier otro fabricante** (Cisco, Juniper, Nokia…).

> Regla de oro: **un módulo a la vez**. Cada módulo se lee en una o dos sesiones, termina con ejercicios cortos y solo cuando lo dominas pasamos al siguiente.

---

## 🎯 Meta de certificación

| Orden | Certificación | Examen vigente* | Por qué |
|---|---|---|---|
| **1ª (empezamos aquí)** | **HCIA-Cloud Computing** | H13-511 V5.5 | Lo más cercano a tu experiencia en redes: virtualización, almacenamiento, redes virtuales y nube. Es la base sobre la que corre la IA. |
| 2ª | **HCIA-AI** | H13-311 V4.0 | Fundamentos de ML, deep learning y herramientas de IA de Huawei (MindSpore, ModelArts). |
| Opcional después | HCIP-Cloud Service / HCIP-AI | — | Solo cuando el proyecto práctico lo pida. |

\* Versiones verificadas en diciembre de 2026 con fuentes de terceros. Antes de pagar el examen, confirma la versión en el portal oficial: [Huawei Talent – Certificación](https://e.huawei.com/en/talent/cert/).

**¿Por qué Cloud primero y no IA?** Porque ya sabes de redes: la nube es "redes + servidores + almacenamiento virtualizados", así que avanzarás rápido, ganarás confianza y tendrás el entorno donde después entrenarás y desplegarás modelos de IA.

---

## 🗺️ La ruta por fases

```mermaid
flowchart LR
    F1["Fase 1<br/>Fundamentos Cloud<br/>🎯 HCIA-Cloud"] --> F2["Fase 2<br/>Python y datos<br/>de red"]
    F2 --> F3["Fase 3<br/>Machine Learning<br/>🎯 HCIA-AI"]
    F3 --> F4["Fase 4<br/>Proyecto real:<br/>IA para tu red"]
```

| Fase | Qué aprendes | Resultado | Duración orientativa |
|---|---|---|---|
| **1. Fundamentos Cloud** | Virtualización, cómputo, almacenamiento, redes virtuales, modelos IaaS/PaaS/SaaS, Huawei Cloud y FusionCompute | Certificación **HCIA-Cloud Computing** | 8–10 semanas |
| **2. Python y datos de red** | Python básico, pandas, leer datos de equipos (SNMP, NETCONF/YANG, telemetría gNMI) de forma multi-vendor | Un script que junta métricas de tus equipos en una tabla | 4–6 semanas |
| **3. Machine Learning** | Regresión, clasificación, detección de anomalías, redes neuronales básicas, matemáticas justas y necesarias | Certificación **HCIA-AI** | 8–10 semanas |
| **4. Proyecto aplicado** | Detección de anomalías en tráfico, predicción de capacidad de enlaces, asistente con IA para configuraciones | Un proyecto propio en este repo, funcionando con Huawei y otros vendors | Abierto |

Ritmo sugerido: **3–5 horas por semana**. Si una semana no se puede, no pasa nada: se retoma donde quedó.

---

## 📚 Módulos

### Fase 1 — Fundamentos Cloud

| # | Módulo | Estado |
|---|---|---|
| 1 | [La nube explicada para alguien de redes](fase-1-cloud/modulo-01-fundamentos-cloud.md) | ✅ Listo |
| 2 | [Virtualización de cómputo (hipervisores, VMs, FusionCompute)](fase-1-cloud/modulo-02-virtualizacion-computo.md) | ✅ Listo |
| 3 | Almacenamiento (bloque, archivo, objeto; RAID) | ⏳ Próximo |
| 4 | Redes virtuales (vSwitch, VLAN/VXLAN, SDN) | 🔒 |
| 5 | Servicios de Huawei Cloud (ECS, VPC, OBS, EVS) | 🔒 |
| 6 | Contenedores y Kubernetes en un vistazo | 🔒 |
| 7 | Repaso y simulacro HCIA-Cloud Computing | 🔒 |

Las fases 2, 3 y 4 se detallarán cuando lleguemos a ellas, para no saturar.

---

## 🧭 Cómo usar este repositorio

1. Abre el módulo actual y léelo con calma.
2. Haz los ejercicios al final (las respuestas están plegadas para que intentes primero).
3. Anota dudas en un *issue* o pregúntalas directamente.
4. Marca el módulo como ✅ y pasamos al siguiente.

Las ecuaciones usan LaTeX (`$...$`) y los diagramas usan Mermaid: GitHub los muestra directamente.
