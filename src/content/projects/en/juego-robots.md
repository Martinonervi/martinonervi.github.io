---
title: "Robots game"
short: "robots"
code: "#09"
area: sw
stars: 1
when: "1C 2025"
order: 25.11
course: "Programming Paradigms"
summary: "A take on the classic game Robots in Java with JavaFX: a turn-based game where you escape from robots chasing you across the board and make them crash into each other."
wins: ["Robots and cells built on polymorphism", "Rules kept separate from the screen (MVC)", "Boards of up to 30 × 50 cells"]
problem: "Build the classic Robots: every time the player moves, all the robots move towards them. There are no weapons, so the only way to destroy the robots is to make them crash or step on fire. It needed different types of robots and cells, increasingly harder levels and a graphical interface."
solution: "An object-oriented model in Java, where each type of robot defines how far it moves and each type of cell knows what it turns into. The game treats them all the same way. The JavaFX interface only draws the state, and a controller turns clicks into moves."
stack: ["Java", "JavaFX", "Maven"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## How to play

You start in the center of the board, with robots and resources scattered at random. You click where you want to go, move one cell, and then it's the robots' turn.

- **Winning:** you clear the level by collecting every resource or when no robot is left standing.
- **Losing:** a robot catches you or you step on fire.
- **Two types of robots:** one moves one cell per turn, the other moves two. You can't outrun the fast ones: you have to make them crash.
- **Crashes:** if two robots end up in the same cell, they are destroyed and the cell stays on fire for the rest of the level.

To get out of trouble there are two **teleports**. The random one is unlimited, but it may drop you right next to a robot. The safe one takes you wherever you choose, with a limited number of uses. You can also stay put and wait for the robots to crash on their own.

Each level adds two more robots, up to a maximum that depends on the board size.

## How it's built

The code follows the **MVC** pattern:

- **Model:** the board, the player, the robots, the cells and the rules. It knows nothing about the screens.
- **View:** the JavaFX screens. It draws the board and animates the characters.
- **Controller:** turns each click or button into a game action.

## Polymorphism instead of conditionals

This was the core topic of the course, and it shows in two places:

- **Robots:** both types extend a `Robot` class, which knows how to chase the player. Each one only defines how many steps it takes, so a new robot, say one that moves three cells, doesn't repeat any of that logic.
- **Cells:** a cell can be empty, hold a resource or be on fire, and each state is a class. When something happens, the cell returns what it turns into. For example, one with a resource becomes empty if it's collected, and catches fire if two robots crash there.

## Inside a turn

1. The player moves, teleports or waits.
2. If there was a resource in that cell, they collect it.
3. Each robot moves towards the player. Those that step on fire are destroyed.
4. Robots that ended up in the same cell crash, and that cell catches fire.
5. The game checks whether the player lost or cleared the level.
