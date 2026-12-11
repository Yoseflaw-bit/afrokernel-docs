---
title: "1. Essential tools"
description: "RHCSA: shell syntax, redirection, grep and regex, SSH, switching users, archives, files, links, permissions and documentation."
sidebar:
  order: 2
---

## Shell basics

A command is `command -options arguments`. Use **Tab** to complete names, and the **up arrow** or `Ctrl+R` to search history.

```bash
ls -l /etc          # command, option, argument
history | tail      # recent commands
type ls             # is it an alias, builtin or program?
```

## Redirection and pipes

| Syntax | Meaning |
|---|---|
| `cmd > file` | Write stdout to a file (overwrite) |
| `cmd >> file` | Append stdout to a file |
| `cmd 2> file` | Write **errors** (stderr) to a file |
| `cmd > file 2>&1` | Write stdout **and** stderr to the same file |
| `cmd &> file` | Short form of the line above |
| `cmd 2> /dev/null` | Throw errors away |
| `cmd1 \| cmd2` | Send output of `cmd1` into `cmd2` |
| `cmd \| tee file` | Show output **and** save it |

```bash
find / -name "*.conf" > /tmp/conf-files.txt 2> /dev/null
ps aux | grep sshd
```

:::caution
Order matters: `> file 2>&1` sends both streams to the file, while `2>&1 > file` does not.
:::

## grep and regular expressions

```bash
grep root /etc/passwd            # lines containing "root"
grep -i error /var/log/messages  # case-insensitive
grep -v '^#' /etc/ssh/sshd_config | grep -v '^$'   # hide comments and blank lines
grep -c bash /etc/passwd         # count matching lines
grep -rn "Listen" /etc/httpd/    # recursive, with line numbers
grep -E '^(root|admin):' /etc/passwd   # extended regex: alternatives
```

| Pattern | Matches |
|---|---|
| `^abc` | Lines starting with `abc` |
| `abc$` | Lines ending with `abc` |
| `.` | Any single character |
| `a*` | Zero or more `a` |
| `[0-9]` | One digit |
| `[^a-z]` | One character that is **not** a lowercase letter |
| `-E 'a+'` | One or more `a` (extended regex) |

## SSH and switching users

```bash
ssh student@servera              # log in to another system
ssh student@servera 'hostname'   # run one command remotely
su - operator1                   # switch user WITH their login environment
sudo -i                          # root shell via sudo
exit                             # go back
```

Use `su -` (with the dash) so you get the target user's environment and home directory. On a text console, `Ctrl+Alt+F2` to `F6` give you more login terminals.

## Archives and compression

```bash
tar -cvf backup.tar /etc               # create an archive
tar -czvf backup.tar.gz /etc           # create + gzip
tar -cjvf backup.tar.bz2 /etc          # create + bzip2
tar -tf backup.tar.gz                  # list contents
tar -xzvf backup.tar.gz -C /tmp/restore   # extract into a directory

gzip file.txt       # → file.txt.gz   (gunzip to undo)
bzip2 file.txt      # → file.txt.bz2  (bunzip2 to undo)
```

Memory aid: **c**reate, e**x**tract, lis**t**; **z** = gzip, **j** = bzip2, **J** = xz; **f** must be followed by the file name.

## Files and directories

```bash
mkdir -p /data/projects/web      # create parents as needed
cp file1 /tmp/                   # copy a file
cp -r dir1 /tmp/                 # copy a directory
cp -a dir1 /backup/              # copy, preserving permissions and timestamps
mv old.txt new.txt               # rename (or move)
rm file.txt                      # delete a file
rm -r dir1                       # delete a directory and its contents
touch empty.txt                  # create an empty file
```

To edit files, learn the vim basics: `i` to insert, `Esc` to stop, `:wq` to save and quit, `:q!` to quit without saving, `/word` to search, `dd` to delete a line, `u` to undo.

## Hard and soft links

```bash
ln /data/file1 /data/hardlink1        # hard link: another name for the same inode
ln -s /data/file1 /data/softlink1     # soft (symbolic) link: a pointer to a path
ls -li /data                          # -i shows inode numbers
```

| | Hard link | Soft link |
|---|---|---|
| Points to | The same data (inode) | A path name |
| Across filesystems | No | Yes |
| Link to a directory | No | Yes |
| Original deleted | Still works | Breaks (dangling) |

## Standard permissions

```bash
ls -l file
# -rw-r--r--. 1 alice devs 120 Dec 11 file
#  user=rw-  group=r--  other=r--

chmod u+x script.sh           # symbolic: add execute for the owner
chmod g-w,o-r report.txt      # remove group write and other read
chmod 750 /data/project       # octal: rwx r-x ---
chown alice:devs report.txt   # change owner and group
chgrp devs report.txt         # change group only
```

| Octal | Permission |
|---|---|
| 4 | read (r) |
| 2 | write (w) |
| 1 | execute (x) |

On a **directory**, `r` lists names, `w` creates or deletes files, and `x` lets you enter it (`cd`).

## Finding documentation

```bash
man passwd            # manual page (q to quit, /word to search)
man 5 passwd          # section 5: the /etc/passwd file format
man -k partition      # search page descriptions (same as apropos)
sudo mandb            # rebuild the man database if man -k finds nothing
info coreutils        # info documents
ls /usr/share/doc/    # extra docs and example configs from packages
```

Useful sections: **1** user commands, **5** file formats, **8** admin commands.

## Practice tasks

1. Save all lines from `/etc/passwd` that **end** in `bash` to `/root/bash-users.txt`.
2. Find every file named `*.repo` under `/etc`, sending the results to `/root/repos.txt` and the errors to `/dev/null`.
3. Create a bzip2-compressed archive `/root/etc-backup.tar.bz2` of `/etc`, then extract it into `/tmp/restore`.
4. Create `/data/report` with mode `rwxr-x---`, owned by user `alice` and group `devs`.
5. Create a symbolic link `/root/hosts-link` pointing to `/etc/hosts`, and a hard link `/data/hard-report` to a file in `/data`.
6. Using only the man pages, find the option that makes `useradd` set a comment field.
