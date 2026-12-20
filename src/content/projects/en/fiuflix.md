---
title: "FiuFlix: API and Telegram bot"
short: "fiuflix"
code: "#02"
area: sw
stars: 2
when: "2C 2026"
order: 26.1
course: "Software Engineering II"
summary: "A movie and series recommendation platform: a REST API and a Telegram bot that understands natural language, built with strict TDD and BDD."
wins: ["Strict TDD, scenario by scenario", "Natural-language bot via Gemini", "Continuous deployment with semantic versioning"]
problem: "A catalog of movies, series and miniseries where users log what they watch, rate it, build their list and ask for suggestions from Telegram."
solution: "A Sinatra API with a Ruby domain model on PostgreSQL, and a bot that uses Gemini to detect the intent of each message; all driven by Gherkin scenarios and tests written before the code."
mine: "I worked across the whole system; in the API my focus was the user stories for rating content, My List (adding and removing), the likes and dislikes report and batch catalog uploads, each one from the Gherkin scenario to the Swagger docs. In the bot, error handling for the API and the AI provider."
stack: ["Ruby", "Sinatra", "Sequel", "PostgreSQL", "Cucumber", "RSpec", "Gemini"]
repo: "https://gitlab.com/martinonervi/ids2-nogoya-api"
team: ["Martino Nervi", "Lucas Conde Cardó", "Pedro Ciliberto", "Tomás Pérez D'Angelo"]
---

## What it does

FiuFlix is a toy Netflix built around recommendations. The platform uploads its catalog of movies, series and miniseries (with seasons and episodes) in batches. Users sign up from Telegram and from there they can:

- log what they watched and rate it from 1 to 5;
- check what's new in the catalog;
- build their **My List** and share content with other users;
- ask for suggestions: *to watch with someone* (based on the other person's taste), *step out of my comfort zone* or *just want to unwind*.

The bot has no fixed commands: it hands the message to Gemini, which picks out the intent and the data, and then it calls the API.

## How we worked

Every user story started as Gherkin scenarios: the scenario failing first, then the steps, then unit tests for each domain object, and only then the implementation. The commits follow that rhythm, one per scenario or behavior. Every release bumped the version and was deployed from the GitLab pipeline.

## Stack

Ruby, Sinatra and Sequel on PostgreSQL for the API; Cucumber, RSpec, SimpleCov and Rubocop for quality; Docker for the environments.
