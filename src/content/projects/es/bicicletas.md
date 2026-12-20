---
title: "Alquiler de bicicletas distribuido"
short: "bicicletas"
code: "#03"
area: dist
stars: 2
when: "1C 2026"
order: 26.05
course: "Programación Concurrente"
summary: "Sistema de alquiler de bicicletas en Rust con el modelo de actores, elección de líder y commit de dos fases."
wins: ["Elección de líder con Bully", "Pagos con commit de dos fases", "Sin servidor central"]
problem: "Alquilar y devolver bicicletas entre estaciones que tienen que ponerse de acuerdo sin un servidor central."
solution: "Modelo de actores en Rust: las estaciones eligen líder con Bully y los pagos se confirman con commit de dos fases."
mine: "El proceso estación: sus actores, la comunicación entre estaciones y la documentación."
stack: ["Rust", "Actores", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Arquitectura

Tres tipos de procesos: la app, que habla solo con la estación más cercana; las estaciones, que sincronizan el estado global con una de ellas como líder; y el servicio de pagos.

## Herramientas de concurrencia distribuida

- **Elección de líder (Bully):** si la estación líder cae, las demás eligen una nueva.
- **Commit de dos fases:** el cobro de un alquiler se confirma entre la estación y pagos, o no se hace.
