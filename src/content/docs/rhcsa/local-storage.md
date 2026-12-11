---
title: "5. Local storage"
description: "RHCSA: GPT partitions, LVM physical volumes, volume groups and logical volumes, UUID/label mounts, and swap."
sidebar:
  order: 6
---

## Look before you touch

```bash
lsblk                 # disks, partitions, LVs and mount points
lsblk -f              # plus filesystem type, label and UUID
sudo blkid            # UUIDs and labels
sudo parted /dev/vdb print
```

:::danger
Double-check the device name before creating or deleting anything. `/dev/vda` is usually the system disk.
:::

## GPT partitions with parted

```bash
sudo parted /dev/vdb mklabel gpt                      # new GPT label (wipes the partition table)
sudo parted /dev/vdb mkpart data xfs 1MiB 1025MiB     # 1 GiB partition named "data"
sudo parted /dev/vdb mkpart lvmpart 1025MiB 3073MiB   # 2 GiB for LVM
sudo parted /dev/vdb set 2 lvm on                     # mark partition 2 as LVM
sudo parted /dev/vdb mkpart swap1 linux-swap 3073MiB 3585MiB
sudo parted /dev/vdb print
sudo parted /dev/vdb rm 3                             # delete partition 3
sudo udevadm settle                                   # wait for device nodes
```

`fdisk` and `gdisk` work too, interactively: `n` new, `d` delete, `t` type, `p` print, `w` write.

**Non-destructive** means adding partitions in **free space** without changing existing ones. Check free space with `parted /dev/vdb print free`.

## LVM: PV → VG → LV

```bash
sudo pvcreate /dev/vdb2                      # physical volume
sudo vgcreate vgdata /dev/vdb2               # volume group
sudo vgcreate -s 8M vgdata /dev/vdb2         # …or with a specific extent size
sudo lvcreate -n lvweb -L 500M vgdata        # logical volume by size
sudo lvcreate -n lvlogs -l 50 vgdata         # …or by number of extents
sudo lvcreate -n lvrest -l 100%FREE vgdata   # …or all remaining space

sudo pvs; sudo vgs; sudo lvs                 # summaries
sudo vgdisplay vgdata                        # details, including PE size
```

Add another PV to an existing VG:

```bash
sudo pvcreate /dev/vdc1
sudo vgextend vgdata /dev/vdc1
```

Remove in reverse order (unmount first and remove it from `/etc/fstab`):

```bash
sudo lvremove /dev/vgdata/lvweb
sudo vgremove vgdata
sudo pvremove /dev/vdb2
```

:::tip
When a task gives a size in **extents**, use `-l`. When it gives a size in MiB or GiB, use `-L`. Read the task carefully.
:::

## Mount at boot by UUID or label

```bash
sudo mkfs.xfs /dev/vgdata/lvweb
sudo mkdir -p /web
sudo blkid /dev/vgdata/lvweb          # copy the UUID
```

Add to `/etc/fstab`:

```
UUID=3f2a...-...   /web    xfs   defaults   0 0
```

Using a **label** instead:

```bash
sudo xfs_admin -L webdata /dev/vgdata/lvweb   # XFS label (must be unmounted)
sudo e2label /dev/vdb1 archive                # ext4 label
```

```
LABEL=webdata   /web   xfs   defaults   0 0
```

Then test **before** rebooting:

```bash
sudo systemctl daemon-reload
sudo mount -a
findmnt /web
```

## Swap

```bash
sudo mkswap /dev/vdb3                 # or an LV: /dev/vgdata/lvswap
sudo blkid /dev/vdb3                  # copy the UUID
```

Add to `/etc/fstab`:

```
UUID=8c1e...-...   none   swap   defaults   0 0
```

```bash
sudo swapon -a
swapon --show
free -h
```

## Practice tasks

1. On a spare disk, create a GPT label and a 512 MiB partition, without touching any other disk.
2. Create VG `vgexam` with 16 MiB extents, and LV `lvexam` of exactly 20 extents.
3. Format `lvexam` as XFS and mount it persistently at `/exam` **by UUID**.
4. Add a 256 MiB swap partition that is active at boot, while existing swap stays active.
5. Reboot and verify every mount and the swap with `findmnt` and `swapon --show`.
