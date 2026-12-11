---
title: Processes and services
description: What is running on your system, how to stop it, and how background services start automatically.
sidebar:
  order: 7
---

A **process** is a program that is running right now. Every process has a number called a **PID**.

A **service** is a process that runs in the background all the time, like a web server or SSH. On modern Linux, services are managed by **systemd**.

## See what is running

```bash
ps aux                  # every process (a lot of output)
ps aux | grep ssh       # only lines mentioning ssh
top                     # live view: P sorts by CPU, M by memory, q quits
pgrep -l nginx          # PIDs of processes named nginx
```

:::tip
`htop` is a friendlier, colourful version of `top`. Install it with `sudo dnf install htop` (EPEL on RHEL) or `sudo apt install htop`.
:::

## Stop a process

```bash
kill 1234         # ask process 1234 to stop nicely
kill -9 1234      # force it (last resort: it gets no chance to clean up)
pkill firefox     # stop by name
```

Press `Ctrl+C` to stop a program running in the **foreground** of your terminal.

## Services with systemd

```bash
systemctl status sshd           # is it running? recent log lines
sudo systemctl start nginx      # start now
sudo systemctl stop nginx       # stop now
sudo systemctl restart nginx    # stop + start (after config changes)
sudo systemctl enable nginx     # start automatically at every boot
sudo systemctl enable --now nginx   # both at once
systemctl list-units --type=service --state=running
```

:::note
**start** means *now*. **enable** means *at every boot*. You usually want both.
:::

On Ubuntu the SSH service is called `ssh`. On RHEL it is `sshd`.

## Why did it fail? Read its log

```bash
journalctl -u nginx -n 50 --no-pager
```

More detail: [Diagnosing failed systemd services](/troubleshooting/systemd-service-failures/).

## Try it

1. Start `sleep 300 &` in the background. Find its PID with `pgrep sleep` and kill it.
2. Check whether `sshd` (or `ssh`) is running **and** enabled.
3. Open `top` and find which process uses the most memory.
