---
title: "Pipeline distribuido tolerante a fallas"
short: "tp-distribuidos"
code: "#01"
area: dist
stars: 3
when: "2C 2026"
order: 26.2
course: "Sistemas Distribuidos I"
summary: "Sistema en Go que procesa gigabytes de artículos de Wikipedia en etapas replicadas sobre RabbitMQ y sobrevive a que se caiga cualquiera de sus nodos de procesamiento."
wins: ["Sobrevive 37 caídas por corrida", "Cero resultados perdidos o duplicados", "41 % más rápido con 2 GB"]
problem: "Responder cinco consultas sobre datasets de Wikipedia para varios clientes a la vez, escalando con réplicas y sin perder datos si un nodo se cae."
solution: "Etapas replicadas sobre RabbitMQ, con WAL y snapshots, receptores idempotentes y monitores que eligen líder y reviven nodos."
mine: "Participé en todo el sistema; me enfoqué en el middleware, el worker base, las etapas Filter y Join, el WAL con snapshots, el chaos monkey y las pruebas automáticas de punta a punta."
stack: ["Go", "RabbitMQ", "Docker", "Python"]
repo: "https://github.com/Martinonervi/tp-distribuidos"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## El problema

Varios clientes en simultáneo envían su dataset de artículos de Wikipedia (inglés y francés, en Parquet) y el sistema tiene que responder cinco consultas sobre cada uno: filtros por fecha e idioma, biografías con su imagen descargada de la API de Wikimedia, palabras compartidas entre idiomas, top 20 de palabras y artículos por encima del promedio.

Los requisitos no funcionales eran la parte difícil:

- **Escalar** agregando réplicas, tanto en cantidad de clientes como en volumen de datos.
- **Aislar** a cada cliente: sus datos nunca se mezclan con los de otro.
- **Tolerar la caída de cualquier nodo de procesamiento**: el resultado tiene que ser idéntico al de una corrida sin fallas, sin pérdidas ni duplicados.

## Arquitectura

Un gateway recibe los datos por TCP y los publica en un pipeline de ~10 etapas replicadas (filter, stopwords, join, accumulator, reducer, sorter…) que se comunican solo a través de un middleware sobre RabbitMQ. La clave de reparto cambia según lo que necesita cada etapa: por artículo, por `(cliente, palabra)` o por cliente. El fin de datos de cada cliente viaja por las mismas colas que los datos, sin un canal de control aparte.

## Cómo tolera las fallas

- **WAL + snapshots:** cada nodo con estado persiste lo que procesa antes de confirmar el mensaje y, al revivir, reconstruye su estado por el mismo camino de código que usa para procesar. Un `fsync` por lote en lugar de uno por mensaje.
- **Idempotencia:** cada receptor descarta los mensajes que ya procesó, con identificadores reconstruibles. Sin esto, el WAL no alcanza: el broker reentrega mensajes.
- **Lápidas:** los clientes cerrados quedan marcados para que un mensaje rezagado no les cree estado nuevo.
- **Monitores replicados** con elección de líder (bully) que detectan nodos caídos por healthcheck y los relanzan vía Docker.

## Resultados

Lo probamos con un *chaos monkey* que mata un nodo al azar cada 3 segundos, monitores incluidos:

- Las cinco consultas dieron **idénticas a la referencia** en todas las corridas, con hasta 37 caídas por corrida.
- Los nodos vuelven en **3 a 5 segundos**.
- Con 2 GB de datos, la versión final tarda **un 41 % menos** que la anterior sin tolerancia a fallas, gracias al control de prefetch y al armado de lotes por destino.
- Con caídas continuas, el tiempo sube como mucho un 36 %.

## Mi parte

Trabajamos los tres sobre todo el sistema. Yo me enfoqué en el diseño y la implementación del **middleware** sobre RabbitMQ y el **worker base** (recepción, conteo de fines de datos, cierre ordenado con SIGTERM), las etapas **Filter y Join**, el **WAL con snapshots**, y la infraestructura de pruebas: **chaos monkey**, comparación automática contra una referencia y pruebas de punta a punta con `make test`, además de la configuración de Docker Compose.
