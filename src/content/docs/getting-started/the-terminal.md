---
title: The terminal, explained simply
description: What the terminal is, how a command is built, and the keyboard shortcuts that save you hours.
sidebar:
  order: 2
---

<iframe class="yt-short" width="315" height="560" src="https://www.youtube-nocookie.com/embed/XwQ6H48tqsM" title="Most servers have no screen. Here's how they're controlled" frameborder="0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

*Prefer video? Watch this 36-second Short, then read the full guide below.*


The **terminal** is a text window where you type instructions for the computer. The program that reads those instructions is called the **shell** (on most Linux systems it is `bash`).

Think of it like texting the computer: you send one clear message, it replies, and you send the next one.

## Reading the prompt

```
[alice@server1 ~]$
```

| Part | Meaning |
|---|---|
| `alice` | Who you are logged in as |
| `server1` | Which computer you are on |
| `~` | Where you are (`~` means your home folder) |
| `$` | You are a normal user. `#` means you are **root**, so be careful! |

## How a command is built

```
command   -options   arguments
   ls        -l        /etc
```

- **Command**: what to do (`ls` = list files).
- **Options**: how to do it (`-l` = long, detailed format).
- **Arguments**: what to do it on (`/etc` = this folder).

Spaces matter: `ls -l /etc` works, `ls-l/etc` does not.

## Your first commands

```bash
whoami        # who am I?
pwd           # where am I? (print working directory)
ls            # what is here?
ls -la        # everything here, including hidden files (names starting with .)
date          # current date and time
clear         # clean the screen (or press Ctrl+L)
```

## Shortcuts that save hours

| Key | What it does |
|---|---|
| `Tab` | Completes file and command names. Press it twice to see choices |
| `↑` / `↓` | Previous and next commands |
| `Ctrl+R` | Search your command history (type part of an old command) |
| `Ctrl+C` | Stop the running command |
| `Ctrl+L` | Clear the screen |
| `Ctrl+A` / `Ctrl+E` | Jump to the start / end of the line |

:::tip
Press **Tab** constantly. It saves typing **and** prevents typos: if Tab does not complete a name, the file probably does not exist.
:::

## Getting help

```bash
ls --help        # quick summary of options
man ls           # the full manual (q to quit, /word to search)
```

## Try it

1. Run `pwd`, then `ls -la`. Find a hidden file.
2. Type `his` and press Tab. What does it complete to?
3. Press `Ctrl+R`, type `ls`, and see which old command it finds.
