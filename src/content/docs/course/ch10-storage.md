---
title: "Chapter 10: Linux storage and file system management"
description: "Part 3 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux storage and file system management."
sidebar:
  order: 10
  label: "10. Linux storage and file system management"
---

**Part 3: Linux core administration** · Chapter 10 of 25 · [Course overview](/course/overview/)

## What you will learn

- Identify block devices; compare HDD/SSD and GPT/MBR
- Partition with fdisk and parted; inspect with lsblk and blkid
- Create, mount and persistently mount ext4 and XFS by UUID
- Manage disk usage and swap (partitions and files)

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Local storage (RHCSA)](/rhcsa/local-storage/)
2. [File systems (RHCSA)](/rhcsa/file-systems/)
3. [Running out of disk space](/troubleshooting/disk-space/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Add a virtual disk and partition it with GPT
2. Create an XFS filesystem and mount it by UUID in /etc/fstab
3. Create and enable a swap partition and a swap file
4. Reboot and verify

### Check your work

When you have finished, these commands should show the expected result:

```bash
lsblk -f
findmnt /data
swapon --show
sudo mount -a && echo fstab-ok
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Storage and file systems](/quizzes/storage/)
- [Test 3: Linux core administration (at the end of Part 3)](/course/test-3/)
