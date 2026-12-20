---
title: "Redes: transporte y SDN"
short: "redes"
code: "#04"
area: net
stars: 1
when: "1C 2026"
order: 26.04
course: "Redes (TA048)"
summary: "Dos trabajos de redes: transferencia confiable de archivos sobre UDP (Stop & Wait y Go-Back-N) y un NAT con traducción de puertos programado sobre SDN con POX y Mininet."
wins: ["Transferencia confiable sobre UDP", "Stop & Wait vs. Go-Back-N con 10 % de pérdida", "NAT/PAT con reglas OpenFlow"]
problem: "UDP no garantiza nada: hay que transferir archivos completos y en orden sobre un canal que pierde paquetes. Y en una red SDN, el switch no sabe hacer NAT: varios hosts privados tienen que salir a Internet compartiendo una sola IP pública."
solution: "En el TP1, un protocolo de aplicación propio sobre una capa de transferencia confiable con Stop & Wait y Go-Back-N y un servidor concurrente. En el TP2, un controlador POX que hace NAT/PAT con ARP dinámico, mantiene el estado de las conexiones e instala reglas OpenFlow para que el switch traduzca solo."
mine: "Participé en los dos TPs de punta a punta. En el TP1 me enfoqué en el cliente, el servidor y el protocolo de transferencia de archivos (paquetes, handshake y parsing de los ejecutables), con sus tests; en el TP2, en el controlador NAT/PAT junto con el resto del grupo."
stack: ["Python", "UDP", "Mininet", "POX", "OpenFlow"]
repo: ""
team: ["Martino Nervi", "Lucca Margiotta", "Felipe Fialayre", "Ignacio Politti"]
---

## TP1: transferencia de archivos sobre UDP

Una aplicación cliente-servidor con dos operaciones, *upload* y *download*. La confiabilidad se resuelve en dos capas separadas:

- **Protocolo de transferencia de archivos:** handshake inicial, paquetes de datos y fin de la transferencia.
- **Transferencia confiable (RDT):** números de secuencia, ACKs, timeouts y retransmisiones, con dos variantes elegibles por parámetro: **Stop & Wait** y **Go-Back-N** (ventana de varios paquetes en vuelo).

El servidor atiende a varios clientes en paralelo, con un hilo por transferencia. Para medirlo se armó una topología en Mininet con 10 % de pérdida en el enlace del cliente. Go-Back-N fue más rápido en la mayoría de los escenarios con pérdida, aunque con archivos chicos Stop & Wait dio tiempos parecidos.

## TP2: NAT/PAT con SDN

La cátedra daba un switch OpenFlow controlado por POX que solo reescribía MACs entre una red privada (`192.168.1.0/24`) y una pública (`200.0.0.0/24`). Lo extendimos hasta que se comportara como un NAT saliente con traducción de puertos:

- **ARP dinámico:** el controlador responde por las dos interfaces del "router", aprende las MAC de los hosts y encola los paquetes cuyo destino todavía no conoce hasta recibir la respuesta ARP.
- **Traducción y estado:** cada conexión saliente `(protocolo, IP privada, puerto)` recibe un puerto público propio, de un pool separado para TCP y UDP, y queda en la tabla de NAT.
- **Reglas en el switch:** por cada conexión se instalan dos reglas OpenFlow, una de ida y otra de vuelta, que reescriben IP, puerto y MAC. Después de eso el tráfico ya no pasa por el controlador.
- **Liberación de puertos:** las reglas vencen tras 30 s sin tráfico. Cuando el switch avisa que se borraron, el controlador devuelve el puerto al pool.

La topología final tiene tres hosts privados y uno público, y se probó con `ping`, `iperf` en TCP y UDP y Wireshark.
