---
title: "GymPass"
short: "gympass"
code: "#06"
area: sw
stars: 1
when: "1C 2026"
order: 26.02
course: "Gestión del Desarrollo"
summary: "App móvil que conecta empleados de empresas con una red de gimnasios: pases con QR, clases, planes corporativos y pagos por Mercado Pago."
wins: ["Checkout de Mercado Pago con webhook", "Tres roles en una sola app", "Pase con QR validado en el gimnasio"]
problem: "Conectar empleados de empresas con una red de gimnasios: que cada usuario entre a distintos gimnasios según su plan, que los gimnasios cobren por las visitas y que las empresas paguen por sus empleados."
solution: "App en React Native con Expo y Firebase, con una experiencia distinta para cada rol, y un servidor en Express desplegado en Railway que crea los pagos en Mercado Pago y confirma las suscripciones por webhook."
mine: "Participé en toda la app; me enfoqué en la integración con Mercado Pago Checkout Pro y en el flujo de reservas."
stack: ["React Native", "Expo", "Firebase", "Express", "Mercado Pago", "Jest"]
repo: "https://github.com/Martinonervi/gympass"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Francisco Serrano", "Juan Ignacio Moore", "Juan Pablo Pessat", "Jeanne Lefrais"]
---

## Tres apps en una

- **Usuarios:** exploran gimnasios en un mapa o por cercanía, ven cuánta gente hay, reservan pases y clases, y entran mostrando un **QR**. También tienen historial y reseñas.
- **Dueños de gimnasios:** cargan su local con fotos, horarios y actividades, arman el calendario de clases, **escanean el QR** de cada usuario, gestionan reservas y ven estadísticas y una estimación de lo que van a cobrar.
- **Empleadores:** contratan un plan corporativo y dan de alta a sus empleados cargando un CSV o Excel con los mails.

## Planes y reparto

Hay tres planes (classic, platinum y black) que habilitan distintos gimnasios, pases y clases. Cada día que un usuario valida su pase, el gimnasio gana una fracción de su cuota. Los gimnasios se reparten hasta el 85 % y la app se queda con el resto.

## Congestión

Los usuarios votan qué tan lleno está un gimnasio. La app combina los votos de las últimas dos horas con un decaimiento exponencial (vida media de 90 minutos), para que los votos recientes pesen más.

## Pagos

El servidor en Express crea la preferencia de Mercado Pago, sea un plan individual o uno corporativo. Cuando Mercado Pago confirma el pago por **webhook**, el servidor actualiza la suscripción en Firestore.

## Stack

React Native con Expo, Firebase (Firestore, Auth y Storage), Cloudinary para imágenes, un servidor Node.js con Express en Railway y tests con Jest sobre la lógica de negocio.
