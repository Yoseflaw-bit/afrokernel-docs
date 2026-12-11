---
title: The Cockpit web console
description: Manage a Linux server from your browser with Cockpit, and keep it secure.
sidebar:
  order: 5
---

**Cockpit** is a web-based admin panel for Linux servers. From a browser you can see performance graphs, read logs, manage services, storage, networking, users, updates and containers, and open a terminal. It is great for learning: change something in Cockpit, then find the same setting on the command line.

## Install and start

```bash
sudo dnf install cockpit                     # Ubuntu: sudo apt install cockpit
sudo systemctl enable --now cockpit.socket
sudo firewall-cmd --permanent --add-service=cockpit   # RHEL (firewalld)
sudo firewall-cmd --reload
```

Open `https://<server-ip>:9090` and log in with a normal Linux account. Your browser will warn about the certificate at first, because Cockpit creates a self-signed one.

:::note
Cockpit uses **socket activation**: it only starts when someone connects, so it uses no resources while idle.
:::

## Admin actions

Click **Turn on administrative access** (top right) to use your sudo rights. Without it, you can look but not change system settings.

## Useful add-ons

```bash
sudo dnf install cockpit-podman        # manage containers
sudo dnf install cockpit-storaged      # disks, LVM, filesystems
sudo dnf install cockpit-files         # browse and edit files (where available)
```

## Keep it safe

:::danger
Never expose port 9090 directly to the internet. Cockpit gives full control of the server.
:::

- Reach it only from your **local network** or over a VPN or **SSH tunnel**:

  ```bash
  ssh -L 9090:127.0.0.1:9090 you@server
  ```

  Then browse to `https://localhost:9090`.
- Use strong passwords, or better, SSH keys plus sudo.
- If you do not use it, remove it from the firewall: `sudo firewall-cmd --permanent --remove-service=cockpit && sudo firewall-cmd --reload`.

## Try it

1. Install Cockpit and log in through an SSH tunnel.
2. Find the **Logs** page and filter for errors from today.
3. Stop and start a service from Cockpit, then confirm with `systemctl status` on the command line.
