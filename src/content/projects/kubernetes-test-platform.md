---
order: 3
title:
  fr: Plateforme de test Kubernetes pour l’évaluation d’un ordonnanceur
  en: Kubernetes test platform to benchmark a scheduler
summary:
  fr: Plateforme virtualisée sous VMware ESXi, cluster Kubernetes, benchmark DeathStarBench et injecteur de charge pour évaluer un ordonnanceur Kubernetes issu d’une thèse.
  en: A virtualised VMware ESXi platform, a Kubernetes cluster, the DeathStarBench suite and a load injector to benchmark a Kubernetes scheduler from a PhD thesis.
organization: IMT Atlantique
experience: imt-atlantique
period: { start: 2025-06, end: 2025-09 }
context:
  fr: Stage dans un laboratoire de recherche de l’IMT Atlantique, en appui d’une thèse qui développe un ordonnanceur Kubernetes.
  en: Internship in an IMT Atlantique research lab, supporting a PhD thesis that develops a Kubernetes scheduler.
problem:
  fr: Pour évaluer les performances de l’ordonnanceur, il faut une plateforme virtualisée reproductible, des applications micro-services réalistes et une charge utilisateur simulée.
  en: Benchmarking the scheduler requires a reproducible virtualised platform, realistic microservices applications and simulated user load.
solution:
  fr:
    - Adaptation de scripts PowerShell pour déployer la plateforme virtualisée sous VMware ESXi 8.0.3.
    - Tests des fonctionnalités RAPL sur VMware.
    - Déploiement de DeathStarBench (social network, hotel reservation) sur un cluster Kubernetes.
    - Mise en place, avec un doctorant, d’un injecteur de charge qui simule des utilisateurs.
  en:
    - Adapted PowerShell scripts to deploy the virtualised platform on VMware ESXi 8.0.3.
    - Tested RAPL features on VMware.
    - Deployed DeathStarBench (social network, hotel reservation) on a Kubernetes cluster.
    - Built, with a PhD student, a load injector that simulates users.
result:
  fr:
    - Une plateforme de test déployée par script, avec des applications de référence et une charge simulée, au service de l’évaluation de l’ordonnanceur.
  en:
    - A script-deployed test platform with reference applications and simulated load, ready for the scheduler benchmarks.
stack: [VMware ESXi, PowerShell, Kubernetes, Docker, DeathStarBench]
---

```mermaid
flowchart LR
  ps[PowerShell scripts] -->|provision| esxi
  subgraph esxi [VMware ESXi 8.0.3]
    subgraph k8s [Kubernetes cluster]
      sched[Scheduler under test]
      sn[DeathStarBench social network]
      hr[DeathStarBench hotel reservation]
    end
  end
  load[Load injector simulating users] -->|requests| sn
  load -->|requests| hr
  sched -.->|places pods| sn
  sched -.->|places pods| hr
```
