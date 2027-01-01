---
title: "Dream Team"
short: "dream team"
code: "#10"
area: sw
stars: 1
when: "1C 2024"
order: 24.1
course: "Introduction to Software Development"
summary: "A web app to build your ideal football team and simulate matches against others, with a Flask API and a PostgreSQL database. It was my first project."
wins: ["Full app: screens, API and database", "Teams you can create, edit and delete", "Simulated matches, with a history"]
problem: "Build a web application end to end: users had to be able to put together football teams with real players, save them, change them and have them play each other."
solution: "A Flask API that stores players, teams and matches in PostgreSQL, and four screens in HTML, CSS and JavaScript that talk to it with fetch. The server decides the result of each match, based on the teams' ratings and some luck."
stack: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "JavaScript"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## What you can do

- **Build a team:** pick a goalkeeper, two defenders, a midfielder and a forward from 50 players. The pitch updates with each player's photo as you choose them.
- **Manage your teams:** see the saved ones, swap players or delete them.
- **Simulate a match:** choose two teams and the app returns the result, which is kept in the history.

## How a match is decided

Each player has a rating, and the team's rating is the average of its five players. In a match, each team gets six chances to score, and the probability of converting them depends on its rating compared with the opponent's. The better team has the edge, but it doesn't always win.

## How it's built

- **Backend:** a **Flask** API with eight endpoints that uses HTTP methods according to the action: `GET` to read, `POST` to create, `PUT` to edit and `DELETE` to delete.
- **Database:** three **PostgreSQL** tables (players, teams and matches), linked with foreign keys and handled from Python with **SQLAlchemy**.
- **Frontend:** HTML, CSS and JavaScript, with no frameworks. Each screen asks the API for its data and builds the content.
