---
order: 5
title:
  fr: Application de réservation de dispositifs de test
  en: Test device booking application
summary:
  fr: Application web NestJS et React pour réserver les dispositifs de test, utilisée par plus de 50 utilisateurs internes, avec −30 % de gestion manuelle.
  en: NestJS and React web app to book test devices, used by more than 50 internal users, with 30% less manual management.
organization: Proxym
experience: proxym
period: { start: 2024-07, end: 2024-08 }
context:
  fr: Stage de développement web et de gestion de projet chez Proxym, entreprise de services numériques à Sousse.
  en: Web development and project management internship at Proxym, a digital services company in Sousse.
problem:
  fr: Les réservations des dispositifs de test étaient gérées manuellement et devaient être automatisées pour les équipes internes.
  en: Test device bookings were handled manually and needed to be automated for internal teams.
solution:
  fr:
    - Backend NestJS et base PostgreSQL pour gérer les dispositifs et les réservations.
    - Frontend React pour consulter les disponibilités et réserver.
    - Réinitialisation du mot de passe par email avec Nodemailer.
    - Début d’intégration d’un système de notifications avec OneSignal.
  en:
    - NestJS backend and PostgreSQL database to manage devices and bookings.
    - React frontend to check availability and book.
    - Password reset by email with Nodemailer.
    - Started integrating a notification system with OneSignal.
result:
  fr:
    - Plus de 50 utilisateurs internes gérés par le système de réservation.
    - −30 % de temps de gestion manuelle des réservations grâce à l’automatisation.
    - Moins de tickets d’assistance grâce à la réinitialisation du mot de passe en libre-service.
  en:
    - More than 50 internal users handled by the booking system.
    - −30% time spent on manual booking management thanks to automation.
    - Fewer support tickets thanks to self-service password reset.
stack: [NestJS, React, TypeScript, PostgreSQL, Nodemailer, OneSignal]
---

```mermaid
flowchart LR
  user([Internal users]) --> web[React frontend]
  web -->|REST| api[NestJS API]
  api --> db[(PostgreSQL)]
  api -->|password reset| mail[Nodemailer]
  api -.->|notifications, started| push[OneSignal]
```
