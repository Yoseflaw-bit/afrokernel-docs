---
title: LVM snapshots, RAID and swap files
description: Snapshot and roll back logical volumes, shrink and migrate storage, build software RAID with mdadm, add swap files, and monitor disks.
sidebar:
  order: 9
---

LVM basics (PV → VG → LV, extend) are in [Local storage (RHCSA)](/rhcsa/local-storage/). This guide goes further.

## LVM snapshots

A snapshot freezes an LV at a moment in time. It only stores the **changes** made afterwards, so it starts small.

```bash
sudo lvcreate -s -n web_snap -L 1G /dev/vgdata/lvweb    # snapshot with 1 GiB room for changes
sudo lvs                                                # Data% shows how full the snapshot is
```

Use it to **back up a consistent copy** or to **roll back** a risky change:

```bash
# look at the frozen copy
sudo mkdir -p /mnt/snap
sudo mount -o ro,nouuid /dev/vgdata/web_snap /mnt/snap   # nouuid is required for XFS
sudo umount /mnt/snap

# keep the changes made since: simply delete the snapshot
sudo lvremove /dev/vgdata/web_snap

# OR roll back to the snapshot (undo the changes)
sudo umount /srv/web
sudo lvconvert --merge /dev/vgdata/web_snap
sudo mount /srv/web
```

:::caution
If a snapshot fills up (Data% reaches 100%), it becomes invalid. Size it for the amount of change you expect, and remove snapshots when you are done: they also slow down writes.
:::

## Shrinking a logical volume

- **ext4** can shrink, while unmounted:

  ```bash
  sudo umount /data
  sudo lvreduce -r -L 2G /dev/vgdata/lvdata     # -r shrinks the filesystem first, safely
  sudo mount /data
  ```

- **XFS cannot shrink.** Back up, recreate it smaller, and restore.

Always have a backup before shrinking anything.

## Migrating to a new disk with no downtime

Move all data off an old disk while the filesystems stay mounted:

```bash
sudo pvcreate /dev/vdc
sudo vgextend vgdata /dev/vdc
sudo pvmove /dev/vdb /dev/vdc          # moves every extent; can take a while
sudo vgreduce vgdata /dev/vdb
sudo pvremove /dev/vdb                 # the old disk can now be removed
```

## Software RAID with mdadm

RAID combines disks for **speed**, **redundancy**, or both.

| Level | Disks (min) | Survives | Capacity | Use |
|---|---|---|---|---|
| RAID 0 | 2 | No disk failures | 100% | Speed only: never for important data |
| RAID 1 | 2 | 1 disk | 50% | Mirroring: simple and safe |
| RAID 5 | 3 | 1 disk | (n−1)/n | Capacity with protection |
| RAID 6 | 4 | 2 disks | (n−2)/n | Large arrays |
| RAID 10 | 4 | 1 per mirror pair | 50% | Speed and redundancy |

Build a RAID 1 mirror from two spare disks:

```bash
sudo dnf install mdadm
sudo mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/vdb /dev/vdc
cat /proc/mdstat                         # watch the initial sync
sudo mkfs.xfs /dev/md0
sudo mkdir -p /raid && sudo mount /dev/md0 /raid
sudo mdadm --detail --scan | sudo tee -a /etc/mdadm.conf   # remember the array at boot
```

Add it to `/etc/fstab` by UUID (from `blkid /dev/md0`) like any other filesystem.

Simulate a failure and replace the disk:

```bash
sudo mdadm /dev/md0 --fail /dev/vdc
sudo mdadm /dev/md0 --remove /dev/vdc
sudo mdadm --detail /dev/md0             # State: degraded, but still working
sudo mdadm /dev/md0 --add /dev/vdd       # new disk: it rebuilds automatically
```

:::note
RAID protects against a **disk failing**. It does not protect against deleting a file, ransomware, or filesystem corruption: those are copied to every disk instantly. You still need [backups](/operations/backup-recovery/).
:::

## Swap files

No free partition? Use a swap **file**:

```bash
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024     # 1 GiB
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile  none  swap  defaults  0 0' | sudo tee -a /etc/fstab
swapon --show
```

`chmod 600` matters: swap can contain passwords and other secrets from memory.

## Monitor disk health

```bash
sudo dnf install smartmontools
sudo smartctl -H /dev/sda              # overall health: PASSED / FAILED
sudo smartctl -a /dev/sda | less       # watch Reallocated_Sector_Ct and Pending sectors
dmesg -T | grep -i -E "i/o error|ata|nvme" | tail
```

Virtual disks usually do not support SMART. Check health on the hypervisor host instead.

## Hands-on lab

1. Create a snapshot of an LV, delete some files, then roll back with `lvconvert --merge` and confirm the files are back.
2. Move a volume group from one spare disk to another with `pvmove`.
3. Build a RAID 1 array from two spare disks, fail one, and rebuild with a third.
4. Add a 1 GiB swap file that is active at boot.
