---
title: Networking basics
description: IP addresses, ports, DNS and the commands to check them, explained without jargon.
sidebar:
  order: 9
---

## Four ideas you need

| Idea | Simple analogy | Example |
|---|---|---|
| **IP address** | A building's street address | `192.168.50.10` |
| **Port** | A numbered door into that building | `22` for SSH, `443` for HTTPS |
| **DNS** | The phone book that turns names into addresses | `afrokernel.com` → `104.21.30.224` |
| **Gateway** | The exit road out of your neighbourhood | your router, e.g. `192.168.50.1` |

## Check your own network

```bash
ip -br addr          # my IP addresses (brief)
ip route             # "default via ..." is my gateway
cat /etc/resolv.conf # which DNS servers I use
hostname -I          # just my IP addresses
```

## Test connections, step by step

Work outwards, one hop at a time:

```bash
ping -c 3 192.168.50.1     # 1. can I reach my gateway?
ping -c 3 1.1.1.1          # 2. can I reach the internet by IP?
ping -c 3 google.com       # 3. does DNS work too?
dig google.com +short      # 4. what does DNS answer?
curl -I https://google.com # 5. does the website respond?
```

If step 2 works but step 3 fails, the problem is **DNS**, not the network.

## What is listening on my machine?

```bash
sudo ss -lntp
```

```
State   Local Address:Port   Process
LISTEN  0.0.0.0:22           sshd
LISTEN  127.0.0.1:3000       node
```

- `0.0.0.0:22`: SSH accepts connections from **any** network.
- `127.0.0.1:3000`: this app only accepts connections from **this machine**, which is a good security choice.

## Common ports

| Port | Service |
|---|---|
| 22 | SSH |
| 53 | DNS |
| 80 | HTTP |
| 443 | HTTPS |
| 3306 | MySQL / MariaDB |
| 5432 | PostgreSQL |

## Try it

1. Find your IP address and gateway.
2. Run the five-step connection test above.
3. List the listening ports and identify each service.

More detail: [Basic networking (RHCSA)](/rhcsa/networking/) and [Troubleshooting DNS](/troubleshooting/dns-resolution/).
