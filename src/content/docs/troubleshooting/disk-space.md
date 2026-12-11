---
title: Running out of disk space
description: Find what is filling a filesystem, recover space safely, and grow an LVM volume.
sidebar:
  order: 6
---

A full disk breaks services in strange ways: databases stop, logins fail, logs go silent.

## Step 1: which filesystem, and is it space or inodes?

```bash
df -h          # space
df -i          # inodes: millions of tiny files can exhaust them while space remains
```

## Step 2: find what is using it

```bash
sudo du -xh --max-depth=1 /var | sort -h | tail -15
```

`-x` stays on one filesystem, so mounted disks do not confuse the numbers. Repeat on the largest directory until you find the culprit.

## Step 3: the "deleted but still open" trap

If `df` says the disk is full but `du` cannot find the files, a process is probably holding a **deleted** file open. The space only comes back when that process closes it.

```bash
sudo lsof +L1                        # open files with zero links (deleted)
sudo systemctl restart <service>     # restarting the owner releases the space
```

## Safe ways to recover space

```bash
sudo journalctl --disk-usage
sudo journalctl --vacuum-size=500M   # shrink the systemd journal
sudo dnf clean all                   # remove cached packages
```

:::caution
Do not delete files under `/var/lib` (databases, containers, package state) to free space. Find out what owns them first.
:::

## Grow an LVM logical volume

```bash
sudo vgs                                   # is there free space in the volume group?
sudo lvextend -r -L +5G /dev/rhel/root     # grow by 5 GiB; -r resizes the filesystem too
df -h /
```

If the volume group is full, add a disk first:

```bash
sudo pvcreate /dev/sdb
sudo vgextend rhel /dev/sdb
```

Replace `rhel` and `root` with your own names from `vgs` and `lvs`.

:::note
XFS (the RHEL default) can grow but **cannot shrink**. Plan sizes with that in mind.
:::
