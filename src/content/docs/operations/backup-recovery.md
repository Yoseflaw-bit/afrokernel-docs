---
title: Backup and recovery
description: Backup types, the 3-2-1 rule, practical backups with tar, rsync and database dumps, verification, and disaster recovery planning.
sidebar:
  order: 4
---

A backup you have never restored is only a hope. This guide covers making backups **and** proving they work.

## Key ideas

| Term | Meaning |
|---|---|
| **RPO** (Recovery Point Objective) | How much data you can afford to lose. "Backups every 24 h" means up to 24 h lost |
| **RTO** (Recovery Time Objective) | How long a restore may take before it hurts the business |
| **3-2-1 rule** | **3** copies of your data, on **2** different media, with **1** copy off-site |

RAID and snapshots are **not** backups. They do not protect against deletion, ransomware, or the whole server being lost.

## Backup types

| Type | What it copies | Backup speed | Restore |
|---|---|---|---|
| **Full** | Everything | Slowest, largest | Easiest: one set |
| **Incremental** | Changes since the **last backup of any type** | Fastest, smallest | Last full plus **every** incremental |
| **Differential** | Changes since the **last full** | Medium | Last full plus the **latest** differential |

## What to back up

- **Data:** `/home`, `/srv`, `/var/www`, application data.
- **Configuration:** `/etc` (small, and invaluable when rebuilding).
- **Databases:** with a proper dump, not by copying the live files.
- **A package list:** `dnf list installed > packages.txt`.

You usually do **not** need `/proc`, `/sys`, `/dev`, `/run`, `/tmp` or caches.

## Simple full backup with tar

```bash
sudo tar --acls --selinux --xattrs -cpzf /backup/etc-$(date +%F).tar.gz /etc
```

## Space-saving snapshots with rsync

`--link-dest` makes each daily backup look complete, but unchanged files are **hard links** to the previous day, so they take no extra space:

```bash
TODAY=/backup/snapshots/$(date +%F)
LAST=/backup/snapshots/latest
sudo rsync -aAXH --delete --link-dest="$LAST" /srv/data/ "$TODAY/"
sudo ln -sfn "$TODAY" "$LAST"
```

## Databases

Copying a database's files while it is running can produce a corrupt backup. Use its dump tool:

```bash
sudo -u postgres pg_dump -Fc mydb > /backup/mydb-$(date +%F).dump    # PostgreSQL
sudo mysqldump --single-transaction mydb > /backup/mydb-$(date +%F).sql   # MariaDB/MySQL
```

Restore to a **test** database to prove it works:

```bash
sudo -u postgres createdb mydb_restore_test
sudo -u postgres pg_restore -d mydb_restore_test /backup/mydb-2026-12-11.dump
```

## Consistent backups with LVM snapshots

Freeze a point in time, back up from the snapshot, then remove it:

```bash
sudo lvcreate -s -n data_snap -L 2G /dev/vgdata/lvdata
sudo mount -o ro,nouuid /dev/vgdata/data_snap /mnt/snap     # nouuid is needed for XFS
sudo tar -cpzf /backup/data-$(date +%F).tar.gz -C /mnt/snap .
sudo umount /mnt/snap && sudo lvremove -y /dev/vgdata/data_snap
```

See [LVM snapshots, RAID and swap](/sysadmin/lvm-snapshots-raid-swap/).

## Purpose-built backup tools

For real servers, consider tools that add **deduplication, encryption and easy pruning**:

- **restic** and **BorgBackup**: encrypted, deduplicated backups to local disks, SSH servers or cloud storage.
- **Bacula** and **Bareos**: enterprise, client-server backup systems.

## Automate it

Run your backup script nightly with a systemd timer (see [Deploying and maintaining systems](/rhcsa/deploy-maintain/)) or cron (see the [cron job builder](/tools/cron-builder/)), and make the script **log** success or failure (see [Bash scripting: next steps](/developers/bash-scripting-next-steps/)).

## Verify: test restores regularly

1. Pick a random file and restore it to `/tmp`. Compare it with `sha256sum` or `diff`.
2. Restore a database dump to a test database.
3. Once a quarter, rebuild a whole test server from backups and time it. That is your real RTO.

## Recovering deleted files

On ext4 and XFS, a deleted file is very hard to recover reliably. **Stop writing to the disk** and restore from backup. If a process still has the deleted file open, you can copy it back:

```bash
sudo lsof +L1                              # find the PID and file descriptor number
sudo cp /proc/<PID>/fd/<FD> /tmp/recovered-file
```

## A disaster recovery runbook

Write it down **before** you need it:

1. Who is contacted, and who decides.
2. Where the backups are, and how to access them (credentials stored safely off the server).
3. Step-by-step rebuild: OS install, packages, configuration, data restore, DNS switch.
4. How to verify the service works again.
5. Last tested date, and how long it took.

## Hands-on lab

1. Write a script that backs up `/etc` and a data directory to `/backup` with a dated filename and a checksum.
2. Schedule it daily with a systemd timer.
3. Delete a file from the data directory, then restore it from yesterday's backup and verify it with `sha256sum`.
4. Create an LVM snapshot backup of a mounted volume, then remove the snapshot.
