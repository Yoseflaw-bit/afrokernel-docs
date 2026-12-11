---
title: "7. Deploying and maintaining systems"
description: "RHCSA: at, cron, systemd timers, services at boot, default target, chrony, installing packages, and the bootloader."
sidebar:
  order: 8
---

## One-time jobs with at

```bash
sudo dnf install at
sudo systemctl enable --now atd
echo "date > /tmp/at-test.txt" | at now + 5 minutes
at 23:30 tomorrow           # type commands, then Ctrl+D
atq                         # list pending jobs
atrm 3                      # remove job 3
```

## Recurring jobs with cron

```bash
crontab -e                  # edit your own crontab
crontab -l                  # list it
sudo crontab -e -u alice    # edit another user's crontab
```

```
# min  hour  day-of-month  month  day-of-week   command
  0    2     *             *      *             /usr/local/bin/backup.sh
  */15 *     *             *      1-5           /usr/local/bin/check.sh
  30   8     1             *      *             echo "monthly" >> /tmp/monthly.log
```

The first line runs daily at 02:00. The second runs every 15 minutes, Monday to Friday. The third runs at 08:30 on the 1st of every month.

System-wide jobs can also go in a file under `/etc/cron.d/`. That format adds a **user** column before the command.

## systemd timer units

A timer starts a matching service unit on a schedule.

```ini
# /etc/systemd/system/cleanup.service
[Unit]
Description=Clean old files in /tmp/reports

[Service]
Type=oneshot
ExecStart=/usr/bin/find /tmp/reports -type f -mtime +7 -delete
```

```ini
# /etc/systemd/system/cleanup.timer
[Unit]
Description=Run cleanup daily

[Timer]
OnCalendar=*-*-* 03:00:00
Persistent=true

[Install]
WantedBy=timers.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cleanup.timer
systemctl list-timers
systemd-analyze calendar "*-*-* 03:00:00"   # check what a schedule means
```

`Persistent=true` runs a missed job at the next boot if the machine was off at the scheduled time.

## Services and targets at boot

```bash
sudo systemctl enable --now chronyd
systemctl is-enabled chronyd
sudo systemctl set-default multi-user.target
```

## Time synchronisation with chrony

```bash
sudo dnf install chrony
```

Edit `/etc/chrony.conf`, replacing the default `pool` line if a task names a server:

```
server classroom.example.com iburst
```

```bash
sudo systemctl enable --now chronyd
sudo systemctl restart chronyd
chronyc sources -v          # ^* marks the server currently in use
timedatectl                 # "System clock synchronized: yes"
sudo timedatectl set-timezone America/New_York
```

## Installing and updating software

From the **Red Hat CDN**, on a registered system:

```bash
sudo subscription-manager register
sudo dnf install httpd
```

From a **remote repository**: add a `.repo` file (see [Managing software](/rhcsa/managing-software/)), then `dnf install`.

From the **local file system**:

```bash
sudo dnf install ./package.rpm
```

Updates:

```bash
sudo dnf check-update
sudo dnf update
```

## Modify the bootloader

Change kernel arguments with `grubby`:

```bash
sudo grubby --info=DEFAULT
sudo grubby --update-kernel=ALL --args="console=ttyS0"
sudo grubby --update-kernel=ALL --remove-args="rhgb quiet"
```

Change GRUB settings (such as the menu timeout) in `/etc/default/grub`, then regenerate the config:

```bash
sudo vi /etc/default/grub            # e.g. GRUB_TIMEOUT=10
sudo grub2-mkconfig -o /boot/grub2/grub.cfg
```

Choose the default kernel:

```bash
sudo grubby --default-kernel
sudo grubby --set-default /boot/vmlinuz-<version>
```

## Practice tasks

1. Schedule a one-time job that writes the date to `/tmp/once.txt` in 2 minutes.
2. As user `alice`, schedule a cron job that runs `logger "hello"` every weekday at 14:23.
3. Create a systemd timer that runs a script every hour, and show it in `systemctl list-timers`.
4. Configure chrony to use a given server and verify synchronisation.
5. Set the GRUB timeout to 10 seconds, and add the kernel argument `audit=1` to all kernels.
