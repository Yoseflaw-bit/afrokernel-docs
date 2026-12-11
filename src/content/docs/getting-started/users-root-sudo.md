---
title: Users, root and sudo
description: Why Linux has many users, what root is, and how sudo lets you do admin work safely.
sidebar:
  order: 6
---

Linux is **multi-user**: many people (and programs) share one system, and each has an account with its own files and permissions.

## Three kinds of accounts

| Account | Example | Purpose |
|---|---|---|
| **root** | `root` (UID 0) | The administrator. Can do anything, including break everything |
| **Regular users** | `alice`, `bob` | People who log in |
| **System users** | `apache`, `chrony` | Run services, usually cannot log in |

```bash
whoami             # who am I?
id                 # my user ID, group ID and groups
getent passwd      # every account on the system
```

## Why not just always use root?

Because one typo as root can delete the whole system, and malware running as root can do anything. Work as a normal user, and **borrow** admin power only when you need it.

## sudo: borrow admin power for one command

```bash
sudo dnf install htop        # on Ubuntu: sudo apt install htop
sudo systemctl restart sshd
sudo -i                      # a full root shell (type exit when done)
```

`sudo` asks for **your own** password, not root's. Every sudo command is logged, so admins can see who did what.

Who is allowed to use sudo?

- **RHEL, Fedora, Rocky:** members of the `wheel` group.
- **Ubuntu, Debian:** members of the `sudo` group.

```bash
sudo usermod -aG wheel alice      # RHEL family
sudo usermod -aG sudo alice       # Ubuntu / Debian
```

The user must log out and back in for the new group to apply.

## Switching users

```bash
su - alice       # become alice (asks for alice's password)
sudo -iu alice   # become alice using YOUR sudo rights
exit             # go back
```

## Try it

1. Run `id` and check whether you are in `wheel` or `sudo`.
2. Run `sudo whoami`. Why does it print `root`?
3. Look at your recent sudo activity: `sudo journalctl _COMM=sudo -n 10`.

More detail: [Users and groups (RHCSA)](/rhcsa/users-and-groups/).
