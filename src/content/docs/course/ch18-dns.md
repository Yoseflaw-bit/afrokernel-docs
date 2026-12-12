---
title: "Chapter 18: DNS and Linux name services"
description: "Part 5 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: dns and linux name services."
sidebar:
  order: 18
  label: "18. DNS and Linux name services"
---

**Part 5: Linux enterprise administration** · Chapter 18 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain the DNS hierarchy, record types and caching
- Build a primary BIND server with forward and reverse zones
- Configure clients; understand secondaries and delegation
- Troubleshoot DNS; know what DNSSEC adds

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [DNS server with BIND](/services/dns-bind/)
2. [Troubleshooting DNS resolution](/troubleshooting/dns-resolution/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Install BIND and create forward and reverse zones
2. Validate them and start named
3. Point a client at your server
4. Add a record, increase the serial and reload
5. Troubleshoot a broken lookup

### Check your work

When you have finished, these commands should show the expected result:

```bash
sudo named-checkconf && echo conf-ok
dig @localhost web1.lab.example.com +short
dig @localhost -x 192.168.50.10 +short
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 5: Linux enterprise administration (at the end of Part 5)](/course/test-5/)
