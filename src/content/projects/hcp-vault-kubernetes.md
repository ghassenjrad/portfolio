---
order: 2
title:
  fr: Gestion centralisée des secrets avec HCP Vault sur Kubernetes
  en: Centralised secrets management with HCP Vault on Kubernetes
summary:
  fr: Déploiement et configuration de HCP Vault sur un cluster Kubernetes pour stocker les secrets de façon sécurisée et les injecter de manière contrôlée dans les applications.
  en: Deploying and configuring HCP Vault on a Kubernetes cluster to store secrets securely and inject them into applications in a controlled way.
organization: Geoptis · Groupe La Poste
experience: geoptis
period: { start: 2025-10, end: 2026-09 }
confidential: true
context:
  fr: Les applications de la plateforme, déployées sur Kubernetes, s’appuient sur des secrets et des variables sensibles.
  en: The platform applications, deployed on Kubernetes, depend on secrets and sensitive variables.
problem:
  fr: Ces secrets doivent être stockés de façon centralisée et sécurisée, puis injectés dans les applications de manière contrôlée.
  en: These secrets must be stored centrally and securely, then injected into the applications in a controlled way.
solution:
  fr:
    - Intégration de HCP Vault comme point central de gestion des secrets et des variables sensibles.
    - Déploiement et configuration de Vault sur le cluster Kubernetes.
    - Injection contrôlée des secrets dans les applications.
  en:
    - Integrated HCP Vault as the single place to manage secrets and sensitive variables.
    - Deployed and configured Vault on the Kubernetes cluster.
    - Controlled injection of secrets into the applications.
result:
  fr:
    - Des secrets centralisés dans Vault et stockés de façon sécurisée.
    - Une injection contrôlée des secrets dans les applications du cluster.
  en:
    - Secrets centralised in Vault and stored securely.
    - Controlled injection of secrets into the cluster applications.
stack: [HCP Vault, Kubernetes]
---

```mermaid
flowchart LR
  ops([Platform team]) -->|manages secrets| vault
  subgraph cluster [Kubernetes cluster]
    vault[(HCP Vault)]
    app1[Application pod]
    app2[Application pod]
  end
  vault -->|controlled injection| app1
  vault -->|controlled injection| app2
```
