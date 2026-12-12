---
title: "Chapter 12: Task scheduling and Linux shell scripting"
description: "Part 3 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: task scheduling and linux shell scripting."
sidebar:
  order: 12
  label: "12. Task scheduling and Linux shell scripting"
---

**Part 3: Linux core administration** · Chapter 12 of 25 · [Course overview](/course/overview/)

## What you will learn

- Write bash scripts with variables, input, arguments and exit codes
- Use if, case, for, while and functions
- Add error handling and logging
- Schedule jobs with cron, at and systemd timers

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Shell scripting (RHCSA)](/rhcsa/shell-scripting/)
2. [Bash scripting: next steps](/developers/bash-scripting-next-steps/)
3. [Deploying and maintaining systems (RHCSA)](/rhcsa/deploy-maintain/)
4. [Cron job builder](/tools/cron-builder/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Write a backup script with strict mode, a log function and a checksum
2. Schedule it with cron
3. Convert the schedule to a systemd timer
4. Make it fail on purpose and confirm the failure is logged

### Check your work

When you have finished, these commands should show the expected result:

```bash
bash -n /usr/local/bin/backup.sh && echo syntax-ok
crontab -l
systemctl list-timers | grep backup
journalctl -t backup --since today
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Shell scripting](/quizzes/shell-scripting/)
- [Test 3: Linux core administration (at the end of Part 3)](/course/test-3/)
