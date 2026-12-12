---
title: "Chapter 2: Introduction to the Linux operating system"
description: "Part 1 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: introduction to the linux operating system."
sidebar:
  order: 2
  label: "2. Introduction to the Linux operating system"
---

**Part 1: Linux fundamentals** · Chapter 2 of 25 · [Course overview](/course/overview/)

## What you will learn

- Describe the history of Unix and Linux, and what a distribution is
- Explain the kernel, user space vs. kernel space, and system calls
- Use the shell, the prompt and environment variables (PATH)
- Distinguish the root user from standard users

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [What is Linux?](/getting-started/what-is-linux/)
2. [The terminal, explained simply](/getting-started/the-terminal/)
3. [Users, root and sudo](/getting-started/users-root-sudo/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Identify the kernel version and distribution
2. Explore the shell: prompt, history, Tab completion
3. Display environment variables and your PATH
4. Determine the current user and their groups

### Check your work

When you have finished, these commands should show the expected result:

```bash
uname -r
cat /etc/os-release
echo $SHELL; echo $PATH
env | head
whoami; id
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Linux basics](/quizzes/linux-basics/)
- [Test 1: Linux fundamentals (at the end of Part 1)](/course/test-1/)
