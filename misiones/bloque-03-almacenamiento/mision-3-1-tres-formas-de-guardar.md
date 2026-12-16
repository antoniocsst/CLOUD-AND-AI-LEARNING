# Misión 3.1 · Tres formas de guardar un byte

| Duración | Dónde | Recompensa |
|---|---|---|
| 45-60 min | Navegador: [Google Colab](https://colab.research.google.com/) | 10 puntos (+5 si aciertas todo el checkpoint al primer intento) |

**El encargo.** Tu jefe te escribe: *"Necesito guardar tres cosas: los discos de las VMs del NMS, la carpeta compartida con los diagramas de red y los backups diarios de configuración de 2000 equipos. ¿Dónde va cada una?"*

Al terminar esta misión sabrás responderle con argumentos, y habrás tocado con tus manos los tres tipos de almacenamiento: **bloque, archivo y objeto**.

---

## Briefing (5 min)

Los tres guardan bytes. La diferencia es **cómo los pides**:

| Tipo | Cómo pides los datos | Analogía de redes | Protocolos | Uso típico | Huawei Cloud | AWS |
|---|---|---|---|---|---|---|
| **Bloque** | "Dame el bloque número 1 532" | Como la capa 2: mueve tramas sin saber qué aplicación hay encima | SCSI, iSCSI, Fibre Channel, NVMe | Discos de VMs, bases de datos | EVS | EBS |
| **Archivo** | "Dame `/diagramas/core.vsdx`" | Como un servidor TFTP/FTP con carpetas de configuraciones | NFS, CIFS/SMB | Carpetas compartidas entre varios equipos | SFS | EFS |
| **Objeto** | `GET https://bucket/backups/R1.cfg` | Como pedir una página web por su URL | HTTP/HTTPS (API REST) | Backups, logs, imágenes, datasets para IA | OBS | S3 |

```mermaid
flowchart TB
    subgraph SAN["Bloque (SAN)"]
        A1["Aplicación"] --> FS1["Sistema de archivos<br/>en el servidor"] --> D1["Disco remoto<br/>(LUN) vía iSCSI / FC"]
    end
    subgraph NAS["Archivo (NAS)"]
        A2["Aplicación"] --> N2["Red: NFS / SMB"] --> FS2["Sistema de archivos<br/>en el NAS"] --> D2["Discos"]
    end
    subgraph OBJ["Objeto"]
        A3["Aplicación"] --> H3["Red: HTTP<br/>PUT / GET / DELETE"] --> O3["Bucket plano:<br/>clave + datos + metadatos"]
    end
```

La pista clave: **¿dónde vive el sistema de archivos?** En bloque, lo pone tu servidor. En archivo, lo pone el NAS. En objeto, no hay sistema de archivos: solo claves en un espacio plano.

---

## Fase 1 · Explora los discos de tu VM (10 min)

1. Entra a [colab.research.google.com](https://colab.research.google.com/) con tu cuenta de Google y elige **Nuevo cuaderno**.
2. En la primera celda escribe esto y pulsa el botón de ejecutar (o `Ctrl + Enter`):

```bash
!lsblk
!df -hT
```

Colab te acaba de prestar **una VM Linux en un centro de datos de Google**. Esos comandos te muestran sus dos capas:

- `lsblk` lista los **dispositivos de bloque**: los "discos crudos" (filas con `TYPE disk`). Es lo que vería el servidor si le conectaras una LUN por iSCSI.
- `df -hT` lista los **sistemas de archivos montados** encima: la capa que convierte bloques en carpetas. Fíjate en la columna `Type` (por ejemplo `ext4` u `overlay`).

**Anota:** ¿cuántos discos ves?, ¿de qué tamaño?, ¿qué tipo de sistema de archivos tiene `/`? (Los números cambian de una VM a otra, no hay una respuesta única).

---

## Fase 2 · El byte que ocupa 4 KiB (10 min)

En una celda nueva:

```bash
!echo -n "A" > uno.txt
!stat uno.txt
!du -h uno.txt
```

Mira la salida de `stat`:

- `Size: 1`: el archivo tiene **1 byte** de datos.
- `Blocks: 8` y `IO Block: 4096`: pero en disco ocupa **8 sectores de 512 bytes = 4096 bytes**. Lo confirma `du`, que dice `4.0K`.
- `Inode: ...`: el número de "ficha" del archivo. El sistema de archivos guarda los metadatos (dueño, permisos, fechas) en el inodo y los datos en los bloques.

¿Por qué? El sistema de archivos reparte el disco en bloques de 4 KiB y **un archivo siempre ocupa bloques enteros**:

$$
\text{Espacio ocupado} = \left\lceil \frac{\text{tamaño}}{4096} \right\rceil \times 4096 \text{ bytes}
$$

Analogía: es como el tamaño mínimo de una trama Ethernet (64 bytes). Aunque mandes 1 byte de datos, la trama se rellena hasta 64.

**Ahora a lo grande.** Crea 1000 archivos de 1 byte:

```bash
!mkdir -p mil && for i in $(seq 1 1000); do echo -n A > mil/$i.txt; done
!du -sh mil
```

Son 1000 bytes de datos reales... ocupando unos **4 MB**. Por esto no conviene guardar millones de archivos diminutos (por ejemplo, un archivo por cada línea de syslog): se agrupan en archivos más grandes o se mandan a almacenamiento de objetos.

---

## Fase 3 · Visita un almacén de objetos real (15 min)

La agencia meteorológica de Estados Unidos (NOAA) publica datos climáticos abiertos en un **bucket de Amazon S3**, el servicio de objetos de AWS (equivalente a OBS de Huawei). Cualquiera puede leerlo, sin cuenta. Vamos a hablarle por HTTP, como lo haría una aplicación.

**3a. Lista lo que hay en el bucket.** En una celda de Python (sin `!`):

```python
import requests, xml.etree.ElementTree as ET

url = "https://noaa-ghcn-pds.s3.amazonaws.com/?list-type=2&max-keys=5&delimiter=/"
ns = {"s3": "http://s3.amazonaws.com/doc/2006-03-01/"}
raiz = ET.fromstring(requests.get(url).content)

for obj in raiz.findall("s3:Contents", ns):
    print(obj.find("s3:Key", ns).text, "-", obj.find("s3:Size", ns).text, "bytes")
for p in raiz.findall("s3:CommonPrefixes", ns):
    print("prefijo:", p.find("s3:Prefix", ns).text)
```

Verás objetos como `ghcnd-countries.txt` y "carpetas" como `csv/`. Sorpresa: **en un bucket no hay carpetas**. `csv/by_year/1763.csv` es una sola clave larga; la consola de la nube dibuja carpetas cortando por `/` para que sea cómodo, pero el espacio es plano.

**3b. Pide solo los metadatos** (método HEAD, sin descargar el contenido):

```bash
!curl -sI https://noaa-ghcn-pds.s3.amazonaws.com/ghcnd-countries.txt
```

Busca `Content-Length` (tamaño), `Last-Modified`, `ETag` y `Server: AmazonS3`. Eso es lo que acompaña a cada objeto: **clave + datos + metadatos**.

**3c. Descarga el objeto y verifica su integridad:**

```bash
!curl -s https://noaa-ghcn-pds.s3.amazonaws.com/ghcnd-countries.txt -o paises.txt
!md5sum paises.txt
!head -5 paises.txt
```

Compara el MD5 con el `ETag` del paso anterior: **son iguales** (`f1243f81...`). En objetos subidos de una sola vez, el ETag es el MD5 del contenido. Es lo mismo que haces al verificar el MD5 de una imagen de firmware antes de cargarla en un router.

**3d. Lee solo un pedacito** (petición por rango):

```bash
!curl -s -r 0-199 https://noaa-ghcn-pds.s3.amazonaws.com/ghcnd-stations.txt
```

Ese objeto pesa unos 11 MB y acabas de leer solo sus primeros 200 bytes. Leer por rangos sí se puede; lo que **no se puede es modificar un byte en su sitio**. Para cambiar algo en un objeto hay que volver a subirlo entero (un `PUT` reemplaza el objeto completo).

---

## Fase 4 · Rómpelo a propósito (5 min)

Tu copia local `paises.txt` vive en un sistema de archivos sobre un disco de bloques, así que ahí **sí** puedes escribir un byte en medio del archivo. Vamos a "corromperlo":

```bash
!printf 'Z' | dd of=paises.txt bs=1 seek=0 conv=notrunc
!head -2 paises.txt
!md5sum paises.txt
```

- El primer país ya no empieza por `AC` sino por `ZC`: cambiaste un solo byte, en su sitio, sin reescribir el resto. Eso es acceso a nivel de bloque/archivo.
- El MD5 **ya no coincide** con el ETag: cualquier sistema que compare checksums detectaría la corrupción.

Esto explica las fortalezas de cada uno: el bloque es ideal para datos que cambian a cada rato en pedacitos (el disco de una base de datos), y el objeto es ideal para datos que se escriben una vez y se leen muchas (backups, logs, datasets), con integridad fácil de verificar.

---

## Respuesta al jefe

Escríbela tú antes de abrir la propuesta.

<details><summary>Ver una propuesta</summary>

- **Discos de las VMs del NMS: bloque** (LUN en una SAN o EVS en Huawei Cloud). El sistema operativo necesita un disco donde escribir pedacitos todo el tiempo, con baja latencia.
- **Carpeta compartida de diagramas: archivo** (NAS con NFS/SMB, o SFS). Varias personas abren y editan los mismos archivos por ruta.
- **Backups diarios de 2000 equipos: objeto** (OBS). Se escriben una vez, crecen sin límite práctico, son baratos, se leen por HTTP desde cualquier script y se verifican con el ETag.

</details>

---

## Checkpoint (tipo HCIA)

Responde las cinco antes de abrir las respuestas. Si aciertas todas al primer intento, suma el bonus de +5.

**1.** Un servidor ve un "disco crudo" que en realidad está en un arreglo remoto y se conecta por iSCSI. ¿Qué tipo de almacenamiento es?
A) Archivo · B) Objeto · C) Bloque · D) Caché

