---
title: Permissions, explained simply
description: Who can read, change and run each file, and how to change it, using a simple mental model.
sidebar:
  order: 5
---

Every file has an **owner**, a **group**, and three sets of rules: one for the owner, one for the group, one for **everyone else**.

Think of an office document:
- The **owner** wrote it.
- The **group** is the team that works on it.
- **Others** are everyone else in the building.

## Reading permissions

```bash
ls -l report.txt
```

```
-rw-r----- 1 alice finance 2048 Dec 11 report.txt
```

```
 -   rw-   r--   ---
 │    │     │     └── others: nothing
 │    │     └──────── group (finance): read
 │    └────────────── owner (alice): read + write
 └─────────────────── type: - file, d directory, l link
```

| Letter | On a file | On a folder |
|---|---|---|
| `r` read | Open and read it | List the names inside |
| `w` write | Change it | Create and delete files inside |
| `x` execute | Run it as a program | Enter it (`cd`) |

## Changing permissions: the easy way (letters)

```bash
chmod u+x script.sh       # give the owner (u) execute
chmod g+w report.txt      # give the group write
chmod o-r report.txt      # take read away from others
chmod a+r public.txt      # give everyone (a = all) read
```

`u` = user/owner, `g` = group, `o` = others, `a` = all.

## Changing permissions: the fast way (numbers)

Each permission has a value. Add them up for each set:

| r | w | x |
|---|---|---|
| 4 | 2 | 1 |

| Number | Letters | Common use |
|---|---|---|
| 7 | `rwx` | Full access |
| 6 | `rw-` | Read and write |
| 5 | `r-x` | Read and run |
| 4 | `r--` | Read only |
| 0 | `---` | Nothing |

```bash
chmod 640 report.txt    # owner rw, group r, others nothing
chmod 755 script.sh     # owner rwx, everyone else r-x
chmod 700 private/      # only the owner can enter
```

## Changing owner and group

```bash
sudo chown bob report.txt            # new owner
sudo chown bob:finance report.txt    # new owner and group
sudo chgrp finance report.txt        # new group only
sudo chown -R bob:finance /data/fin  # a whole folder, recursively
```

:::tip
"Permission denied" on a file that looks fine? Check the **folders above it** too: you need `x` on every folder in the path. `namei -l /path/to/file` shows them all at once.
:::

## Try it

1. Create `secret.txt` that only you can read and write. Check with `ls -l`.
2. Create a script, try to run it with `./script.sh`, then fix the "Permission denied" error.
3. What does `chmod 754` give the owner, the group and others?

Next step: when owner/group/others is not enough, use [ACLs](/sysadmin/acls/).
