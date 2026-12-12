---
title: "Chapter 5: File transfer, archiving, compression and server migration"
description: "Part 2 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: file transfer, archiving, compression and server migration."
sidebar:
  order: 5
  label: "5. File transfer, archiving, compression and server migration"
---

**Part 2: Linux system administration** · Chapter 5 of 25 · [Course overview](/course/overview/)

## What you will learn

- Archive and compress with tar, gzip, bzip2, xz and zip
- Transfer files with scp, sftp and rsync
- Preserve permissions, ownership, ACLs and SELinux labels
- Verify integrity with checksums, and plan a server migration

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [File transfer and server migration](/operations/file-transfer-migration/)
2. [Backup and recovery](/operations/backup-recovery/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Archive a directory with ACLs and SELinux labels, then list and extract it
2. Copy a file to another VM and verify it with sha256sum
3. Synchronise two directories with rsync, change a file, and sync again
4. Simulate a migration of a small website between two VMs

### Check your work

When you have finished, these commands should show the expected result:

```bash
tar -tzf data.tar.gz | head
sha256sum -c data.tar.gz.sha256
rsync -aAXHn --delete src/ user@vm2:/srv/dest/
ls -lZ /srv/dest | head
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 2: Linux system administration](/course/test-2/)
