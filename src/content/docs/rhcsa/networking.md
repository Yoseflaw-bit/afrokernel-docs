---
title: "8. Basic networking"
description: "RHCSA: configure IPv4 and IPv6 with nmcli, hostname and name resolution, and services at boot."
sidebar:
  order: 9
---

## Look first

```bash
ip -br addr              # brief: interfaces and addresses
ip route                 # routing table and default gateway
nmcli device status      # devices and their connections
nmcli connection show    # connection profiles
```

A **device** is the network card (for example `eth0`). A **connection** is a saved profile of settings applied to a device.

## Static IPv4

```bash
sudo nmcli connection modify "eth0" \
  ipv4.addresses 192.168.10.20/24 \
  ipv4.gateway 192.168.10.1 \
  ipv4.dns 192.168.10.1 \
  ipv4.method manual
sudo nmcli connection up "eth0"
```

Add a second address to the same profile:

```bash
sudo nmcli connection modify "eth0" +ipv4.addresses 192.168.10.21/24
```

## Static IPv6

```bash
sudo nmcli connection modify "eth0" \
  ipv6.addresses 2001:db8:10::20/64 \
  ipv6.gateway 2001:db8:10::1 \
  ipv6.method manual
sudo nmcli connection up "eth0"
ip -6 addr show eth0
ping -6 2001:db8:10::1
```

## Create a new connection profile

```bash
sudo nmcli connection add con-name static-eth1 ifname eth1 type ethernet \
  ipv4.method manual ipv4.addresses 10.0.0.5/24 ipv4.gateway 10.0.0.1 \
  connection.autoconnect yes
sudo nmcli connection up static-eth1
```

`connection.autoconnect yes` makes the connection come up automatically at boot.

:::tip
Prefer a menu? `nmtui` gives you the same settings in a text interface, which is handy when you forget a property name.
:::

## Hostname

```bash
hostnamectl
sudo hostnamectl set-hostname server1.lab.example.com
```

## Hostname resolution

Static entries go in `/etc/hosts`:

```
192.168.10.30   db1.lab.example.com   db1
```

DNS servers are set on the connection, and NetworkManager writes `/etc/resolv.conf`:

```bash
sudo nmcli connection modify "eth0" ipv4.dns "192.168.10.1 1.1.1.1"
sudo nmcli connection modify "eth0" ipv4.dns-search lab.example.com
sudo nmcli connection modify "eth0" ipv4.ignore-auto-dns yes   # ignore DHCP-provided DNS
sudo nmcli connection up "eth0"
cat /etc/resolv.conf
```

Test resolution:

```bash
getent hosts db1          # uses /etc/hosts AND DNS, like applications do
dig server1.lab.example.com
```

## Network services at boot

```bash
sudo systemctl enable --now sshd
sudo systemctl is-enabled NetworkManager
```

Opening ports for those services is covered in [Security](/rhcsa/security/).

## Practice tasks

1. Give `eth0` the static IPv4 address `192.168.10.50/24`, gateway `.1`, and DNS `192.168.10.1`.
2. Add the IPv6 address `2001:db8::50/64` to the same connection.
3. Set the hostname to `node1.lab.example.com`, persistently.
4. Make `files.lab.example.com` resolve to `192.168.10.60` without using DNS.
5. Reboot and confirm that every setting survived.
