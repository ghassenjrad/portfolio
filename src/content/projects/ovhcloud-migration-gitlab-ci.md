---
order: 1
title:
  fr: Migration d’infrastructure vers OVHcloud et chaîne CI/CD GitLab
  en: Infrastructure migration to OVHcloud and GitLab CI/CD
summary:
  fr: Migration d’une plateforme micro-services vers OVHcloud, administration du GitLab de l’entreprise et pipelines qui construisent et publient images Docker et packages.
  en: Migrating a microservices platform to OVHcloud, running the company GitLab and building pipelines that build and publish Docker images and packages.
organization: Geoptis · Groupe La Poste
experience: geoptis
period: { start: 2025-10, end: 2026-09 }
confidential: true
context:
  fr: Au sein de l’équipe R&D (8 personnes), la plateforme cartographique et de datavisualisation repose sur une architecture micro-services conteneurisée, construite et livrée depuis le GitLab de l’entreprise.
  en: In the eight-person R&D team, the mapping and data-visualisation platform runs on a containerised microservices architecture, built and shipped from the company GitLab.
problem:
  fr: L’infrastructure devait être migrée vers OVHcloud, et la chaîne GitLab (Runners, Container Registries, pipelines) devait être nettoyée et optimisée pour construire et publier de façon fiable les images et packages des services.
  en: The infrastructure had to be migrated to OVHcloud, and the GitLab toolchain (Runners, Container Registries, pipelines) had to be cleaned up and optimised to build and publish service images and packages reliably.
solution:
  fr:
    - Pilotage de la migration de l’infrastructure vers OVHcloud.
    - Nettoyage, optimisation et administration avancée du GitLab de l’entreprise, configuration des Runners et gestion des Container Registries.
    - Création et optimisation de pipelines GitLab CI pour la construction des images Docker et la publication des packages.
    - Gestion de l’infrastructure Kubernetes en Infrastructure as Code avec Terraform et Helm.
    - 'Administration OVHcloud : noms de domaine (DNS), certificats SSL/TLS, pare-feu et contrôle des accès réseau.'
    - Supervision de la nouvelle infrastructure et des applications avec Grafana, avec des alertes pour anticiper les incidents.
  en:
    - Led the migration of the infrastructure to OVHcloud.
    - Cleaned up, optimised and administered the company GitLab instance, configured Runners and managed Container Registries.
    - Built and optimised GitLab CI pipelines that build Docker images and publish packages.
    - Managed the Kubernetes infrastructure as code with Terraform and Helm.
    - 'OVHcloud administration: domain names (DNS), SSL/TLS certificates, firewall and network access control.'
    - Set up monitoring of the new infrastructure and applications in Grafana, with alerts to anticipate incidents.
result:
  fr:
    - Une chaîne de livraison automatisée, du commit à l’image Docker publiée dans le registry.
    - Une infrastructure cloud-native décrite en code (Terraform, Helm), donc reproductible et versionnée.
    - Une supervision avec alertes sur la nouvelle infrastructure.
  en:
    - An automated delivery chain, from commit to Docker image published in the registry.
    - A cloud-native infrastructure described as code (Terraform, Helm), so reproducible and versioned.
    - Monitoring with alerting on the new infrastructure.
stack: [OVHcloud, GitLab CI, Docker, Kubernetes, Terraform, Helm, Grafana]
---

```mermaid
flowchart TB
  dev([Developer]) -->|git push| repo[GitLab repository]
  repo --> ci[GitLab CI pipeline]
  ci --> runner[GitLab Runners]
  runner -->|build and push| registry[(Container Registry)]
  subgraph cloud [OVHcloud]
    k8s[Kubernetes cluster]
    dns[DNS and TLS]
    fw[Firewall rules]
  end
  iac[Terraform and Helm] -->|provision and deploy| k8s
  registry -->|pull images| k8s
  k8s -->|metrics| grafana[Grafana dashboards and alerts]
```
