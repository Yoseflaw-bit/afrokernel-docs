---
title: DNS server with BIND
description: How DNS works, record types, and building a primary DNS server with forward and reverse zones on RHEL.
sidebar:
  order: 3
---

**DNS** turns names into IP addresses (and back). Running your own DNS server is how labs and companies give every machine a name.

## How a lookup works

```
Your PC ──"web1.lab.example.com?"──▶ resolver (your DNS server)
                                          │ not in cache?
                                          ├──▶ root servers ──▶ ".com is over there"
                                          ├──▶ .com servers ──▶ "example.com is over there"
                                          └──▶ example.com's servers ──▶ "192.168.50.10"
Your PC ◀──────────── answer (cached for TTL seconds) ──────────┘
```

## Record types

| Record | Purpose | Example |
|---|---|---|
| `A` | Name → IPv4 | `web1 IN A 192.168.50.10` |
| `AAAA` | Name → IPv6 | `web1 IN AAAA 2001:db8::10` |
| `CNAME` | Alias → another name | `www IN CNAME web1` |
| `MX` | Mail server for the domain | `@ IN MX 10 mail` |
| `NS` | Name servers for the zone | `@ IN NS ns1` |
| `TXT` | Free text (SPF, verification) | `@ IN TXT "v=spf1 -all"` |
| `PTR` | IP → name (reverse) | `10 IN PTR web1.lab.example.com.` |
| `SOA` | Zone settings and serial number | (one per zone, at the top) |

## Install BIND

```bash
sudo dnf install bind bind-utils
```

## Configure the server

Edit `/etc/named.conf`. Change these lines inside `options { ... }` so other machines can query it:

```
listen-on port 53 { any; };
allow-query     { localhost; 192.168.50.0/24; };
recursion yes;
```

Then add your zones at the end of the file:

```
zone "lab.example.com" IN {
    type primary;
    file "lab.example.com.zone";
    allow-update { none; };
};

zone "50.168.192.in-addr.arpa" IN {
    type primary;
    file "192.168.50.rev";
    allow-update { none; };
};
```

The reverse zone name is the network **backwards** plus `.in-addr.arpa`.

`type primary` and `primaries` are the modern keywords. Very old BIND versions only understand the legacy names `type master` and `masters`. Use those if `named-checkconf` rejects the new ones.

:::caution
Only allow queries from networks you trust. An open recursive resolver on the internet gets abused for attacks.
:::

## Forward zone file

```
; /var/named/lab.example.com.zone
$TTL 1h
@   IN SOA ns1.lab.example.com. admin.lab.example.com. (
        2026121101 ; serial: YYYYMMDDnn, INCREASE on every change
        1h         ; refresh
        15m        ; retry
        1w         ; expire
        1h )       ; negative cache TTL
    IN NS  ns1.lab.example.com.
    IN MX  10 mail.lab.example.com.

ns1   IN A     192.168.50.5
web1  IN A     192.168.50.10
db1   IN A     192.168.50.21
mail  IN A     192.168.50.25
www   IN CNAME web1
```

A **trailing dot** (`ns1.lab.example.com.`) means "complete name". Without it, BIND appends the zone name: `web1` becomes `web1.lab.example.com`.

## Reverse zone file

```
; /var/named/192.168.50.rev
$TTL 1h
@   IN SOA ns1.lab.example.com. admin.lab.example.com. (
        2026121101 1h 15m 1w 1h )
    IN NS  ns1.lab.example.com.

5    IN PTR ns1.lab.example.com.
10   IN PTR web1.lab.example.com.
21   IN PTR db1.lab.example.com.
25   IN PTR mail.lab.example.com.
```

## Check, secure and start

```bash
sudo named-checkconf
sudo named-checkzone lab.example.com /var/named/lab.example.com.zone
sudo named-checkzone 50.168.192.in-addr.arpa /var/named/192.168.50.rev
sudo chown root:named /var/named/lab.example.com.zone /var/named/192.168.50.rev
sudo chmod 640 /var/named/lab.example.com.zone /var/named/192.168.50.rev
sudo restorecon -v /var/named/*
sudo firewall-cmd --permanent --add-service=dns && sudo firewall-cmd --reload
sudo systemctl enable --now named
```

## Test it

```bash
dig @192.168.50.5 web1.lab.example.com +short     # → 192.168.50.10
dig @192.168.50.5 www.lab.example.com              # CNAME → web1 → A
dig @192.168.50.5 -x 192.168.50.10 +short          # reverse → web1.lab.example.com.
dig @192.168.50.5 lab.example.com MX +short
```

## Point clients at your server

```bash
sudo nmcli connection modify "ens192" ipv4.dns 192.168.50.5 ipv4.dns-search lab.example.com
sudo nmcli connection up "ens192"
getent hosts web1          # short name works thanks to dns-search
```

## Making changes safely

1. Edit the zone file.
2. **Increase the serial number.** Secondary servers only copy the zone when it grows.
3. `named-checkzone`, then `sudo rndc reload lab.example.com`.

## A secondary server (for redundancy)

On the **primary**, allow transfers to the secondary inside the zone block: `allow-transfer { 192.168.50.6; };`. On the **secondary**:

```
zone "lab.example.com" IN {
    type secondary;
    primaries { 192.168.50.5; };
    file "slaves/lab.example.com.zone";
};
```

## Troubleshooting

| Symptom | Check |
|---|---|
| `SERVFAIL` | `journalctl -u named -n 50`. Usually a zone file error or permissions |
| Changes not visible | Serial not increased, or a client/resolver still caching (wait for the TTL) |
| Works on the server, not from clients | `listen-on`, `allow-query`, firewall |
| Reverse lookup fails | Zone name not reversed correctly, or the PTR name lacks its trailing dot |

DNSSEC adds cryptographic signatures so resolvers can verify answers were not forged. It is worth learning after the basics work. See also [Troubleshooting DNS resolution](/troubleshooting/dns-resolution/).

## Hands-on lab

1. Install BIND and create the forward and reverse zones above for your lab network.
2. Validate them with `named-checkconf` and `named-checkzone`, then start `named`.
3. Test A, CNAME, MX and PTR lookups with `dig`.
4. Add a new host record, increase the serial, reload, and resolve it from a client.
