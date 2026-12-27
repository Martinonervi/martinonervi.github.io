---
title: "FiuFlix: API and Telegram bot"
short: "fiuflix"
code: "#02"
area: sw
stars: 2
when: "2C 2026"
order: 26.1
course: "Software Engineering II"
summary: "A movie and series recommendation platform: a REST API and a Telegram bot that understands natural language, built as a team with Scrum, BDD and TDD, and shipped through a CI/CD pipeline."
wins: ["150+ BDD scenarios and 550 tests", "CI/CD with deploys to Kubernetes", "Natural-language bot via Gemini"]
problem: "Build an application where the user interacts with a Telegram bot, which passes the requests on to an API. The API holds the business logic: what each user watched, their ratings, what they share with others and the suggestions of what to watch."
solution: "A Sinatra API with a Ruby domain model on PostgreSQL, and a bot that uses Gemini to detect the intent of each message. Every story was first written as Gherkin scenarios, and every version goes through a pipeline that tests, packages and deploys it."
stack: ["Ruby", "Sinatra", "PostgreSQL", "Cucumber", "RSpec", "Docker", "Kubernetes", "Gemini"]
repos: [{ name: "API", url: "https://gitlab.com/martinonervi/ids2-nogoya-api" }, { name: "Bot", url: "https://gitlab.com/martinonervi/ids2-nogoya-bot" }]
team: ["Martino Nervi", "Lucas Conde Cardó", "Pedro Ciliberto", "Tomás Pérez D'Angelo"]
---

## What it does

FiuFlix is a recommendation system that plugs into a streaming platform; in this project, a simulated Netflix. The platform uses the API to:

- upload its catalog of movies, series and miniseries (with seasons and episodes) in batches;
- report every time a user watches something, which goes into their history;
- check like and dislike reports for each title.

Users link their account from Telegram with their email, and from there they can:

- rate what they watched from 1 to 5: when the report arrives, the bot asks them automatically;
- check what's new in the catalog;
- build their **My List** and share content with other users;
- ask for three kinds of suggestions:
  - *To watch with someone:* a movie from the genre the other person liked most (the one with the most 4- or 5-star ratings).
  - *Step out of my comfort zone:* movies from the genre you've watched least.
  - *Just want to unwind:* the API checks the weather in Buenos Aires (Open-Meteo). If it's raining it suggests dramas; if not, it avoids them.

The bot has no fixed commands: it hands the message to Gemini, which picks out the intent and the data, and then it calls the API.

## How we worked

We were a team of four with a **Product Owner**, working in **Scrum** iterations with planning, review and retro. Every user story was agreed with the PO as acceptance criteria written in **Gherkin**, and those scenarios were both the spec and the acceptance test.

We worked with **trunk-based development**: the four of us committed in small steps to the same branch, `main`. That is **continuous integration** in practice: everyone's code comes together all the time, and on every push the pipeline runs every test, so anything that breaks shows up right away.

At the start, on the first stories, we did **pair programming** to get everyone on the same page about the design. We also followed a **commit convention**: the type of change, the story number and what was done. Most commits are small steps, and when a scenario starts passing, the commit carries its name. For example (in Spanish, as we wrote them):

- `feat-23.3: Sistema deberia fallar al compartir el nombre de un capitulo de una serie`
- `feat-23.3: CE4 - Si se intenta compartir un capítulo, se le informa a quien comparte…`

That way, most changes can be traced back to the story the PO asked for.

## Hexagonal architecture

Both the API and the bot follow **ports & adapters**. The domain sits in the middle and knows nothing about HTTP, PostgreSQL or Telegram. It talks to the outside world through ports, and each concrete technology is an adapter plugged in from outside.

- **Driving side:** Sinatra routes in the API and Telegram messages in the bot. They hand the request to a **facade** per area (`SistemaCatalogo`, `SistemaCalificaciones`…), which delegates to the domain.
- **Driven side:** the **repositories** on PostgreSQL, Gemini, the weather (Open-Meteo), OMDb for each movie's data, and even today's date.
- **Dependency inversion:** adapters are created in one place (`app.rb`) and injected through constructors. Tests plug in a fake instead, so a scenario can pin down that it's raining today, and the bot is tested without calling Gemini.

Inside the hexagon there's a **domain model**: objects are born valid, carry behavior rather than just data, and each area has its own business errors. **Repositories** take and return domain objects, never rows, and the schema evolves through Sequel **migrations** that run when the app starts. In the bot, the conversation is a state machine (**State pattern**): available, signing up or rating.

## BDD and TDD

Every scenario started red in **Cucumber**. Then came the steps, unit tests for each domain object with **RSpec**, and only then the implementation. The commits follow that rhythm: several small steps until the scenario passes.

- **158 scenarios** across 21 features in the API.
- **Over 550 unit tests** across the API and the bot.
- External services are replaced with test doubles: **WebMock** fakes Gemini's HTTP responses, VCR records Telegram's, and there are fakes of the API and the AI for the bot's tests.
- **75% minimum coverage** and **Rubocop**: if either fails, so does the pipeline.

## CI/CD

The Kubernetes environment (test and production) was set up in class together with the course staff. On top of it, the API and the bot each have their own **GitLab CI** pipeline:

- **On every push:** Cucumber, RSpec, coverage and Rubocop run, and **gitleaks** checks that no secret was committed.
- **On every release** (semantic versioning): the **Docker** image is built, pushed to the GitLab registry and deployed to the test environment on **Kubernetes**, with a smoke test that checks the right version is answering.
- **Production:** the same deploy, with manual approval. That's **continuous delivery**: every release is ready to ship, and a person makes the final call.

Images are built once: **the same image** goes to test and to production, and the only thing that changes is each environment's configuration (Kubernetes ConfigMap and Secret). Deploys are **blue-green**, set up on the course's cluster: the new version starts alongside the current one, and then traffic switches from one to the other. Kubernetes also polls `/version` and restarts the app if it stops answering.

The API reached **28 releases** during the term.

## Stack

Ruby, Sinatra and Sequel on PostgreSQL for the API; Cucumber, RSpec, SimpleCov and Rubocop for quality; Docker, Kubernetes and GitLab CI for deployment.
