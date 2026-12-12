---
title: Advanced firewalld
description: Zones, sources, rich rules, port forwarding and rate limiting with firewalld, and how it relates to nftables and iptables.
sidebar:
  order: 8
---

The basics (`--add-service`, `--permanent`, `--reload`) are in [Security (RHCSA)](/rhcsa/security/). This guide goes further.

## Zones: trust levels

A **zone** is a set of rules. Each network interface, or source network, belongs to one zone.

| Zone | Default behaviour |
|---|---|
| `drop` | Silently drop everything incoming |
| `block` | Reject incoming with a "prohibited" reply |
| `public` | Untrusted: only selected services (the usual default) |
| `internal` / `home` | More trusted networks |
| `trusted` | Accept everything |

```bash
firewall-cmd --get-active-zones
firewall-cmd --get-default-zone
sudo firewall-cmd --permanent --zone=internal --change-interface=ens224   # second NIC to "internal"
sudo firewall-cmd --reload
```

## Sources: rules by who is connecting

Send traffic from your admin network to a more trusted zone:

```bash
sudo firewall-cmd --permanent --zone=internal --add-source=192.168.50.0/24
sudo firewall-cmd --permanent --zone=internal --add-service=ssh
sudo firewall-cmd --permanent --zone=public --remove-service=ssh   # SSH now only from 192.168.50.0/24
sudo firewall-cmd --reload
```

:::danger
When changing SSH rules on a remote server, test in **runtime** first (without `--permanent`). If you lock yourself out, a reboot or `firewall-cmd --reload` restores the permanent rules. Only make it permanent once you have confirmed access.
:::

## Rich rules: precise control

```bash
# allow HTTPS only from one network
sudo firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="10.0.0.0/24" service name="https" accept'

# block one troublesome address completely
sudo firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="203.0.113.7" drop'

# log and reject telnet attempts (at most 2 log lines per minute)
sudo firewall-cmd --permanent --add-rich-rule='rule service name="telnet" log prefix="telnet-attempt " level="info" limit value="2/m" reject'

# rate-limit new SSH connections to 3 per minute
sudo firewall-cmd --permanent --add-rich-rule='rule service name="ssh" accept limit value="3/m"'

sudo firewall-cmd --reload
sudo firewall-cmd --list-rich-rules
sudo firewall-cmd --permanent --remove-rich-rule='rule family="ipv4" source address="203.0.113.7" drop'
```

## Port forwarding

Redirect incoming port 80 to an app on port 8080 on the same machine:

```bash
sudo firewall-cmd --permanent --add-forward-port=port=80:proto=tcp:toport=8080
sudo firewall-cmd --reload
```

## Save what you tested

```bash
sudo firewall-cmd --runtime-to-permanent     # make the current (tested) runtime rules permanent
```

## Emergency: panic mode

```bash
sudo firewall-cmd --panic-on     # drops ALL traffic, including your SSH session!
sudo firewall-cmd --panic-off
```

Only use it from the console, for example while handling an active attack.

## iptables, nftables and firewalld

| | Role |
|---|---|
| **netfilter** | The packet-filtering engine inside the kernel |
| **iptables** | The classic command for writing netfilter rules (legacy on modern RHEL) |
| **nftables** (`nft`) | The modern replacement for iptables |
| **firewalld** | A friendly manager that writes nftables rules for you |

On RHEL, use **firewalld** for day-to-day work. To see what it generated underneath:

```bash
sudo nft list ruleset | less
```

Do not mix hand-written `nft` or `iptables` rules with firewalld on the same server: they can overwrite each other.

## Hands-on lab

1. Allow SSH only from your lab network using a source in the `internal` zone, and confirm that another network cannot connect.
2. Add a rich rule that drops one test IP, verify it with `--list-rich-rules`, then remove it.
3. Forward port 80 to 8080 and test with `curl`.
4. Look at the nftables rules firewalld created with `nft list ruleset`.
