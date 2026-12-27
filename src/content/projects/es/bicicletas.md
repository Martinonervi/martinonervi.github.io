---
title: "Alquiler de bicicletas distribuido"
short: "bicicletas"
code: "#03"
area: dist
alsoArea: conc
stars: 2
when: "1C 2026"
order: 26.05
course: "Programación Concurrente"
summary: "Sistema de alquiler de bicicletas en Rust con el modelo de actores, elección de líder y commit de dos fases, que sigue funcionando aunque se caiga el líder o una estación se quede sin red."
wins: ["Sigue alquilando aunque se caiga el líder", "Una bici nunca queda para dos personas", "Alquila sin red y sincroniza al volver"]
problem: "Un sistema de alquiler de bicicletas para una ciudad, con estaciones repartidas en distintos puntos. Hay que poder alquilar y devolver aunque una estación se quede sin conexión, cobrar según el tiempo de uso y mandar la menor cantidad de mensajes posible."
solution: "Modelo de actores en Rust con Actix sobre Tokio, sin servidor central: las estaciones eligen un líder con Bully, el alquiler se confirma con commit de dos fases entre el anclaje de la bici y pagos, y cada estación puede operar sin red y sincronizar después."
stack: ["Rust", "Actix", "Tokio", "TCP", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Arquitectura

Tres tipos de procesos que se hablan por TCP con mensajes JSON:

- **App:** el usuario consulta disponibilidad, alquila y devuelve. Se conecta a la estación más cercana y, si no responde, prueba con la siguiente.
- **Estaciones:** cada una tiene sus slots (los anclajes donde se engancha cada bici) y una de ellas es **líder**, que mantiene el estado global (bicis y alquileres activos de todas).
- **Pagos:** simula al banco, con una pre-autorización al alquilar y un cobro según el tiempo de uso al devolver.

La consigna pedía mandar pocos mensajes, así que nadie le habla a toda la red porque sí: la app habla con una sola estación, y las estaciones consultan solo al líder. Al principio habíamos pensado en un servidor central, pero lo cambiamos por un líder elegido porque, si el servidor se caía, se caía todo.

<figure class="diagram">
<a href="/proyectos/bicicletas/sistema.svg"><img src="/proyectos/bicicletas/sistema.svg" alt="La app habla por TCP con la estación más cercana; las estaciones se conectan con la líder, y todas las estaciones hablan con pagos" width="700" height="370" loading="lazy"></a>
<figcaption>El sistema completo: la app habla con una estación, las estaciones se coordinan a través de la líder y todas hablan con pagos. Todo por TCP.</figcaption>
</figure>

## Adentro de una estación

Cada estación es un conjunto de actores async: uno por cada app conectada, uno por slot, un **coordinador** que serializa los pedidos y orquesta el 2PC, un actor de red que maneja las conexiones salientes y una tarea que lee stdin, donde se simulan los sensores y los cortes de red.

<figure class="diagram">
<a href="/proyectos/bicicletas/estacion.svg"><img src="/proyectos/bicicletas/estacion.svg" alt="Actores de una estación: un ConexionActor por app, el StdinActor y un SlotActor por anclaje hablan con el CoordinadorActor por canales mpsc; el ActorRed habla por TCP con el líder y con pagos" width="760" height="360" loading="lazy"></a>
<figcaption>Adentro de una estación: todos los actores pasan por el coordinador, y el actor de red es el único que sale por TCP. Tocá para verlo en grande.</figcaption>
</figure>

## Herramientas de concurrencia distribuida

- **Commit de dos fases:** al alquilar, el coordinador le pide *prepare* al slot y a pagos al mismo tiempo, y solo hace *commit* si los dos responden que están listos. Si uno falla o no contesta en 10 segundos, deshace lo que ya estaba reservado: el slot vuelve a quedar disponible y la pre-autorización se cancela.
- **Elección de líder (Bully):** el líder manda un heartbeat cada 2 segundos. Si una estación pasa 5 segundos sin recibirlo, inicia una elección: gana la de mayor ID que siga viva, que reconstruye el estado global.

## Casos que resuelve

- **Líder caído por un rato:** la estación responde con su caché y los alquileres siguen funcionando.
- **Estación sin red:** alquila igual sin pre-autorización y guarda los cobros en una cola. Cuando vuelve la conexión, le manda al líder una foto de su estado y envía los cobros pendientes.
- **Estación que se reinicia:** guarda en disco sus alquileres y sus slots, así que al volver acepta la devolución de una bici alquilada antes de caerse.
- **Devolución en otra estación:** se consulta al líder quién tenía la bici y se cierra el alquiler en la estación de origen.
- **Bici nunca devuelta:** el líder revisa los alquileres activos y, si uno pasa la hora, cobra una penalidad.

## Tests

Son 44 tests automatizados. La mayoría levanta estaciones y el proceso de pagos de verdad, conectados por TCP, y prueba lo que puede salir mal: dos personas que piden la misma bici a la vez, dos devoluciones en el mismo slot, un líder que se cae con un alquiler activo o una estación que vuelve a estar en línea.
