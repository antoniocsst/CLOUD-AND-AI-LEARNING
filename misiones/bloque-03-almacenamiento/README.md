# Bloque 3 · Almacenamiento

**Meta del bloque:** saber elegir, dimensionar y proteger el almacenamiento de una nube, que es justo lo que pregunta el HCIA-Cloud Computing en este tema (bloque/archivo/objeto, RAID, SAN/NAS, discos de VM, snapshots).

**Puntos en juego:** 4 misiones x 10 + bonus de checkpoint (hasta 20) + reto final 30 + repasos en iPhone (hasta 10) = **100 puntos**.

```mermaid
flowchart LR
    M1["3.1<br/>Tres formas de<br/>guardar un byte"] --> M2["3.2<br/>Rompe un disco<br/>y sobrevive"]
    M2 --> M3["3.3<br/>El viaje del disco<br/>hasta la VM"]
    M3 --> M4["3.4<br/>Almacenamiento de<br/>nube de verdad"]
    M4 --> R["Reto final<br/>El almacenamiento<br/>del NOC"]
```

| Misión | Qué haces | Dónde | Estado |
|---|---|---|---|
| [3.1 Tres formas de guardar un byte](mision-3-1-tres-formas-de-guardar.md) | Exploras los discos de una VM, ves un byte ocupando 4 KiB, le hablas por HTTP a un bucket real y corrompes un archivo a propósito | Colab | **Disponible** |
| 3.2 Rompe un disco y sobrevive | Construyes un RAID 5 de juguete en Python con paridad XOR, "quemas" un disco y reconstruyes sus datos. Calculas capacidad útil y penalización de escritura de RAID 0, 1, 5, 6 y 10 | Colab | Se publica al cumplir 3.1 |
| 3.3 El viaje del disco hasta la VM | Sigues el camino disco físico, RAID, LUN, SAN (iSCSI/FC), datastore y disco virtual. Simulas thin provisioning y un snapshot copy-on-write, y ves cómo lo hace FusionCompute | Colab | Bloqueada |
| 3.4 Almacenamiento de nube de verdad | Comparas EVS, SFS y OBS de Huawei Cloud con sus equivalentes de AWS y Azure. Si tienes cuenta de nube con capa gratuita, creas un bucket desde la consola web; si no, haces la versión guiada con capturas | Consola web (opcional) | Bloqueada |
| **Reto final:** el almacenamiento del NOC | Diseñas el almacenamiento de un NOC real (VMs del NMS, syslog, backups de configuración, dataset de telemetría para IA): tipo, RAID, capacidad y costo. Cierras con un quiz cronometrado de 15 preguntas en el iPhone (aprobado: 80 %) | Colab + iPhone | Bloqueado |

Las misiones 3.2 en adelante se publican una a una conforme avanzas, para no saturar.
