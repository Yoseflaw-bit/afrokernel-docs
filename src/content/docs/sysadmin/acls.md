---
title: Access control lists (ACLs)
description: Give extra users or groups access to a file or folder without changing its owner or group.
sidebar:
  order: 3
---

Standard permissions allow exactly **one** owner and **one** group. What if `bob` from another team also needs read access to the finance folder? That is what **ACLs** are for: extra, per-user or per-group rules on top of normal permissions.

## See ACLs

```bash
ls -l /data/finance
# drwxrwx---+ 2 alice finance ...
#           └── "+" means this item has an ACL

getfacl /data/finance
```

## Add, change and remove rules

```bash
sudo setfacl -m u:bob:rx /data/finance        # give user bob read + enter
sudo setfacl -m g:auditors:r /data/report.txt # give group auditors read
sudo setfacl -m u:carol:- /data/report.txt    # explicitly deny carol
sudo setfacl -x u:bob /data/finance           # remove bob's rule
sudo setfacl -b /data/report.txt              # remove ALL ACL rules
```

`-m` modifies, `-x` removes one rule, and `-b` removes them all.

## Default ACLs: rules for new files

A normal ACL only affects the existing item. A **default** ACL on a folder is inherited by every **new** file and subfolder created inside it.

```bash
sudo setfacl -m d:g:auditors:rx /data/finance   # future files inherit this
sudo setfacl -R -m g:auditors:rx /data/finance  # apply to existing contents too
```

Usually you want both lines: `-R` for what is already there, and `d:` for what comes later.

## The mask, in one sentence

The **mask** is the maximum permission any ACL entry (and the group) can actually get. If `getfacl` shows `#effective:r--` next to an entry, the mask is limiting it. Reset it with:

```bash
sudo setfacl -m m::rwx /data/finance
```

:::caution
Running `chmod` on a file with ACLs changes the **mask**, which can quietly reduce ACL permissions. Check with `getfacl` afterwards.
:::

## Back up and restore ACLs

```bash
getfacl -R /data > /root/data-acls.txt
sudo setfacl --restore=/root/data-acls.txt
```

## Try it

1. Create `/data/shared`, owned by `alice:devs` with mode `770`.
2. Give user `bob` (not in `devs`) read and enter access with an ACL.
3. Make sure **new** files in `/data/shared` are also readable by `bob`.
