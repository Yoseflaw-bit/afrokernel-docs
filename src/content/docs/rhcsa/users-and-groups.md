---
title: "9. Users and groups"
description: "RHCSA: create and modify users and groups, set passwords and password aging, and configure sudo access."
sidebar:
  order: 10
---

## Users

```bash
sudo useradd alice                                 # default settings
sudo useradd -u 2001 -c "Bob Smith" -G devs bob    # UID, comment, extra group
sudo useradd -s /sbin/nologin svcbackup            # account that cannot log in
sudo passwd alice                                  # set a password
echo 'alice:Redhat123!' | sudo chpasswd         # non-interactive (user:password)

sudo usermod -aG wheel alice     # ADD to a group (-a is essential!)
sudo usermod -s /bin/bash bob    # change shell
sudo usermod -L bob              # lock the account
sudo usermod -U bob              # unlock it
sudo userdel -r bob              # delete the user AND their home directory

id alice
getent passwd alice
```

:::danger
`usermod -G devs alice` **without** `-a` replaces all of alice's supplementary groups with just `devs`. Always use `-aG` to add.
:::

| File | Contains |
|---|---|
| `/etc/passwd` | Accounts: name, UID, GID, comment, home, shell |
| `/etc/shadow` | Password hashes and aging settings |
| `/etc/group` | Groups and their members |
| `/etc/login.defs` | Defaults for new users (UID ranges, password aging) |
| `/etc/skel/` | Files copied into each new home directory |

## Password aging

```bash
sudo chage -l alice                  # show current settings
sudo chage -M 90 alice               # maximum days between changes
sudo chage -m 7 alice                # minimum days between changes
sudo chage -W 14 alice               # warning days before expiry
sudo chage -E 2027-06-30 alice       # account expiry date
sudo chage -d 0 alice                # force a password change at next login
```

To set defaults for **new** users, edit `/etc/login.defs`:

```
PASS_MAX_DAYS   90
PASS_MIN_DAYS   7
PASS_WARN_AGE   14
```

These defaults only apply to accounts created **after** the change.

## Groups

```bash
sudo groupadd devs
sudo groupadd -g 3000 ops            # specific GID
sudo groupmod -n developers devs     # rename
sudo gpasswd -a alice developers     # add a member
sudo gpasswd -d alice developers     # remove a member
sudo groupdel ops
getent group developers
```

## Privileged access with sudo

Members of the `wheel` group get full sudo access by default on RHEL:

```bash
sudo usermod -aG wheel alice
```

For custom rules, create a file in `/etc/sudoers.d/` with `visudo`. It checks the syntax before saving, so a mistake cannot lock you out:

```bash
sudo visudo -f /etc/sudoers.d/admins
```

```
# full access for group "admins"
%admins   ALL=(ALL)   ALL

# one user may restart httpd only, without a password
bob       ALL=(root)  NOPASSWD: /usr/bin/systemctl restart httpd
```

Test as the user:

```bash
sudo -l -U bob
```

## Practice tasks

1. Create group `sysadmins` with GID `5000`.
2. Create user `harry` with UID `2500`, a member of `sysadmins`, with password `Ex4mple!`.
3. Create user `backup` with no interactive login shell.
4. Make `harry`'s password expire every 60 days, and force a change at next login.
5. Give members of `sysadmins` full sudo access without a password.
6. Make all **new** users' passwords expire after 30 days by default.
