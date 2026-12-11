---
title: Logging with journald and rsyslog
description: Where Linux logs live, how to search them, keep them across reboots, rotate them and send them to a central server.
sidebar:
  order: 6
---

Modern RHEL has **two logging systems working together**:

```
programs, kernel, services
        │
        ▼
  systemd-journald  ──▶ journalctl         (structured, indexed, fast to search)
        │ forwards
        ▼
     rsyslog        ──▶ /var/log/messages, /var/log/secure …  (classic text files)
                    └─▶ remote log server (optional)
```

## Search the journal

```bash
journalctl -e                               # jump to the end
journalctl -f                               # follow live
journalctl -u sshd                          # one service
journalctl -p warning                       # warning and worse
journalctl -p err -b                        # errors since this boot
journalctl --since "1 hour ago"
journalctl --since "2026-12-11 08:00" --until "2026-12-11 09:00"
journalctl _UID=1000                        # by user ID
journalctl -o verbose -n 1                  # every field of the last entry
```

Priorities, from most to least severe: `emerg`, `alert`, `crit`, `err`, `warning`, `notice`, `info`, `debug`.

## Keep the journal across reboots

```bash
sudo mkdir -p /var/log/journal
sudo systemctl restart systemd-journald
journalctl --list-boots
journalctl -b -1 -p err      # errors from the PREVIOUS boot
```

Limit its size in `/etc/systemd/journald.conf`:

```ini
[Journal]
Storage=persistent
SystemMaxUse=500M
```

## The classic log files (rsyslog)

| File | Contains |
|---|---|
| `/var/log/messages` | Most system messages |
| `/var/log/secure` | Logins, sudo, SSH (security events) |
| `/var/log/cron` | Scheduled jobs |
| `/var/log/maillog` | Mail server |
| `/var/log/boot.log` | Service start-up messages |

Ubuntu and Debian use `/var/log/syslog` and `/var/log/auth.log` instead.

Write your own test message to the logs:

```bash
logger -p user.notice "AfroKernel test message"
sudo tail -n 3 /var/log/messages
```

## Custom rsyslog rules

Rules use the pattern **facility.priority → destination**. Put your own in `/etc/rsyslog.d/`:

```
# /etc/rsyslog.d/debug.conf
*.debug    /var/log/messages-debug
```

```bash
sudo systemctl restart rsyslog
logger -p user.debug "debug test"
sudo tail -n 2 /var/log/messages-debug
```

## Log rotation

`logrotate` runs daily, renames old logs, compresses them, and deletes the oldest. Settings live in `/etc/logrotate.conf` and `/etc/logrotate.d/`:

```
# /etc/logrotate.d/myapp
/var/log/myapp/*.log {
    weekly
    rotate 8
    compress
    missingok
    notifempty
}
```

```bash
sudo logrotate -d /etc/logrotate.d/myapp     # dry run: shows what would happen
```

## Send logs to a central server

Central logging means you can still read the logs after a server dies or is compromised.

**On the log server**, accept logs over TCP port 514:

```
# /etc/rsyslog.d/receive.conf
module(load="imtcp")
input(type="imtcp" port="514")
```

```bash
sudo firewall-cmd --permanent --add-port=514/tcp && sudo firewall-cmd --reload
sudo systemctl restart rsyslog
```

**On each client**, forward everything:

```
# /etc/rsyslog.d/forward.conf
*.* @@logserver.lab.example.com:514
```

`@@` means TCP; a single `@` means UDP.

```bash
sudo systemctl restart rsyslog
logger "hello from $(hostname)"
```

The message should appear in `/var/log/messages` on the log server.

:::caution
Plain syslog over the network is **not encrypted**. Keep it on a trusted lab or management network, or configure TLS for rsyslog in production.
:::

## Try it

1. Make the journal persistent, reboot, and show errors from the previous boot.
2. Send a custom message with `logger` and find it in both `journalctl` and `/var/log/messages`.
3. Set up a second VM as a log server and forward one client's logs to it.
