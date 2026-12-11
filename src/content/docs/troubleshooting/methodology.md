---
title: A troubleshooting method that works
description: A repeatable process for diagnosing any Linux problem, plus the commands to gather facts fast.
sidebar:
  order: 1
---

Most outages are fixed faster by a **calm process** than by clever guesses. Use the same loop every time:

1. **Define the problem.** What exactly is broken, for whom, and since when? "The site is down" is a symptom; "HTTPS requests to afrokernel.com time out since 09:10" is a problem you can test.
2. **Gather facts** before changing anything.
3. **Form one hypothesis** that explains *all* the facts.
4. **Test it** with the smallest possible change, and change one thing at a time.
5. **Fix, verify, document.** Write down what happened so the next person (or future you) is faster.

:::tip
Ask "what changed?" first. Most problems follow an update, a config edit, a reboot or a full disk.
:::

## First five minutes: gather facts

```bash
hostnamectl                      # OS, kernel, hostname, virtualization
uptime                           # rebooted recently? load average?
systemctl --failed               # any failed units?
journalctl -p err -b             # errors since this boot
dmesg -T --level=err,warn        # kernel and hardware messages
df -h && df -i                   # disk space AND inodes
free -h                          # memory and swap
sudo ss -lntp                    # what is listening, on which ports
```

## What changed?

```bash
sudo dnf history                         # recent package transactions
sudo dnf history info last               # details of the latest one
sudo rpm -Va                             # files changed since packages were installed
sudo find /etc -mtime -1 -type f         # config files modified in the last day
last -x | head                           # recent logins, reboots and shutdowns
```

## Read the right logs

| What | Where |
|---|---|
| Everything systemd knows | `journalctl` |
| One service | `journalctl -u nginx -b` |
| Previous boot | `journalctl -b -1` (needs a persistent journal) |
| Security / SELinux | `/var/log/audit/audit.log` |
| Kernel ring buffer | `dmesg -T` |

Make the journal survive reboots so you can see what happened *before* a crash:

```bash
sudo mkdir -p /var/log/journal
sudo systemctl restart systemd-journald
journalctl --list-boots
```

## Collect a full support bundle

The `sos` tool gathers configuration, logs and command output into one archive. It is useful for vendor support or for analysing a problem on another machine.

```bash
sudo dnf install sos
sudo sos report
```

:::caution
A sos report contains hostnames, IP addresses and configuration details. Treat it as sensitive and never post it publicly.
:::
