---
title: "2. Addresses: MAC and IP"
description: Why every device has two addresses, what each one is for, and how ARP connects them. Explained from zero.
sidebar:
  order: 2
---

In [Part 1](../01-how-networks-work/) we saw that every packet needs an address. In fact, every device has **two** addresses that do different jobs. Once you see why, a lot of networking stops being mysterious.

## Two addresses, two jobs

Think about a letter again. The envelope says *where* to go (the street address), and when it arrives, someone at the house checks *who* it's for.

| | MAC address | IP address |
| --- | --- | --- |
| Comparison | A person's name | Their street address |
| Example | `52:54:00:3a:9c:11` | `192.168.1.20` |
| Who gives it | Burned into the network card at the factory | Given by the network you join (automatically or by you) |
| Changes when you move? | No: your laptop has the same MAC at home and at work | Yes: a different network gives you a different IP |
| Used to reach | Devices on the **same** local network | Devices **anywhere**, across many networks |
| Layer (from Part 1) | 1. Link | 2. Internet |

The key idea: **IP addresses get a packet to the right network; MAC addresses deliver it to the right device inside that network.**

## The MAC address

A **MAC address** (Media Access Control) is a hardware name for a network card. Every Ethernet port and Wi-Fi card has one.

- It's 6 pairs of characters, written like `52:54:00:3a:9c:11`.
- The first half usually tells you the maker (here `52:54:00` is used for virtual machines).
- It only matters **locally**: it never leaves your own network. When a packet passes through a router, the MAC addresses on it are replaced, but the IP addresses stay the same.

See yours:

```
ip link
```

Look for `link/ether` followed by the MAC address, under each connection.

## The IP address

An **IP address** says where a device is. The common kind today is **IPv4**: four numbers from 0 to 255, separated by dots.

```
192 . 168 . 1 . 20
```

Like a street address, an IP address has two parts:

```
192.168.1 . 20
└───┬───┘   └┬┘
 network    host
 "the street"  "the house number"
```

- The **network part** says which network (street) the device is on. Every device on the same network shares it.
- The **host part** says which device (house) it is on that street.

So `192.168.1.20` and `192.168.1.35` are neighbours on the same street, while `192.168.7.20` lives on a different street. How a computer knows where the "street" ends and the "house number" begins is the job of the **subnet mask**, and that's all of Part 3.

See yours:

```
ip -br addr
```

You'll see something like `ens192  UP  192.168.1.20/24`. The `/24` is the subnet mask in short form. Part 3 explains it.

## Why two addresses? A short story

Your laptop (`192.168.1.20`) wants to send a packet to your printer (`192.168.1.50`) on the same home network.

1. The laptop knows the printer's **IP address** (you typed it, or it was found automatically).
2. But on a local network, cables and Wi-Fi deliver by **MAC address**. The laptop doesn't know the printer's MAC yet.
3. So it asks everyone on the network: *"Who has 192.168.1.50? Tell 192.168.1.20."*
4. The printer answers: *"That's me. My MAC is a4:5e:60:12:34:56."*
5. The laptop writes that MAC on the packet and sends it. Delivered.

That question-and-answer is called **ARP** (Address Resolution Protocol). It turns a local IP address into a MAC address.

```
Laptop                         Everyone on the network              Printer
192.168.1.20                                                        192.168.1.50
   │  "Who has 192.168.1.50?" ──────────────────────────────────────►  │
   │  ◄──────────────────────────────── "Me! MAC a4:5e:60:12:34:56"   │
   │  packet to a4:5e:60:12:34:56 ───────────────────────────────────► │
```

The laptop remembers the answer for a while, in its **ARP table** (also called the neighbour table), so it doesn't have to ask every time. See it:

```
ip neigh
```

Each line shows an IP address, the connection, and the MAC address that answered for it.

## What about devices on other networks?

If the laptop wants to reach a web server on the internet, it does **not** ARP for the server. The server isn't on the local street, so nobody local could answer.

Instead, the laptop sends the packet to its **router** (the local post office). It ARPs for the *router's* MAC, puts the *server's* IP on the packet, and hands it over. The router then passes it on.

```
Packet leaving your laptop:
  To MAC:  the router        (next hop, changes at every router)
  To IP:   the web server    (final destination, stays the same all the way)
```

This is the single most useful idea in this page: **the MAC address is for the next step; the IP address is for the final destination.** Part 4 covers routers and gateways in detail.

## IPv4 and IPv6

IPv4 has about 4.3 billion addresses, and the world ran out. **IPv6** is the newer version with far more addresses. They look different:

| | IPv4 | IPv6 |
| --- | --- | --- |
| Example | `192.168.1.20` | `fe80::5054:ff:fe3a:9c11` |
| Format | 4 numbers, 0–255, with dots | 8 groups of hex characters, with colons (`::` skips groups of zeros) |
| Size | About 4.3 billion addresses | More than enough for every device on Earth, many times over |

Most of this series uses IPv4, because the ideas are the same and the numbers are easier to read. If you run `ip addr`, you'll often see both on the same connection.

## See it on your own Linux machine

These commands only look; they change nothing.

| Command | What it shows |
| --- | --- |
| `ip link` | Your connections and their **MAC** addresses (`link/ether`) |
| `ip -br addr` | Your connections and their **IP** addresses, in short form |
| `ip neigh` | The **ARP table**: neighbours' IP addresses and the MAC addresses that answered |
| `ping -c 2 <another device's IP>` then `ip neigh` | Watch a new neighbour appear after your machine ARPs for it |

## Words to remember

| Word | Meaning |
| --- | --- |
| MAC address | The hardware name of a network card; used on the local network |
| IP address | Where a device is; used to reach it across networks |
| Network part | The part of an IP address shared by every device on that network |
| Host part | The part of an IP address that identifies one device |
| ARP | Asks "who has this IP?" and gets back a MAC address |
| ARP / neighbour table | The list of answers your machine remembers |
| IPv4 / IPv6 | The older (dotted numbers) and newer (hex with colons) kinds of IP address |

**Previous:** [Part 1 – How networks work](../01-how-networks-work/) · **Next:** [Part 3 – Subnets without the headache](../03-subnets/)