<details><summary>Respuesta</summary>

**C) Bloque.** iSCSI y Fibre Channel transportan comandos SCSI de bloque: es una SAN. El sistema de archivos lo pone el propio servidor.

</details>

**2.** ¿Qué par de protocolos usa típicamente un NAS?
A) iSCSI y FC · B) NFS y CIFS/SMB · C) HTTP y HTTPS · D) SNMP y NETCONF

<details><summary>Respuesta</summary>

**B) NFS y CIFS/SMB.** El NAS comparte archivos y carpetas; el sistema de archivos vive en el NAS.

</details>

**3.** Necesitas guardar millones de capturas de tráfico (pcap) que se escriben una vez y se consultan desde scripts por HTTP. ¿Qué servicio de Huawei Cloud eliges?
A) EVS · B) SFS · C) OBS · D) ECS

<details><summary>Respuesta</summary>

**C) OBS**, el almacenamiento de objetos. EVS es bloque (discos de VMs), SFS es archivo y ECS es cómputo (VMs).

</details>

**4.** Con bloques de 4 KiB (4096 bytes), ¿cuánto espacio en disco ocupa un archivo de 5000 bytes?
A) 4 KiB · B) 5000 bytes · C) 8 KiB · D) 16 KiB

<details><summary>Respuesta</summary>

