---
title: "Chapter 17: Web services and Apache"
description: "Part 4 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: web services and apache."
sidebar:
  order: 17
  label: "17. Web services and Apache"
---

**Part 4: Linux network services** · Chapter 17 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain HTTP, HTTPS, ports 80/443 and status codes
- Install and configure Apache with virtual hosts
- Configure HTTPS with certificates; explain chains and Let's Encrypt
- Use Apache as a reverse proxy, and troubleshoot it

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Apache web server](/services/apache/)
2. [HTTPS and TLS certificates](/services/https-tls/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Install Apache and host a website
2. Configure two virtual hosts
3. Configure HTTPS with a self-signed certificate and redirect HTTP to HTTPS
4. Examine the logs and fix a 403 caused by SELinux

### Check your work

When you have finished, these commands should show the expected result:

```bash
sudo apachectl configtest
curl -H 'Host: site1.lab.example.com' http://localhost
curl -kI https://site1.lab.example.com
sudo tail -5 /var/log/httpd/error_log
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 4: Linux network services](/course/test-4/)
