---
title: "Chapter 15: Network file sharing and storage services"
description: "Part 4 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: network file sharing and storage services."
sidebar:
  order: 15
  label: "15. Network file sharing and storage services"
---

**Part 4: Linux network services** · Chapter 15 of 25 · [Course overview](/course/overview/)

## What you will learn

- Configure an NFS server and its exports
- Mount NFS shares persistently and with autofs
- Understand NFS permissions and security
- Share files with Windows through Samba

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [NFS server and Samba](/services/nfs-samba/)
2. [File systems (RHCSA)](/rhcsa/file-systems/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Export a directory with NFS to your lab network
2. Mount it persistently on a client
3. Configure autofs for on-demand mounts
4. Create a Samba share and access it
5. Troubleshoot NFS connectivity

### Check your work

When you have finished, these commands should show the expected result:

```bash
sudo exportfs -v
findmnt -t nfs,nfs4
showmount -e nfsserver
smbclient -L //sambaserver -U alice
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 4: Linux network services (at the end of Part 4)](/course/test-4/)
