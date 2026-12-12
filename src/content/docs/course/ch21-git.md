---
title: "Chapter 21: Git and version control for Linux administrators"
description: "Part 6 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: git and version control for linux administrators."
sidebar:
  order: 21
  label: "21. Git and version control for Linux administrators"
---

**Part 6: DevOps and the capstone** · Chapter 21 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain DevOps culture and version control
- Use Git: init, clone, status, add, commit, log
- Work with branches, merges, conflicts, remotes, tags and workflows
- Authenticate with SSH, deploy keys and tokens; manage configuration as code

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [What is DevOps?](/devops/what-is-devops/)
2. [Git and version control](/devops/git/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create a repository and commit Linux configuration files
2. Create and merge branches
3. Resolve a merge conflict
4. Push to a remote repository using SSH authentication

### Check your work

When you have finished, these commands should show the expected result:

```bash
git log --oneline --graph | head
git status
ssh -T git@github.com
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 6: Linux + DevOps comprehensive capstone (at the end of Part 6)](/course/test-6/)
