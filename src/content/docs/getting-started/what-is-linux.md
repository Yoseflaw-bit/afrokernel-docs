---
title: What is Linux?
description: A plain-language introduction to Linux and why it runs most of the world's servers.
sidebar:
  order: 1
---

Linux is an operating system, like Windows or macOS. It runs most of the world's web servers, cloud platforms, Android phones and supercomputers.

## Kernel vs distribution

- **The kernel** is the core that talks to the hardware.
- **A distribution** (distro) packages the kernel with tools, a package manager and defaults. Examples: Red Hat Enterprise Linux (RHEL), Fedora, Ubuntu, Debian.

## Your first commands

```bash
whoami          # which user am I?
hostname        # what machine am I on?
pwd             # which directory am I in?
ls -la          # list files, including hidden ones
cat /etc/os-release   # which distribution is this?
```

:::tip
Every command has a manual. Try `man ls` and press `q` to exit.
:::
