---
title: "Distributed bike rental"
short: "bicycles"
code: "#03"
area: dist
stars: 2
when: "1C 2026"
order: 26.05
course: "Concurrent Programming"
summary: "A bike rental system in Rust using the actor model, leader election and two-phase commit, which keeps working when the leader crashes or a station loses its network."
wins: ["Leader election with Bully", "Payments with two-phase commit", "Works offline with Lamport clocks"]
problem: "Rent and return bikes across stations that have to agree without a central server, charge without losing or duplicating payments, and keep running when something goes down."
solution: "The actor model in Rust with tokio: stations elect a leader with Bully, rentals are confirmed with two-phase commit between the slot and payments, and each station can work offline and sync later."
mine: "I worked across the whole system; my focus was the station process (its actors and the communication between stations) and the documentation."
stack: ["Rust", "Tokio", "Actors", "TCP", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Architecture

Three kinds of processes that talk over TCP with JSON messages:

- **App:** the user checks availability, rents and returns. It always talks to the nearest station.
- **Stations:** each one has its physical slots, and one of them is the **leader**, which keeps the global state (bikes and active rentals across all stations).
- **Payments:** simulates the bank, with pre-authorizations on rental and charges on return.

## Inside a station

Each station is a set of async actors: one per connected app, one per slot, a **coordinator** that serializes requests and runs the 2PC, a network actor that handles outgoing connections, and another that reads sensor input (simulated through stdin).

## Distributed concurrency tools

- **Two-phase commit:** on rental, the coordinator sends *prepare* to the slot and to payments at the same time, and only commits if both say they're ready. Otherwise it reverts the pre-authorization.
- **Leader election (Bully):** stations send heartbeats to the leader. If it stops answering, the highest-ID station still alive wins the election and rebuilds the global state.

## Cases it handles

- **Leader briefly down:** the station answers from its cache and rentals keep working.
- **Station offline:** it still rents without pre-authorization, stamps the rental with a Lamport clock and syncs it when the connection comes back.
- **Return at another station:** it asks the leader who had the bike and closes the rental at the origin station.
- **Bike never returned:** the leader checks active rentals and charges a penalty after a threshold.
