---
title: "Juego de robots"
short: "robots"
code: "#09"
area: sw
stars: 1
when: "1C 2025"
order: 25.11
course: "Paradigmas de Programación"
summary: "Versión del clásico juego Robots en Java con JavaFX: un juego por turnos en el que escapás de robots que te persiguen por el tablero y los hacés chocar entre ellos."
wins: ["Robots y celdas resueltos con polimorfismo", "Reglas separadas de la pantalla (MVC)", "Tableros de hasta 30 × 50 celdas"]
problem: "Hacer el clásico Robots: cada vez que el jugador se mueve, todos los robots avanzan hacia él. No hay armas, así que la única forma de destruirlos es hacer que choquen o que pisen fuego. Tenía que haber distintos tipos de robots y de celdas, niveles cada vez más difíciles y una interfaz gráfica."
solution: "Un modelo orientado a objetos en Java, donde cada tipo de robot define cuánto avanza y cada tipo de celda sabe en qué se transforma. El juego los trata a todos por igual. La interfaz en JavaFX solo dibuja el estado, y un controlador convierte los clics en jugadas."
stack: ["Java", "JavaFX", "Maven"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## Cómo se juega

Arrancás en el centro del tablero, con robots y recursos repartidos al azar. Hacés clic hacia donde querés ir, avanzás una celda y es el turno de los robots.

- **Ganar:** pasás de nivel si juntás todos los recursos o si no queda ningún robot en pie.
- **Perder:** te alcanza un robot o pisás fuego.
- **Dos tipos de robots:** uno avanza una celda por turno y el otro, dos. A los rápidos no se les escapa corriendo: hay que hacerlos chocar.
- **Choques:** si dos robots terminan en la misma celda, se destruyen y la celda queda en llamas por el resto del nivel.

Para salir de un apuro hay dos **teletransportes**. El aleatorio no tiene límite, pero puede dejarte al lado de un robot. El seguro te lleva a donde elijas, con usos contados. También podés quedarte quieto y esperar a que los robots choquen solos.

En cada nivel aparecen dos robots más, hasta un máximo que depende del tamaño del tablero.

## Cómo está hecho

El código sigue el patrón **MVC**:

- **Modelo:** el tablero, el jugador, los robots, las celdas y las reglas. No conoce las pantallas.
- **Vista:** las pantallas en JavaFX. Dibuja el tablero y anima los personajes.
- **Controlador:** convierte cada clic o botón en una acción del juego.

## Polimorfismo en vez de condicionales

Era el tema central de la materia, y se ve en dos lugares:

- **Robots:** los dos tipos heredan de una clase `Robot`, que sabe cómo perseguir al jugador. Cada uno define solo cuántos pasos da, así que un robot nuevo, por ejemplo uno que avance tres celdas, no repite nada de esa lógica.
- **Celdas:** una celda puede estar vacía, tener un recurso o estar incendiada, y cada estado es una clase. Cuando algo pasa, la celda devuelve en qué se convierte. Por ejemplo, una con recurso pasa a vacía si lo juntan, y a incendiada si ahí chocan dos robots.

## Un turno por dentro

1. El jugador se mueve, se teletransporta o espera.
2. Si había un recurso en esa celda, lo junta.
3. Cada robot avanza hacia el jugador. Los que pisan fuego se destruyen.
4. Los robots que terminaron en la misma celda chocan, y esa celda se incendia.
5. El juego revisa si el jugador perdió o si pasó de nivel.
