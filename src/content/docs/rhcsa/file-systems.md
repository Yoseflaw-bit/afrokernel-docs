---
title: "6. File systems"
description: "RHCSA: create and mount XFS, ext4 and VFAT; mount NFS; configure autofs; extend logical volumes; fix permission problems."
sidebar:
  order: 7
---

## Create and mount file systems

```bash
sudo mkfs.xfs /dev/vdb1
sudo mkfs.ext4 /dev/vdb2
sudo mkfs.vfat /dev/vdb3          # from the dosfstools package

sudo mkdir -p /mnt/xfs
sudo mount /dev/vdb1 /mnt/xfs
findmnt /mnt/xfs
sudo umount /mnt/xfs
```

If `umount` says **target is busy**, find out who is using it:

```bash
sudo lsof /mnt/xfs        # or: sudo fuser -vm /mnt/xfs
cd /                      # often it is your own shell!
```

Persistent mounts go in `/etc/fstab`. See [Local storage](/rhcsa/local-storage/) for UUID and label entries.

## Mount NFS shares

```bash
sudo dnf install nfs-utils
sudo mkdir -p /mnt/share
sudo mount -t nfs nfsserver:/exports/share /mnt/share
findmnt /mnt/share
```

Persistent, in `/etc/fstab`:

```
nfsserver:/exports/share   /mnt/share   nfs   defaults,_netdev   0 0
```

`_netdev` tells the system to wait for the network before mounting.

## autofs: mount on demand

autofs mounts a share automatically when someone accesses it, and unmounts it after a period of inactivity.

```bash
sudo dnf install autofs
```

**Indirect map example, one share:**

```
# /etc/auto.master.d/shares.autofs
/shares   /etc/auto.shares
```

```
# /etc/auto.shares
work   -rw,sync   nfsserver:/exports/work
```

Accessing `/shares/work` mounts the share.

**Wildcard example, for home directories:**

```
# /etc/auto.master.d/home.autofs
/remotehome   /etc/auto.home
```

```
# /etc/auto.home
*   -rw,sync   nfsserver:/exports/home/&
```

`*` matches any name, and `&` is replaced by that name. So `/remotehome/alice` mounts `nfsserver:/exports/home/alice`.

```bash
sudo systemctl enable --now autofs
ls /remotehome/alice      # triggers the mount
```

:::tip
With autofs, `ls /shares` may look empty until you access a specific name like `/shares/work`. That is normal.
:::

## Extend a logical volume

```bash
sudo vgs                                     # free space in the VG?
sudo lvextend -r -L +500M /dev/vgdata/lvweb  # grow LV and filesystem together
sudo lvextend -r -L 2G /dev/vgdata/lvweb     # …or to an exact total size
df -h /web
```

Without `-r`, grow the filesystem yourself:

```bash
sudo xfs_growfs /web                 # XFS: takes the MOUNT POINT
sudo resize2fs /dev/vgdata/lvlogs    # ext4: takes the DEVICE
```

## Diagnose permission problems

Work through these in order:

```bash
ls -l /data/project/file        # owner, group, mode
namei -l /data/project/file     # permissions on EVERY directory in the path
id alice                        # which groups is the user in?
getfacl /data/project           # ACLs can grant or deny extra access
ls -Z /data/project             # SELinux label (see the Security guide)
```

Common fixes:

```bash
sudo chown -R alice:devs /data/project
sudo chmod 2770 /data/project       # setgid: new files inherit the group "devs"
sudo setfacl -m u:bob:rx /data/project
```

| Special bit | Octal | Effect |
|---|---|---|
| setuid | 4000 | Program runs as its owner |
| setgid on a directory | 2000 | New files inherit the directory's group |
| sticky bit on a directory | 1000 | Users can only delete their own files (like `/tmp`) |

:::note
A user who was just added to a group must log out and back in before the new group applies.
:::

## Practice tasks

1. Create a 300 MiB VFAT filesystem and mount it persistently at `/usb`.
2. Mount an NFS export persistently at `/mnt/nfs`.
3. Configure autofs so `/remotehome/<user>` mounts each user's home from an NFS server.
4. Grow an XFS logical volume by 200 MiB without unmounting it.
5. Create `/shared/devs` where every member of group `devs` can create files, new files belong to `devs`, and members cannot delete each other's files.
