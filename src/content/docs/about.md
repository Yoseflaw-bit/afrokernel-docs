---
title: About AfroKernel
description: Who runs AfroKernel, why it exists, and how the site is built.
---

AfroKernel is run by a Linux Systems Administrator with more than 8 years of experience managing and securing enterprise infrastructure across multiple sites, and a Red Hat Certified System Administrator (RHCSA).

The day job covers Red Hat Enterprise Linux, Rocky Linux, Debian and Ubuntu on VMware, supporting business-critical applications: server deployments and migrations, patch management, performance troubleshooting, vulnerability remediation and Priority 1 incidents. Routine work is automated with Red Hat Ansible Automation Platform and Satellite, alongside Active Directory integration (SSSD and LDAP), SSL/TLS certificates, backup and recovery, and security and monitoring tools such as Qualys, CrowdStrike, BigFix and Splunk.

The focus is simple: keep systems secure, reliable and recoverable, with as little manual effort as possible.

## Why AfroKernel exists

AfroKernel shares that experience the way we wish someone had explained it: step by step, with real commands, and with nothing assumed. Everything here is free to read.

## What you'll find here

| Section | What it offers |
| --- | --- |
| [Linux & DevOps course](/course/overview/) | 25 chapters in 6 parts, from your first VM to Kubernetes, with hands-on labs |
| [Course tests](/course/test-1/) and [quizzes](/quizzes/overview/) | 240 test questions and 90 quiz questions, each with an explanation |
| [RHCSA prep](/rhcsa/overview/) | Study guides for every exam objective, written from the public objectives |
| [Real projects](/projects/home-lab-cloudflare-tunnel/) | Step-by-step builds from a real home lab |
| [Reference](/reference/essential-commands/) | Command cheat sheets for Linux, and Linux side by side with Windows |
| [Tools](/tools/permissions-calculator/) | A permissions calculator and a cron job builder |
| [Linux news](/news/) | Headlines from LWN, kernel.org, Red Hat, Fedora, Ubuntu and more |

## Built the way it teaches

AfroKernel runs on the same tools it teaches. The site runs on Rocky Linux with nginx, is published automatically by a Jenkins pipeline with health checks and rollback, and is reached through a Cloudflare Tunnel, so no ports are open on the home network. The lab behind it runs on VMware ESXi with enterprise firewalls and switches.

When a guide here explains something, it has been built, broken and fixed in that lab first.

## Get in touch

- **YouTube:** [AfroKernel Linux Academy](https://www.youtube.com/@afrokernel)
- **Questions, corrections or ideas for a guide:** [send a message](/contact/)

*AfroKernel is independent. Red Hat, RHCSA and Red Hat Enterprise Linux are trademarks of Red Hat, Inc. AfroKernel is not affiliated with or endorsed by Red Hat, and never uses real exam questions.*
