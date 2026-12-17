// Contenido del juego. Cada misión: pasos, checkpoint y propuesta.
// Para agregar una misión, añade un objeto a MISIONES en el orden en que se juega.
const COLAB = `<p>Tu laboratorio es <b>Google Colab</b>: una computadora Linux en la nube de Google que se usa desde el navegador. No instalas nada.</p><ol><li>Pulsa el botón y entra con tu cuenta de Google.</li><li>Elige <b>Nuevo cuaderno</b>.</li><li>Verás una caja gris (una <i>celda</i>). Ahí pegas cada código y lo ejecutas con el botón de reproducir o con <code>Ctrl + Enter</code>. Para una celda nueva usa <b>+ Código</b>.</li></ol><p><a class="btn dark" href="https://colab.research.google.com/#create=true" target="_blank" rel="noopener">Abrir Google Colab</a></p><p class="tip">Las líneas que empiezan con <code>!</code> son comandos de Linux. Las demás son Python.</p><p class="tip"><b>¿Colab no conecta?</b> Pasa a veces en redes de empresa. Puedes seguir igual: los códigos de Python tienen un botón <b>Ejecutar aquí</b> que los corre en esta misma página, y los comandos de Linux traen una <b>salida real de ejemplo</b> para que la analices.</p>`;
const LECT = "https://github.com/antoniocsst/CLOUD-AND-AI-LEARNING/blob/main/fase-1-cloud/";
const S3 = "https://noaa-ghcn-pds.s3.amazonaws.com/";

const BLOQUES = [
  {n: 1, t: "La nube para alguien de redes", d: "Qué es la nube, IaaS, PaaS, SaaS y disponibilidad", lect: LECT + "modulo-01-fundamentos-cloud.md"},
  {n: 2, t: "Virtualización de cómputo", d: "Hipervisores, dimensionar hosts, FusionCompute, HA y migración", lect: LECT + "modulo-02-virtualizacion-computo.md"},
  {n: 3, t: "Almacenamiento", d: "Bloque, archivo, objeto, RAID, SAN y NAS"},
  {n: 4, t: "Redes virtuales", d: "vSwitch, VLAN, VXLAN y SDN"},
  {n: 5, t: "Servicios de Huawei Cloud", d: "ECS, VPC, OBS y EVS en la consola"},
  {n: 6, t: "Contenedores y Kubernetes", d: "Un vistazo práctico"},
  {n: 7, t: "Simulacro HCIA-Cloud", d: "Examen de práctica cronometrado"}
];

