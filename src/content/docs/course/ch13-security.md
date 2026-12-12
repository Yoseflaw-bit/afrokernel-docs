---
title: "Chapter 13: Linux firewall, SELinux and security controls"
description: "Part 3 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux firewall, selinux and security controls."
sidebar:
  order: 13
  label: "13. Linux firewall, SELinux and security controls"
---

**Part 3: Linux core administration** · Chapter 13 of 25 · [Course overview](/course/overview/)

## What you will learn

- Configure firewalld zones, services, ports and rich rules
- Explain iptables' history and the nftables backend
- Manage SELinux modes, contexts, file labels, ports and booleans
- Troubleshoot denials and apply least privilege

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Security (RHCSA)](/rhcsa/security/)
2. [Advanced firewalld](/sysadmin/firewalld-advanced/)
3. [Fixing SELinux denials](/troubleshooting/selinux-denials/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Open and close services and ports permanently
2. Allow SSH only from your lab network
3. Serve web content from a custom directory with the correct SELinux label
4. Cause, find and fix an SELinux denial

### Check your work

When you have finished, these commands should show the expected result:

```bash
sudo firewall-cmd --list-all
sudo firewall-cmd --list-rich-rules
getenforce; ls -Z /srv/web
sudo ausearch -m AVC -ts recent
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: SELinux](/quizzes/selinux/)
- [Test 3: Linux core administration](/course/test-3/)
