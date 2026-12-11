---
title: Essential commands cheat sheet
description: The Linux commands you will use every day, on one page.
sidebar:
  order: 1
---

| Task | Command |
|---|---|
| Where am I? | `pwd` |
| List files | `ls -la` |
| Change directory | `cd /etc` |
| Read a file | `less /var/log/messages` |
| Search inside files | `grep -rn "error" /var/log/` |
| Find files | `find / -name "*.conf" 2>/dev/null` |
| Disk usage | `df -h` · `du -sh *` |
| Memory | `free -h` |
| Processes | `ps aux` · `top` |
| Listening ports | `sudo ss -lntp` |
| Service status | `systemctl status <name>` |
| Logs for a service | `journalctl -u <name> -n 50` |
| Install a package (RHEL) | `sudo dnf install <pkg>` |
| Change permissions | `chmod 640 file` |
| Change owner | `sudo chown user:group file` |
