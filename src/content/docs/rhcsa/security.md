---
title: "10. Security"
description: "RHCSA: firewalld, default permissions with umask, SSH key authentication, SELinux modes, contexts, ports and booleans."
sidebar:
  order: 11
---

## firewalld

```bash
sudo systemctl enable --now firewalld
sudo firewall-cmd --state
sudo firewall-cmd --get-default-zone
sudo firewall-cmd --get-active-zones
sudo firewall-cmd --list-all                # everything in the default zone

sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-port=8080/tcp
sudo firewall-cmd --permanent --remove-service=cockpit
sudo firewall-cmd --reload                  # apply permanent changes
sudo firewall-cmd --list-all
```

Allow a whole network in a different zone:

```bash
sudo firewall-cmd --permanent --zone=trusted --add-source=192.168.10.0/24
sudo firewall-cmd --reload
```

:::caution
Without `--permanent`, changes vanish at the next reload or reboot. Without `--reload`, permanent changes are not active yet. Do both.
:::

## Default file permissions (umask)

The umask **removes** permissions from the defaults: 666 for files and 777 for directories.

| umask | New files | New directories |
|---|---|---|
| `0022` | 644 `rw-r--r--` | 755 `rwxr-xr-x` |
| `0027` | 640 `rw-r-----` | 750 `rwxr-x---` |
| `0077` | 600 `rw-------` | 700 `rwx------` |

```bash
umask                  # show the current value
umask 027              # this shell only
```

Make it persistent:

- **For one user:** add `umask 027` to `~/.bashrc`.
- **For all users:** create `/etc/profile.d/umask.sh` containing `umask 027`.

## SSH key-based authentication

On the client:

```bash
ssh-keygen -t ed25519                  # Enter for defaults; set a passphrase if asked
ssh-copy-id student@servera            # installs the public key on the server
ssh student@servera                    # logs in with the key
```

Permissions matter on the server:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

Harden sshd with a drop-in file:

```
# /etc/ssh/sshd_config.d/01-hardening.conf
PasswordAuthentication no
PermitRootLogin no
```

```bash
sudo sshd -t                     # syntax check; no output = OK
sudo systemctl reload sshd
```

sshd uses the **first** value it reads, and drop-ins load in alphabetical order. That is why the file name starts with `01-`: it loads before the distribution defaults.

:::danger
Test key login in a **second** session before disabling password authentication, or you can lock yourself out.
:::

## SELinux modes

```bash
getenforce                  # Enforcing, Permissive or Disabled
sestatus
sudo setenforce 0           # permissive until reboot
sudo setenforce 1           # enforcing until reboot
```

Persistent, in `/etc/selinux/config`:

```
SELINUX=enforcing
```

The setting takes effect at the next boot. Moving from **disabled** back to enforcing needs a full relabel (`touch /.autorelabel`, then reboot).

## SELinux contexts

```bash
ls -Z /var/www/html          # file contexts
ps -eZ | grep httpd          # process contexts (domains)
id -Z                        # your own context
```

A context looks like `system_u:object_r:httpd_sys_content_t:s0`. The **type**, the part ending in `_t`, is what most rules use.

## Restore default file contexts

```bash
sudo restorecon -Rv /var/www/html
```

Teach SELinux the correct type for a **custom** directory, then restore:

```bash
sudo semanage fcontext -a -t httpd_sys_content_t "/web(/.*)?"
sudo restorecon -Rv /web
sudo semanage fcontext -l | grep '^/web'
```

:::tip
`chcon` changes a label temporarily, and a relabel undoes it. On the exam, use `semanage fcontext` plus `restorecon` so the change persists.
:::

## SELinux port labels

```bash
sudo semanage port -l | grep http_port_t
sudo semanage port -a -t http_port_t -p tcp 82
sudo semanage port -d -t http_port_t -p tcp 82     # remove it again
```

## SELinux booleans

```bash
getsebool -a | grep httpd
sudo semanage boolean -l | grep httpd_enable_homedirs    # with descriptions
sudo setsebool -P httpd_enable_homedirs on              # -P = persistent
```

Find out **why** something was denied:

```bash
sudo ausearch -m AVC -ts recent
```

More detail: [Fixing SELinux denials](/troubleshooting/selinux-denials/).

## Practice tasks

1. Allow HTTP and HTTPS permanently, and remove `cockpit` from the default zone.
2. Make all new files created by `alice` default to `rw-r-----`.
3. Set up key-based SSH from `servera` to `serverb` for `student`, then disable password login on `serverb`.
4. Serve web content from `/srv/site` with the correct, persistent SELinux type.
5. Let Apache listen on port `82` and confirm it starts in enforcing mode.
6. Persistently allow Apache to serve users' home directories using a boolean.
