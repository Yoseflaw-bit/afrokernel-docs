---
title: "6. Ports, TCP and UDP"
description: How one server runs many services at once, what ports are, and the difference between TCP and UDP. Explained from the basics.
sidebar:
  order: 6
---

An IP address gets a packet to the right **device**. But one server might run a website, SSH and a database at the same time. How does a packet reach the right **program**? With a **port**.

## Ports: the apartment number

Back to the post office. An IP address is the street address of a building. A **port** is the apartment number inside it.

```
Server 192.168.1.20  (the building)
 ├── port 22   SSH         (apartment 22)
 ├── port 80   web, HTTP   (apartment 80)
 ├── port 443  web, HTTPS  (apartment 443)
 └── port 5432 PostgreSQL  (apartment 5432)
```

A full address for a service is the IP address plus the port, written with a colon: `192.168.1.20:443`.

- Ports are numbers from **0 to 65535**.
- A program **listens** on a port: it waits there for packets.
- Only one program can listen on a given port (and IP address) at a time. That's why "address already in use" is a common error when two programs want the same port.

## Well-known ports

Common services use agreed port numbers, so everyone knows where to knock:

| Port | Service | What it's for |
| --- | --- | --- |
| 22 | SSH | Remote login to Linux servers |
| 25 | SMTP | Sending email between mail servers |
| 53 | DNS | Name lookups (Part 5) |
| 67 / 68 | DHCP | Automatic IP addresses (Part 7) |
| 80 | HTTP | Web pages, unencrypted |
| 123 | NTP | Keeping clocks in sync |
| 443 | HTTPS | Web pages, encrypted |
| 389 / 636 | LDAP / LDAPS | Directory services, like Active Directory |
| 3306 | MySQL / MariaDB | Database |
| 5432 | PostgreSQL | Database |
| 8080 | (common choice) | Alternative web port, often for apps behind nginx |

Ports below 1024 are **privileged**: on Linux, only root (or a program given special permission) can listen on them. That's why web apps often listen on a high port like 8080, behind nginx on 80 and 443.

## Your side has a port too

When your browser connects to `afrokernel.com:443`, your computer also picks a temporary port for itself, like `51834`, so the replies come back to the right browser tab. These are called **ephemeral** (short-lived) ports.

```
Your laptop 192.168.1.20:51834  ─────►  Server 104.21.40.12:443
Your laptop 192.168.1.20:51834  ◄─────  Server 104.21.40.12:443  (the reply)
```

## TCP and UDP: two ways to deliver

Ports come in two families, depending on how the delivery works.

| | TCP | UDP |
| --- | --- | --- |
| Comparison | A phone call: connect first, then talk, and you know if the other side heard | A postcard: just send it, no confirmation |
| Checks that everything arrives | Yes: lost packets are sent again | No |
| Keeps packets in order | Yes | No |
| Speed | A little slower, because of the checks | Faster, less overhead |
| Used for | Web (HTTP/HTTPS), SSH, email, databases | DNS lookups, video calls, streaming, NTP, DHCP |

The same port number can exist in both families: DNS uses **UDP 53** for normal lookups and **TCP 53** for large answers.

## The TCP handshake

Before a TCP conversation starts, the two sides do a quick three-step greeting, the **handshake**:

```
Client                                  Server
  │ ── SYN ──────────────────────────────► │   "Hello, can we talk?"
  │ ◄───────────────────────────── SYN-ACK │   "Yes, I hear you. Can you hear me?"
  │ ── ACK ──────────────────────────────► │   "Yes. Let's go."
  │ ═══════════ data flows ══════════════ │
```

This handshake explains two common error messages:

| Error | What happened | Usual cause |
| --- | --- | --- |
| **Connection refused** | The server answered "no one is listening on that port" | The service isn't running, or listens on a different port |
| **Connection timed out** | No answer at all | A firewall silently dropped the packets, or the server is unreachable |

"Refused" is actually good news when troubleshooting: the network works, the machine answered, only the service is missing.

## Firewalls work with ports

A **firewall** decides which packets may come in or go out, usually by port. On RHEL-family servers, that's **firewalld**:

| Command | What it does |
| --- | --- |
| `sudo firewall-cmd --list-all` | Show which services and ports are allowed in |
| `sudo firewall-cmd --permanent --add-service=https` | Allow HTTPS (port 443) permanently |
| `sudo firewall-cmd --permanent --add-port=8080/tcp` | Allow a specific port |
| `sudo firewall-cmd --reload` | Apply permanent changes |

A service can be running perfectly and still be unreachable, because the firewall blocks its port. Always check both.

## See it on your own Linux machine

These commands only look.

| Command | What it shows |
| --- | --- |
| `sudo ss -lntp` | Programs **listening** on **TCP** ports: the port, and which program owns it |
| `sudo ss -lnup` | The same for **UDP** |
| `ss -tn` | Current TCP connections, with both sides' IP addresses and ports |
| `nc -zv afrokernel.com 443` | Test if a TCP port is open on another machine (needs the `nmap-ncat` package) |
| `curl -I https://afrokernel.com` | Connect to port 443 and show the web server's reply headers |
| `cat /etc/services \| less` | The standard list of service names and port numbers |

In `ss` output, `0.0.0.0:22` or `*:22` means "listening on every IP address of this machine", and `127.0.0.1:8008` means "only reachable from this machine itself". That's exactly how the AfroKernel contact app is kept private behind nginx.

## Words to remember

| Word | Meaning |
| --- | --- |
| Port | A number (0–65535) that says which program on a device a packet is for |
| Listening | A program waiting for connections on a port |
| Well-known port | An agreed port for a common service, like 22 for SSH |
| Ephemeral port | A temporary port your side picks for one connection |
| TCP | Reliable delivery with a connection and checks, like a phone call |
| UDP | Quick delivery without checks, like a postcard |
| Handshake | TCP's three-step greeting: SYN, SYN-ACK, ACK |
| Firewall | Decides which packets are allowed, usually by port |

**Previous:** [Part 5 – DNS](../05-dns/) · **Next:** [Part 7 – DHCP, NAT and home networks](../07-dhcp-nat-and-private-addresses/)
