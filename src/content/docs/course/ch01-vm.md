---
title: "Chapter 1: Building and installing a Linux VM"
description: "Part 1 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: building and installing a linux vm."
sidebar:
  order: 1
  label: "1. Building and installing a Linux VM"
---

**Part 1: Linux fundamentals** · Chapter 1 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain virtual machines, hypervisors, and Type 1 vs. Type 2
- Identify server hardware: CPU, RAM, storage, network; BIOS vs. UEFI
- Choose a distribution and verify an ISO
- Create a VM, install Linux, and update it
- Describe the Linux boot process at a high level

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Building your first Linux VM](/getting-started/building-a-linux-vm/)
2. [What is Linux?](/getting-started/what-is-linux/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create a VM with 2 vCPU, 4 GB RAM, a 25 GB system disk and a 10 GB spare disk
2. Install RHEL (or a compatible rebuild) with a hostname and an admin user
3. Configure networking and update the system
4. Take a hypervisor snapshot

### Check your work

When you have finished, these commands should show the expected result:

```bash
hostnamectl
lscpu | head -5
free -h
lsblk
ip -br addr
ping -c 3 1.1.1.1
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Linux basics](/quizzes/linux-basics/)
- [Test 1: Linux fundamentals (at the end of Part 1)](/course/test-1/)
