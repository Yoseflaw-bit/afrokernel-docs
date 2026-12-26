---
title: "3. Subnets without the headache"
description: What a subnet mask and /24 really mean, how a computer decides who its neighbours are, and how to work out subnet sizes. Explained step by step.
sidebar:
  order: 3
---

In [Part 2](../02-addresses-mac-and-ip/) we split an IP address into a **network part** (the street) and a **host part** (the house number). This page answers the obvious question: **where does the street end and the house number begin?** That's what a subnet is about.

## What a subnet is

A **subnet** (short for sub-network) is a group of devices that share the same network part of their IP address. They're neighbours: they can talk to each other directly, without going through a router.

```
Subnet 192.168.1.0/24 (one street)           Subnet 192.168.2.0/24 (another street)
┌────────────────────────────────────┐       ┌────────────────────────────────────┐
│ 192.168.1.10   192.168.1.20        │       │ 192.168.2.10   192.168.2.77        │
│ 192.168.1.50   192.168.1.1 (router)│◄─────►│ 192.168.2.1 (router)               │
└────────────────────────────────────┘ router└────────────────────────────────────┘
```

`192.168.1.20` can reach `192.168.1.50` directly. To reach `192.168.2.10`, it must go through a router, because that device is on another street.

## The subnet mask: drawing the line

The **subnet mask** tells the computer how much of the IP address is the network part. You'll see it written in two ways that mean exactly the same thing:

| Long form | Short form | Network part | Host part |
| --- | --- | --- | --- |
| `255.255.255.0` | `/24` | First 3 numbers | Last number |
| `255.255.0.0` | `/16` | First 2 numbers | Last 2 numbers |
| `255.0.0.0` | `/8` | First number | Last 3 numbers |

So `192.168.1.20/24` means: **the first 3 numbers (`192.168.1`) are the street, and the last number (`20`) is the house.**

That's enough to understand most networks you'll meet. The rest of this page explains *why* it's called /24, and how to handle the sizes in between.

## Why "/24"? A short look at bits

Computers store each of the 4 numbers in an IP address as **8 switches** that are either off (0) or on (1). These switches are called **bits**. 4 numbers × 8 bits = **32 bits** in total.

Each switch has a value. Turn some on, add up their values, and you get the number:

```
Switch value:   128   64   32   16    8    4    2    1
                 1     1    0    0    0    0    0    0    = 128 + 64 = 192
                 1     1    1    1    1    1    1    1    = 255 (all on)
                 0     0    0    0    0    0    0    0    = 0   (all off)
```

The `/24` simply means: **the first 24 of the 32 bits are the network part.** 24 bits is exactly 3 full numbers (3 × 8), which is why `/24` and `255.255.255.0` are the same thing: 255 means "all 8 switches on: this whole number belongs to the network".

```
IP address:   192      .  168      .  1        .  20
Mask /24:     11111111 .  11111111 .  11111111 .  00000000
              └──────── network: 24 bits ────────┘ └ host: 8 bits ┘
```

## How big is a subnet?

The host part decides how many devices fit. With 8 host bits, there are 2⁸ = **256** possible numbers (0 to 255). Two of them are reserved:

| Address | Example in 192.168.1.0/24 | Used for |
| --- | --- | --- |
| The first one | `192.168.1.0` | The **network address**: the name of the street itself, not a device |
| The last one | `192.168.1.255` | The **broadcast address**: a message to every device on the street at once |
| Everything in between | `192.168.1.1` to `192.168.1.254` | Real devices: **254 usable addresses** |

The formula is always: **usable addresses = 2^(host bits) − 2.**

## Common subnet sizes

You don't have to calculate these every time. This table covers almost everything you'll meet:

| Short form | Mask | Host bits | Total addresses | Usable devices | Typical use |
| --- | --- | --- | --- | --- | --- |
| /8 | 255.0.0.0 | 24 | 16,777,216 | 16,777,214 | Very large private networks (10.0.0.0/8) |
| /16 | 255.255.0.0 | 16 | 65,536 | 65,534 | A large company site |
| /24 | 255.255.255.0 | 8 | 256 | 254 | A home, an office floor, a server VLAN |
| /25 | 255.255.255.128 | 7 | 128 | 126 | Half of a /24 |
| /26 | 255.255.255.192 | 6 | 64 | 62 | A quarter of a /24 |
| /27 | 255.255.255.224 | 5 | 32 | 30 | A small server group |
| /28 | 255.255.255.240 | 4 | 16 | 14 | A handful of devices |
| /30 | 255.255.255.252 | 2 | 4 | 2 | A link between two routers |
| /32 | 255.255.255.255 | 0 | 1 | 1 (one exact device) | A single host in firewall rules |

Notice the pattern: **each step up (/24 → /25) halves the size; each step down (/24 → /23) doubles it.**

## How a computer decides: neighbour or not?

Every time your computer sends a packet, it asks one question: **"Is the destination on my own subnet?"**

- **Yes** → send it directly (find its MAC with ARP, as in Part 2).
- **No** → send it to the router (the default gateway, Part 4).

**Example 1.** You are `192.168.1.20/24`. Destination `192.168.1.50`.
Network part of both: `192.168.1`. Same street → send directly.

**Example 2.** You are `192.168.1.20/24`. Destination `192.168.2.10`.
Your network part is `192.168.1`, theirs is `192.168.2`. Different street → send to the router.

**Example 3, a smaller subnet.** You are `192.168.1.20/26`. Destination `192.168.1.100`.
A /26 splits `192.168.1.x` into 4 blocks of 64: `.0–.63`, `.64–.127`, `.128–.191`, `.192–.255`. You're in `.0–.63`; `.100` is in `.64–.127`. Different subnet → send to the router, even though the first three numbers match.

Example 3 is where most mistakes happen: **the same-looking first three numbers don't always mean the same subnet.** Always check the mask.

## A common real problem

Two servers, `10.0.5.10` and `10.0.5.200`, can't reach each other, even though they "look" like neighbours. The cause: one was set up with `/24` and the other with `/25`.

- `10.0.5.10/24` thinks the street is `10.0.5.0–255`, so it tries to reach `.200` directly.
- `10.0.5.200/25` thinks its street is only `10.0.5.128–255`, so it sends replies for `.10` to the router instead.

The fix: give both the same, correct mask. **Devices on the same subnet must use the same mask.**

## See it on your own Linux machine

These commands only look.

| Command | What it shows |
| --- | --- |
| `ip -br addr` | Your IP address with its mask, like `192.168.1.20/24` |
| `ipcalc 192.168.1.20/24` | The network address, broadcast address and usable range. Install it with `sudo dnf install ipcalc` if it's missing |
| `ipcalc 192.168.1.20/26` | Try a smaller subnet and compare the ranges |
| `ip route` | A line like `192.168.1.0/24 dev ens192` means "this subnet is reached directly" |

## Words to remember

| Word | Meaning |
| --- | --- |
| Subnet | A group of devices that share the same network part, and talk directly |
| Subnet mask | Says how much of the IP address is the network part (`255.255.255.0`) |
| CIDR / prefix, like /24 | The same mask, written as a count of network bits |
| Bit | One on/off switch; 8 bits make one of the four numbers |
| Network address | The first address: the name of the subnet |
| Broadcast address | The last address: reaches every device on the subnet |
| Usable addresses | 2^(host bits) − 2 |

**Previous:** [Part 2 – Addresses: MAC and IP](../02-addresses-mac-and-ip/) · **Next:** [Part 4 – Gateways and routing](../04-gateways-and-routing/)
