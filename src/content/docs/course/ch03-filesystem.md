---
title: "Chapter 3: The Linux file system and directory structure"
description: "Part 1 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: the linux file system and directory structure."
sidebar:
  order: 3
  label: "3. The Linux file system and directory structure"
---

**Part 1: Linux fundamentals** · Chapter 3 of 25 · [Course overview](/course/overview/)

## What you will learn

- Navigate the filesystem hierarchy and explain each top-level directory
- Use absolute and relative paths
- Explain file types, inodes, hidden files, and hard vs. symbolic links
- Examine files with ls, file, stat and find

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [The Linux filesystem tree](/getting-started/filesystem-tree/)
2. [Working with files and folders](/getting-started/files-and-folders/)
3. [Essential tools (RHCSA)](/rhcsa/essential-tools/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Visit /etc, /var/log, /proc, /dev and /opt, and describe what each holds
2. Create a hard link and a symbolic link to the same file, and compare inode numbers
3. Delete the original file and observe which link still works
4. Find all .conf files under /etc changed in the last 7 days

### Check your work

When you have finished, these commands should show the expected result:

```bash
ls -li ~/lab
stat ~/lab/original.txt
file /bin/ls /etc/hosts
find /etc -name '*.conf' -mtime -7 2>/dev/null
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Linux basics](/quizzes/linux-basics/)
- [Test 1: Linux fundamentals (at the end of Part 1)](/course/test-1/)
