---
title: "Chapter 14: Time synchronization and system logging"
description: "Part 4 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: time synchronization and system logging."
sidebar:
  order: 14
  label: "14. Time synchronization and system logging"
---

**Part 4: Linux network services** · Chapter 14 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain why accurate time matters; configure chrony and time zones
- Search and persist the journal
- Use rsyslog and log files; configure remote logging
- Rotate logs and troubleshoot from them

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Logging with journald and rsyslog](/sysadmin/logging/)
2. [Deploying and maintaining systems (RHCSA)](/rhcsa/deploy-maintain/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Configure chrony with a chosen server and set the time zone
2. Make the journal persistent
3. Forward logs from one VM to a central log server
4. Create a logrotate rule for an application log

### Check your work

When you have finished, these commands should show the expected result:

```bash
chronyc sources -v
timedatectl
journalctl --list-boots
sudo logrotate -d /etc/logrotate.d/myapp
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 4: Linux network services (at the end of Part 4)](/course/test-4/)
