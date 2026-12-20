---
title: "Multiplayer Need for Speed"
short: "need for speed"
code: "#07"
area: sw
stars: 2
when: "2C 2025"
order: 25.2
course: "Programming Workshop"
summary: "A client-server multiplayer racing game in C++, with Box2D physics, SDL2 rendering and a Qt lobby."
wins: ["Authoritative multiplayer server", "Physics and collisions with Box2D", "Lobby, upgrades and post-race stats"]
problem: "A racing game where several players race at the same time over the network, without any client being able to cheat."
solution: "An authoritative C++ server that simulates all of the physics and race logic, with a thread per client and protected queues; clients only send inputs and draw the state they receive."
mine: "I worked across the whole game; my focus was the server logic: races, tracks, NPCs and stats."
stack: ["C++17", "Box2D", "SDL2", "Qt", "YAML", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## How it plays

From a Qt lobby you create a game or join an existing one, and each player picks a car. Every race starts with a countdown, and between races there's a phase to buy upgrades. You race through checkpoints against the other players and against NPCs, on two tracks through the city. At the end, a screen shows the game's stats.

## Server

All the logic lives on the server, so no client can cheat:

- **Concurrency:** one thread accepts connections, each client gets a receiving thread and a sending thread, and a main thread runs the **game loop** at a constant rate. They only talk through protected queues.
- **Physics world (`world`):** cars, buildings and checkpoints are **Box2D** bodies loaded from a YAML map. Collisions are turned into game events.
- **Game logic (`game_logic`):** the lobby, race progress through checkpoints, each player's inputs and the collision events. Physics and timings are tuned from a YAML config file, without recompiling.

## Client

It uses the same sender/receiver thread pair. A camera follows the player's car, **SDL2** draws the world with reused textures and plays the audio, and **Qt** handles the lobby and the stats screen.

## Protocol

It's a custom binary protocol: each message starts with an *opcode* that says what it is, followed by a payload serialized byte by byte.
