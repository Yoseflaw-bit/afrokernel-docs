---
title: "Chapter 25: Cloud, Kubernetes, monitoring and DevSecOps"
description: "Part 6 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: cloud, kubernetes, monitoring and devsecops."
sidebar:
  order: 25
  label: "25. Cloud, Kubernetes, monitoring and DevSecOps"
---

**Part 6: DevOps and the capstone** · Chapter 25 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain cloud models, regions and zones, networking, storage, IAM and security groups
- Deploy and operate applications on Kubernetes
- Monitor with metrics, logs and alerts (Prometheus, Grafana)
- Apply DevSecOps and reliability practices

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Cloud computing fundamentals](/devops/cloud-fundamentals/)
2. [Kubernetes fundamentals](/devops/kubernetes/)
3. [Monitoring and observability](/devops/monitoring/)
4. [DevSecOps](/devops/devsecops/)
5. [Reliability and operations](/devops/reliability/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Deploy an app to Kubernetes, scale it, and do a rolling update
2. Run Prometheus and Grafana, and create an alert
3. Scan an image and a repository for vulnerabilities and secrets
4. Write a runbook and a blameless post-mortem

### Check your work

When you have finished, these commands should show the expected result:

```bash
kubectl get deployments,pods,svc
kubectl rollout history deployment/web
curl -s localhost:9090/-/ready
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 6: Linux + DevOps capstone](/course/test-6/)
