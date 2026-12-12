---
title: Linux server hardening checklist
description: A practical, step-by-step checklist to reduce a Linux server's attack surface, with commands to check each item.
sidebar:
  order: 3
---

Hardening means **removing what an attacker could use**: unneeded software, open ports, weak passwords, excessive privileges. Work through this list on every new server.

## 1. Patch regularly

```bash
sudo dnf upgrade
sudo dnf install dnf-automatic
sudo sed -i 's/^apply_updates = no/apply_updates = yes/' /etc/dnf/automatic.conf
sudo systemctl enable --now dnf-automatic.timer
sudo dnf needs-restarting -r     # is a reboot needed for kernel or library updates?
```

## 2. Remove what you do not use

```bash
systemctl list-unit-files --type=service --state=enabled
sudo ss -lntup                   # every listening port, with its program
```

For each item, ask: *do I need this?* If not:

```bash
sudo systemctl disable --now cups      # example: printing on a server
sudo dnf remove telnet-server
```

## 3. Firewall: allow only what is needed

```bash
sudo firewall-cmd --list-all
sudo firewall-cmd --permanent --remove-service=cockpit   # if unused
sudo firewall-cmd --reload
```

Apps that sit behind a proxy or tunnel should listen on `127.0.0.1` only, not `0.0.0.0`. See [Advanced firewalld](/sysadmin/firewalld-advanced/).

## 4. Keep SELinux enforcing

```bash
getenforce        # must say: Enforcing
```

Fix denials with labels, ports and booleans, never by disabling SELinux. See [Fixing SELinux denials](/troubleshooting/selinux-denials/).

## 5. Harden SSH

Keys only, no root login, limited groups, idle timeout, Fail2ban. See [Advanced SSH and hardening](/services/ssh-advanced/).

## 6. Password policy and account lockout

Password quality rules live in `/etc/security/pwquality.conf`:

```ini
minlen = 14
minclass = 3          # at least 3 of: lowercase, uppercase, digits, symbols
dictcheck = 1
```

Password ageing defaults for new accounts are in `/etc/login.defs` (`PASS_MAX_DAYS`, `PASS_MIN_DAYS`, `PASS_WARN_AGE`).

Lock accounts after repeated failed logins:

```bash
sudo authselect current                         # see the active profile and features
sudo authselect enable-feature with-faillock
```

Then set limits in `/etc/security/faillock.conf` (for example `deny = 5` and `unlock_time = 900`). Check and reset with `faillock --user alice` and `sudo faillock --user alice --reset`.

## 7. Least privilege

- Give each admin their **own** account; never share root.
- Grant sudo per task in `/etc/sudoers.d/` (use `visudo -f`), not full root access to everyone.
- Service accounts: `useradd -r -s /sbin/nologin`.

```bash
sudo grep -rhv -e '^#' -e '^$' /etc/sudoers /etc/sudoers.d/   # review who can do what
getent group wheel
```

## 8. Find risky files

```bash
sudo find / -xdev -type f -perm -0002 2>/dev/null          # world-writable files
sudo find / -xdev -type f -perm -4000 2>/dev/null          # SUID programs: know every one
sudo find / -xdev \( -nouser -o -nogroup \) 2>/dev/null    # files with no valid owner or group
```

## 9. Audit and log

```bash
sudo systemctl enable --now auditd
sudo ausearch -m USER_LOGIN -ts today      # today's logins
sudo journalctl _COMM=sudo --since today   # today's sudo use
```

Send logs to a central server so an attacker cannot erase them. See [Logging](/sysadmin/logging/).

## 10. Scan against a security baseline

**OpenSCAP** checks a system against published security profiles and writes an HTML report:

```bash
sudo dnf install openscap-scanner scap-security-guide
ls /usr/share/xml/scap/ssg/content/              # pick the data stream for your OS version
oscap info /usr/share/xml/scap/ssg/content/ssg-rhel9-ds.xml | grep -i profile   # list available profiles
sudo oscap xccdf eval --profile <profile-id> \
  --report /tmp/scap-report.html \
  /usr/share/xml/scap/ssg/content/ssg-rhel9-ds.xml
```

Open the report, read each failed rule, and fix what makes sense for your server. Do not apply automatic "remediation" blindly on production.

## Real example: how afrokernel.com is protected

- The web app listens on **127.0.0.1** only, and Cloudflare Tunnel connects **outbound**, so no web ports are open to the internet.
- The firewall allows only **SSH** (and DHCPv6).
- Admin-only server functions **check the role on the server**, enforced by an automated CI test.
- Deployments use a **dedicated user** with sudo limited to two specific scripts.
- The database listens on **localhost** with an unprivileged database user.

## Hands-on lab

1. List enabled services and listening ports on a VM, and disable two you do not need.
2. Set a 14-character minimum password length and enable faillock. Test with a wrong password five times.
3. Find all SUID programs and look up what each one is for.
4. Run an OpenSCAP scan, open the HTML report, and fix three failed rules.
