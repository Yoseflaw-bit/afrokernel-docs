---
title: "Chapter 8: Linux network administration"
description: "Part 2 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux network administration."
sidebar:
  order: 8
  label: "8. Linux network administration"
---

**Part 2: Linux system administration** · Chapter 8 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain IPv4/IPv6, MAC addresses, subnet masks, CIDR, gateways, DNS and DHCP
- Configure static IPs and hostnames with NetworkManager
- Use ip, ss, ping, tracepath, dig and curl
- Troubleshoot a broken connection layer by layer

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Networking basics](/getting-started/networking-basics/)
2. [IP addressing, subnets and routing](/sysadmin/networking-subnets-routing/)
3. [Basic networking (RHCSA)](/rhcsa/networking/)
4. [Troubleshooting DNS](/troubleshooting/dns-resolution/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Configure a static IPv4 address, gateway and DNS with nmcli
2. Set the hostname persistently
3. Test DNS with dig and getent
4. Examine the routing table and trace a path
5. Fix a deliberately broken connection (wrong gateway)

### Check your work

When you have finished, these commands should show the expected result:

```bash
ip -br addr; ip route
hostnamectl
dig example.com +short; getent hosts example.com
tracepath -n 1.1.1.1 | tail -3
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Networking and firewalls](/quizzes/networking/)
- [Test 2: Linux system administration](/course/test-2/)
