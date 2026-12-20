---
title: "Distributed bike rental"
short: "bicycles"
code: "#03"
area: dist
stars: 2
when: "1C 2026"
order: 26.05
course: "Concurrent Programming"
summary: "A bike rental system in Rust using the actor model, leader election and two-phase commit."
wins: ["Leader election with Bully", "Payments with two-phase commit", "No central server"]
problem: "Renting and returning bikes across stations that must agree without a central server."
solution: "Actor model in Rust: stations elect a leader with Bully and payments are confirmed with two-phase commit."
mine: "The station process: its actors, station-to-station communication and the documentation."
stack: ["Rust", "Actors", "2PC"]
repo: "https://github.com/Martinonervi/bicicletas-distribuidas"
team: ["Martino Nervi", "Francisco Serrano", "Ignacio Zanoni Mutti"]
---

## Architecture

Three kinds of processes: the app, which only talks to the nearest station; the stations, which keep the global state in sync with one of them as leader; and the payments service.

## Distributed concurrency tools

- **Leader election (Bully):** if the leader station goes down, the others elect a new one.
- **Two-phase commit:** a rental charge is committed between the station and payments, or not at all.
