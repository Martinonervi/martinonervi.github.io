---
title: "Multiplayer Need for Speed"
short: "need for speed"
code: "#07"
area: sw
stars: 2
when: "2C 2025"
order: 25.2
course: "Programming Workshop"
summary: "A client-server multiplayer racing game in C++."
wins: ["Networked multiplayer", "NPCs and two tracks", "Post-race stats"]
problem: "A multiplayer racing game where several clients race at the same time."
solution: "A client-server architecture in C++, with threads, queues and sockets."
mine: "The server logic: races, tracks, NPCs and stats."
stack: ["C++", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## Architecture

An authoritative server keeps each race state and clients send their commands over sockets. Each connection has its own threads and queues.

## My part

The server logic: races, the two tracks with their spawn points, NPCs and end-of-race stats.
