---
title: "8. Putting it together"
description: Everything that happens when you open a website, step by step, and a simple layer-by-layer routine for fixing network problems on Linux.
sidebar:
  order: 8
---

This last part joins everything from Parts 1–7 into one story, then turns it into a troubleshooting routine you can use on any Linux server.

## What happens when you open https://afrokernel.com

You type the address and press Enter. In well under a second, all of this happens:

| Step | What happens | Part |
| --- | --- | --- |
| 0. Join the network | Earlier, when your laptop joined Wi-Fi, DHCP gave it an IP address (`192.168.1.20/24`), a gateway (`192.168.1.1`) and DNS servers | 7 |
| 1. Find the address | The browser asks DNS for afrokernel.com and gets back an IP address | 5 |
| 2. Neighbour or not? | The laptop compares the server's IP with its own subnet. It's not on the same street, so the packet goes to the default gateway | 3, 4 |
| 3. Reach the gateway | The laptop uses ARP to find the gateway's MAC address | 2 |
| 4. Leave the house | The router uses NAT to swap your private address for its public one, and sends the packet out | 7 |
| 5. Cross the internet | Router after router passes the packet along, hop by hop. The IP addresses stay the same; the MAC addresses change at every hop | 4 |
| 6. Knock on the door | The browser connects to port 443 (HTTPS) with the TCP handshake: SYN, SYN-ACK, ACK | 6 |
| 7. Make it private | The browser and server agree on encryption (TLS) and check the site's certificate | — |
| 8. Ask for the page | The browser sends an HTTP request: "please send me the home page" | 1 |
| 9. Get the answer | The page comes back as many packets, which TCP puts back in order | 1, 6 |
| 10. Show it | The browser draws the page. Then it repeats steps 1–9 for images, styles and scripts | — |

Every one of these steps is something that can break. That's the key to troubleshooting.

## Troubleshooting, one layer at a time

In Part 1 we saw that networking is built in layers. The golden rule for fixing problems: **start at the bottom and work up.** There's no point checking DNS if the cable is unplugged.

Each question below has a command to answer it. Stop at the first "no": that's where the problem is.

| # | Question | Command | If the answer is "no" |
| --- | --- | --- | --- |
| 1 | Is the connection up? | `ip -br link` | Shows `DOWN`: check the cable, the Wi-Fi, or the virtual machine's network adapter. Try `sudo nmcli connection up <name>` |
| 2 | Do I have an IP address? | `ip -br addr` | No address, or a `169.254.x.x` address: DHCP failed, or the static settings are wrong (Part 7) |
| 3 | Is the mask right? | `ip -br addr` | Neighbours unreachable: compare masks with other devices on the subnet (Part 3) |
| 4 | Do I have a default gateway? | `ip route` | No `default via` line: set the gateway (Part 4) |
| 5 | Can I reach the gateway? | `ping -c 3 <gateway IP>` | No replies: a local network problem (cable, switch, VLAN, wrong subnet). `ip neigh` shows whether ARP got an answer |
| 6 | Can I reach the internet by IP? | `ping -c 3 8.8.8.8` | Gateway works, but this fails: the problem is at the router or the internet connection. `tracepath 8.8.8.8` shows where it stops |
| 7 | Does DNS work? | `dig +short afrokernel.com` | Pings to IP addresses work, but names fail: DNS (Part 5). Check `/etc/resolv.conf` and try `dig @1.1.1.1 afrokernel.com +short` |
| 8 | Is the service's port reachable? | `nc -zv afrokernel.com 443` or `curl -I https://afrokernel.com` | "Refused": nothing listening. "Timed out": a firewall, or a routing problem (Part 6) |
| 9 | On the server: is the service listening? | `sudo ss -lntp` | The port isn't listed: the service is stopped or listening on the wrong port. Check `systemctl status <service>` |
| 10 | On the server: does the firewall allow it? | `sudo firewall-cmd --list-all` | The port or service isn't listed: allow it, then `firewall-cmd --reload` |

Steps 1–7 check your side of the conversation. Steps 8–10 check the server's side.

## Three real cases

**Case 1: "The new server can't reach anything outside its subnet."**
Step 4 fails: `ip route` has no `default via` line. Set the gateway with `nmcli` (Part 4), and everything works.

**Case 2: "I can ping 8.8.8.8, but websites don't load."**
Step 6 works, step 7 fails. The network is fine; DNS isn't. `/etc/resolv.conf` points to a DNS server that no longer exists. Fix the DNS setting with `nmcli` (Part 5).

**Case 3: "The website is down, but the server is up."**
From your laptop, step 8 says "connection timed out". On the server, step 9 shows nginx listening on port 443, but step 10 shows the firewall doesn't allow `https`. Add it, reload, done (Part 6).

Notice how each case was solved in minutes by asking the questions **in order**, instead of guessing.

## Your networking toolkit

| Command | Layer | What it answers |
| --- | --- | --- |
| `ip -br link` | 1. Link | Is the connection up? |
| `ip -br addr` | 2. Internet | What's my IP address and mask? |
| `ip neigh` | 1–2 | Did ARP find my neighbours' MAC addresses? |
| `ip route` / `ip route get <IP>` | 2. Internet | Where do my packets go? |
| `ping -c 3 <IP or name>` | 2. Internet | Can I reach it at all? |
| `tracepath <name>` | 2. Internet | Where along the path does it stop? |
| `dig +short <name>` | 4. Application | What does DNS say? |
| `ss -lntp` / `ss -tn` | 3. Transport | What's listening, and what's connected? |
| `nc -zv <host> <port>` | 3. Transport | Is that port open from here? |
| `curl -I <url>` | 4. Application | Does the web service answer? |
| `firewall-cmd --list-all` | 3. Transport | What does the firewall allow? |
| `nmcli connection show` | all | How is each connection configured? |

## Where to go next

- **[IP addressing, subnets and routing](/sysadmin/networking-subnets-routing/)** is the quick reference for everything in this series, with a subnet cheat sheet and a hands-on lab.
- **[Advanced firewalld](/sysadmin/firewalld-advanced/)** goes deeper into zones and rules.
- **[Essential commands cheat sheet](/reference/essential-commands/)** has every networking command in one place.

You've gone from "what is a network?" to troubleshooting one layer at a time. That's the foundation every Linux and DevOps engineer builds on.

**Previous:** [Part 7 – DHCP, NAT and home networks](../07-dhcp-nat-and-private-addresses/) · **Back to the start:** [Part 1 – How networks work](../01-how-networks-work/)
