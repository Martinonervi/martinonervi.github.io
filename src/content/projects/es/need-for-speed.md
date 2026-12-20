---
title: "Need for Speed multijugador"
short: "need for speed"
code: "#07"
area: sw
stars: 2
when: "2C 2025"
order: 25.2
course: "Taller de Programación"
summary: "Juego de carreras multijugador cliente-servidor en C++, con física en Box2D, render en SDL2 y lobby en Qt."
wins: ["Servidor autoritativo multijugador", "Física y colisiones con Box2D", "Lobby, mejoras y estadísticas post carrera"]
problem: "Un juego de carreras donde varios jugadores corren a la vez por la red, sin que ningún cliente pueda hacer trampa."
solution: "Un servidor autoritativo en C++ que simula toda la física y la lógica de la carrera, con un hilo por cliente y colas protegidas; los clientes solo mandan inputs y dibujan el estado que reciben."
mine: "Participé en todo el juego; me enfoqué en la lógica del servidor: carreras, recorridos, NPCs y estadísticas."
stack: ["C++17", "Box2D", "SDL2", "Qt", "YAML", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## Cómo se juega

Desde un lobby en Qt se crea una partida o se elige una existente, y cada jugador elige su auto. Antes de cada carrera hay una cuenta regresiva y, entre carreras, una fase para comprar mejoras. Se corre por checkpoints contra los otros jugadores y contra NPCs, en dos recorridos por la ciudad. Al terminar, una pantalla muestra las estadísticas de la partida.

## Servidor

Toda la lógica vive en el servidor, para que ningún cliente pueda hacer trampa:

- **Concurrencia:** un hilo acepta conexiones, cada cliente tiene un hilo que recibe y otro que envía, y un hilo principal corre el **game loop** a tasa constante. Se comunican solo por colas protegidas.
- **Mundo físico (`world`):** autos, edificios y checkpoints son cuerpos de **Box2D** que se cargan desde un mapa en YAML. Las colisiones se traducen a eventos de juego.
- **Lógica (`game_logic`):** el lobby, el progreso de la carrera por checkpoints, los inputs de cada jugador y los eventos de colisión. La física y los tiempos se ajustan desde un YAML de configuración, sin recompilar.

## Cliente

Usa la misma arquitectura de un hilo que envía y otro que recibe. Una cámara sigue al auto del jugador, **SDL2** dibuja el mundo con texturas reutilizadas y reproduce el audio, y **Qt** se encarga del lobby y de la pantalla de estadísticas.

## Protocolo

Es binario y propio: cada mensaje empieza con un *opcode* que indica su tipo, seguido del payload serializado byte a byte.
