---
title: "Chapter 22: Continuous integration and continuous deployment"
description: "Part 6 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: continuous integration and continuous deployment."
sidebar:
  order: 22
  label: "22. Continuous integration and continuous deployment"
---

**Part 6: DevOps and the capstone** · Chapter 22 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain CI, continuous delivery and continuous deployment
- Install Jenkins and write a Jenkinsfile (Pipeline as Code)
- Manage credentials, artifacts and environment variables
- Choose deployment strategies: rolling, blue-green, canary

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [CI/CD with Jenkins](/devops/ci-cd-jenkins/)
2. [Home lab website with Cloudflare Tunnel](/projects/home-lab-cloudflare-tunnel/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Build a pipeline that pulls code from Git and runs tests
2. Build and archive an artifact
3. Deploy it to a Linux server into a release folder
4. Switch traffic atomically, verify, and roll back

### Check your work

When you have finished, these commands should show the expected result:

```bash
readlink -f /opt/app/current
curl -fsS http://127.0.0.1:8080/ >/dev/null && echo UP
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 6: Linux + DevOps comprehensive capstone (at the end of Part 6)](/course/test-6/)
