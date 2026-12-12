---
title: "What is DevOps?"
description: DevOps culture and principles, the delivery pipeline, how to measure it, and a learning path through this section.
sidebar:
  order: 1
---

**DevOps** is a way of working where the people who **build** software (development) and the people who **run** it (operations) share responsibility for delivering it quickly **and** reliably.

## The problem it solves

Traditionally, developers "threw code over the wall" to operations. Releases were rare, big and scary. When something broke, each side blamed the other.

DevOps replaces the wall with **shared goals, shared tools and automation**.

## Core principles (CALMS)

| Principle | In practice |
|---|---|
| **C**ulture | Shared ownership, blameless post-mortems, collaboration |
| **A**utomation | Builds, tests, deployments and infrastructure done by code, not by hand |
| **L**ean | Small, frequent changes; remove waste and waiting |
| **M**easurement | Decide with data: deployment frequency, failure rate, recovery time |
| **S**haring | Knowledge, tools and responsibility shared across teams |

## The delivery pipeline

```
 Plan → Code → Build → Test → Release → Deploy → Operate → Monitor
          │                                                   │
          └──────────────── feedback loop ◀───────────────────┘
```

| Stage | Typical tools | Guide |
|---|---|---|
| Code and version control | Git, GitHub, GitLab | [Git](/devops/git/) |
| Build, test, release, deploy | Jenkins, GitHub Actions, GitLab CI | [CI/CD with Jenkins](/devops/ci-cd-jenkins/) |
| Package | Containers: Docker, Podman | [Docker](/devops/docker/) |
| Provision infrastructure | Terraform, OpenTofu | [Infrastructure as Code](/devops/terraform/) |
| Configure servers | Ansible | [Automation with Ansible](/ansible/introduction/) |
| Run at scale | Kubernetes, cloud platforms | [Kubernetes](/devops/kubernetes/) · [Cloud](/devops/cloud-fundamentals/) |
| Observe | Prometheus, Grafana, central logging | [Monitoring](/devops/monitoring/) |
| Secure, throughout | Scanners, secrets management, least privilege | [DevSecOps](/devops/devsecops/) |
| Keep it running | Load balancing, HA, incident response | [Reliability](/devops/reliability/) |

## How to measure it

Four widely used **DORA** metrics show how well a team delivers:

| Metric | Question |
|---|---|
| **Deployment frequency** | How often do we release to production? |
| **Lead time for changes** | How long from commit to running in production? |
| **Change failure rate** | What share of deployments cause a problem? |
| **Time to restore service** | How fast do we recover from a failure? |

High performers deploy **often** and **safely**: speed and stability improve together.

## Why Linux skills matter for DevOps

Almost everything in DevOps runs on Linux: CI servers, containers, Kubernetes nodes and cloud VMs. Strong Linux administration (permissions, networking, systemd, SELinux, troubleshooting) is the foundation that makes the DevOps tools make sense.

## A real example: how afrokernel.com is delivered

1. A new article is written in Markdown and committed with **Git**.
2. `git push` sends it to **GitHub**.
3. **Jenkins** notices the change, builds the site, and runs checks.
4. Jenkins **deploys** a new release to the web server and switches traffic to it instantly.
5. A health check confirms the site works, and old releases are cleaned up.

From writing to live takes about five minutes, with no manual steps. The [CI/CD guide](/devops/ci-cd-jenkins/) walks through this pipeline in detail.

## Learning path

Follow the guides in order: **Git → CI/CD → Docker → Terraform → Kubernetes → Cloud → Monitoring → DevSecOps → Reliability**. Each builds on the previous one.
