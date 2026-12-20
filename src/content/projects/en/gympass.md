---
title: "GymPass"
short: "gympass"
code: "#06"
area: sw
stars: 1
when: "1C 2026"
order: 26.02
course: "Software Project Management"
summary: "A mobile app that connects company employees with a network of gyms: QR passes, classes, corporate plans and Mercado Pago payments."
wins: ["Mercado Pago checkout with webhook", "Three roles in one app", "QR pass validated at the gym"]
problem: "Connect company employees with a network of gyms: each user gets into different gyms depending on their plan, gyms get paid for visits, and companies pay for their employees."
solution: "A React Native app with Expo and Firebase, with a different experience for each role, plus an Express server on Railway that creates Mercado Pago payments and confirms subscriptions through a webhook."
mine: "I worked across the whole app; my focus was the Mercado Pago Checkout Pro integration and the booking flow."
stack: ["React Native", "Expo", "Firebase", "Express", "Mercado Pago", "Jest"]
repo: "https://github.com/Martinonervi/gympass"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Francisco Serrano", "Juan Ignacio Moore", "Juan Pablo Pessat", "Jeanne Lefrais"]
---

## Three apps in one

- **Users:** browse gyms on a map or by distance, see how crowded they are, book passes and classes, and get in by showing a **QR code**. They also have a history and reviews.
- **Gym owners:** set up their gym with photos, hours and activities, build the class calendar, **scan each user's QR**, manage bookings, and see stats and an estimate of their earnings.
- **Employers:** buy a corporate plan and enroll their employees by uploading a CSV or Excel file with their emails.

## Plans and revenue split

There are three plans (classic, platinum and black) that unlock different gyms, passes and classes. Every day a user checks in, the gym earns a share of that user's fee. Gyms split up to 85% and the app keeps the rest.

## Crowd level

Users vote on how busy a gym is. The app combines the last two hours of votes with exponential decay (a 90-minute half-life), so recent votes weigh more.

## Payments

The Express server creates the Mercado Pago preference, for either an individual or a corporate plan. When Mercado Pago confirms the payment through a **webhook**, the server updates the subscription in Firestore.

## Stack

React Native with Expo, Firebase (Firestore, Auth and Storage), Cloudinary for images, a Node.js Express server on Railway, and Jest tests over the business logic.
