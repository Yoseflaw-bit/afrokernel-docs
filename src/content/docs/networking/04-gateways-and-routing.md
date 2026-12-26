---
title: "4. Gateways and routing"
description: How a packet leaves your network, what a default gateway is, and how to read a Linux routing table. Explained from the basics.
sidebar:
  order: 4
---

In [Part 3](../03-subnets/) we saw that a computer sends packets for its own subnet directly. This page is about everything else: **how a packet leaves your subnet and finds its way across other networks.**

## The default gateway: your way out

The **default gateway** is the router your computer sends a packet to when the destination is **not** on your own subnet. In the post office comparison, it's your local post office: you don't need to know the way to another city, you just hand the letter to the post office.

```
Your computer 192.168.1.20/24
     │
     │  "Is 142.250.65.78 on my street (192.168.1.x)?"  No.
     │  → send it to my default gateway
     ▼
Default gateway 192.168.1.1  (your router)
     │
     ▼
The rest of the internet
```

Three rules about the gateway:

1. **It must be on your own subnet.** Your computer reaches it directly (with ARP, from Part 2). A gateway of `192.168.5.1` makes no sense for a computer on `192.168.1.0/24`.
2. **There is usually only one.** It's called "default" because it's used when nothing more specific applies.
3. **Without it, you can only reach your neighbours.** That's a very common cause of "the server can ping the switch but not the internet".

## Routing: each router only knows the next step

A **router** is a device with a foot in two or more networks. When a packet arrives, it looks at the destination IP address and decides which way to send it next. That decision is called **routing**.

No router knows the whole internet. Each one only knows its neighbours and which direction to send things. A packet hops from router to router, getting closer each time:

```
You ──► Home router ──► Provider router ──► Big network router ──► ... ──► Server
         hop 1             hop 2                hop 3                       arrived
```

At every hop, the **MAC addresses** on the packet are replaced (they're only for the next step), but the **IP addresses** stay the same (they're the final destination). That's the rule from Part 2, in action.

## The routing table

Every Linux machine, not just routers, keeps a **routing table**: a short list of "to reach this network, go this way". See yours:

```
ip route
```

A typical server shows something like:

```
default via 192.168.1.1 dev ens192 proto static metric 100
192.168.1.0/24 dev ens192 proto kernel scope link src 192.168.1.20 metric 100
```

Here's how to read each line:

| Line | In plain words |
| --- | --- |
| `default via 192.168.1.1 dev ens192` | "For anything I don't have a better rule for, send it to `192.168.1.1`, out of connection `ens192`." This is the default gateway |
| `192.168.1.0/24 dev ens192 ... src 192.168.1.20` | "Addresses in `192.168.1.0/24` are on my own street: reach them directly through `ens192`, using my address `192.168.1.20`" |

| Word in the table | Meaning |
| --- | --- |
| `via` | The router (next hop) to send to. No `via` means "deliver directly" |
| `dev` | Which network connection to use |
| `src` | Which of your own IP addresses to send from |
| `metric` | A cost: if two routes could work, the lower metric wins |
| `proto kernel` / `static` / `dhcp` | Where the route came from: added automatically, set by you, or given by DHCP |

## How Linux picks a route

When a packet leaves, Linux checks the table and picks **the most specific matching route**: the one with the biggest number after the slash.

Example table:

```
default via 192.168.1.1 dev ens192
10.20.0.0/16 via 192.168.1.254 dev ens192
192.168.1.0/24 dev ens192
```

| Destination | Matches | Chosen | Why |
| --- | --- | --- | --- |
| `192.168.1.50` | `/24` and default | `192.168.1.0/24`, delivered directly | /24 is more specific than default |
| `10.20.4.7` | `/16` and default | `via 192.168.1.254` | /16 is more specific than default |
| `8.8.8.8` | only default | `via 192.168.1.1` | Nothing more specific, so the default gateway |

You can ask Linux which route it would use, without sending anything:

```
ip route get 8.8.8.8
```

## Adding a route

Sometimes a second network (a lab, a VPN, a storage network) is reached through a different router than the default gateway. You add a route for it.

**Temporary** (gone after a reboot), good for testing:

```
sudo ip route add 10.20.0.0/16 via 192.168.1.254 dev ens192
```

**Permanent**, the right way on RHEL-family systems with NetworkManager:

```
sudo nmcli connection modify ens192 +ipv4.routes "10.20.0.0/16 192.168.1.254"
sudo nmcli connection up ens192
```

Replace `ens192` with your connection name, which `nmcli connection show` lists.

## Following the path: tracepath and traceroute

To see every router a packet passes through:

```
tracepath afrokernel.com
```

or, if installed, `traceroute afrokernel.com`. Each line is one hop. Lines with `* * *` or `no reply` usually just mean that router doesn't answer test packets. That's normal, and not necessarily a problem.

| What you see | What it usually means |
| --- | --- |
| It stops at hop 1 | Your computer can't reach its gateway: check the cable, Wi-Fi, IP address or gateway setting |
| It passes hop 1, then stops | The problem is at or beyond your router, often your internet connection |
| It reaches the end, but slowly at one hop | A congested or distant link along the way |

## A common real problem

A new server can reach other servers in its own subnet, but nothing outside.

1. `ip route` shows no `default via ...` line. **The default gateway was never set.**
2. Fix it permanently:

```
sudo nmcli connection modify ens192 ipv4.gateway 192.168.1.1
sudo nmcli connection up ens192
```

3. Check: `ip route` now shows `default via 192.168.1.1`, and `ping -c 3 8.8.8.8` gets replies.

## See it on your own Linux machine

These commands only look.

| Command | What it shows |
| --- | --- |
| `ip route` | Your routing table, including the default gateway |
| `ip route get 8.8.8.8` | Which route and gateway Linux would use for that address |
| `ping -c 3 <your gateway's IP>` | Whether you can reach your gateway at all |
| `tracepath afrokernel.com` | Every hop between you and the server |

## Words to remember

| Word | Meaning |
| --- | --- |
| Default gateway | The router you send to when the destination isn't on your subnet |
| Router | A device that connects networks and forwards packets between them |
| Routing | Choosing which way to send a packet next |
| Hop | One step from one router to the next |
| Routing table | The list of "to reach this network, go this way" rules |
| Next hop (`via`) | The router a packet is handed to |
| Most specific route | When several routes match, the one with the biggest /number wins |

**Previous:** [Part 3 – Subnets](../03-subnets/) · **Next:** [Part 5 – DNS: names into numbers](../05-dns/)
