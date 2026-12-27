---
title: "Need for Speed multijugador"
short: "need for speed"
code: "#07"
area: conc
stars: 2
when: "2C 2025"
order: 25.2
course: "Taller de Programación"
summary: "Juego de carreras multijugador cliente-servidor en C++, con física en Box2D, render en SDL2 y lobby en Qt."
wins: ["Varias partidas a la vez, de hasta 8 jugadores", "Toda la física en el servidor, a 60 Hz", "Protocolo binario propio, con tests"]
problem: "Hacer una versión 2D y multijugador del Need for Speed: varios jugadores corren a la vez por la red, y todos tienen que ver la misma carrera sin que ningún cliente decida el resultado."
solution: "Un servidor autoritativo en C++ que simula toda la física y la lógica de la carrera, con un hilo por partida, dos por cliente y colas protegidas; los clientes solo mandan inputs y dibujan el estado que reciben."
stack: ["C++17", "Box2D", "SDL2", "Qt", "YAML", "Sockets", "Threads"]
repo: "https://github.com/Martinonervi/TpFinalNeedForSpeed"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## La consigna

Es el trabajo final de Taller de Programación: hacer desde cero una versión 2D del Need for Speed para jugar en red. Pedía partidas de hasta 8 jugadores con varias carreras, choques con física real, mejoras para los autos, minimapa, sonido y trucos. Tenía que ser en C++, con sockets, un protocolo binario y los parámetros en archivos YAML.

## Cómo se juega

1. **Lobby:** cada jugador crea una partida o se une a una de la lista, y elige uno de siete autos.
2. **Mejoras:** antes de cada carrera se puede mejorar el auto: más motor, más vida, un escudo o más daño al chocar. Cada mejora suma segundos al tiempo final, así que hay que pensar si conviene.
3. **Carrera:** se ve la ciudad desde arriba, con la cámara siguiendo al auto. Hay que pasar por todos los checkpoints en orden: una flecha indica hacia dónde ir y el minimapa muestra el recorrido. En pantalla están la posición, la velocidad, la vida y el tiempo.
4. **Choques:** chocar contra un edificio o contra otro jugador frena el auto y le saca vida. Cuanto más rápido y más de frente, peor. Si la vida llega a cero, el auto explota y queda afuera de esa carrera.
5. **Final:** gana quien suma menos tiempo entre todas las carreras, contando las penalizaciones. Al terminar, cada jugador ve su puesto y su tiempo total.

También hay autos estacionados que estorban, puentes por los que se pasa por debajo y **trucos** de teclado (vida infinita, saltar al próximo checkpoint, ganar la carrera). Los trucos nos servían para probar el juego sin tener que correr cada carrera entera.

## Todo se puede configurar

La cantidad de jugadores, los tiempos, la velocidad y la vida de los autos, el daño de los choques, el efecto y el costo de cada mejora y los trucos salen de un archivo **YAML**. Así ajustamos el juego sin recompilar. El mapa también es un YAML, con los edificios, los autos estacionados y los recorridos: cada recorrido que se agrega es una carrera más en la partida.

## Servidor

Toda la lógica vive en el servidor: los clientes solo mandan qué teclas se apretaron y dibujan lo que reciben.

- **Concurrencia:** un hilo acepta conexiones, cada cliente tiene un hilo que recibe y otro que envía, y **cada partida corre su propio game loop** en un hilo aparte, a 60 Hz. Los clientes y las partidas se comunican por colas protegidas, así la carrera no se frena esperando a que un jugador mande o reciba algo. Si alguien se desconecta, su auto sale y los demás siguen corriendo; cuando la partida se vacía, su hilo se cierra.
- **Física:** cada partida tiene su propio mundo en **Box2D**, con los autos, los edificios y los checkpoints. Ahí se aplican el motor, el freno y el giro de cada auto, y también el agarre de las ruedas, para que doble en vez de patinar de costado. Cuando dos cosas chocan, la física solo avisa que pasó.
- **Reglas del juego:** reciben ese aviso y deciden qué significa. El daño de un choque depende de la velocidad del impacto y se multiplica si fue de frente. Un checkpoint cuenta solo si era el que seguía, para que nadie corte camino. Y va ganando el que pasó más checkpoints o, si hay empate, el que está más cerca del próximo.

## Cliente

Usa la misma arquitectura de un hilo que envía y otro que recibe. **SDL2** dibuja la ciudad, los autos y las explosiones, y reproduce la música y los sonidos. **Qt** se encarga del lobby y de la pantalla de estadísticas.

## Protocolo

Es binario y propio: cada mensaje empieza con un *opcode* que indica su tipo, seguido de los datos serializados byte a byte. Lo cubren 20 tests con GoogleTest, que mandan cada mensaje de una punta a la otra y verifican que llegue igual.

## Cómo trabajamos

Lo hicimos en unas siete semanas, con varias reuniones por semana. Avanzamos por funcionalidades completas, del servidor a la pantalla, para tener siempre una versión que se pudiera jugar. Usamos **Valgrind** para buscar pérdidas de memoria y **GDB** para depurar.

Lo más difícil fue la sincronización: que el servidor no se cayera sin importar en qué momento un jugador entraba, salía o cerraba la ventana.
