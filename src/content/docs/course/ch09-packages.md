---
title: "Chapter 9: Linux software and package management"
description: "Part 3 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux software and package management."
sidebar:
  order: 9
  label: "9. Linux software and package management"
---

**Part 3: Linux core administration** · Chapter 9 of 25 · [Course overview](/course/overview/)

## What you will learn

- Manage RPM packages with dnf and rpm (and YUM's historical role)
- Configure and troubleshoot repositories
- Query, verify and update packages; resolve dependencies
- Compare RPM/DNF with DEB/APT

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Installing software](/getting-started/installing-software/)
2. [Managing software (RHCSA)](/rhcsa/managing-software/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Configure a repository in /etc/yum.repos.d/
2. Install, query and remove a package
3. Find which package provides a command
4. Undo a transaction with dnf history
5. Update the system

### Check your work

When you have finished, these commands should show the expected result:

```bash
dnf repolist
rpm -qi httpd
dnf provides /usr/bin/dig
dnf history | head
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 3: Linux core administration (at the end of Part 3)](/course/test-3/)
