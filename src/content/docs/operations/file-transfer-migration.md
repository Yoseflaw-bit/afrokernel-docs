---
title: File transfer and server migration
description: Archive, compress, transfer and verify files, then move users, data and configuration to a new server safely.
sidebar:
  order: 1
---

## Archive vs. compression

- An **archive** bundles many files into one (`tar`).
- **Compression** makes a file smaller (`gzip`, `bzip2`, `xz`, `zip`).
- `tar` can do both at once.

| Tool | Speed | Size | Typical file |
|---|---|---|---|
| `gzip` | Fast | Good | `.tar.gz` / `.tgz` |
| `bzip2` | Slower | Better | `.tar.bz2` |
| `xz` | Slowest | Best | `.tar.xz` |
| `zip` | Fast | Good | `.zip` (opens on Windows) |

```bash
tar -czvf etc.tar.gz /etc            # gzip
tar -cJvf etc.tar.xz /etc            # xz
tar -tzvf etc.tar.gz | head          # list contents without extracting
tar -xzvf etc.tar.gz -C /tmp/restore # extract somewhere specific
zip -r site.zip /var/www/html && unzip -l site.zip
```

### Keep permissions, ACLs and SELinux labels

For backups and migrations, keep **all** file metadata:

```bash
sudo tar --acls --selinux --xattrs -cpzf data.tar.gz /srv/data
sudo tar --acls --selinux --xattrs -xpzf data.tar.gz -C /
```

`-p` preserves permissions. When run as root, ownership is kept too.

## Moving files between servers

| Tool | Best for |
|---|---|
| `scp` | Quick one-off copies |
| `sftp` | Interactive browsing and transfers |
| `rsync` | Large or repeated copies: only sends what changed, can resume |

```bash
scp backup.tar.gz admin@newserver:/tmp/
rsync -avh --progress /srv/data/ admin@newserver:/srv/data/
```

### rsync: the migration workhorse

```bash
# full-fidelity copy: permissions, owners, ACLs, xattrs/SELinux, hard links, numeric IDs
sudo rsync -aAXH --numeric-ids --info=progress2 /srv/data/ root@newserver:/srv/data/

# preview first: -n (dry run) shows what WOULD be copied or deleted
sudo rsync -aAXHn --delete /srv/data/ root@newserver:/srv/data/
```

| Option | Meaning |
|---|---|
| `-a` | Archive: recursive, keep permissions, times, owners, links |
| `-A` / `-X` | Keep ACLs / extended attributes (including SELinux labels) |
| `-H` | Keep hard links |
| `--numeric-ids` | Keep UID/GID numbers, not names |
| `--delete` | Remove files on the destination that no longer exist on the source |
| `-n` | Dry run |

:::caution
**The trailing slash matters.** `rsync /srv/data/ dest/` copies the *contents* of data. `rsync /srv/data dest/` creates `dest/data/`. And always dry-run (`-n`) before using `--delete`.
:::

## Verify integrity with checksums

```bash
sha256sum backup.tar.gz > backup.tar.gz.sha256
scp backup.tar.gz backup.tar.gz.sha256 admin@newserver:/tmp/
ssh admin@newserver 'cd /tmp && sha256sum -c backup.tar.gz.sha256'   # → backup.tar.gz: OK
```

Downloaded an ISO? Compare its `sha256sum` with the value published on the vendor's site before you install from it.

## A server migration, step by step

1. **Inventory the old server:** services (`systemctl list-unit-files --state=enabled`), open ports (`ss -lntp`), cron jobs (`/etc/crontab`, `/var/spool/cron/`), packages (`dnf list installed`), firewall rules and SELinux customisations (`semanage export`).
2. **Build the new server:** same OS major version, packages installed, updated.
3. **Recreate users and groups with the SAME UID/GID**, so file ownership stays correct:

   ```bash
   getent passwd alice                       # on the old server: alice:x:1001:1001:...
   sudo groupadd -g 1001 alice && sudo useradd -u 1001 -g 1001 alice   # on the new server
   ```

4. **First data sync while the old server keeps running:** `rsync -aAXH --numeric-ids`.
5. **Copy configuration** (`/etc/httpd/conf.d/`, app configs) and **review** it. Never copy all of `/etc` blindly: hostnames, network settings and machine IDs differ.
6. **Apply SELinux customisations:** `semanage export` on the old server, `semanage import` on the new one, then `restorecon -Rv` on data paths.
7. **Test** the new server directly by IP, or with `curl -H "Host: ..."`.
8. **Cutover:** stop the services on the old server, run a **final rsync** (fast: only the changes), start the services on the new server, and switch DNS or the IP.
9. **Keep the old server** (powered off or read-only) until you are confident. That is your rollback.

## Hands-on lab

1. Archive `/etc` with ACLs and SELinux labels, list the archive, and extract it to `/tmp/restore`.
2. Create a checksum, copy the file to another VM, and verify it there.
3. Sync a directory to another VM with `rsync -aAXH`, change a file, and sync again to see that only the change is sent.
4. Simulate a migration: move a small website (files plus Apache config) from one VM to another, keeping ownership and labels.
