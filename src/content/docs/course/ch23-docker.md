---
title: "Chapter 23: Containers and Docker"
description: "Part 6 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: containers and docker."
sidebar:
  order: 23
  label: "23. Containers and Docker"
---

**Part 6: DevOps and the capstone** · Chapter 23 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain containers vs. VMs and container architecture
- Use docker pull, run, ps, logs, exec and inspect
- Write Dockerfiles; use networks, ports, volumes and environment variables
- Deploy multi-container apps with Compose; secure containers

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Containers with Docker](/devops/docker/)
2. [Running containers with Podman](/sysadmin/containers-podman/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Install Docker and run a container
2. Build a custom image from a Dockerfile
3. Map ports and add persistent storage
4. Deploy a multi-container app with Docker Compose

### Check your work

When you have finished, these commands should show the expected result:

```bash
docker ps
docker images | head
docker volume ls
docker compose ps
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 6: Linux + DevOps comprehensive capstone (at the end of Part 6)](/course/test-6/)
