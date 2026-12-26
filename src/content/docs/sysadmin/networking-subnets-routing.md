---
title: Networking quick reference
description: IPv4 and IPv6 addresses, subnet masks and CIDR made simple, plus routing, static routes and tracing network paths.
sidebar:
  order: 7
---

> **New to networking?** Start with [Networking Basics, Part 1](/networking/01-how-networks-work/). This page is the quick reference: tables, commands and a hands-on lab.

## IPv4 addresses and masks

An IPv4 address is 32 bits, written as four numbers from 0 to 255: `192.168.50.10`. The **subnet mask** says which part is the **network** and which part is the **host**.

```
Address:  192.168.50.10
Mask:     255.255.255.0      (= /24: the first 24 bits are the network)
Network:  192.168.50.0       (the "street")
Host:                   .10  (the "house number")
```

**CIDR** notation writes the mask as a number of network bits: `192.168.50.10/24`.

## Subnet cheat sheet

| CIDR | Mask | Addresses | Usable hosts |
|---|---|---|---|
| /16 | 255.255.0.0 | 65,536 | 65,534 |
| /23 | 255.255.254.0 | 512 | 510 |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Usable hosts = addresses − 2: the first address is the **network** address, and the last is the **broadcast** address.

**Example:** `192.168.50.70/26`. A /26 block has 64 addresses, so the blocks are .0, .64, .128 and .192. 70 falls in the .64 block:

| | Address |
|---|---|
| Network | 192.168.50.64 |
| First host | 192.168.50.65 |
| Last host | 192.168.50.126 |
| Broadcast | 192.168.50.127 |

Let the computer check your maths:

```bash
ipcalc 192.168.50.70/26
```

## Private and special ranges

| Range | Use |
|---|---|
| `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | Private networks (home, office, lab) |
| `127.0.0.0/8` | Loopback: this machine |
| `169.254.0.0/16` | Link-local: no DHCP answer was received (a warning sign) |

## IPv6 in brief

IPv6 addresses are 128 bits, written in hexadecimal: `2001:db8:10::20`. A run of zero groups can be shortened to `::`, once per address.

| Prefix | Meaning |
|---|---|
| `::1` | Loopback |
| `fe80::/10` | Link-local: every interface has one automatically |
| `/64` | The standard size for one network (subnet) |
| `2000::/3` | Global (public) addresses |

## MAC addresses and ARP

Inside one network, machines deliver frames by **MAC address** (for example `52:54:00:ab:cd:ef`). **ARP** finds the MAC address that belongs to an IP:

```bash
ip link            # your MAC addresses
ip neigh           # the ARP/neighbour table
```

## DHCP vs. static

- **DHCP:** a server hands out the address, gateway and DNS automatically. Good for laptops.
- **Static:** you set them. Good for servers, which need a fixed address.

Configuration with `nmcli` is covered in [Basic networking (RHCSA)](/rhcsa/networking/).

## Routing

If a destination is not on your own network, the packet goes to a **router**, and the **default gateway** is the router of last resort.

```bash
ip route
# default via 192.168.50.1 dev ens192 proto static metric 100
# 192.168.50.0/24 dev ens192 proto kernel scope link src 192.168.50.10

ip route get 8.8.8.8     # which route and interface would be used for this address?
```

Add a **persistent** static route, for example to reach a lab network behind another router:

```bash
sudo nmcli connection modify "ens192" +ipv4.routes "10.10.0.0/24 192.168.50.254"
sudo nmcli connection up "ens192"
ip route | grep 10.10.0.0
```

## Tracing the path

```bash
tracepath 1.1.1.1          # no root needed
traceroute 1.1.1.1         # classic (dnf install traceroute)
mtr 1.1.1.1                # live, combined ping + traceroute (dnf install mtr)
```

Each line is a router on the way. Where replies stop, or times jump, is where to look.

## Network troubleshooting, layer by layer

```bash
ip -br link                       # 1. is the interface UP?
ip -br addr                       # 2. does it have the right address?
ping -c 3 192.168.50.1            # 3. can I reach the gateway?
ping -c 3 1.1.1.1                 # 4. can I reach the internet by IP?
dig example.com +short            # 5. does DNS work?
curl -I https://example.com       # 6. does the service answer?
sudo ss -lntp                     # 7. (server side) is the service listening?
```

## Hands-on lab

1. Work out network, first host, last host and broadcast for `10.20.30.200/27` by hand, then check with `ipcalc`.
2. Show your routing table and identify the default gateway.
3. Add a persistent static route with `nmcli` and confirm it survives a reboot.
4. Run `tracepath` to a public address and count the hops.
