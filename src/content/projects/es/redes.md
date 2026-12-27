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
wins: ["Archivos completos aunque se pierda el 10 % de los paquetes", "Go-Back-N, hasta el doble de rápido que Stop & Wait", "NAT que traduce en el switch, no en el controlador"]
problem: "Son dos trabajos separados, cada uno con su problema. TP1: UDP no garantiza nada, y hay que transferir archivos completos y en orden sobre un canal que pierde paquetes. TP2: varios hosts de una red privada tienen que salir a Internet compartiendo una sola IP pública, pero en una red SDN el switch no sabe hacer NAT por su cuenta."
solution: "En el TP1, un protocolo de aplicación propio sobre una capa de transferencia confiable con Stop & Wait y Go-Back-N y un servidor concurrente. En el TP2, un controlador POX que hace NAT/PAT con ARP dinámico, mantiene el estado de las conexiones e instala reglas OpenFlow para que el switch traduzca solo."
stack: ["Python", "UDP", "Mininet", "POX", "OpenFlow"]
repo: "https://github.com/Martinonervi/TA048-Redes-20261C-TPs"
team: ["Martino Nervi", "Lucca Margiotta", "Felipe Fialayre", "Ignacio Politti"]
---

## TP1: transferencia de archivos sobre UDP

Una aplicación cliente-servidor con dos operaciones, *upload* y *download*. La confiabilidad se resuelve en dos capas separadas:

- **Protocolo de transferencia de archivos:** indica la operación y el nombre del archivo, y lo parte en fragmentos. No sabe nada de pérdidas.
- **Transferencia confiable (RDT):** handshake, números de secuencia, ACKs, retransmisiones y cierre ordenado, con dos variantes elegibles por parámetro: **Stop & Wait** y **Go-Back-N** (hasta 10 paquetes en vuelo). El timeout no es fijo: se ajusta con el RTT medido, con la misma fórmula que usa TCP.

El servidor atiende a varios clientes en paralelo, con un hilo por transferencia. Para medirlo armamos una topología en Mininet y comparamos los dos protocolos con y sin pérdida en el enlace del cliente. Estos son los tiempos promedio de descarga:

| Archivo | Pérdida | Stop & Wait | Go-Back-N |
|---|---|---|---|
| 816 KB | 10 % | 2.7 s | **2.0 s** |
| 3.3 MB | 10 % | 6.3 s | **4.6 s** |
| 5.3 MB | 10 % | 10.7 s | **5.3 s** |
| 5.3 MB | 0 % | 1.4 s | 1.4 s |

Con pérdida, Go-Back-N ganó en todas las pruebas. Sin pérdida la ventaja desaparece, y en varias subidas Stop & Wait fue más rápido, porque no tiene el costo de manejar la ventana.

## TP2: NAT/PAT con SDN

La cátedra daba un switch OpenFlow controlado por POX que solo reescribía MACs entre una red privada (`192.168.1.0/24`) y una pública (`200.0.0.0/24`). Lo extendimos hasta que se comportara como un NAT saliente con traducción de puertos:

- **ARP dinámico:** el controlador responde por las dos interfaces del "router", aprende las MAC de los hosts y encola los paquetes cuyo destino todavía no conoce hasta recibir la respuesta ARP.
- **Traducción y estado:** cada conexión saliente `(protocolo, IP privada, puerto)` recibe un puerto público propio, de un pool separado para TCP y UDP, y queda en la tabla de NAT.
- **Reglas en el switch:** por cada conexión se instalan dos reglas OpenFlow, una de ida y otra de vuelta, que reescriben IP, puerto y MAC. Después de eso el tráfico ya no pasa por el controlador.
- **Liberación de puertos:** las reglas vencen tras 30 s sin tráfico. Cuando el switch avisa que se borraron, el controlador devuelve el puerto al pool.

La topología final tiene tres hosts privados y uno público, y se probó con `iperf` en TCP y UDP, mirando los paquetes en Wireshark y las reglas instaladas en el switch.
