---
title: "Chapter 11: Logical Volume Management and advanced storage"
description: "Part 3 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: logical volume management and advanced storage."
sidebar:
  order: 11
  label: "11. Logical Volume Management and advanced storage"
---

**Part 3: Linux core administration** · Chapter 11 of 25 · [Course overview](/course/overview/)

## What you will learn

- Create PVs, VGs and LVs
- Extend and reduce logical volumes and resize filesystems
- Use LVM snapshots and migrate data with pvmove
- Build software RAID with mdadm, and monitor disks

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Local storage (RHCSA)](/rhcsa/local-storage/)
2. [LVM snapshots, RAID and swap files](/sysadmin/lvm-snapshots-raid-swap/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create a VG and an LV, then format and mount it
2. Extend the LV and its filesystem online
3. Snapshot it, change files, and roll back
4. Build a RAID 1 array and simulate a disk failure

### Check your work

When you have finished, these commands should show the expected result:

```bash
sudo pvs; sudo vgs; sudo lvs
df -h /data
cat /proc/mdstat
sudo mdadm --detail /dev/md0 | grep State
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Storage and file systems](/quizzes/storage/)
- [Test 3: Linux core administration (at the end of Part 3)](/course/test-3/)
