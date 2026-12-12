---
title: "Chapter 6: Linux boot process and system management"
description: "Part 2 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux boot process and system management."
sidebar:
  order: 6
  label: "6. Linux boot process and system management"
---

**Part 2: Linux system administration** · Chapter 6 of 25 · [Course overview](/course/overview/)

## What you will learn

- Describe the boot sequence: firmware, GRUB2, kernel, initramfs, systemd
- Manage services and targets with systemctl
- Boot into rescue and emergency modes, and recover a system
- Configure GRUB and kernel parameters; relate runlevels to targets

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Fixing boot problems](/troubleshooting/boot-issues/)
2. [Managing services with systemd](/sysadmin/systemd-services/)
3. [Operating running systems (RHCSA)](/rhcsa/operating-running-systems/)
4. [Diagnosing failed systemd services](/troubleshooting/systemd-service-failures/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Start, stop, enable and disable a service
2. Boot once into rescue.target from the GRUB menu
3. Reset the root password with rd.break
4. Break a service on purpose (wrong ExecStart path), then diagnose and fix it

### Check your work

When you have finished, these commands should show the expected result:

```bash
systemctl get-default
systemctl is-enabled sshd; systemctl is-active sshd
sudo grubby --info=DEFAULT
journalctl -b -p err --no-pager | tail
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Processes, services and logs](/quizzes/processes-and-services/)
- [Test 2: Linux system administration (at the end of Part 2)](/course/test-2/)
