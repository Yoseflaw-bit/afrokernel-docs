---
title: "1. How networks work: the big picture"
description: What a network is, how messages travel, and why addresses and rules matter. No technical background needed.
sidebar:
  order: 1
---

A network is simply **two or more devices connected so they can send each other messages**. That's all. Your laptop, your phone, a server in a data centre and the router in your hallway are all devices on networks.

This page explains the big picture with one everyday comparison: **the post office**. Every later page in this series builds on it.

## The post office comparison

Imagine you want to send a letter to a friend in another city.

| At the post office | On a network |
| --- | --- |
| You write a letter | A program creates some data (a web page request, an email, a file) |
| You put it in an envelope | The data is wrapped in a **packet** |
| You write the address on the envelope | The packet gets the **address** of the receiving device |
| You drop it in your local post box | Your device sends the packet to your **router** |
| Post offices pass it along, city to city | **Routers** pass the packet along, network to network |
| The postman delivers it to the right house | The last router delivers it to the right device |
| Everyone follows the same postal rules | Every device follows the same **protocols** (rules) |

Keep this table in mind. Almost everything in networking is one of these ideas with a technical name.

## Packets: messages in small pieces

Networks don't send a big file in one go. They cut it into small pieces called **packets**, each one a little envelope with its own address.

```
A photo (3 MB)
    │
    ▼  cut into pieces
[packet 1] [packet 2] [packet 3] ... [packet 2,000]
    │
    ▼  each travels on its own, possibly by different roads
    │
    ▼  put back together, in order, at the other end
A photo (3 MB)
```

Why bother? If one packet gets lost, only that small piece is sent again, not the whole photo. And many people can share the same cable, because their packets take turns.

## Addresses: how a packet finds its way

A letter without an address goes nowhere. The same is true for packets. Networks use two kinds of address, and we'll meet both properly in [Part 2](../02-addresses-mac-and-ip/):

| Address | Post office comparison | Example |
| --- | --- | --- |
| **IP address** | The street address: where in the world the device is | `192.168.1.20` |
| **MAC address** | The name of the person at that address: which exact device | `52:54:00:3a:9c:11` |

There's a third piece we'll meet in [Part 6](../06-ports-tcp-and-udp/): the **port**, which is like the apartment number. One building (server) can have many apartments (services: a website, email, SSH), and the port says which one the packet is for.

## Routers: the post offices of the internet

A **router** connects one network to another and passes packets in the right direction. Your home router connects your home network to your internet provider. Your provider's routers connect to other providers. Together, millions of routers make up the internet.

```
Your laptop ──► Home router ──► Provider ──► ... more routers ... ──► Web server
 (your house)    (local post      (city post        (between cities)     (friend's
                  office)          office)                                house)
```

No single router knows the whole map. Each one only knows **which direction to send a packet next**, just like a local post office only needs to know which truck goes towards which city. That's called **routing**, and it's [Part 4](../04-gateways-and-routing/).

## Protocols: the rules everyone follows

A **protocol** is an agreed set of rules. The post office has rules: the address goes on the front, the stamp in the top-right corner. Networks have rules too, and every device in the world follows the same ones. That's why an iPhone can load a page from a Linux server.

You'll hear these names often. You don't need to know them yet; each one gets its own explanation later:

| Protocol | What it's for, in one line |
| --- | --- |
| **IP** | Addressing and moving packets between networks |
| **TCP** | Making sure every packet arrives, in order (like registered mail) |
| **UDP** | Fast sending without checks (like a postcard) |
| **DNS** | Turning names like afrokernel.com into IP addresses |
| **DHCP** | Giving a device an IP address automatically when it joins |
| **HTTP / HTTPS** | Asking for and sending web pages |

## Layers: envelopes inside envelopes

Networking is organised in **layers**. Each layer does one job and doesn't care how the others work. A simple way to picture it: your message goes into an envelope, which goes into a bigger envelope, which goes into a mail bag.

```
┌─────────────────────────────────────────────┐
│ 4. Application   "Please send me this page" │  HTTP, DNS, SSH
│ ┌─────────────────────────────────────────┐ │
│ │ 3. Transport   which program, delivery  │ │  TCP, UDP (ports)
│ │ ┌─────────────────────────────────────┐ │ │
│ │ │ 2. Internet   which device, anywhere│ │ │  IP (IP addresses)
│ │ │ ┌─────────────────────────────────┐ │ │ │
│ │ │ │ 1. Link   the next hop, one cable│ │ │ │  Ethernet, Wi-Fi (MAC addresses)
│ │ │ └─────────────────────────────────┘ │ │ │
│ │ └─────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

| Layer | Its one job | Question it answers |
| --- | --- | --- |
| 1. Link | Move data across one cable or Wi-Fi to the next device | "Which device right next to me?" |
| 2. Internet | Move packets across many networks to the final device | "Which device in the world?" |
| 3. Transport | Deliver to the right program, and check nothing is missing | "Which program on that device?" |
| 4. Application | The actual conversation between programs | "What are we saying?" |

Why layers matter to a sysadmin: **when something breaks, you check one layer at a time, from the bottom up.** Is the cable connected? Does the device have an IP address? Can it reach the router? Is the service listening? [Part 8](../08-putting-it-together/) turns this into a troubleshooting routine.

You may also hear about the **OSI model**, which splits the same ideas into 7 layers instead of 4. It's the same picture, just cut finer.

## See it on your own Linux machine

You don't need to change anything. These commands only look.

| Command | What you'll see |
| --- | --- |
| `ip link` | Your network connections (layer 1). `lo` is a pretend one the computer uses to talk to itself. Others, like `ens192` or `wlp2s0`, are real |
| `ip -br addr` | Each connection and its IP address (layer 2), in a short list |
| `ping -c 3 8.8.8.8` | Sends 3 small test packets to a public server and shows if they came back, and how fast |

If `ping` shows replies, congratulations: your machine just sent packets through your router, across the internet and back.

## Words to remember

| Word | Meaning |
| --- | --- |
| Network | Devices connected so they can exchange messages |
| Packet | A small piece of data with an address on it |
| IP address | Where a device is on a network |
| MAC address | Which exact device (its hardware name) |
| Router | Connects networks and passes packets towards their destination |
| Protocol | An agreed set of rules for communicating |
| Layer | One part of the job, done independently of the others |

**Next:** [Part 2 – Addresses: MAC and IP](../02-addresses-mac-and-ip/)
