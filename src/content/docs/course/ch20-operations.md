---
title: "Chapter 20: Performance, hardening, backup and troubleshooting"
description: "Part 5 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: performance, hardening, backup and troubleshooting."
sidebar:
  order: 20
  label: "20. Performance, hardening, backup and troubleshooting"
---

**Part 5: Linux enterprise administration** · Chapter 20 of 25 · [Course overview](/course/overview/)

## What you will learn

- Monitor CPU, memory, disk and network with top, vmstat, iostat, sar and free
- Harden a server: patches, services, firewall, SELinux, passwords, SSH
- Plan backups (full, incremental, differential) and disaster recovery
- Troubleshoot methodically and find root causes

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Performance monitoring](/operations/performance-monitoring/)
2. [Server hardening checklist](/operations/hardening/)
3. [Backup and recovery](/operations/backup-recovery/)
4. [A troubleshooting method that works](/troubleshooting/methodology/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create CPU and disk load, and identify it with the right tools
2. Harden a VM: disable unneeded services and enable faillock
3. Configure and test a backup, then restore a deleted file
4. Troubleshoot a simulated outage and write a short root-cause report

### Check your work

When you have finished, these commands should show the expected result:

```bash
uptime; vmstat 1 3
sudo ss -lntup
sudo oscap --version
sha256sum -c /backup/*.sha256
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Troubleshooting](/quizzes/troubleshooting/)
- [Test 5: Linux enterprise administration](/course/test-5/)
