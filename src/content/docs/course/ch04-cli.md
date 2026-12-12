---
title: "Chapter 4: Linux utilities and command-line administration"
description: "Part 1 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux utilities and command-line administration."
sidebar:
  order: 4
  label: "4. Linux utilities and command-line administration"
---

**Part 1: Linux fundamentals** · Chapter 4 of 25 · [Course overview](/course/overview/)

## What you will learn

- Use core file commands: ls, cp, mv, rm, mkdir, touch
- View and process text: cat, less, head, tail, wc, sort, cut, tr
- Search with find, locate, grep and regular expressions
- Use pipes, redirection, standard streams, history, aliases and command substitution
- Edit files with vim or nano

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Working with files and folders](/getting-started/files-and-folders/)
2. [Essential tools (RHCSA)](/rhcsa/essential-tools/)
3. [Command cheat sheet](/reference/essential-commands/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Build a pipeline that lists the 5 most common login shells in /etc/passwd
2. Redirect output and errors of a find command to separate files
3. Create a permanent alias in ~/.bashrc
4. Edit a file with vim and save it

### Check your work

When you have finished, these commands should show the expected result:

```bash
cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn | head -5
find / -name '*.repo' > found.txt 2> errors.txt; wc -l found.txt errors.txt
alias ll
grep -c '' found.txt
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Linux basics](/quizzes/linux-basics/)
- [Test 1: Linux fundamentals](/course/test-1/)
