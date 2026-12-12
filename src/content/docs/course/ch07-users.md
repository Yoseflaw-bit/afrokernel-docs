---
title: "Chapter 7: User, group and permission management"
description: "Part 2 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: user, group and permission management."
sidebar:
  order: 7
  label: "7. User, group and permission management"
---

**Part 2: Linux system administration** · Chapter 7 of 25 · [Course overview](/course/overview/)

## What you will learn

- Create, modify and remove users and groups
- Understand /etc/passwd, /etc/shadow, /etc/group and /etc/gshadow
- Set numeric, symbolic and special permissions (SUID, SGID, sticky) and umask
- Use ACLs and delegate sudo access with least privilege

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Users and groups (RHCSA)](/rhcsa/users-and-groups/)
2. [Permissions, explained simply](/getting-started/permissions-explained/)
3. [Access control lists](/sysadmin/acls/)
4. [Permissions calculator](/tools/permissions-calculator/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create group 'devs' and two users in it
2. Create a shared folder where new files inherit the group (setgid)
3. Give one outside user read access with an ACL
4. Allow 'devs' to restart httpd only, through sudo
5. Troubleshoot a 'Permission denied' problem with namei -l

### Check your work

When you have finished, these commands should show the expected result:

```bash
id alice
ls -ld /srv/devs
getfacl /srv/devs
sudo -l -U alice
namei -l /srv/devs/file.txt
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Permissions and users](/quizzes/permissions-and-users/)
- [Test 2: Linux system administration (at the end of Part 2)](/course/test-2/)
