---
title: "GymPass"
short: "gympass"
code: "#06"
area: sw
stars: 1
when: "1C 2026"
order: 26.02
course: "Gestión del Desarrollo de Sistemas Informáticos"
summary: "App móvil que conecta empleados de empresas con una red de gimnasios: pases con QR, clases, planes corporativos y pagos por Mercado Pago."
wins: ["Pagos por Mercado Pago, de punta a punta", "164 puntos entregados en siete sprints", "Entrada con un QR de un solo uso"]
problem: "Conectar empleados de empresas con una red de gimnasios: que cada usuario entre a distintos gimnasios según su plan, que los gimnasios cobren por las visitas y que las empresas paguen por sus empleados."
solution: "Primero definimos el producto y armamos un backlog priorizado, y lo construimos en siete sprints con entregas semanales. El resultado es una app en React Native con Expo y Firebase, con una experiencia distinta para cada rol, y un servidor en Express desplegado en Railway que crea los pagos en Mercado Pago y confirma las suscripciones por webhook."
stack: ["React Native", "Expo", "Firebase", "Express", "Mercado Pago", "Jest"]
repo: "https://github.com/Martinonervi/gympass"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Francisco Serrano", "Juan Ignacio Moore", "Juan Pablo Pessat", "Jeanne Lefrais"]
---

La materia es de gestión: importaba tanto la app como el proceso para llegar a ella.

## Antes de programar

Dedicamos las primeras semanas a definir qué íbamos a construir y para quién:

- **Product Vision y límites:** qué es la app y qué no. Por ejemplo, decidimos que fuera solo mobile, sin chats privados ni venta de productos.
- **Personas:** perfiles de quienes la usarían, con sus necesidades. Pensar en un entrenador que trabaja en varios gimnasios nos llevó a que el plan más caro fuera el único que permite entrar a más de uno en el mismo día.
- **User Story Mapping:** el recorrido completo de cada rol (usuario, gimnasio y empresa), para ver qué era imprescindible.
- **Backlog:** más de 50 historias de usuario, con criterios de aceptación, prioridad y estimación en puntos.

También armamos los mockups de las pantallas, la WBS (el trabajo dividido en partes), el cronograma, la estimación de costos, el plan de comunicación y el registro de riesgos.

## Los sprints

Con el backlog listo, construimos la app en siete sprints. Esto es lo que planificamos y lo que completamos en cada uno:

| Sprint | Objetivo | Puntos planificados | Puntos hechos |
|---|---|---|---|
| 1 | Cuentas para los tres roles | 24 | 24 |
| 2 | Datos, fotos y clases de los gimnasios, y mapa | 27 | 27 |
| 3 | Búsqueda, reservas y reportes | 23 | 23 |
| 4 | Reserva de clases y entrada con QR | 27 | 27 |
| 5 | Estadísticas, congestión y pagos | 24 | 24 |
| 6 | Planes para empresas y sus empleados | 25 | 25 |
| 7 | Cambios de plan y finanzas del gimnasio | 11 | 14 |

El último lo planificamos más liviano a propósito, para tener margen si aparecían bugs o algo se atrasaba.

## Cómo trabajamos

Trabajamos con Scrum, en sprints de una semana. En la planning elegíamos las historias del backlog según su prioridad, y las estimábamos y repartíamos entre todos. Al final de cada sprint mostrábamos lo hecho en una demo y hacíamos una retrospectiva para ajustar el siguiente. Una historia estaba terminada cuando cumplía sus criterios de aceptación y otro del equipo la había revisado.

El registro de riesgos fue útil, porque varios se cumplieron:

- **Historias mal definidas:** en el sprint 3 tuvimos que rehacer trabajo. Desde ahí, ninguna historia entraba a un sprint sin criterios de aceptación validados por todos (*Definition of Ready*).
- **Tecnología que no conocíamos:** Firebase y los pagos nos trabaron. Lo resolvimos investigando antes de estimar (*spikes*) y con pair programming.

Usamos IA como asistente: para borradores de historias y mockups, y para escribir parte del código. Qué construir y cómo lo decidimos nosotros.

## Tres apps en una

- **Usuarios:** exploran gimnasios en un mapa o por cercanía, ven cuánta gente hay, reservan pases y clases, y entran mostrando un **QR** que sirve una sola vez y solo en ese gimnasio. También tienen historial y reseñas.
- **Dueños de gimnasios:** cargan su local con fotos, horarios y actividades, arman el calendario de clases, **escanean el QR** de cada usuario, gestionan reservas y ven estadísticas y una estimación de lo que van a cobrar.
- **Empleadores:** contratan un plan corporativo y dan de alta a sus empleados cargando un CSV o Excel con los mails.

## Planes y reparto

Hay tres planes (classic, platinum y black) que habilitan distintos gimnasios, pases y clases. Cada día que un usuario valida su pase, el gimnasio gana una fracción de su cuota. Los gimnasios se reparten hasta el 85 % y la app se queda con el resto.

## Congestión

Los usuarios votan qué tan lleno está un gimnasio. La app combina los votos de las últimas dos horas con un decaimiento exponencial (vida media de 90 minutos), para que los votos recientes pesen más.

## Pagos

Los pagos pasan por un servidor en Express, para que el celular nunca decida cuánto se cobra ni si el pago se hizo:

1. La app pide el pago con el token de Firebase del usuario. El servidor lo verifica, calcula el precio (individual o corporativo por cantidad de empleados) y crea la preferencia de Mercado Pago.
2. Cuando hay un pago, Mercado Pago avisa por **webhook**. El servidor no se fía del aviso: le consulta el pago a Mercado Pago y solo sigue si está aprobado.
3. Recién ahí activa el plan en Firestore, con su fecha de vencimiento.

## Qué usamos y por qué

- **React Native con Expo:** una sola base de código para Android e iOS. Durante el desarrollo la probábamos en el celular con Expo Go, sin tener que compilarla ni instalarla.
- **Firebase:** Firestore como base de datos y Auth para el login.
- **Express en Railway:** el servidor de pagos. Lo ideal era usar Cloud Functions y tener todo en Firebase, pero no están en el plan gratuito.
- **Cloudinary:** para guardar las fotos de los gimnasios, por el mismo motivo.
- **Jest:** más de 100 tests sobre la lógica de negocio.