const MISIONES = [
// ---------------------------------------------------------------- BLOQUE 1
{id: "1-1", b: 1, t: "Tu primera VM en la nube", min: "45 min", donde: "Google Colab",
 enc: `Tu jefe pregunta: "¿Para qué pagar nube si podemos comprar un servidor para el laboratorio?" Hoy vas a conseguir un servidor en segundos, ver dónde vive, y descubrir las 5 características que hacen que algo sea "nube". Con eso le contestas.`,
 brief: `<p><b>La nube es usar servidores, almacenamiento y red de un centro de datos como un servicio:</b> pides lo que necesitas, lo usas y pagas por lo que consumes. Como la luz eléctrica: no construyes una planta en tu casa.</p><div class="types">
 <div class="type"><h3>Autoservicio bajo demanda</h3><p>Creas recursos tú mismo desde un portal, sin abrir ticket.</p></div>
 <div class="type"><h3>Acceso amplio por red</h3><p>Se usa por internet o VPN desde cualquier equipo.</p></div>
 <div class="type"><h3>Pool de recursos</h3><p>Muchos clientes comparten hardware, aislados. Como varias VRF en un mismo PE.</p></div>
 <div class="type"><h3>Elasticidad rápida</h3><p>Creces o decreces en minutos. Como agregar miembros a un LAG.</p></div>
 <div class="type"><h3>Servicio medido</h3><p>Todo se mide y se cobra por uso, como el tráfico.</p></div></div><p class="tip">Son las 5 características del NIST. Salen en el examen: apréndelas con el ejemplo que vas a vivir ahora.</p>`,
 steps: [
  {t: "Abre tu laboratorio", m: 5, h: COLAB},
  {t: "¿Quién es esta máquina?", m: 10, h: `<p>Pega y ejecuta:</p>`, code: `!head -2 /etc/os-release\n!nproc\n!free -h\n!df -h /`, out: "PRETTY_NAME=\"Ubuntu 24.04.5 LTS\"\nNAME=\"Ubuntu\"\n4\n               total        used        free      shared  buff/cache   available\nMem:            15Gi       313Mi        15Gi        16Mi       146Mi        15Gi\nSwap:             0B          0B          0B\nFilesystem      Size  Used Avail Use% Mounted on\n/dev/vda        252G  8.8G   60G  13% /",
   after: `<p>Acabas de recibir un servidor Linux con sus CPUs (<code>nproc</code>), su RAM (<code>free</code>) y su disco (<code>df</code>), en segundos y sin hablar con nadie. Eso es <b>autoservicio bajo demanda</b>.</p><p><b>Anota</b> cuántas CPUs, cuánta RAM y cuánto disco te tocaron.</p>`},
  {t: "¿Dónde está tu servidor?", m: 5, h: `<p>Pregúntale a un servicio público qué IP pública tiene tu VM:</p>`, code: `!curl -s https://ipinfo.io/json`, out: "{\n  \"ip\": \"34.xx.xx.xx\",\n  \"city\": \"Council Bluffs\",\n  \"region\": \"Iowa\",\n  \"country\": \"US\",\n  \"org\": \"AS396982 Google LLC\",\n  \"timezone\": \"America/Chicago\"\n}\n(ejemplo ilustrativo: la ciudad cambia según dónde te toque la VM)",
   after: `<p>Mira <code>org</code> y <code>city</code>: tu VM está en un centro de datos de Google, quizá en otro país, y la manejas desde tu navegador. Eso es <b>acceso amplio por red</b>. Y no tienes un servidor para ti solo: compartes hardware con miles de usuarios, aislados entre sí. Eso es el <b>pool de recursos</b>.</p>`},
  {t: "Elasticidad y servicio medido", m: 10, h: `<ol><li>En Colab abre el menú <b>Entorno de ejecución</b> y elige <b>Cambiar tipo de entorno de ejecución</b>.</li><li>Mira las opciones: CPU, GPU (por ejemplo T4) y TPU. No hace falta cambiar nada: pulsa Cancelar.</li><li>Si Colab no te conecta, sáltate este paso: verás estos menús cuando uses Colab desde otra red.</li><li>Arriba a la derecha, junto a <b>RAM / Disco</b>, abre el panel de recursos y mira el consumo.</li></ol>
   <p>Con un clic podrías pasar a una máquina con GPU: eso es <b>elasticidad</b>. Y Colab gratis tiene límites de uso, mientras que la versión de pago cobra por "unidades de cómputo": eso es <b>servicio medido</b>.</p>`},
  {t: "Rómpelo: la VM que olvida", m: 10, h: `<p>Guarda un archivo "importante":</p>`, code: `!echo "hostname R1-CORE" > router.cfg\n!ls -l router.cfg`, out: "-rw-r--r-- 1 root root 17 Dec 17 23:05 router.cfg",
   after: `<p>Ahora destruye la VM: menú <b>Entorno de ejecución</b>, opción <b>Desconectar y eliminar entorno de ejecución</b>. Vuelve a conectar (botón <b>Conectar</b>) y ejecuta:</p>`, code2: `!ls -l router.cfg`, out2: "ls: cannot access 'router.cfg': No such file or directory",
   after2: `<p>El archivo ya no existe: te dieron una VM <b>nueva</b>. En la nube muchas VMs son desechables, y lo importante se guarda aparte (Drive, un bucket OBS, un disco persistente). En la nube se dice que los servidores son "ganado, no mascotas": si uno falla, se reemplaza.</p><p><b>Sin Colab:</b> haz lo mismo con el Python de esta página. Ejecuta esto, luego pulsa <b>Reiniciar Python</b> y ejecuta la celda de abajo:</p>`, code3: `import os\nopen("router.cfg", "w").write("hostname R1-CORE")\nprint(os.listdir("."))`, reset: true, code4: `import os\nprint("¿Sigue router.cfg?", os.path.exists("router.cfg"))`}
 ],
 quiz: [
  ["Un ingeniero crea una VM desde un portal web sin abrir ticket ni llamar a nadie. ¿Qué característica NIST es?", ["Autoservicio bajo demanda", "Servicio medido", "Pool de recursos", "Elasticidad rápida"], "Pides y recibes tú mismo, cuando quieras."],
  ["El proveedor cobra por hora de CPU y por GB almacenado. ¿Qué característica es?", ["Servicio medido", "Acceso amplio por red", "Autoservicio bajo demanda", "Pool de recursos"], "Todo se mide y se factura por uso."],
  ["Miles de clientes comparten los mismos servidores físicos, aislados entre sí. ¿Qué característica es?", ["Pool de recursos", "Elasticidad rápida", "Servicio medido", "Acceso amplio por red"], "Como varias VRF aisladas en un mismo router PE."],
  ["Borraste el entorno de Colab y tu archivo desapareció. ¿Cuál es la lección?", ["Los datos importantes se guardan en almacenamiento persistente, no en el disco de una VM desechable", "Colab tiene un error", "Hay que pagar Colab Pro", "Los archivos de texto no se guardan en Linux"], "Las VMs se reemplazan; los datos viven aparte."],
  ["¿Cuál NO es una de las 5 características de la nube según NIST?", ["Hardware dedicado en exclusiva a cada cliente", "Acceso amplio por red", "Elasticidad rápida", "Servicio medido"], "La nube comparte hardware (pool de recursos)."]
 ],
 prop: `<p><b>Respuesta al jefe:</b> la nube nos da un servidor en segundos y sin inversión inicial (autoservicio), crece o decrece cuando lo necesitamos (elasticidad) y pagamos solo por lo que usamos (servicio medido). Un servidor propio tarda semanas en llegar, se paga completo aunque esté ocioso y hay que mantenerlo. Para un laboratorio que se usa a ratos, la nube sale más barata y más rápida.</p>`},

{id: "1-2", b: 1, t: "La pizzería: IaaS, PaaS y SaaS", min: "50 min", donde: "Esta página y Google Colab",
 enc: `Te piden ordenar los servicios que usa la empresa según cuánto administran ustedes y cuánto el proveedor, y calcular cuántos servidores físicos podrían apagar si los virtualizan.`,
 brief: `<p>La diferencia entre los modelos es <b>cuánto gestionas tú</b>. Piensa en una pizza:</p>
 <table><tr><th>Capa</th><th>On-premise</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
 <tr><td>Aplicación y datos</td><td>Tú</td><td>Tú</td><td>Tú</td><td>Proveedor</td></tr>
 <tr><td>Runtime y middleware</td><td>Tú</td><td>Tú</td><td>Proveedor</td><td>Proveedor</td></tr>
 <tr><td>Sistema operativo</td><td>Tú</td><td>Tú</td><td>Proveedor</td><td>Proveedor</td></tr>
 <tr><td>Virtualización</td><td>Tú</td><td>Proveedor</td><td>Proveedor</td><td>Proveedor</td></tr>
 <tr><td>Servidores, almacenamiento y red</td><td>Tú</td><td>Proveedor</td><td>Proveedor</td><td>Proveedor</td></tr></table>
 <p><b>On-premise</b>: haces la pizza en casa. <b>IaaS</b>: compras la masa lista. <b>PaaS</b>: compras la pizza armada, solo la horneas. <b>SaaS</b>: pizza a domicilio, solo comes.</p>`,
 steps: [
  {t: "Clasifica los servicios", m: 10, h: `<p>Elige el modelo de cada servicio. Se corrige al instante.</p>`,
   sort: {opts: ["IaaS", "PaaS", "SaaS"], items: [
    ["Huawei Cloud ECS (máquinas virtuales)", 0, "Te dan la VM; el sistema operativo y lo de arriba es tuyo."],
    ["WeLink (colaboración de Huawei)", 2, "Solo usas la aplicación."],
    ["ModelArts (entrenar modelos de IA)", 1, "Te dan el entorno listo; tú pones código y datos."],
    ["Gmail", 2, "Aplicación terminada."],
    ["AWS EC2", 0, "Máquinas virtuales: IaaS."],
    ["Huawei Cloud EVS (discos para VMs)", 0, "Infraestructura: discos virtuales."],
    ["AWS Elastic Beanstalk (subes tu app web y él la despliega)", 1, "Tú subes el código; el proveedor maneja servidores y runtime."],
    ["Zoom", 2, "Aplicación terminada."]]}},
  {t: "Calcula la consolidación", m: 15, h: COLAB + `<p>Virtualizar ahorra porque muchos servidores pasan el día casi ociosos. Si tienes $N$ servidores con uso promedio $u$ y no quieres pasar de $u_{max}$ por host:</p><p class="tip">hosts = techo( N x u / u_max )</p><p>Pega en una celda:</p>`,
   code: `import math\n\ndef hosts_necesarios(n_servidores, uso_promedio, uso_maximo):\n    return math.ceil(n_servidores * uso_promedio / uso_maximo)\n\nprint(hosts_necesarios(10, 0.15, 0.80))\nprint(hosts_necesarios(40, 0.12, 0.70))`,
   after: `<p>Deberías ver <b>2</b> y <b>7</b>: 10 servidores caben en 2, y 40 caben en 7. Menos energía, menos rack, menos puertos de switch.</p><p><b>Tu turno:</b> cambia los números por los de algún sitio que conozcas (cuántos servidores, qué uso aproximado) y mira cuántos hosts quedarían.</p>`},
  {t: "Pública, privada o híbrida", m: 10, h: `<p>Además del modelo de servicio está el <b>modelo de despliegue</b>. Clasifica:</p>`,
   sort: {opts: ["Pública", "Privada", "Híbrida"], items: [
    ["Huawei Cloud, AWS o Azure, compartida con otros clientes", 0, "Nube del proveedor, para todos."],
    ["FusionCompute u OpenStack en el centro de datos de tu empresa, solo para ella", 1, "Solo tu organización la usa."],
    ["El NMS corre en tu centro de datos y manda los backups a OBS por una VPN", 2, "Mezcla de ambas, conectadas por la red. Aquí tu experiencia en redes vale oro."]]}}
 ],
 quiz: [
  ["En IaaS, ¿quién administra el sistema operativo de la VM?", ["El cliente", "El proveedor", "Nadie, no hay sistema operativo", "El fabricante del hardware"], "En IaaS el proveedor llega hasta la virtualización; del SO para arriba eres tú."],
  ["ModelArts de Huawei Cloud es un ejemplo de:", ["PaaS", "IaaS", "SaaS", "On-premise"], "Plataforma lista para entrenar modelos."],
  ["WeLink es un ejemplo de:", ["SaaS", "PaaS", "IaaS", "Nube privada"], "Aplicación terminada que solo usas."],
  ["40 servidores al 12 % de uso y máximo 70 % por host. ¿Cuántos hosts?", ["7", "6", "5", "40"], "40 x 0.12 / 0.70 = 6.86, que redondeado hacia arriba es 7."],
  ["Tu centro de datos conectado por VPN con Huawei Cloud forma una nube:", ["Híbrida", "Pública", "Privada", "Comunitaria"], "Privada más pública, conectadas."]
 ],
 prop: `<p>Para tu objetivo de IA aplicada a redes, el modelo más útil será <b>PaaS</b> (ModelArts o similares): te dan el entorno para entrenar modelos sin montar servidores con GPU. Y la nube <b>híbrida</b> es donde un ingeniero de redes es imprescindible: VPN, enlaces dedicados, enrutamiento entre tu centro de datos y la nube.</p>`},

{id: "1-3", b: 1, t: "La calculadora de nueves", min: "50 min", donde: "Google Colab",
 enc: `Un cliente pregunta qué significa el "99.9 %" del contrato y cuánto mejora si contrata un segundo enlace. Vas a construir tu propia calculadora de disponibilidad en Python para responderle con números.`,
 brief: `<p>Tres fórmulas que ya usas al diseñar redes:</p><div class="types">
 <div class="type"><h3>Un equipo</h3><p><code>A = MTBF / (MTBF + MTTR)</code></p><p>MTBF: tiempo medio entre fallas. MTTR: tiempo medio de reparación.</p></div>
 <div class="type"><h3>En serie</h3><p><code>A = A1 x A2 x ...</code></p><p>Todos deben funcionar. El conjunto es peor que el peor equipo.</p></div>
 <div class="type"><h3>En paralelo</h3><p><code>A = 1 - (1 - A1)(1 - A2)...</code></p><p>Basta uno. Solo cae si fallan todos, como dos uplinks con VRRP.</p></div></div>
 <p class="tip">Un año tiene 8760 horas. Caída anual = (1 - A) x 8760 h.</p>`,
 steps: [
  {t: "Abre tu laboratorio", m: 3, h: COLAB},
  {t: "Disponibilidad de un equipo", m: 10, h: `<p>Un router con MTBF de 50 000 h y MTTR de 4 h:</p>`,
   code: `def disponibilidad(mtbf, mttr):\n    return mtbf / (mtbf + mttr)\n\ndef caida_anual_horas(a):\n    return (1 - a) * 8760\n\na = disponibilidad(50000, 4)\nprint(f"{a:.4%}  ->  {caida_anual_horas(a) * 60:.0f} minutos caído al año")`,
   after: `<p>Verás <b>99.9920 %</b> y unos <b>42 minutos</b> al año. Prueba con MTTR de 24 h (un repuesto que tarda un día en llegar): ¿cuánto empeora?</p>`},
  {t: "Serie y paralelo", m: 15, h: `<p>En una celda nueva (usa las funciones de la celda anterior):</p>`,
   code: `from math import prod\n\ndef serie(*a):\n    return prod(a)\n\ndef paralelo(*a):\n    return 1 - prod(1 - x for x in a)\n\ncamino = serie(0.999, 0.999, 0.995)   # router, switch, servidor\nprint(f"Serie: {camino:.2%}  ->  {caida_anual_horas(camino):.0f} horas al año")\n\nenlaces = paralelo(0.99, 0.99)          # dos enlaces de 99 %\nprint(f"Paralelo: {enlaces:.2%}  ->  {caida_anual_horas(enlaces) * 60:.0f} minutos al año")`,
   after: `<p>El camino en serie da <b>99.30 %</b>: unas <b>61 horas</b> caído al año, peor que cualquier equipo solo. Dos enlaces "malos" de 99 % en paralelo dan <b>99.99 %</b>: unos <b>53 minutos</b>. La redundancia es la forma en que los proveedores de nube logran SLAs altos con equipos imperfectos.</p>`},
  {t: "Rómpelo: el punto único de falla", m: 10, h: `<p>¿Cuánto ganas con cada enlace extra? ¿Y qué pasa si detrás de los enlaces redundantes hay un solo router?</p>`,
   code: `for n in range(1, 5):\n    a = paralelo(*[0.99] * n)\n    print(n, "enlaces:", f"{a:.6%}", f"-> {caida_anual_horas(a) * 60:,.1f} min/año")\n\ntrampa = serie(paralelo(0.99, 0.99), 0.999)   # 2 enlaces y 1 solo router\nprint(f"Con un solo router detrás: {trampa:.2%}")`,
   after: `<p>Del primer al segundo enlace bajas de 3.6 días a 53 minutos; el tercero y el cuarto casi no se notan. Y con un solo router de 99.9 % detrás, todo cae a <b>99.89 %</b>: el <b>punto único de falla</b> manda. Antes de comprar otro enlace, busca el equipo que está solo.</p>`},
  {t: "Tu red", m: 10, h: `<p>Elige un camino real de tu red (por ejemplo: sitio, enlace, router de borde, firewall, servidor). Ponle una disponibilidad aproximada a cada pieza y calcula con <code>serie()</code> y <code>paralelo()</code>. ¿Cuál es el eslabón más débil? ¿Qué duplicarías primero?</p>`}
 ],
 quiz: [
  ["Router con MTBF = 50 000 h y MTTR = 4 h. ¿Disponibilidad aproximada?", ["99.992 %", "99.9 %", "99.99 %", "99.2 %"], "50 000 / 50 004."],
  ["Un SLA de 99.99 % permite al año como máximo:", ["Unos 52.6 minutos de caída", "8.76 horas", "Unos 5.3 minutos", "87.6 horas"], "0.0001 x 8760 h = 0.876 h."],
  ["Router 99.9 %, switch 99.9 % y servidor 99.5 % en serie. ¿Disponibilidad total?", ["99.30 %", "99.5 %", "99.77 %", "99.9 %"], "0.999 x 0.999 x 0.995."],
  ["Tres enlaces de 99 % en paralelo. ¿Disponibilidad?", ["99.9999 %", "99.99 %", "99.97 %", "97.03 %"], "1 - 0.01 x 0.01 x 0.01."],
  ["Dos enlaces redundantes de 99 % terminan en un único router de 99.9 %. ¿Qué limita la disponibilidad?", ["El router único, que es un punto único de falla", "Los enlaces", "La fórmula de paralelo", "Nada, es 99.99 %"], "En serie, el equipo solo domina el resultado."]
 ],
 prop: `<p><b>Respuesta al cliente:</b> 99.9 % significa hasta 8.76 horas de caída al año. Con un segundo enlace independiente en paralelo, la parte de enlaces pasa de 99.9 % a 99.9999 % (unos 30 segundos al año), siempre que no compartan ducto, equipo ni proveedor. Pero el resultado total nunca supera al equipo que esté solo en el camino.</p>`},

{id: "r1", b: 1, reto: true, t: "Reto del bloque 1: el SLA del banco", min: "40 min", donde: "Colab como calculadora",
 enc: `Un banco quiere llevar una aplicación a la nube. Su camino es: <b>sucursal, dos enlaces WAN de 99.5 % en paralelo, un único router de borde de 99.95 %, y la nube con SLA de 99.95 %</b>. El banco exige 99.95 % de punta a punta. Usa tu calculadora de Colab y responde. Para ganar los 30 puntos necesitas al menos 80 % de aciertos; si no, puedes reintentar.`,
 quiz: [
  ["¿Disponibilidad de los dos enlaces WAN en paralelo?", ["99.9975 %", "99.5 %", "99.0025 %", "99.75 %"], "1 - 0.005 x 0.005 = 0.999975."],
  ["¿Disponibilidad total de punta a punta?", ["Unos 99.90 %", "99.95 %", "99.9975 %", "Unos 99.40 %"], "0.999975 x 0.9995 x 0.9995 = 0.99898."],
  ["¿Cuánto tiempo caído al año representa eso, aproximadamente?", ["Unas 9 horas", "Unos 53 minutos", "Unos 26 minutos", "Unos 4 días"], "(1 - 0.99898) x 8760 = 8.98 h."],
  ["¿Qué limita el resultado?", ["El router de borde y la nube, que están en serie y sin redundancia", "Los enlaces WAN", "La sucursal", "La fórmula de paralelo"], "Los enlaces ya están en 99.9975 %; lo que pesa es lo que está solo."],
  ["Si duplicas el router de borde (dos en paralelo), ¿llegas a 99.95 %?", ["No: queda en unos 99.947 %, porque la nube sola ya es 99.95 % y está en serie", "Sí, llega a 99.9999 %", "Sí, exactamente 99.95 %", "No cambia nada"], "El total nunca supera al elemento en serie más débil. Haría falta la app en dos regiones o zonas."],
  ["El banco quiere subir su código sin administrar servidores ni sistema operativo. ¿Qué modelo le ofreces?", ["PaaS", "IaaS", "On-premise", "Nube privada"], "En PaaS el proveedor maneja todo hasta el runtime."],
  ["En quincena el tráfico se multiplica por 10 y la app crece en minutos. ¿Qué característica NIST es?", ["Elasticidad rápida", "Servicio medido", "Pool de recursos", "Acceso amplio por red"], "Crecer y decrecer rápido según la demanda."]
 ]},

// ---------------------------------------------------------------- BLOQUE 2
{id: "2-1", b: 2, t: "Abre la caja del hipervisor", min: "45 min", donde: "Google Colab y esta página",
 enc: `Tu VM de Colab vive encima de un hipervisor. Hoy lo vas a encontrar desde adentro, y vas a aprender a distinguir los tipos de hipervisor y las técnicas para virtualizar CPU y E/S, que el examen pregunta mucho.`,
 brief: `<table><tr><th></th><th>Tipo 1 (bare-metal)</th><th>Tipo 2 (hosted)</th></tr>
 <tr><td>Se instala sobre</td><td>El hardware</td><td>Un sistema operativo normal</td></tr>
 <tr><td>Uso</td><td>Centros de datos y nube</td><td>Laboratorios en una laptop</td></tr>
 <tr><td>Ejemplos</td><td>FusionCompute, ESXi, KVM, Hyper-V</td><td>VirtualBox, VMware Workstation</td></tr></table>
 <p class="tip">Analogía: tipo 1 es como el VRP corriendo directo en el router. Tipo 2 es como un router virtual en eNSP o GNS3 dentro de tu PC.</p>
 <p><b>KVM</b> convierte Linux en hipervisor tipo 1 y <b>QEMU</b> emula los dispositivos de cada VM. <b>FusionCompute está basado en KVM</b>, igual que OpenStack y muchas nubes públicas.</p>
 <p><b>CPU:</b> virtualización completa (traduce instrucciones), paravirtualización (el SO invitado sabe que es virtual y se modifica) y <b>asistida por hardware</b> (Intel VT-x, AMD-V), la más usada hoy. <b>Memoria:</b> el hipervisor traduce la RAM de la VM a RAM real, como una tabla NAT; hoy lo hace el hardware (EPT, NPT).</p>`,
 steps: [
  {t: "Abre tu laboratorio", m: 3, h: COLAB},
  {t: "Encuentra al hipervisor", m: 10, h: `<p>Pega y ejecuta:</p>`, code: `!lscpu | grep -iE "model name|socket|core|thread|hypervisor|virtualization"`, out: "Model name:            Intel(R) Xeon(R) Processor @ 2.10GHz\nThread(s) per core:    1\nCore(s) per socket:    4\nSocket(s):             1\nFlags:                 fpu vme de pse ... hypervisor ... (muchas banderas)\nHypervisor vendor:     KVM\nVirtualization type:   full",
   after: `<p>Busca la línea <b>Hypervisor vendor</b>. En las VMs de Google suele decir <b>KVM</b>: el mismo motor que usa FusionCompute. Mira también <b>Virtualization type: full</b> y cuántos sockets, núcleos por socket e hilos por núcleo tienes. Los usarás en la siguiente misión.</p>`},
  {t: "¿Estás dentro de una VM?", m: 7, h: `<p>Las CPUs marcan con banderas lo que saben hacer. Cuenta dos de ellas:</p>`,
   code: `!grep -c -w hypervisor /proc/cpuinfo\n!grep -c -E "vmx|svm" /proc/cpuinfo`, out: "4\n0",
   after: `<p>La bandera <code>hypervisor</code> aparece cuando el sistema corre dentro de una VM. <code>vmx</code> (Intel VT-x) o <code>svm</code> (AMD-V) indican que la CPU puede crear VMs con ayuda del hardware. Si ves 0 en la segunda, Google no te deja crear VMs dentro de tu VM (virtualización anidada desactivada). En un servidor físico con FusionCompute verías <code>vmx</code> o <code>svm</code> en cada CPU.</p>`},
  {t: "Clasifica hipervisores", m: 8, h: ``,
   sort: {opts: ["Tipo 1", "Tipo 2"], items: [
    ["Huawei FusionCompute", 0, "Va sobre el hardware, basado en KVM."],
    ["VirtualBox", 1, "Se instala sobre Windows, macOS o Linux."],
    ["VMware ESXi", 0, "Bare-metal."],
    ["VMware Workstation", 1, "Aplicación de escritorio."],
    ["KVM", 0, "Módulo del kernel que convierte a Linux en hipervisor."],
    ["Microsoft Hyper-V", 0, "Corre directamente sobre el hardware."]]}},
  {t: "Elige la técnica de E/S", m: 10, h: `<p>Para disco y red hay tres técnicas: <b>emulación completa</b> (QEMU imita una tarjeta real, lenta), <b>paravirtualizada virtio</b> (driver especial, buena) y <b>SR-IOV o PCI passthrough</b> (la VM usa un trozo de la tarjeta física, casi nativa, pero complica la migración). Elige para cada caso:</p>`,
   sort: {opts: ["Emulación", "virtio", "SR-IOV"], items: [
    ["Un vFirewall que necesita 20 Gbps dentro de la VM", 2, "Rendimiento casi nativo, como en NFV."],
    ["Un servidor web Linux normal que debe poder migrar en vivo", 1, "Buen rendimiento y se migra sin problema."],
    ["Un sistema operativo muy viejo que no tiene drivers virtio", 0, "Solo reconoce una tarjeta 'real', como la e1000 emulada."]]}}
 ],
 quiz: [
  ["FusionCompute es un hipervisor:", ["Tipo 1, basado en KVM", "Tipo 2, sobre Windows", "De contenedores", "Solo de emulación"], "Va directo sobre el hardware."],
  ["VirtualBox es un hipervisor:", ["Tipo 2", "Tipo 1", "Bare-metal", "De red"], "Corre sobre un sistema operativo normal."],
  ["¿Qué técnica de virtualización de CPU es la más usada hoy?", ["Asistida por hardware (Intel VT-x, AMD-V)", "Traducción binaria", "Paravirtualización", "Emulación completa"], "La CPU trae un modo especial para VMs."],
  ["¿Qué técnica exige modificar el sistema operativo invitado?", ["Paravirtualización", "Virtualización asistida por hardware", "Virtualización completa", "SR-IOV"], "El SO sabe que es virtual y usa hypercalls."],
  ["¿Qué pieza emula los dispositivos (disco, tarjeta de red) de cada VM en KVM?", ["QEMU", "VRM", "BIOS", "virtio-balloon"], "KVM ejecuta la CPU; QEMU emula los dispositivos."]
 ],
 prop: `<p>Tu VM de Colab, una VM de Huawei Cloud y una VM en FusionCompute comparten la misma base: <b>KVM + QEMU</b>, con CPU asistida por hardware y E/S paravirtualizada (virtio). Lo que aprendas en una te sirve para todas.</p>`},

{id: "2-2", b: 2, t: "Dimensiona tu clúster", min: "50 min", donde: "Google Colab",
 enc: `El NOC necesita 60 VMs y te piden decir cuántos hosts comprar. Vas a escribir las funciones de dimensionamiento en Python y descubrir qué recurso se acaba primero.`,
 brief: `<div class="types">
 <div class="type"><h3>CPUs lógicas</h3><p><code>sockets x núcleos x hilos</code></p></div>
 <div class="type"><h3>Ratio de vCPU</h3><p>Como la sobresuscripción de un ISP: 1:1 para bases de datos, NFV e IA; 2:1 a 4:1 para servidores generales.</p></div>
 <div class="type"><h3>RAM</h3><p>Casi no se sobresuscribe. Trucos: balloon, compartir páginas idénticas (KSM) y, como último recurso, swap.</p></div>
 <div class="type"><h3>HA</h3><p>Capacidad utilizable = <code>(n - f) / n</code>. Con n hosts y f caídas toleradas.</p></div></div>`,
 steps: [
  {t: "Abre tu laboratorio", m: 3, h: COLAB},
  {t: "¿Cuántas VMs caben en un host?", m: 12, h: `<p>Un host de 2 sockets, 16 núcleos por socket y 2 hilos, 512 GB de RAM (16 GB para el hipervisor), VMs de 4 vCPU y 16 GB, ratio 3:1:</p>`,
   code: `def cpus_logicas(sockets, nucleos, hilos):\n    return sockets * nucleos * hilos\n\ndef vms_por_cpu(cpus, ratio, vcpu_por_vm):\n    return cpus * ratio // vcpu_por_vm\n\ndef vms_por_ram(ram_host, ram_hipervisor, ram_vm):\n    return (ram_host - ram_hipervisor) // ram_vm\n\nc = cpus_logicas(2, 16, 2)\nprint("CPUs lógicas:", c)\nprint("VMs según CPU:", vms_por_cpu(c, 3, 4))\nprint("VMs según RAM:", vms_por_ram(512, 16, 16))`,
   after: `<p>Verás 64 CPUs lógicas, 48 VMs según CPU y <b>31 según RAM</b>. Caben 31: <b>manda el recurso que se acaba primero</b>, igual que el enlace más lento en un camino.</p>`},
  {t: "El precio de la alta disponibilidad", m: 8, h: `<p>Para que la HA funcione, los hosts que quedan deben poder recibir las VMs del que cae:</p>`,
   code: `def capacidad_util(n, f):\n    return (n - f) / n\n\nfor n in [2, 3, 4, 6, 8]:\n    print(n, "hosts:", f"{capacidad_util(n, 1):.1%} utilizable tolerando 1 caída")`,
   after: `<p>Con 2 hosts desperdicias la mitad; con 8, solo un octavo. Es la lógica N+1 de las fuentes de poder o las tarjetas de línea.</p>`},
  {t: "Rómpelo: más VMs de las que caben", m: 8, h: `<p>¿Y si alguien mete 40 VMs de 16 GB en ese host?</p>`,
   code: `vms = 40\npedida = vms * 16\ndisponible = 512 - 16\nprint("RAM pedida:", pedida, "GB   disponible:", disponible, "GB")\nprint("Sobresuscripción de RAM:", round(pedida / disponible, 2))`,
   after: `<p>Piden 640 GB y hay 496: un <b>29 % de más</b>. Mientras las VMs no usen toda su RAM, el hipervisor sobrevive con <b>balloon</b> y <b>KSM</b>. Cuando sí la usan, recurre al <b>swap</b> en disco y todo se vuelve lentísimo. Por eso la RAM se dimensiona con cuidado.</p>`},
  {t: "Diseña el clúster del NOC", m: 10, h: `<p>60 VMs como las anteriores, tolerando la caída de 1 host. Usa las funciones de arriba:</p>`,
   code: `import math\n\npor_host = min(vms_por_cpu(c, 3, 4), vms_por_ram(512, 16, 16))\nhosts = math.ceil(60 / por_host) + 1      # N + 1\nprint("VMs por host:", por_host, "->", hosts, "hosts con N+1")\nprint("Capacidad con 1 host caído:", (hosts - 1) * por_host, "VMs")`,
   after: `<p>31 VMs por host, <b>3 hosts</b> con N+1, y con uno caído aún caben 62 VMs. <b>Tu turno:</b> cambia a VMs de 8 GB. ¿Ahora qué recurso manda?</p>`}
 ],
 quiz: [
  ["2 sockets x 16 núcleos x 2 hilos. ¿CPUs lógicas?", ["64", "32", "16", "128"], "2 x 16 x 2."],
  ["64 CPUs lógicas, ratio 3:1, VMs de 4 vCPU. ¿Cuántas VMs según CPU?", ["48", "64", "16", "192"], "64 x 3 / 4."],
  ["Host de 512 GB, 16 GB para el hipervisor, VMs de 16 GB. ¿Cuántas VMs según RAM?", ["31", "32", "30", "16"], "(512 - 16) / 16."],
  ["Clúster de 4 hosts que tolera la caída de 1. ¿Capacidad utilizable?", ["75 %", "50 %", "25 %", "100 %"], "(4 - 1) / 4."],
  ["¿Qué ratio de vCPU se recomienda para bases de datos, NFV o IA?", ["1:1", "4:1", "8:1", "Cualquiera"], "Cargas sensibles al rendimiento no se sobresuscriben."]
 ],
 prop: `<p>Para dimensionar: calcula cuántas VMs caben por CPU y por RAM, quédate con el <b>mínimo</b>, divide las VMs entre eso y suma los hosts de reserva para la HA.</p>`},

{id: "2-3", b: 2, t: "La migración que nunca termina", min: "50 min", donde: "Google Colab y esta página",
 enc: `Hay que mover una VM encendida a otro host para darle mantenimiento, sin cortar el servicio. Vas a simular la migración en vivo ronda por ronda y ver por qué a veces nunca termina, y qué tiene que ver la red.`,
 brief: `<p><b>FusionCompute</b> tiene dos piezas: <b>VRM</b>, el cerebro que gestiona todo (como vCenter, o como un controlador SDN tipo iMaster NCE), y <b>CNA</b>, los hosts que ejecutan las VMs (como ESXi, o como los switches).</p>
 <p><b>Migración en vivo por pre-copia:</b> se copia toda la RAM por la red mientras la VM sigue escribiendo; luego se copian las páginas que se ensuciaron; y así ronda tras ronda hasta que queda muy poco y se hace una pausa de milisegundos.</p>
 <p class="tip">Con M = RAM de la VM, B = ancho de banda y D = velocidad a la que ensucia memoria: cada ronda se achica por r = D / B, y el total es T = (M / B) / (1 - r). Solo converge si D &lt; B.</p>`,
 steps: [
  {t: "Abre tu laboratorio", m: 3, h: COLAB},
  {t: "Simula la pre-copia", m: 12, h: `<p>Una VM de 16 GB, red de 10 Gbps (unos 1.25 GB/s), y la VM ensucia 0.25 GB/s:</p>`,
   code: `def migrar(M, B, D, umbral=0.1, max_rondas=30):\n    pendiente, total = M, 0.0\n    for ronda in range(1, max_rondas + 1):\n        t = pendiente / B\n        total += t\n        pendiente = D * t\n        print(f"Ronda {ronda}: {t:8.2f} s, quedan {pendiente:9.2f} GB sucios")\n        if pendiente <= umbral:\n            print(f"Converge: {total:.1f} s en total")\n            return\n    print("No converge: la VM ensucia memoria más rápido de lo que la red copia")\n\nmigrar(M=16, B=1.25, D=0.25)`,
   after: `<p>Cuatro rondas cada vez más cortas y <b>unos 16 segundos</b> en total. La VM nunca dejó de funcionar.</p>`},
  {t: "Rómpelo: red lenta", m: 8, h: `<p>Ahora una VM de 32 GB que ensucia 0.5 GB/s, por una red de 1 Gbps (0.125 GB/s):</p>`,
   code: `migrar(M=32, B=0.125, D=0.5, max_rondas=5)`,
   after: `<p>Cada ronda deja <b>más</b> memoria sucia que la anterior: la migración nunca termina. Por eso la red de migración necesita buen ancho de banda, y por eso en FusionCompute se separa en su propia VLAN o puertos.</p>`},
  {t: "Grafica el efecto del ancho de banda", m: 10, h: ``,
   code: `import matplotlib.pyplot as plt\n\nB = [x / 100 for x in range(30, 501)]          # de 0.30 a 5 GB/s\nT = [(16 / b) / (1 - 0.25 / b) for b in B]\n\nplt.plot(B, T)\nplt.xlabel("Ancho de banda de migración (GB/s)")\nplt.ylabel("Tiempo total (s)")\nplt.title("VM de 16 GB que ensucia 0.25 GB/s")\nplt.grid(True)\nplt.show()`,
   after: `<p>Cerca de 0.25 GB/s el tiempo se dispara hacia el infinito. Con más ancho de banda baja rápido al principio, y luego cada GB/s extra ayuda cada vez menos: rendimientos decrecientes, igual que con los enlaces en paralelo.</p>`},
  {t: "Funciones de FusionCompute", m: 8, h: `<p>Elige la función para cada situación:</p>`,
   sort: {opts: ["HA", "Migración en vivo", "DRS", "DPM", "Snapshot"], items: [
    ["Un host se apaga de golpe y sus VMs arrancan solas en otro host", 0, "Alta disponibilidad, como VRRP."],
    ["Mover una VM encendida para darle mantenimiento a su host", 1, "Como un switchover sin pérdida."],
    ["Mover VMs automáticamente para equilibrar la carga entre hosts", 2, "Planificación dinámica de recursos, como balancear en ECMP."],
    ["De noche hay poca carga y se apagan hosts para ahorrar energía", 3, "Gestión dinámica de energía."],
    ["Guardar el estado de la VM antes de una actualización para poder volver atrás", 4, "Como guardar la configuración antes de un cambio."]]}}
 ],
 quiz: [
  ["En FusionCompute, ¿qué componente gestiona hosts, VMs, red y almacenamiento?", ["VRM", "CNA", "BMC", "QEMU"], "VRM es el cerebro; CNA ejecuta."],
  ["¿Cuándo converge la migración en vivo por pre-copia?", ["Cuando la VM ensucia memoria más lento de lo que la red copia (D < B)", "Siempre", "Solo si la VM está apagada", "Cuando D > B"], "Si no, cada ronda deja más trabajo."],
  ["VM de 16 GB, red de 1.25 GB/s, ensucia 0.25 GB/s. ¿Tiempo aproximado?", ["16 s", "12.8 s", "64 s", "No converge"], "12.8 / (1 - 0.2)."],
  ["¿Qué función reparte automáticamente las VMs para equilibrar la carga?", ["DRS", "DPM", "HA", "Snapshot"], "Distributed Resource Scheduling."],
  ["La HA de FusionCompute se parece más a:", ["VRRP: otro equipo toma el rol si uno cae", "Un ACL", "NAT", "Una ruta estática"], "Recuperación automática ante la caída."]
 ],
 prop: `<p><b>Para migrar sin sorpresas:</b> red de migración dedicada y rápida (10 Gbps o más), migrar VMs que escriben mucho en horas tranquilas, y recordar que una VM con SR-IOV queda atada a su tarjeta física y se complica moverla.</p>`},

{id: "r2", b: 2, reto: true, t: "Reto del bloque 2: el clúster del NOC", min: "40 min", donde: "Colab como calculadora",
 enc: `El NOC compra hosts de <b>2 sockets x 20 núcleos x 2 hilos</b> y <b>768 GB de RAM</b> (el hipervisor reserva 32 GB). Necesita <b>60 VMs de 4 vCPU y 16 GB</b>, con <b>ratio de vCPU 2:1</b> y tolerando la caída de <b>1 host</b>. La red de migración es de <b>25 Gbps (unos 3.125 GB/s)</b>. Usa tus funciones de Colab. Necesitas 80 % para ganar los 30 puntos.`,
 quiz: [
  ["¿Cuántas CPUs lógicas tiene cada host?", ["80", "40", "160", "20"], "2 x 20 x 2."],
  ["¿Cuántas VMs caben por host según CPU?", ["40", "80", "20", "46"], "80 x 2 / 4."],
  ["¿Cuántas VMs caben por host según RAM?", ["46", "48", "47", "40"], "(768 - 32) / 16 = 46."],
  ["¿Cuántos hosts compras con N+1?", ["3", "2", "4", "5"], "Manda la CPU: 40 por host. 60 / 40 = 1.5, redondeado 2, más 1 de reserva."],
  ["Una VM de 16 GB que ensucia 0.5 GB/s migra por la red de 25 Gbps. ¿Tiempo aproximado?", ["Unos 6 s", "Unos 5 s", "Unos 32 s", "No converge"], "M/B = 5.12 s, r = 0.16, 5.12 / 0.84 = 6.1 s."],
  ["Si esa misma migración fuera por 1 Gbps (0.125 GB/s), ¿qué pasa?", ["No converge, porque D es mayor que B", "Tarda unos 2 minutos", "Tarda lo mismo", "La VM se apaga"], "0.5 GB/s ensuciados contra 0.125 GB/s copiados."],
  ["Una de las VMs es una base de datos crítica. ¿Qué ratio de vCPU le aplicas?", ["1:1", "2:1", "4:1", "8:1"], "Sin sobresuscribir."]
 ]},

// ---------------------------------------------------------------- BLOQUE 3
{id: "3-1", b: 3, t: "Tres formas de guardar un byte", min: "50 min", donde: "Google Colab",
 enc: `Tu jefe escribe: "Necesito guardar los discos de las VMs del NMS, la carpeta compartida con los diagramas y los backups diarios de configuración de 2000 equipos. ¿Dónde va cada uno?" Al terminar sabrás responderle.`,
 brief: `<p>Los tres guardan bytes. La diferencia es <b>cómo los pides</b>.</p><div class="types">
 <div class="type"><h3>Bloque</h3><p><code>"Dame el bloque 1532"</code></p><p>Como la capa 2: mueve tramas sin saber qué app hay encima. SCSI, iSCSI, Fibre Channel. Discos de VMs y bases de datos. Huawei: EVS (AWS: EBS).</p></div>
 <div class="type"><h3>Archivo</h3><p><code>"Dame /diagramas/core.vsdx"</code></p><p>Como un servidor TFTP con carpetas. NFS, CIFS/SMB. Carpetas compartidas (NAS). Huawei: SFS (AWS: EFS).</p></div>
 <div class="type"><h3>Objeto</h3><p><code>GET https://bucket/backups/R1.cfg</code></p><p>Como pedir una página web por URL. HTTP. Backups, logs, datasets para IA. Huawei: OBS (AWS: S3).</p></div></div>
 <p class="tip">La pista clave: ¿dónde vive el sistema de archivos? En bloque, lo pone tu servidor. En archivo, el NAS. En objeto no hay: solo claves.</p>`,
 steps: [
  {t: "Abre tu laboratorio", m: 3, h: COLAB},
  {t: "Mira los discos de tu VM", m: 10, h: `<p>Pega y ejecuta:</p>`, code: `!lsblk\n!df -hT`, out: "NAME  MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS\nvda   254:0    0   256G  0 disk /\nFilesystem     Type   Size  Used Avail Use% Mounted on\ntmpfs          tmpfs   16G   24K   16G   1% /dev/shm\n/dev/vda       ext4   252G  8.8G   60G  13% /",
   after: `<ul><li><code>lsblk</code> muestra los <b>discos crudos</b> (filas <code>disk</code>): almacenamiento de <b>bloque</b>, lo que vería un servidor con una LUN por iSCSI.</li><li><code>df -hT</code> muestra el <b>sistema de archivos</b> montado encima. Mira la columna <code>Type</code>.</li></ul>`},
  {t: "El byte que ocupa 4 KiB", m: 10, h: `<p>Crea un archivo de una letra y míralo por dentro:</p>`, code: `!echo -n "A" > uno.txt\n!stat uno.txt\n!du -h uno.txt`, out: "  File: uno.txt\n  Size: 1         \tBlocks: 8          IO Block: 4096   regular file\nDevice: 254,0\tInode: 712734      Links: 1\nAccess: (0644/-rw-r--r--)  Uid: (    0/    root)   Gid: (    0/    root)\n4.0K\tuno.txt",
   after: `<p><code>Size: 1</code> pero <code>Blocks: 8</code> de 512 bytes: ocupa <b>4096 bytes</b>. Un archivo siempre ocupa bloques enteros, como la trama Ethernet mínima de 64 bytes. Ahora 1000 archivos de 1 byte:</p>`,
   code2: `!mkdir -p mil && for i in $(seq 1 1000); do echo -n A > mil/$i.txt; done\n!du -sh mil`, out2: "4.0M\tmil",
   after2: `<p>1000 bytes de datos ocupando unos <b>4 MB</b>. Por eso no se guardan millones de archivos diminutos.</p>`},
  {t: "Visita un almacén de objetos real", m: 15, h: `<p>La NOAA publica datos abiertos en un bucket de Amazon S3 (el equivalente de OBS). Le hablamos por HTTP. Esta celda es Python:</p>`,
   code: `import requests, xml.etree.ElementTree as ET\n\nurl = "${S3}?list-type=2&max-keys=5&delimiter=/"\nns = {"s3": "http://s3.amazonaws.com/doc/2006-03-01/"}\nraiz = ET.fromstring(requests.get(url).content)\n\nfor obj in raiz.findall("s3:Contents", ns):\n    print(obj.find("s3:Key", ns).text, "-", obj.find("s3:Size", ns).text, "bytes")\nfor p in raiz.findall("s3:CommonPrefixes", ns):\n    print("prefijo:", p.find("s3:Prefix", ns).text)`, net: true, out: "ghcnd-countries.txt - 3659 bytes\nghcnd-inventory.txt - 36417418 bytes\nghcnd-states.txt - 1086 bytes\nprefijo: csv.gz/\nprefijo: csv/",
   after: `<p>Hay objetos y "carpetas" como <code>csv/</code>, pero <b>en un bucket no hay carpetas</b>: son prefijos de claves largas. Ahora pide los metadatos y luego descarga y saca el MD5:</p>`,
   code2: `!curl -sI ${S3}ghcnd-countries.txt\n!curl -s ${S3}ghcnd-countries.txt -o paises.txt\n!md5sum paises.txt\n!head -5 paises.txt`, out2: "HTTP/1.1 200 OK\nServer: AmazonS3\nLast-Modified: Fri, 03 Feb 2023 22:32:30 GMT\nETag: \"f1243f811af1949b11f1bce625b961b1\"\nAccept-Ranges: bytes\nContent-Length: 3659\nContent-Type: text/plain\n\nf1243f811af1949b11f1bce625b961b1  paises.txt\nAC Antigua and Barbuda\nAE United Arab Emirates\nAF Afghanistan\nAG Algeria\nAJ Azerbaijan",
   after2: `<p>El <code>ETag</code> y el MD5 son <b>iguales</b> (<code>f1243f81...</code>), como al verificar un firmware. Cada objeto es <b>clave + datos + metadatos</b>.</p>`},
  {t: "Rómpelo a propósito", m: 5, h: `<p>Tu copia está en un disco de bloques: ahí sí puedes cambiar un byte en medio del archivo.</p>`, code: `!printf 'Z' | dd of=paises.txt bs=1 seek=0 conv=notrunc\n!head -2 paises.txt\n!md5sum paises.txt`, out: "1+0 records in\n1+0 records out\n1 byte copied\nZC Antigua and Barbuda\nAE United Arab Emirates\n591348af055eb634d2e3cd4ebc22bc18  paises.txt",
   after: `<p>El primer país ahora empieza con <code>ZC</code> y el MD5 <b>ya no coincide</b>: la corrupción queda al descubierto. En S3 u OBS no puedes cambiar un byte en su sitio: hay que subir el objeto completo. Bloque para datos que cambian a cada rato; objeto para datos que se escriben una vez.</p>`}
 ],
 quiz: [
  ["Un servidor ve un disco crudo remoto conectado por iSCSI. ¿Qué tipo de almacenamiento es?", ["Bloque", "Archivo", "Objeto", "Caché"], "iSCSI y FC transportan comandos de bloque: es una SAN."],
  ["¿Qué par de protocolos usa típicamente un NAS?", ["NFS y CIFS/SMB", "iSCSI y FC", "HTTP y HTTPS", "SNMP y NETCONF"], "El NAS comparte archivos; el sistema de archivos vive en el NAS."],
  ["Millones de capturas pcap que se escriben una vez y se leen por HTTP. ¿Servicio de Huawei Cloud?", ["OBS", "EVS", "SFS", "ECS"], "OBS es objetos. EVS bloque, SFS archivo, ECS cómputo."],
  ["Con bloques de 4 KiB, ¿cuánto ocupa en disco un archivo de 5000 bytes?", ["8 KiB", "4 KiB", "5000 bytes", "16 KiB"], "2 bloques de 4096 bytes."],
  ["¿Cuál es FALSA sobre el almacenamiento de objetos?", ["Los buckets tienen carpetas reales anidadas", "Cada objeto tiene clave, datos y metadatos", "Se accede con una API sobre HTTP", "Escala a miles de millones de objetos"], "Las carpetas son prefijos."]
 ],
 prop: `<ul><li><b>Discos de las VMs del NMS: bloque</b> (LUN en SAN, o EVS).</li><li><b>Carpeta de diagramas: archivo</b> (NAS con NFS/SMB, o SFS).</li><li><b>Backups de 2000 equipos: objeto</b> (OBS): se escriben una vez, son baratos y se verifican con el ETag.</li></ul>`},

{id: "3-2", b: 3, t: "Rompe un disco y sobrevive (RAID)", soon: true},
{id: "3-3", b: 3, t: "El viaje del disco hasta la VM", soon: true},
{id: "3-4", b: 3, t: "Almacenamiento de nube de verdad", soon: true}
];

