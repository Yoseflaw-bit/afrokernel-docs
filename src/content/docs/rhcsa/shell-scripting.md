---
title: "3. Shell scripting"
description: "RHCSA: write bash scripts with conditions, loops, arguments and command output."
sidebar:
  order: 4
---

## Script skeleton

```bash
#!/bin/bash
# purpose: one line describing what this script does
echo "Hello from $(hostname)"
```

```bash
chmod +x hello.sh
./hello.sh
```

The first line (the **shebang**) tells Linux which interpreter runs the file.

## Script inputs

| Variable | Meaning |
|---|---|
| `$0` | Script name |
| `$1`, `$2` … | First, second … argument |
| `$#` | Number of arguments |
| `$@` | All arguments, as separate words |
| `$?` | Exit status of the last command (0 = success) |

```bash
#!/bin/bash
if [ $# -ne 1 ]; then
  echo "Usage: $0 <username>" >&2
  exit 1
fi
echo "Checking user $1"
id "$1"
```

:::tip
Always quote variables: `"$1"`. Without quotes, a value containing spaces turns into several arguments.
:::

## Conditions: if, test and [ ]

`[ ... ]` is another way of writing the `test` command. The spaces inside the brackets are required.

```bash
if [ -f /etc/hosts ]; then
  echo "file exists"
elif [ -d /etc/hosts ]; then
  echo "it is a directory"
else
  echo "not found"
fi
```

| Test | True when |
|---|---|
| `-f file` | It is a regular file |
| `-d dir` | It is a directory |
| `-e path` | It exists |
| `-z "$var"` | The string is empty |
| `-n "$var"` | The string is not empty |
| `"$a" = "$b"` | The strings are equal |
| `$x -eq $y` | The numbers are equal (`-ne`, `-lt`, `-le`, `-gt`, `-ge`) |

Test a command's success directly:

```bash
if grep -q "^$1:" /etc/passwd; then
  echo "user $1 exists"
fi
```

## Loops

Loop over a list or files:

```bash
for user in alice bob carol; do
  echo "Creating $user"
done

for file in /var/log/*.log; do
  echo "$file: $(wc -l < "$file") lines"
done
```

Loop over arguments:

```bash
for arg in "$@"; do
  echo "Argument: $arg"
done
```

Loop over lines of a file:

```bash
while read -r name; do
  echo "Line: $name"
done < /root/names.txt
```

Count with a numeric loop:

```bash
for i in {1..5}; do
  echo "Pass $i"
done
```

## Using command output

Use `$( )` to capture a command's output into a variable:

```bash
#!/bin/bash
kernel=$(uname -r)
count=$(ls /etc/*.conf | wc -l)
echo "Kernel: $kernel, config files in /etc: $count"
```

## A complete example

```bash
#!/bin/bash
# usage: ./mkusers.sh names.txt
# Creates every user listed in the file (one per line) if it does not exist yet.

if [ $# -ne 1 ] || [ ! -f "$1" ]; then
  echo "Usage: $0 <file-with-usernames>" >&2
  exit 1
fi

while read -r name; do
  [ -z "$name" ] && continue            # skip blank lines
  if id "$name" &>/dev/null; then
    echo "$name already exists"
  else
    useradd "$name" && echo "created $name"
  fi
done < "$1"
```

## Practice tasks

1. Write `/root/check.sh` that takes a path as `$1` and prints `file`, `directory`, or `missing`.
2. Write a script that prints every user in `/etc/passwd` whose shell is `/bin/bash`, one per line.
3. Write a script that accepts any number of hostnames as arguments and pings each one once, printing `UP` or `DOWN`.
4. Write a script that exits with code `2` and prints a usage message if it gets no arguments.
