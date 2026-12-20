---
title: "FiuFlix: API y bot de Telegram"
short: "fiuflix"
code: "#02"
area: sw
stars: 2
when: "2C 2026"
order: 26.1
course: "Ingeniería de Software II"
summary: "Plataforma de recomendaciones de películas y series: una API REST y un bot de Telegram que entiende lenguaje natural, desarrollados con TDD estricto y BDD."
wins: ["TDD estricto, escenario por escenario", "Bot con lenguaje natural vía Gemini", "Deploy continuo con versionado semántico"]
problem: "Un catálogo de películas, series y miniseries donde los usuarios registran lo que ven, lo califican, arman su lista y piden sugerencias desde Telegram."
solution: "Una API en Sinatra con dominio en Ruby y PostgreSQL, y un bot que usa Gemini para detectar la intención del mensaje; todo guiado por escenarios Gherkin y tests escritos antes del código."
mine: "Participé en todo el sistema; en la API me enfoqué en las historias de calificación de contenido, Mi Lista (agregar y eliminar), el reporte de likes y dislikes y la carga del catálogo por lotes, cada una desde el escenario Gherkin hasta el Swagger. En el bot, el manejo de errores de la API y de la IA."
stack: ["Ruby", "Sinatra", "Sequel", "PostgreSQL", "Cucumber", "RSpec", "Gemini"]
repo: "https://gitlab.com/martinonervi/ids2-nogoya-api"
team: ["Martino Nervi", "Lucas Conde Cardó", "Pedro Ciliberto", "Tomás Pérez D'Angelo"]
---

## Qué hace

FiuFlix es un Netflix de juguete pensado alrededor de las recomendaciones. La plataforma carga su catálogo de películas, series y miniseries (con temporadas y episodios) por lotes. Los usuarios se registran desde Telegram y desde ahí:

- registran lo que vieron y lo califican del 1 al 5;
- consultan las novedades del catálogo;
- arman su **Mi Lista** y comparten contenido con otros usuarios;
- piden sugerencias: *para juntarme con alguien* (según los gustos del otro), *salir de mi zona de confort* o *solo quiero distender*.

El bot no usa comandos fijos: le pasa el mensaje a Gemini, que identifica la intención y los datos, y después llama a la API.

## Cómo se trabajó

Cada historia de usuario empezó como escenarios en Gherkin. Primero el escenario en rojo, después los steps, después los tests unitarios de cada objeto de dominio y recién ahí la implementación. Los commits siguen ese ritmo: uno por escenario o por comportamiento. Cada entrega subía de versión y se deployaba desde el pipeline de GitLab.

## Stack

Ruby, Sinatra y Sequel sobre PostgreSQL para la API; Cucumber, RSpec, SimpleCov y Rubocop para la calidad; Docker para los entornos.
