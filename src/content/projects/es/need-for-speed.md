---
title: "Need for Speed multijugador"
short: "need for speed"
code: "#07"
area: sw
stars: 2
when: "2C 2025"
order: 25.2
course: "Taller de Programación"
summary: "Juego de carreras multijugador cliente-servidor en C++."
wins: ["Multijugador en red", "NPCs y dos recorridos", "Estadísticas post carrera"]
problem: "Un juego de carreras multijugador donde varios clientes corren al mismo tiempo."
solution: "Arquitectura cliente-servidor en C++, con threads, colas y sockets."
mine: "La lógica del servidor: carreras, recorridos, NPCs y estadísticas."
stack: ["C++", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## Arquitectura

Un servidor autoritativo mantiene el estado de cada carrera y los clientes envían sus comandos por sockets. Cada conexión tiene sus threads y colas.

## Mi parte

La lógica del servidor: carreras, los dos recorridos con sus puntos de spawn, los NPCs y las estadísticas al terminar.
