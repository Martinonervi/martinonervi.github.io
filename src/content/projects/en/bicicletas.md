---
title: "Distributed bike rental"
short: "bicycles"
code: "#03"
area: dist
alsoArea: conc
stars: 2
when: "1C 2026"
order: 26.05
course: "Concurrent Programming"
summary: "A bike rental system in Rust using the actor model, leader election and two-phase commit, which keeps working when the leader crashes or a station loses its network."
wins: ["Keeps renting even if the leader goes down", "A bike never goes to two people", "Rents offline and syncs on reconnect"]
problem: "A bike rental system for a city, with stations spread across different spots. Renting and returning has to work even if a station loses its connection, users are charged for the time they ride, and the system should send as few messages as possible."
solution: "The actor model in Rust with Actix on Tokio, with no central server: stations elect a leader with Bully, rentals are confirmed with two-phase commit between the bike's dock and payments, and each station can work offline and sync later."
stack: ["Rust", "Actix", "Tokio", "TCP", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Architecture

Three kinds of processes that talk over TCP with JSON messages:

- **App:** the user checks availability, rents and returns. It connects to the nearest station and, if that one doesn't answer, tries the next.
- **Stations:** each one has its slots (the docks where each bike locks in), and one of them is the **leader**, which keeps the global state (bikes and active rentals across all stations).
- **Payments:** simulates the bank, with a pre-authorization on rental and a charge based on riding time on return.

The assignment asked for few messages, so nobody talks to the whole network without a reason: the app talks to a single station, and stations only query the leader. We first considered a central server, but replaced it with an elected leader because, if that server went down, everything went down with it.

<figure class="diagram">
<a href="/proyectos/bicicletas/sistema-en.svg"><img src="/proyectos/bicicletas/sistema-en.svg" alt="The app talks TCP to the nearest station; stations connect to the leader, and every station talks to payments" width="700" height="370" loading="lazy"></a>
<figcaption>The whole system: the app talks to one station, stations coordinate through the leader, and all of them talk to payments. Everything over TCP.</figcaption>
</figure>

## Inside a station

Each station is a set of async actors: one per connected app, one per slot, a **coordinator** that serializes requests and runs the 2PC, a network actor that handles outgoing connections, and a task that reads stdin, where sensors and network outages are simulated.

<figure class="diagram">
<a href="/proyectos/bicicletas/estacion.svg"><img src="/proyectos/bicicletas/estacion.svg" alt="Actors of a station: one ConexionActor per app, the StdinActor and one SlotActor per dock talk to the CoordinadorActor over mpsc channels; the ActorRed talks TCP to the leader and to payments" width="760" height="360" loading="lazy"></a>
<figcaption>Inside a station: every actor goes through the coordinator, and the network actor is the only one that leaves over TCP. Tap to see it full size.</figcaption>
</figure>

## Distributed concurrency tools

- **Two-phase commit:** on rental, the coordinator sends *prepare* to the slot and to payments at the same time, and only commits if both say they're ready. If one fails or doesn't answer within 10 seconds, it undoes whatever was already reserved: the slot becomes available again and the pre-authorization is cancelled.
- **Leader election (Bully):** the leader sends a heartbeat every 2 seconds. If a station goes 5 seconds without one, it starts an election: the highest-ID station still alive wins and rebuilds the global state.

## Cases it handles

- **Leader briefly down:** the station answers from its cache and rentals keep working.
- **Station offline:** it still rents without pre-authorization and queues the charges. When the connection comes back, it sends the leader a snapshot of its state and flushes the pending charges.
- **Station restarts:** it keeps its rentals and slots on disk, so once it is back it accepts the return of a bike rented before it went down.
- **Return at another station:** it asks the leader who had the bike and closes the rental at the origin station.
- **Bike never returned:** the leader checks active rentals and charges a penalty when one goes over an hour.

## Tests

There are 44 automated tests. Most of them start real stations and the payments service, connected over TCP, and try what can go wrong: two people asking for the same bike at once, two returns to the same slot, a leader going down with an active rental, or a station coming back online.
