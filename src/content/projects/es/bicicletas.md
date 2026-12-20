---
title: "Alquiler de bicicletas distribuido"
short: "bicicletas"
code: "#03"
area: dist
stars: 2
when: "1C 2026"
order: 26.05
course: "Programación Concurrente"
summary: "Sistema de alquiler de bicicletas en Rust con el modelo de actores, elección de líder y commit de dos fases, que sigue funcionando aunque se caiga el líder o una estación se quede sin red."
wins: ["Sigue alquilando aunque se caiga el líder", "Cobra sin perder ni duplicar pagos", "Alquila sin red y sincroniza al volver"]
problem: "Alquilar y devolver bicicletas entre estaciones que tienen que ponerse de acuerdo sin un servidor central, cobrar sin perder ni duplicar pagos y seguir andando cuando algo se cae."
solution: "Modelo de actores en Rust con Actix sobre Tokio: las estaciones eligen líder con Bully, el alquiler se confirma con commit de dos fases entre el anclaje de la bici y pagos, y cada estación puede operar offline y sincronizar después."
stack: ["Rust", "Actix", "Tokio", "TCP", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Arquitectura

Tres tipos de procesos que se hablan por TCP con mensajes JSON:

- **App:** el usuario consulta disponibilidad, alquila y devuelve. Siempre habla con la estación más cercana.
- **Estaciones:** cada una tiene sus slots (los anclajes donde se engancha cada bici) y una de ellas es **líder**, que mantiene el estado global (bicis y alquileres activos de todas).
- **Pagos:** simula al banco, con pre-autorizaciones al alquilar y cobros al devolver.

## Adentro de una estación

Cada estación es un conjunto de actores async: uno por cada app conectada, uno por slot, un **coordinador** que serializa los pedidos y orquesta el 2PC, un actor de red que maneja las conexiones salientes y una tarea que lee stdin, donde se simulan los sensores y los cortes de red.

<figure class="diagram">
<a href="/proyectos/bicicletas/estacion.svg"><img src="/proyectos/bicicletas/estacion.svg" alt="Actores de una estación: un ConexionActor por app, el StdinActor y un SlotActor por anclaje hablan con el CoordinadorActor por canales mpsc; el ActorRed habla por TCP con el líder y con pagos" width="760" height="360" loading="lazy"></a>
<figcaption>Adentro de una estación: todos los actores pasan por el coordinador, y el actor de red es el único que sale por TCP. Tocá para verlo en grande.</figcaption>
</figure>

## Herramientas de concurrencia distribuida

- **Commit de dos fases:** al alquilar, el coordinador le pide *prepare* al slot y a pagos al mismo tiempo, y solo hace *commit* si los dos responden que están listos. Si no, revierte la pre-autorización.
- **Elección de líder (Bully):** las estaciones mandan heartbeats al líder. Si deja de responder, la de mayor ID que siga viva gana la elección y reconstruye el estado global.

## Casos que resuelve

- **Líder caído por un rato:** la estación responde con su caché y los alquileres siguen funcionando.
- **Estación sin red:** alquila igual sin pre-autorización y guarda los cobros en una cola. Cuando vuelve la conexión, le manda al líder una foto de su estado y envía los cobros pendientes, así no se pierde ninguno.
- **Devolución en otra estación:** se consulta al líder quién tenía la bici y se cierra el alquiler en la estación de origen.
- **Bici nunca devuelta:** el líder revisa los alquileres activos y, pasado un umbral, cobra una penalidad.