**C) 8 KiB.** $\lceil 5000 / 4096 \rceil = 2$ bloques, y $2 \times 4096 = 8192$ bytes.

</details>

**5.** ¿Cuál de estas afirmaciones sobre el almacenamiento de objetos es **falsa**?
A) Cada objeto tiene una clave, datos y metadatos · B) Se accede con una API sobre HTTP · C) Los buckets tienen carpetas reales anidadas, como un sistema de archivos · D) Escala a miles de millones de objetos

<details><summary>Respuesta</summary>

**C) es falsa.** El espacio de un bucket es plano: las "carpetas" son prefijos de la clave que la consola dibuja como carpetas.

</details>

---

## Misión cumplida si...

- [ ] Ejecutaste `lsblk` y `df -hT` y sabes qué capa muestra cada uno.
- [ ] Viste el archivo de 1 byte ocupando 4 KiB.
- [ ] Listaste el bucket público, comparaste el MD5 con el ETag y leíste un rango.
- [ ] Corrompiste tu copia y viste que el checksum lo delata.
- [ ] Respondiste el checkpoint.

Marca la misión en el [tablero](../../PROGRESO.md), suma tus puntos y escribe una línea en la bitácora. Luego, un [repaso de 5 minutos en el iPhone](https://claude.ai/artifact/Pw1vCTBqdSvGctTXGXvc7v) (elige "Misión 3.1").

**Opcional:** en Colab, menú *Archivo > Guardar una copia en Drive* para conservar tu cuaderno.

**Siguiente:** Misión 3.2 · Rompe un disco y sobrevive (RAID). Ver el [mapa del bloque](README.md).
