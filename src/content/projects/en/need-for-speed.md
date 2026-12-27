---
title: "Multiplayer Need for Speed"
short: "need for speed"
code: "#07"
area: conc
stars: 2
when: "2C 2025"
order: 25.2
course: "Programming Workshop"
summary: "A client-server multiplayer racing game in C++, with Box2D physics, SDL2 rendering and a Qt lobby."
wins: ["Several games at once, up to 8 players each", "All physics on the server, at 60 Hz", "Custom binary protocol, with tests"]
problem: "Build a 2D multiplayer version of Need for Speed: several players race at once over the network, and everyone has to see the same race without any client deciding the outcome."
solution: "An authoritative C++ server that simulates all of the physics and race logic, with one thread per game, two per client, and protected queues; clients only send inputs and draw the state they receive."
stack: ["C++17", "Box2D", "SDL2", "Qt", "YAML", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## The assignment

This is the final project of the programming workshop course: building from scratch a 2D version of Need for Speed to play over the network. It asked for matches of up to 8 players with several races, collisions with real physics, car upgrades, a minimap, sound and cheats. It had to be written in C++, with sockets, a binary protocol and the parameters in YAML files.

## How to play

1. **Lobby:** each player creates a match or joins one from the list, and picks one of seven cars.
2. **Upgrades:** before each race you can upgrade the car: more engine power, more health, a shield or more damage when crashing. Each upgrade adds seconds to the final time, so you have to decide whether it's worth it.
3. **Race:** you see the city from above, with the camera following your car. You have to go through every checkpoint in order: an arrow points the way and the minimap shows the route. The screen shows your position, speed, health and time.
4. **Crashes:** hitting a building or another player slows the car down and takes away health. The faster and the more head-on, the worse. If health reaches zero, the car explodes and is out of that race.
5. **Finish:** the winner is whoever adds up the least time across all the races, penalties included. At the end, each player sees their position and total time.

There are also parked cars in the way, bridges you drive under, and keyboard **cheats** (infinite health, jump to the next checkpoint, win the race). The cheats let us test the game without having to drive every race to the end.

## Everything is configurable

The number of players, the timings, the cars' speed and health, crash damage, the effect and cost of each upgrade, and the cheats all come from a **YAML** file. That let us tune the game without recompiling. The map is a YAML file too, with the buildings, the parked cars and the routes: each route added is one more race in the match.

## Server

All the logic lives on the server: clients only send which keys were pressed and draw what they receive.

- **Concurrency:** one thread accepts connections, each client has one thread that receives and one that sends, and **each match runs its own game loop** on a separate thread, at 60 Hz. Clients and matches communicate through protected queues, so the race never stalls waiting for a player to send or receive something. If someone disconnects, their car is removed and the others keep racing; when the match empties out, its thread shuts down.
- **Physics:** each match has its own **Box2D** world, with the cars, the buildings and the checkpoints. That's where each car's engine, brakes and steering are applied, along with tire grip, so it turns instead of sliding sideways. When two things collide, the physics only reports that it happened.
- **Game rules:** they take that report and decide what it means. Crash damage depends on the speed of the impact and is multiplied if it was head-on. A checkpoint only counts if it was the next one, so nobody can cut corners. And the leader is whoever has passed the most checkpoints or, if tied, whoever is closest to the next one.

## Client

It uses the same architecture of one sending thread and one receiving thread. **SDL2** draws the city, the cars and the explosions, and plays the music and sounds. **Qt** handles the lobby and the stats screen.

## Protocol

It's binary and our own: each message starts with an *opcode* that identifies its type, followed by the data serialized byte by byte. It's covered by 20 GoogleTest tests that send each message from one end to the other and check that it arrives unchanged.

## How we worked

We built it in about seven weeks, meeting several times a week. We worked on complete features, from the server to the screen, so we always had a version we could play. We used **Valgrind** to look for memory leaks and **GDB** for debugging.

The hardest part was synchronization: keeping the server up no matter when a player joined, left or closed the window.