// Tarjetas de repaso por bloque
const MAZOS = [
 {id: "b1", n: "Bloque 1 · Nube", c: [
  ["Las 5 características de la nube según NIST", "Autoservicio bajo demanda, acceso amplio por red, pool de recursos, elasticidad rápida y servicio medido."],
  ["IaaS: ¿qué gestionas tú?", "Sistema operativo, runtime, aplicación y datos."],
  ["PaaS: ¿qué gestionas tú?", "Solo la aplicación y los datos. Ejemplo: ModelArts."],
  ["SaaS: ejemplos", "WeLink, Gmail, Microsoft 365, Zoom."],
  ["Nube híbrida", "Pública y privada conectadas por VPN o enlace dedicado."],
  ["Fórmula de disponibilidad", "A = MTBF / (MTBF + MTTR)"],
  ["99.9 % al año, ¿cuánto puede caer?", "8.76 horas."],
  ["99.99 % al año, ¿cuánto puede caer?", "Unos 52.6 minutos."],
  ["Equipos en serie", "Se multiplican. El conjunto es peor que el peor equipo."],
  ["Equipos en paralelo", "1 - (1 - A1)(1 - A2)... Solo cae si fallan todos."]]},
 {id: "b2", n: "Bloque 2 · Cómputo", c: [
  ["Hipervisor tipo 1 vs tipo 2", "Tipo 1 sobre el hardware (FusionCompute, ESXi, KVM, Hyper-V). Tipo 2 sobre un SO (VirtualBox)."],
  ["¿En qué se basa FusionCompute?", "En KVM. Tipo 1."],
  ["KVM y QEMU", "KVM ejecuta la CPU de las VMs; QEMU emula sus dispositivos."],
  ["VRM y CNA", "VRM gestiona todo (como vCenter). CNA ejecuta las VMs (como ESXi)."],
  ["CPUs lógicas", "sockets x núcleos x hilos."],
  ["Ratio de vCPU para BD, NFV o IA", "1:1."],
  ["Balloon y KSM", "Balloon presta la RAM que la VM no usa. KSM guarda una vez las páginas idénticas."],
  ["Capacidad utilizable con HA", "(n - f) / n."],
  ["¿Cuándo converge la migración en vivo?", "Solo si D < B. T = (M / B) / (1 - D / B)."],
  ["SR-IOV", "La VM usa un trozo de la tarjeta física. Casi nativo, complica la migración."],
  ["DRS y DPM", "DRS equilibra carga moviendo VMs. DPM apaga hosts ociosos."]]},
 {id: "b3", n: "Bloque 3 · Almacenamiento", c: [
  ["Bloque: protocolos y uso", "SCSI, iSCSI, Fibre Channel, NVMe. Discos de VMs y bases de datos (SAN)."],
  ["Archivo: protocolos y uso", "NFS y CIFS/SMB. Carpetas compartidas (NAS)."],
  ["Objeto: qué tiene cada objeto", "Clave + datos + metadatos en un bucket plano, por HTTP."],
  ["Huawei Cloud: EVS, SFS y OBS", "EVS bloque, SFS archivo, OBS objeto. En AWS: EBS, EFS, S3."],
  ["¿Dónde vive el sistema de archivos?", "SAN: en tu servidor. NAS: en el NAS. Objeto: no hay."],
  ["Archivo de 1 byte con bloques de 4 KiB", "Ocupa 4 KiB."],
  ["ETag de un objeto subido de una vez", "El MD5 del contenido."],
  ["¿Se puede cambiar un byte de un objeto en su sitio?", "No. Se sube entero de nuevo."]]}
];
