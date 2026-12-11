---
title: Managing services with systemd
description: Start, stop, enable and troubleshoot services on RHEL and other modern distros.
sidebar:
  order: 1
---

**systemd** starts and supervises services (background programs such as `sshd` or a web app).

## Everyday commands

```bash
systemctl status sshd          # is it running? recent log lines
sudo systemctl start sshd      # start now
sudo systemctl stop sshd       # stop now
sudo systemctl restart sshd    # stop + start
sudo systemctl enable sshd     # start automatically at boot
sudo systemctl enable --now sshd   # enable AND start in one step
systemctl is-active sshd       # prints: active / inactive
systemctl is-enabled sshd      # prints: enabled / disabled
```

## Reading logs

```bash
sudo journalctl -u sshd -n 50 --no-pager   # last 50 lines
sudo journalctl -u sshd -f                 # follow live (Ctrl+C to stop)
sudo journalctl -u sshd --since "1 hour ago"
```

## Where unit files live

| Location | Purpose |
|---|---|
| `/usr/lib/systemd/system/` | Installed by packages. Don't edit. |
| `/etc/systemd/system/` | Your own units and overrides. |

To change a packaged service safely, use an override:

```bash
sudo systemctl edit sshd       # creates a drop-in override file
sudo systemctl daemon-reload   # reload after editing unit files by hand
```
