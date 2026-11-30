---
order: 4
title:
  fr: Plateforme de gestion de formulaires dynamiques
  en: Dynamic forms management platform
summary:
  fr: Application full-stack pour concevoir, éditer et gérer des formulaires dynamiques, avec collecte et export des réponses.
  en: Full-stack application to design, edit and manage dynamic forms, with response collection and export.
organization: Halle 6 Ouest, Nantes
context:
  fr: Projet transversal de recherche mené avec Halle 6 Ouest, à Nantes, en tant que développeur full-stack.
  en: Cross-disciplinary research project with Halle 6 Ouest in Nantes, as a full-stack developer.
problem:
  fr: Disposer d’une plateforme pour concevoir, éditer et gérer des formulaires dynamiques, puis collecter et exporter les réponses.
  en: Provide a platform to design, edit and manage dynamic forms, then collect and export the responses.
solution:
  fr:
    - Backend Node.js / Express pour la gestion des formulaires, des réponses et des duplications, avec SQLite.
    - Intégration de form-js pour l’édition et l’affichage dynamique des formulaires.
    - Interface React pour gérer les formulaires, les réponses et les actions d’administration.
  en:
    - Node.js / Express backend handling forms, responses and duplication, backed by SQLite.
    - form-js integration for dynamic form editing and rendering.
    - React interface to manage forms, responses and admin actions.
result:
  fr:
    - Une plateforme qui couvre le cycle complet, de la conception du formulaire à l’export des réponses, via une API REST.
  en:
    - A platform covering the full cycle, from form design to response export, through a REST API.
stack: [Node.js, Express, React, SQLite, form-js, REST]
---

```mermaid
flowchart TB
  user([Admin and respondents]) --> ui[React interface]
  ui --> formjs[form-js editor and viewer]
  ui -->|REST| api[Node.js / Express API]
  api --> db[(SQLite)]
  api -->|export| export[Responses export]
```
