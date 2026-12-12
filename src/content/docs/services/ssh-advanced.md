---
title: Advanced SSH and hardening
description: SSH client config, agents, jump hosts, port forwarding, hardening sshd, and blocking brute-force attacks with Fail2ban.
sidebar:
  order: 5
---

Start with [SSH basics](/developers/ssh-basics/) if you have not set up key login yet.

## Client shortcuts: ~/.ssh/config

Stop typing long commands:

```
# ~/.ssh/config   (chmod 600)
Host web1
    HostName 192.168.50.10
    User ansible
    IdentityFile ~/.ssh/id_ed25519

Host lab-*
    User ygessese-admin
    ServerAliveInterval 60
```

Now `ssh web1` does the same as `ssh -i ~/.ssh/id_ed25519 ansible@192.168.50.10`, and `scp`, `rsync` and Ansible use these settings too.

## The SSH agent: type your passphrase once

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519       # asks for the passphrase once
ssh-add -l                      # list loaded keys
```

## Jump hosts

Reach an internal server **through** a bastion host in one command:

```bash
ssh -J bastion.example.com admin@10.0.0.20
```

Or in `~/.ssh/config`:

```
Host internal-db
    HostName 10.0.0.20
    ProxyJump bastion.example.com
```

## Port forwarding (tunnels)

| Type | Command | Use it to |
|---|---|---|
| Local | `ssh -L 8080:127.0.0.1:80 web1` | Open `http://localhost:8080` on your PC and reach web1's port 80 |
| Remote | `ssh -R 9000:127.0.0.1:3000 server` | Let `server` reach port 3000 on **your** machine |
| Dynamic | `ssh -D 1080 server` | A SOCKS proxy: browse "from" the server |

Local forwarding is perfect for admin panels that should never be exposed, such as Cockpit (`-L 9090:127.0.0.1:9090`).

## Harden the SSH server

Use a drop-in file. sshd uses the **first** value it reads, and drop-ins load alphabetically, so start the name with `01-`:

```
# /etc/ssh/sshd_config.d/01-hardening.conf
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3
LoginGraceTime 30
ClientAliveInterval 300
ClientAliveCountMax 2
AllowGroups wheel sshusers
X11Forwarding no
```

```bash
sudo sshd -t                                  # syntax check: no output means OK
sudo sshd -T | grep -Ei 'permitroot|password|allowgroups'   # the settings actually in effect
sudo systemctl reload sshd
```

:::danger
Keep your current session open and test a **new** login in a second window before you disconnect. A mistake in `AllowGroups` or disabling passwords before keys work locks you out.
:::

`ClientAliveInterval 300` with `ClientAliveCountMax 2` disconnects idle sessions after about 10 minutes.

## Changing the SSH port (optional)

A different port reduces log noise from bots, but it is **not** real security. If you change it, tell SELinux and the firewall:

```bash
sudo semanage port -a -t ssh_port_t -p tcp 2222
sudo firewall-cmd --permanent --add-port=2222/tcp && sudo firewall-cmd --reload
# then set "Port 2222" in your drop-in file, test sshd -t, and reload
```

## Fail2ban: ban brute-force attackers

Fail2ban watches logs and temporarily blocks IP addresses that fail to log in too often.

```bash
sudo dnf install fail2ban          # from EPEL on RHEL
```

```ini
# /etc/fail2ban/jail.local
[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 5
ignoreip = 127.0.0.1/8 192.168.50.0/24

[sshd]
enabled = true
```

```bash
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
sudo fail2ban-client set sshd unbanip 203.0.113.7    # unban someone
```

`ignoreip` keeps your own lab network from being banned by accident.

## Why SFTP, not FTP

Classic **FTP** sends usernames, passwords and files **unencrypted**, and needs extra ports opened. **SFTP** runs inside SSH: one port, the same keys, and everything encrypted. On a modern server you rarely need an FTP service at all.

```bash
sftp web1
sftp> put report.pdf
sftp> get /var/log/messages
sftp> bye
```

## Hands-on lab

1. Create `~/.ssh/config` entries for two lab servers, and connect using the short names.
2. Reach a web server's port 80 through a local SSH tunnel.
3. Apply the hardening drop-in, verify with `sshd -T`, and test a new login before closing your session.
4. Install Fail2ban, fail SSH logins on purpose from another VM, and watch the ban appear.
