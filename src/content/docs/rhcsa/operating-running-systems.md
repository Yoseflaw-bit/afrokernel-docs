---
title: "4. Operating running systems"
description: "RHCSA: boot targets, interrupting boot, processes, kill, nice, tuned, logs, persistent journals, services and secure file transfer."
sidebar:
  order: 5
---

## Boot, reboot and shut down

```bash
sudo systemctl reboot
sudo systemctl poweroff
sudo shutdown -r +10 "Rebooting for updates"   # reboot in 10 minutes
sudo shutdown -c                                # cancel it
```

## Targets

A **target** is a group of units that defines a system state.

| Target | Purpose |
|---|---|
| `graphical.target` | Multi-user with a desktop |
| `multi-user.target` | Multi-user, text only (typical server) |
| `rescue.target` | Single user, basic system, root password needed |
| `emergency.target` | Minimal shell, root mounted read-only |

```bash
systemctl get-default
sudo systemctl set-default multi-user.target    # persistent
sudo systemctl isolate multi-user.target        # switch now, without rebooting
```

Boot into a target **once**: press `e` in GRUB and append `systemd.unit=rescue.target` to the `linux` line, then `Ctrl+X`.

## Interrupt the boot process (root password reset)

1. In GRUB press `e`, append `rd.break` to the `linux` line, press `Ctrl+X`.
2. Then:

```bash
mount -o remount,rw /sysroot
chroot /sysroot
passwd root
touch /.autorelabel
exit
exit
```

See [Fixing boot problems](/troubleshooting/boot-issues/) for more detail.

## Find and kill busy processes

```bash
top                          # P = sort by CPU, M = sort by memory, k = kill, q = quit
ps aux --sort=-%cpu | head   # top CPU users
ps aux --sort=-%mem | head   # top memory users
pgrep -l sshd                # find PIDs by name
kill 1234                    # polite: SIGTERM (15)
kill -9 1234                 # forceful: SIGKILL, use only if SIGTERM fails
pkill -u alice               # kill all processes of a user
killall httpd                # kill by exact name
```

## Adjust process scheduling (nice)

Nice values range from **-20** (highest priority) to **19** (lowest). Only root can set negative values or lower an existing value.

```bash
nice -n 10 tar -czf /tmp/big.tar.gz /usr   # start with lower priority
renice -n 5 -p 1234                        # change a running process
ps -o pid,ni,comm -p 1234                  # check its nice value
```

In `top`, press `r` to renice a process.

## Tuning profiles (tuned)

```bash
sudo dnf install tuned
sudo systemctl enable --now tuned
tuned-adm list                      # available profiles
tuned-adm active                    # current profile
tuned-adm recommend                 # what tuned suggests for this machine
sudo tuned-adm profile virtual-guest
sudo tuned-adm off                  # disable tuning
```

## Logs and journals

```bash
journalctl -b                       # this boot
journalctl -p err                   # priority error and worse
journalctl -u sshd --since today
journalctl --since "2026-12-11 09:00" --until "2026-12-11 10:00"
journalctl -f                       # follow live
sudo tail -f /var/log/messages      # classic syslog file (rsyslog)
sudo tail /var/log/secure           # authentication events
```

## Preserve the journal across reboots

By default, journal data may only live in memory under `/run/log/journal`. Make it persistent:

```bash
sudo mkdir -p /var/log/journal
sudo systemctl restart systemd-journald
journalctl --list-boots             # more than one boot listed = persistent
```

Or set it explicitly in `/etc/systemd/journald.conf`:

```ini
[Journal]
Storage=persistent
```

Then run `sudo systemctl restart systemd-journald`.

## Network services

```bash
systemctl status sshd
sudo systemctl start httpd
sudo systemctl enable --now httpd     # start now AND at every boot
sudo systemctl stop httpd
sudo systemctl disable httpd
```

## Securely transfer files

```bash
scp /etc/hosts student@servera:/tmp/           # copy to a remote system
scp student@servera:/var/log/messages ./       # copy from it
scp -r /data student@servera:/backup/          # copy a directory
rsync -av /data/ student@servera:/backup/data/ # sync, only sending changes
sftp student@servera                           # interactive: put, get, ls, bye
```

## Practice tasks

1. Set the default target to `multi-user.target`, reboot, and confirm.
2. Reset the root password of a lab VM using `rd.break`.
3. Start `sleep 3000` with nice value 15, then change it to 5.
4. Find the process using the most memory and terminate it with SIGTERM.
5. Make the journal persistent and show the logs from the previous boot.
6. Apply the tuned profile that `tuned-adm recommend` suggests.
7. Copy `/etc/hosts` to another system with `scp`.
