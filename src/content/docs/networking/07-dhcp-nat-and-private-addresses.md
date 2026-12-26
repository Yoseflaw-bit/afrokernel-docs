---
title: "7. DHCP, NAT and home networks"
description: How devices get an IP address automatically, why home addresses start with 192.168, and how a whole house shares one public IP address. Explained from the basics.
sidebar:
  order: 7
---

You now know about IP addresses, subnets, gateways, DNS and ports. This page answers three everyday questions:

1. When my phone joins Wi-Fi, who gives it an IP address?
2. Why does every home network seem to use `192.168.something`?
3. How can 20 devices in a house share one internet connection?

## DHCP: addresses handed out automatically

Typing an IP address, mask, gateway and DNS servers into every phone and laptop would be painful. **DHCP** (Dynamic Host Configuration Protocol) does it automatically. A **DHCP server**, usually your router at home, hands out addresses to devices as they join.

It's a four-step conversation, easy to remember as **DORA**:

```
New device                                  DHCP server (your router)
  │ ── Discover ──────────────────────────────► │  "I just arrived. Is there a DHCP server?"
  │ ◄────────────────────────────────── Offer   │  "Yes. You can have 192.168.1.37."
  │ ── Request ───────────────────────────────► │  "Great, I'd like 192.168.1.37, please."
  │ ◄──────────────────────────────── Acknowledge│  "It's yours. Mask /24, gateway 192.168.1.1,
                                                      DNS 192.168.1.1, for 24 hours."
```

The device doesn't just get an IP address. A DHCP answer usually includes everything from the earlier parts:

| Setting | Part where you met it |
| --- | --- |
| IP address | Part 2 |
| Subnet mask | Part 3 |
| Default gateway | Part 4 |
| DNS servers | Part 5 |

The address is only **leased**, for a set time. The device renews it before it runs out. If it leaves for a while, the address can go to someone else.

## DHCP or static? The sysadmin's rule

| | DHCP (automatic) | Static (set by hand) |
| --- | --- | --- |
| Best for | Laptops, phones, desktops: devices that come and go | **Servers**, routers, printers: devices others must always find |
| Address can change | Yes | No |
| Setup effort | None | Each device configured once |

The rule: **anything other machines need to find, like a server, gets a fixed address**, either a static setting on the server or a DHCP **reservation** (the DHCP server always gives that device the same address).

Check on Linux whether a connection uses DHCP or a static address:

```
nmcli -f ipv4.method connection show ens192
```

`auto` means DHCP, and `manual` means static. Replace `ens192` with your connection name.

## Private and public addresses

Not every IP address can be used on the internet. Three ranges are set aside as **private**: anyone can use them inside their own network, and they're never sent across the internet.

| Private range | Short form | Common use |
| --- | --- | --- |
| `10.0.0.0` – `10.255.255.255` | 10.0.0.0/8 | Companies and data centres |
| `172.16.0.0` – `172.31.255.255` | 172.16.0.0/12 | Companies, Docker and Podman networks |
| `192.168.0.0` – `192.168.255.255` | 192.168.0.0/16 | Home and small-office routers |

That's why your home network uses `192.168.1.x`, and so does your neighbour's. Private addresses only have to be unique **inside** each network, just like two different office buildings can both have a "Room 101".

A **public** address is unique in the whole world. Your internet provider gives your router one public address.

Two more special ranges are worth knowing:

| Range | Meaning |
| --- | --- |
| `127.0.0.0/8` (usually `127.0.0.1`) | **Loopback**: "this machine itself". Traffic never leaves the computer |
| `169.254.0.0/16` | **Link-local**: a device gives itself one of these when it asked DHCP and got **no answer**. Seeing it usually means DHCP failed |

## NAT: one public address for the whole house

Your router has one public IP address, but your house has 20 devices with private addresses. **NAT** (Network Address Translation) lets them all share it.

Think of a company reception desk. Staff inside have extension numbers, but every outside call shows the company's main number. Reception remembers who made each call, so replies reach the right person.

```
Inside (private)                    Router doing NAT                 Internet
Laptop 192.168.1.20:51834 ───►  rewrites the sender to   ───►  Server sees:
                                203.0.113.7:40001              from 203.0.113.7:40001
                                and remembers it in a table

Laptop 192.168.1.20:51834 ◄───  looks up 40001 in the    ◄───  reply to 203.0.113.7:40001
                                table, sends it back inside
```

The router keeps a table of "this outside port belongs to that inside device". That's how replies find their way back.

A side effect: **devices outside can't start a connection to a device inside**, because the router has no table entry for it. That's often a good thing for security. To let outsiders reach a server at home, people traditionally use **port forwarding**: telling the router "send anything arriving on port 443 to 192.168.1.20". That opens a hole in the home network.

## A real example: how afrokernel.com avoids port forwarding

The AfroKernel web server sits on a private home network, behind NAT, with **no port forwarding at all**. Instead, it runs a **Cloudflare Tunnel**: the server makes an *outgoing* connection to Cloudflare and keeps it open. Visitors connect to Cloudflare, and Cloudflare sends their requests down that existing connection.

```
Visitor ──► Cloudflare ◄══ outgoing tunnel ══ Web server (private address, behind NAT)
```

Because the connection starts from the inside, NAT allows it, and no port is open to the internet. This is a modern, safer alternative to port forwarding.

## See it on your own Linux machine

These commands only look.

| Command | What it shows |
| --- | --- |
| `ip -br addr` | Your private address (often `192.168.x.x` or `10.x.x.x`). A `169.254.x.x` address means DHCP failed |
| `nmcli -f ipv4.method connection show <name>` | `auto` (DHCP) or `manual` (static) |
| `nmcli -f DHCP4 device show <device>` | What the DHCP server handed out, if DHCP is used |
| `curl -s https://ifconfig.me; echo` | Your **public** address, as the internet sees it |

Compare the last two: the address on your machine is private, and the one the internet sees is your router's public address. That difference is NAT at work.

## Words to remember

| Word | Meaning |
| --- | --- |
| DHCP | Hands out IP addresses and network settings automatically |
| DORA | Discover, Offer, Request, Acknowledge: the four DHCP steps |
| Lease | How long a DHCP address is yours before it must be renewed |
| Static address | An address set by hand that never changes |
| Reservation | A DHCP setting that always gives one device the same address |
| Private address | Usable only inside a network (10.x, 172.16–31.x, 192.168.x) |
| Public address | Unique on the whole internet |
| NAT | Lets many private devices share one public address |
| Port forwarding | Sends outside traffic on a port to one inside device |
| Loopback (127.0.0.1) | The machine talking to itself |

**Previous:** [Part 6 – Ports, TCP and UDP](../06-ports-tcp-and-udp/) · **Next:** [Part 8 – Putting it together](../08-putting-it-together/)
