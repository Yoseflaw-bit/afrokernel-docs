---
title: "5. DNS: names into numbers"
description: How a name like afrokernel.com becomes an IP address, the common record types, and how DNS works on Linux. Explained from the basics.
sidebar:
  order: 5
---

So far, every packet needed an **IP address**. But nobody types `104.21.40.12` into a browser: we type `afrokernel.com`. **DNS** (Domain Name System) is what turns names into IP addresses.

## The phone book of the internet

DNS works like the contacts list on your phone. You tap a name, and your phone looks up the number for you. On a network:

1. You type `afrokernel.com`.
2. Your computer asks DNS: *"What's the IP address for afrokernel.com?"*
3. DNS answers: *"104.21.40.12"* (for example).
4. Your computer sends its packets to that IP address, as in Parts 1–4.

Names exist for people; computers only use the numbers. And because the name stays the same when a site moves to a new server, only the DNS answer has to change.

## How a name is read

A domain name is read **from right to left**, from the most general part to the most specific:

```
     www . afrokernel . com .
      │        │         │   └─ the root (the starting point of all DNS; usually hidden)
      │        │         └───── top-level domain (TLD): .com, .org, .et, .uk
      │        └─────────────── the domain someone registered: afrokernel
      └──────────────────────── a name inside that domain (a "subdomain"): www
```

## How a lookup actually works

Your computer doesn't know every name in the world, and neither does any one server. A lookup is a chain of questions, but it's fast, and most answers are remembered (**cached**) along the way.

```
Your computer ── "afrokernel.com?" ──► Resolver (your router, your provider, or 1.1.1.1)
                                          │  Not in my memory, let me find out:
                                          ├─► Root servers:  "Ask the .com servers."
                                          ├─► .com servers:  "Ask afrokernel.com's own DNS servers."
                                          └─► afrokernel.com's DNS servers: "104.21.40.12"
Your computer ◄── "104.21.40.12" ──────────┘  (and it remembers the answer for a while)
```

| Part | Its job |
| --- | --- |
| **Resolver** | Does the asking on your behalf, and remembers answers. Usually your router, your company's DNS server, or a public one like 1.1.1.1 or 8.8.8.8 |
| **Root servers** | Know where each top-level domain (.com, .org) is handled |
| **TLD servers** | Know which DNS servers are responsible for each domain under them |
| **Authoritative servers** | Hold the real answers for one domain. For afrokernel.com, that's Cloudflare |

Before asking anyone, Linux first checks the file **`/etc/hosts`**, a small local list of names and addresses. A line there wins over DNS, which is handy for testing and a classic cause of confusion when someone forgets it's there.

## DNS records: different kinds of answer

A domain can hold several kinds of information, called **records**:

| Record | What it holds | Example |
| --- | --- | --- |
| **A** | The IPv4 address for a name | `afrokernel.com → 104.21.40.12` |
| **AAAA** | The IPv6 address for a name | `afrokernel.com → 2606:4700:...` |
| **CNAME** | "This name is another name for that one" | `www.afrokernel.com → afrokernel.com` |
| **MX** | Which servers receive email for the domain | `gmail.com → gmail-smtp-in.l.google.com` |
| **TXT** | Any text, often for proving ownership or email security | `google-site-verification=...` |
| **NS** | Which servers are authoritative for the domain | `afrokernel.com → ...ns.cloudflare.com` |
| **PTR** | The reverse: from an IP address back to a name | `8.8.8.8 → dns.google` |

You already used some of these: the AfroKernel contact form checks a visitor's **MX** record to see if their email domain can receive mail, and Google Search Console verified your site with a **TXT** record.

## TTL: how long answers are remembered

Every DNS answer comes with a **TTL** (time to live), in seconds. It tells resolvers how long they may remember the answer before asking again. A TTL of `300` means 5 minutes.

That's why, after you change a DNS record, some people see the new address right away and others still see the old one for a while: their resolver is still using a remembered answer.

## DNS on a Linux server

| File or command | What it does |
| --- | --- |
| `/etc/hosts` | Local name list, checked first |
| `/etc/resolv.conf` | Which DNS servers (resolvers) this machine asks. On RHEL-family systems, NetworkManager writes this file, so don't edit it by hand |
| `nmcli connection modify ens192 ipv4.dns "1.1.1.1 8.8.8.8"` then `nmcli connection up ens192` | Set the DNS servers the right way, permanently |

## Asking DNS yourself

`dig` is the standard tool. On RHEL it comes in the `bind-utils` package (`sudo dnf install bind-utils`).

| Command | What it shows |
| --- | --- |
| `dig afrokernel.com` | The full answer, including the TTL and which server answered |
| `dig +short afrokernel.com` | Just the IP addresses |
| `dig MX gmail.com +short` | Gmail's mail servers |
| `dig @8.8.8.8 afrokernel.com +short` | Ask a specific DNS server directly, to compare answers |
| `dig -x 8.8.8.8 +short` | Reverse lookup: the name for an IP address |
| `getent hosts afrokernel.com` | The answer the way programs on this machine see it, including `/etc/hosts` |

## A common real problem

**"I can ping 8.8.8.8, but websites don't load."**

That pattern points straight at DNS: the network and routing work (the ping proves it), but names aren't being turned into addresses.

1. `dig +short afrokernel.com` returns nothing or times out → DNS isn't answering.
2. `cat /etc/resolv.conf` → check which `nameserver` lines are listed.
3. `dig @1.1.1.1 afrokernel.com +short` works → the public resolver is fine, so the configured one is the problem.
4. Fix the DNS servers with `nmcli`, as shown above, then test again.

The rule of thumb: **ping an IP address first, then a name.** If the IP works and the name doesn't, it's DNS.

## Words to remember

| Word | Meaning |
| --- | --- |
| DNS | The system that turns names into IP addresses |
| Domain name | A human-friendly name, read right to left (`www.afrokernel.com`) |
| Resolver | The server that does lookups for you and remembers answers |
| Authoritative server | The server that holds the real answers for a domain |
| Record (A, AAAA, CNAME, MX, TXT) | One kind of information stored for a name |
| TTL | How long an answer may be remembered, in seconds |
| `/etc/hosts` | A local list of names, checked before DNS |
| Cache | Remembered answers, which make DNS fast |

**Previous:** [Part 4 – Gateways and routing](../04-gateways-and-routing/) · **Next:** [Part 6 – Ports, TCP and UDP](../06-ports-tcp-and-udp/)
