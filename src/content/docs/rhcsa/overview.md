---
title: RHCSA prep overview
description: How to use the AfroKernel RHCSA study guides and practise for a hands-on exam.
sidebar:
  order: 1
---

The RHCSA is a **performance-based** exam: you configure real systems, and they are graded by checking the final state. There are no multiple-choice questions to guess at, so practice is everything.

:::note
These guides are written independently by AfroKernel. Always check Red Hat's official EX200 exam page for the current objectives, because they change between RHEL versions.
:::

## Study guides

| # | Guide | Covers |
|---|---|---|
| 1 | [Essential tools](/rhcsa/essential-tools/) | Shell, redirection, grep, SSH, archives, files, links, permissions, docs |
| 2 | [Managing software](/rhcsa/managing-software/) | RPM repositories, dnf, rpm, Flatpak |
| 3 | [Shell scripting](/rhcsa/shell-scripting/) | if/test, loops, arguments, command output |
| 4 | [Operating running systems](/rhcsa/operating-running-systems/) | Boot, targets, processes, nice, tuned, logs, journals, scp |
| 5 | [Local storage](/rhcsa/local-storage/) | GPT partitions, LVM, UUID/label mounts, swap |
| 6 | [File systems](/rhcsa/file-systems/) | XFS/ext4/VFAT, NFS, autofs, extending LVs, permission problems |
| 7 | [Deploying and maintaining systems](/rhcsa/deploy-maintain/) | at, cron, systemd timers, chrony, packages, bootloader |
| 8 | [Basic networking](/rhcsa/networking/) | IPv4/IPv6 with nmcli, hostname resolution |
| 9 | [Users and groups](/rhcsa/users-and-groups/) | Accounts, password aging, groups, sudo |
| 10 | [Security](/rhcsa/security/) | firewalld, umask, SSH keys, SELinux modes, contexts, ports, booleans |

## How to practise

1. **Build a lab.** Two RHEL VMs (or a compatible rebuild) with one extra empty disk each is enough.
2. **One guide at a time.** Read it, then do the practice tasks at the end **without looking**.
3. **Reboot and re-check.** If your change does not survive a reboot, it does not count. Persistence is the most common reason people lose points.
4. **Learn to find answers offline.** `man`, `--help` and `/usr/share/doc` are your friends when there is no internet.

## Exam-day habits

- Read the **whole** task before typing. Note every detail: names, sizes, UUID vs label, permanent vs temporary.
- Use `--permanent` with `firewall-cmd`, `-P` with `setsebool`, and `/etc/fstab` for mounts.
- After editing `/etc/fstab`, always run `mount -a` before you reboot.
- If you get stuck, move on and come back. Every completed task counts.
