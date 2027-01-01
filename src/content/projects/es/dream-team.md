---
title: "Dream Team"
short: "dream team"
code: "#10"
area: sw
stars: 1
when: "1C 2024"
order: 24.1
course: "Introducción al Desarrollo de Software"
summary: "App web para armar tu equipo de fútbol ideal y simular partidos contra otros, con una API en Flask y una base de datos PostgreSQL. Fue mi primer proyecto."
wins: ["App completa: pantallas, API y base de datos", "Equipos que se crean, editan y borran", "Partidos simulados, con historial"]
problem: "Hacer una aplicación web de punta a punta: que el usuario pueda armar equipos de fútbol con jugadores reales, guardarlos, modificarlos y hacerlos jugar entre ellos."
solution: "Una API en Flask que guarda jugadores, equipos y partidos en PostgreSQL, y cuatro pantallas en HTML, CSS y JavaScript que la consumen con fetch. El resultado de cada partido lo decide el servidor, según el puntaje de los equipos y algo de azar."
stack: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "JavaScript"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## Qué se puede hacer

- **Armar un equipo:** se elige un arquero, dos defensores, un mediocampista y un delantero entre 50 jugadores. La cancha se actualiza con la foto de cada uno a medida que los elegís.
- **Administrar los equipos:** ver los que están guardados, cambiarles jugadores o borrarlos.
- **Simular un partido:** se eligen dos equipos y la app devuelve el resultado, que queda en el historial.

## Cómo se decide un partido

Cada jugador tiene un puntaje, y el del equipo es el promedio de los cinco. Al jugar, cada equipo tiene seis chances de gol, y la probabilidad de convertirlas depende de su puntaje comparado con el del rival. El mejor equipo tiene ventaja, pero no siempre gana.

## Cómo está hecho

- **Backend:** una API en **Flask** con ocho endpoints, que usa los métodos HTTP según la acción: `GET` para consultar, `POST` para crear, `PUT` para editar y `DELETE` para borrar.
- **Base de datos:** tres tablas en **PostgreSQL** (jugadores, equipos y partidos), relacionadas con claves foráneas y manejadas desde Python con **SQLAlchemy**.
- **Frontend:** HTML, CSS y JavaScript, sin frameworks. Cada pantalla le pide los datos a la API y arma el contenido.
