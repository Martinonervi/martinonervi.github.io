---
title: "GymPass"
short: "gympass"
code: "#06"
area: sw
stars: 1
when: "1C 2026"
order: 26.02
course: "Software Systems Development Management"
summary: "A mobile app that connects company employees with a network of gyms: QR passes, classes, corporate plans and Mercado Pago payments."
wins: ["End-to-end payments with Mercado Pago", "164 story points delivered in seven sprints", "Check-in with a single-use QR"]
problem: "Connect company employees with a network of gyms: each user gets into different gyms depending on their plan, gyms get paid for visits, and companies pay for their employees."
solution: "We first defined the product and put together a prioritized backlog, then built it in seven sprints with weekly deliveries. The result is a React Native app with Expo and Firebase, with a different experience for each role, plus an Express server on Railway that creates Mercado Pago payments and confirms subscriptions through a webhook."
stack: ["React Native", "Expo", "Firebase", "Express", "Mercado Pago", "Jest"]
repo: "https://github.com/Martinonervi/gympass"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Francisco Serrano", "Juan Ignacio Moore", "Juan Pablo Pessat", "Jeanne Lefrais"]
---

This is a management course: the process mattered as much as the app itself.

## Before writing code

We spent the first weeks defining what we were going to build and for whom:

- **Product Vision and scope:** what the app is and what it isn't. For example, we decided it would be mobile only, with no private chats or product sales.
- **Personas:** profiles of the people who would use it, with their needs. Thinking about a trainer who works at several gyms led us to make the top plan the only one that allows visiting more than one on the same day.
- **User Story Mapping:** the full journey of each role (user, gym and company), to see what was essential.
- **Backlog:** more than 50 user stories, with acceptance criteria, priority and an estimate in story points.

We also put together the screen mockups, the WBS (the work broken down into parts), the schedule, the cost estimate, the communication plan and the risk register.

## The sprints

With the backlog ready, we built the app in seven sprints. This is what we planned and what we completed in each one:

| Sprint | Goal | Points planned | Points done |
|---|---|---|---|
| 1 | Accounts for the three roles | 24 | 24 |
| 2 | Gym details, photos and classes, and the map | 27 | 27 |
| 3 | Search, bookings and reports | 23 | 23 |
| 4 | Class bookings and QR check-in | 27 | 27 |
| 5 | Stats, crowd level and payments | 24 | 24 |
| 6 | Plans for companies and their employees | 25 | 25 |
| 7 | Plan changes and gym finances | 11 | 14 |

We planned the last one lighter on purpose, to leave room for bugs or delays.

## How we worked

We worked with Scrum, in one-week sprints. In planning we picked stories from the backlog by priority, then estimated and split them together. At the end of each sprint we showed the result in a demo and held a retrospective to adjust the next one. A story was done when it met its acceptance criteria and someone else on the team had reviewed it.

The risk register was useful, because several of the risks came true:

- **Poorly defined stories:** in sprint 3 we had to redo work. From then on, no story entered a sprint without acceptance criteria agreed on by everyone (*Definition of Ready*).
- **Technology we didn't know:** Firebase and payments got us stuck. We solved it by researching before estimating (*spikes*) and with pair programming.

We used AI as an assistant: for drafts of user stories and mockups, and to write part of the code. What to build and how was our decision.

## Three apps in one

- **Users:** browse gyms on a map or by distance, see how crowded they are, book passes and classes, and get in by showing a **QR code** that works only once and only at that gym. They also have a history and reviews.
- **Gym owners:** set up their gym with photos, hours and activities, build the class calendar, **scan each user's QR**, manage bookings, and see stats and an estimate of their earnings.
- **Employers:** buy a corporate plan and enroll their employees by uploading a CSV or Excel file with their emails.

## Plans and revenue split

There are three plans (classic, platinum and black) that unlock different gyms, passes and classes. Every day a user checks in, the gym earns a share of that user's fee. Gyms split up to 85% and the app keeps the rest.

## Crowd level

Users vote on how busy a gym is. The app combines the last two hours of votes with exponential decay (a 90-minute half-life), so recent votes weigh more.

## Payments

Payments go through an Express server, so the phone never decides how much is charged or whether a payment went through:

1. The app requests the payment with the user's Firebase token. The server verifies it, works out the price (individual, or corporate by number of employees) and creates the Mercado Pago preference.
2. When there's a payment, Mercado Pago sends a **webhook**. The server doesn't trust the notification itself: it looks the payment up in Mercado Pago and only continues if it was approved.
3. Only then does it activate the plan in Firestore, with its expiry date.

## What we used and why

- **React Native with Expo:** a single codebase for Android and iOS. During development we tested it on a phone with Expo Go, without having to build or install it.
- **Firebase:** Firestore as the database and Auth for login.
- **Express on Railway:** the payments server. Ideally we would have used Cloud Functions and kept everything in Firebase, but they aren't in the free plan.
- **Cloudinary:** to store the gym photos, for the same reason.
- **Jest:** over 100 tests on the business logic.
