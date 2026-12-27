---
title: "FiuFlix: API y bot de Telegram"
short: "fiuflix"
code: "#02"
area: sw
stars: 2
when: "2C 2026"
order: 26.1
course: "Ingeniería de Software II"
summary: "Plataforma de recomendaciones de películas y series: una API REST y un bot de Telegram que entiende lenguaje natural, hechos en equipo con Scrum, BDD y TDD, y deployados con un pipeline de CI/CD."
wins: ["Más de 150 escenarios BDD y 550 tests", "CI/CD con deploy a Kubernetes", "Bot con lenguaje natural vía Gemini"]
problem: "Hacer una aplicación donde el usuario interactúa con un bot de Telegram, que le pasa los pedidos a una API. La API tiene la lógica de negocio: lo que vio cada usuario, sus calificaciones, lo que comparte con otros y las sugerencias de qué ver."
solution: "Una API en Sinatra con dominio en Ruby y PostgreSQL, y un bot que usa Gemini para detectar la intención del mensaje. Cada historia se escribió primero como escenarios Gherkin, y cada versión pasa por un pipeline que testea, empaqueta y deploya."
stack: ["Ruby", "Sinatra", "PostgreSQL", "Cucumber", "RSpec", "Docker", "Kubernetes", "Gemini"]
repos: [{ name: "API", url: "https://gitlab.com/martinonervi/ids2-nogoya-api" }, { name: "Bot", url: "https://gitlab.com/martinonervi/ids2-nogoya-bot" }]
team: ["Martino Nervi", "Lucas Conde Cardó", "Pedro Ciliberto", "Tomás Pérez D'Angelo"]
---

## Qué hace

FiuFlix es un sistema de recomendaciones que se conecta a una plataforma de streaming; en el TP, una Netflix simulada. La plataforma usa la API para:

- cargar por lotes su catálogo de películas, series y miniseries (con temporadas y episodios);
- avisar cada vez que un usuario mira algo, que queda en su historial;
- consultar reportes de likes y dislikes por título.

Los usuarios vinculan su cuenta desde Telegram con su mail, y desde ahí:

- califican del 1 al 5 lo que vieron: cuando llega el aviso, el bot se lo pide solo;
- consultan las novedades del catálogo;
- arman su **Mi Lista** y comparten contenido con otros usuarios;
- piden sugerencias de tres tipos:
  - *Para juntarme con alguien:* una película del género que más le gustó a la otra persona (el que tiene más calificaciones de 4 o 5).
  - *Salir de mi zona de confort:* películas del género que menos viste.
  - *Solo quiero distender:* la API consulta el clima de Buenos Aires (Open-Meteo). Si llueve sugiere dramas, y si no, los evita.

El bot no usa comandos fijos: le pasa el mensaje a Gemini, que identifica la intención y los datos, y después llama a la API.

## Cómo trabajamos

Fuimos un equipo de cuatro con una **Product Owner**, en iteraciones de **Scrum** con su planning, review y retro. Cada historia de usuario se acordaba con la PO como criterios de aceptación escritos en **Gherkin**, y esos escenarios eran a la vez la especificación y el test de aceptación.

Trabajamos con **trunk-based development**: los cuatro commiteábamos en pasos chicos sobre la misma rama, `main`. Eso es **integración continua** en la práctica: el código de todos se junta todo el tiempo, y en cada push el pipeline corre todos los tests, así que si algo se rompe se ve enseguida.

Al principio, en las primeras historias, hicimos **pair programming** para arrancar con la misma idea del diseño. También seguimos una **convención de commits**: el tipo de cambio, el número de historia y qué se hizo. La mayoría son pasos chicos, y cuando un escenario queda andando, el commit lleva su nombre. Por ejemplo:

- `feat-23.3: Sistema deberia fallar al compartir el nombre de un capitulo de una serie`
- `feat-23.3: CE4 - Si se intenta compartir un capítulo, se le informa a quien comparte…`

Así, la mayoría de los cambios se pueden rastrear hasta la historia que pidió la PO.

## Arquitectura hexagonal

La API y el bot siguen **ports & adapters**. El dominio está en el centro y no sabe nada de HTTP, PostgreSQL ni Telegram. Se comunica con el mundo a través de puertos, y la tecnología concreta son adaptadores que se enchufan desde afuera.

- **Lo que entra (driver):** las rutas de Sinatra en la API y los mensajes de Telegram en el bot. Le pasan el pedido a una **fachada** por área (`SistemaCatalogo`, `SistemaCalificaciones`…), que delega en el dominio.
- **Lo que sale (driven):** los **repositorios** sobre PostgreSQL, Gemini, el clima (Open-Meteo), OMDb para los datos de cada película, y hasta la fecha de hoy.
- **Inversión de dependencias:** los adaptadores se crean en un solo lugar (`app.rb`) y se inyectan por constructor. En los tests se enchufa una versión falsa, así un escenario puede fijar que hoy llueve, y el bot se prueba sin llamar a Gemini.

Adentro del hexágono hay un **domain model**: los objetos nacen válidos, tienen comportamiento y no son solo datos, y cada área tiene sus errores de negocio propios. Los **repositorios** reciben y devuelven objetos del dominio, nunca filas, y el esquema evoluciona con **migraciones** de Sequel que corren al arrancar la app. En el bot, la conversación es una máquina de estados (**patrón State**): disponible, registrándose o calificando.

## BDD y TDD

Cada escenario arrancaba en rojo en **Cucumber**. Después se escribían los steps, los tests unitarios de cada objeto de dominio con **RSpec** y recién ahí la implementación. Los commits siguen ese ritmo: varios pasos chicos hasta que el escenario pasa.

- **158 escenarios** en 21 features en la API.
- **Más de 550 tests unitarios** entre la API y el bot.
- Lo externo se reemplaza con dobles de prueba: **WebMock** simula las respuestas HTTP de Gemini, VCR graba las de Telegram, y hay fakes de la API y de la IA para los tests del bot.
- **Cobertura mínima del 75 %** y **Rubocop**: si no se cumplen, el pipeline falla.

## CI/CD

El ambiente de Kubernetes (los entornos de test y producción) lo configuramos en clase junto con la cátedra. Sobre esa base, la API y el bot tienen cada uno su pipeline en **GitLab CI**:

- **En cada push:** corren Cucumber, RSpec, la cobertura y Rubocop, y **gitleaks** revisa que no se haya subido ningún secreto.
- **En cada versión** (con versionado semántico): se arma la imagen **Docker**, se sube al registry de GitLab y se deploya al entorno de test en **Kubernetes**, con un smoke test que verifica que responde la versión correcta.
- **Producción:** el mismo deploy, con aprobación manual. Es **continuous delivery**: cada versión queda lista para salir, y el último paso lo decide una persona.

Las imágenes se construyen una sola vez: **la misma imagen** va a test y a producción, y lo único que cambia es la configuración de cada entorno (ConfigMap y Secret de Kubernetes). El deploy es **blue-green**, configurado en el cluster de la cátedra: la versión nueva se levanta al lado de la actual y después el tráfico pasa de una a la otra. Además, Kubernetes consulta `/version` periódicamente y reinicia la app si deja de responder.

La API llegó a **28 versiones** en el cuatrimestre.

## Stack

Ruby, Sinatra y Sequel sobre PostgreSQL para la API; Cucumber, RSpec, SimpleCov y Rubocop para la calidad; Docker, Kubernetes y GitLab CI para el deploy.
