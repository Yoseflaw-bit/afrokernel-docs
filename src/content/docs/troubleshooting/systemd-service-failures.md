---
title: Diagnosing failed systemd services
description: Read status and logs, decode exit codes, and fix the most common reasons a service will not start.
sidebar:
  order: 3
---

## Step 1: status and logs

```bash
systemctl status myapp --no-pager -l
journalctl -u myapp -b --no-pager -n 100
systemctl --failed
```

The `status` output shows the last log lines and the **exit code**, which usually points straight at the cause.

## Step 2: decode the exit code

| Status in `systemctl status` | Meaning | Check |
|---|---|---|
| `status=203/EXEC` | The program in `ExecStart` could not be run | Path correct? Executable bit set? `ls -l` the file |
| `status=217/USER` | The `User=` in the unit does not exist | `id <user>` |
| `status=200/CHDIR` | `WorkingDirectory=` is missing or not accessible | `ls -ld <dir>` |
| `status=1/FAILURE` | The program itself exited with an error | Read the app's own messages in the journal |
| `start-limit-hit` | It crashed and restarted too many times, too quickly | Fix the cause, then `systemctl reset-failed myapp` |

## Step 3: see the unit exactly as systemd sees it

```bash
systemctl cat myapp                 # unit file plus all drop-in overrides
systemd-analyze verify myapp.service
systemctl show myapp -p Environment -p User -p WorkingDirectory
```

## Common causes and fixes

**Port already in use.** Two programs cannot listen on the same port.

```bash
sudo ss -lntp | grep ':8080'
```

**Missing environment variables.** A `.env` file in the app folder is **not** loaded automatically. Tell systemd about it with an override:

```bash
sudo systemctl edit myapp
```

```ini
[Service]
EnvironmentFile=/etc/myapp/myapp.env
```

**Permissions.** The service runs as `User=`, not as you. Test as that user:

```bash
sudo -u myappuser ls /path/the/app/needs
```

**SELinux.** If permissions look correct but access is still denied, check for denials. See [Fixing SELinux denials](/troubleshooting/selinux-denials/).

## After every change

```bash
sudo systemctl daemon-reload      # only needed after editing unit files
sudo systemctl restart myapp
systemctl is-active myapp
```

:::tip
A service that takes about 90 seconds to stop usually ignores `SIGTERM`, so systemd waits for `TimeoutStopSec` before forcing it. Fix the app's shutdown handling, or set a shorter `TimeoutStopSec=` in an override.
:::
