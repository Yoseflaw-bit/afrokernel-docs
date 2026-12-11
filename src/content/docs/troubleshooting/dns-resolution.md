---
title: Troubleshooting DNS resolution
description: Find out why a name will not resolve, whether the problem is local, your DNS server, or the internet.
sidebar:
  order: 4
---

## Two kinds of lookup

These commands look similar but do not ask the same question:

```bash
getent hosts example.com     # what APPLICATIONS see (uses /etc/nsswitch.conf, /etc/hosts, then DNS)
dig example.com              # asks a DNS server directly, ignores /etc/hosts
```

If `getent` and `dig` disagree, look in `/etc/hosts` first.

## Work from the inside out

```bash
cat /etc/resolv.conf                     # which DNS servers am I using?
dig example.com                          # via my configured server
dig @1.1.1.1 example.com +short          # via a public resolver
dig example.com +trace                   # walk the chain from the root servers
```

| Result | Likely cause |
|---|---|
| Public resolver works, yours does not | Your internal DNS server (stale cache, forwarding, ACL) |
| Both fail | The record really does not exist, or the domain's DNS is broken |
| `dig` works, the app fails | `/etc/hosts`, `nsswitch.conf`, or the app caches its own results |

## Stale and negative caching

DNS servers also remember **"this name does not exist"** (negative caching). If you query a name *before* creating its record, your internal DNS server may keep answering "no such name" for a while afterwards, even though the public internet already sees the new record. Querying a public resolver directly proves the record is fine; then flush or wait out your internal server's cache.

## Changing DNS servers on RHEL

On RHEL, NetworkManager writes `/etc/resolv.conf`, so manual edits get overwritten. Change the connection instead:

```bash
nmcli connection show
sudo nmcli connection modify "ens192" ipv4.dns "192.168.40.10 1.1.1.1"
sudo nmcli connection up "ens192"
cat /etc/resolv.conf
```

Replace `ens192` with your connection name from `nmcli connection show`.

:::tip
Testing a website before DNS is ready? Make `curl` skip DNS entirely:
`curl -I --resolve example.com:443:203.0.113.10 https://example.com`
:::
