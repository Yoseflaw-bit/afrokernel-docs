---
title: The Linux filesystem tree
description: Where things live on a Linux system, and what each top-level folder is for.
sidebar:
  order: 3
---

<iframe class="yt-short" width="315" height="560" src="https://www.youtube-nocookie.com/embed/_sSizHmrqlA" title="In Linux, even your keyboard is a file" frameborder="0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

*Prefer video? Watch this 34-second Short, then read the full guide below.*


Windows has drive letters (`C:\`, `D:\`). Linux has **one tree** that starts at `/` (called "root"). Extra disks, USB sticks and network shares are attached as branches somewhere in that tree.

```
/
├── bin, sbin  → programs (commands)
├── boot       → the kernel and bootloader files
├── dev        → devices (disks, terminals) shown as files
├── etc        → configuration files
├── home       → users' personal folders (/home/alice)
├── root       → the root user's home folder
├── tmp        → temporary files (cleaned up automatically)
├── usr        → installed software and its files
├── var        → data that changes: logs, databases, websites
├── run        → runtime data, gone after reboot
├── proc, sys  → live information from the kernel
└── mnt, media → places to attach extra disks
```

## The five folders you will visit most

| Folder | Why you go there |
|---|---|
| `/etc` | To **configure** something: `/etc/hosts`, `/etc/ssh/sshd_config` |
| `/var/log` | To **read logs** when something goes wrong |
| `/home/<you>` | Your own files |
| `/tmp` | Scratch space for temporary files |
| `/usr/share/doc` | Documentation and example configs |

:::note
"Everything is a file" is a famous Linux idea. Your disk is `/dev/sda`, and CPU details are in `/proc/cpuinfo`. Try `cat /proc/cpuinfo`.
:::

## Absolute vs relative paths

- **Absolute** paths start with `/` and work from anywhere: `/etc/ssh/sshd_config`.
- **Relative** paths start from where you are now: `ssh/sshd_config` (if you are in `/etc`).

| Shortcut | Means |
|---|---|
| `~` | Your home folder |
| `.` | The current folder |
| `..` | The folder above |
| `-` | (with `cd`) The previous folder |

```bash
cd /var/log      # absolute
cd ..            # up one level → /var
cd ~             # home
cd -             # back to where you were
```

## Try it

1. Go to `/etc` and count the `.conf` files: `ls /etc/*.conf | wc -l`.
2. Look at the last 10 lines of a log: `sudo tail /var/log/messages` (on Ubuntu: `/var/log/syslog`).
3. Find out how much space each top-level folder uses: `sudo du -sh /* 2>/dev/null`.
