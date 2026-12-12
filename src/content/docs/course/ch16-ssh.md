---
title: "Chapter 16: Secure remote access and file transfer"
description: "Part 4 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: secure remote access and file transfer."
sidebar:
  order: 16
  label: "16. Secure remote access and file transfer"
---

**Part 4: Linux network services** · Chapter 16 of 25 · [Course overview](/course/overview/)

## What you will learn

- Configure the SSH client and server
- Use key-based authentication and ssh-agent
- Use port forwarding and jump hosts
- Harden SSH and add Fail2ban; explain why SFTP replaced FTP

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [SSH basics](/developers/ssh-basics/)
2. [Advanced SSH and hardening](/services/ssh-advanced/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create SSH keys and set up key login
2. Write ~/.ssh/config entries
3. Apply a hardening drop-in and verify it with sshd -T
4. Install Fail2ban and test a ban
5. Transfer files with SFTP

### Check your work

When you have finished, these commands should show the expected result:

```bash
ssh -o PasswordAuthentication=no web1 hostname
sudo sshd -T | grep -Ei 'permitroot|passwordauth'
sudo fail2ban-client status sshd
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 4: Linux network services (at the end of Part 4)](/course/test-4/)
