---
title: Fixing boot problems
description: Reach a rescue shell, repair /etc/fstab mistakes, reset a lost root password and manage kernel arguments.
sidebar:
  order: 2
---

When a server will not boot, your goal is to get **any shell**, find the cause, and fix it.

## The boot sequence in one line

Firmware (BIOS/UEFI) → GRUB2 → kernel + initramfs → systemd → default target (`multi-user.target` or `graphical.target`).

Knowing where it stops tells you where to look.

## Check and change the default target

```bash
systemctl get-default
sudo systemctl set-default multi-user.target    # text mode servers
```

## Boot into a rescue or emergency target

1. Reboot and press `e` on the GRUB menu entry.
2. Find the line starting with `linux` and append one of these:
   - `systemd.unit=rescue.target`: single-user mode, most filesystems mounted.
   - `systemd.unit=emergency.target`: minimal mode, root mounted **read-only**.
3. Press `Ctrl+X` to boot.

## Fix a bad /etc/fstab entry

A typo in `/etc/fstab` (wrong UUID, missing device, bad option) is one of the most common reasons a server drops into emergency mode.

```bash
mount -o remount,rw /          # root is read-only in emergency mode
vi /etc/fstab                  # fix or comment out the bad line
systemctl daemon-reload        # systemd generates mount units from fstab
mount -a                       # test every entry; no output means success
reboot
```

:::tip
Always run `mount -a` after editing `/etc/fstab`, **before** rebooting. It catches the mistake while you still have a working shell.
:::

Use `lsblk -f` or `blkid` to find the correct UUIDs.

## Reset a lost root password

1. At the GRUB menu, press `e` and append `rd.break` to the `linux` line, then press `Ctrl+X`.
2. You are now in the initramfs, before the real root is mounted:

```bash
mount -o remount,rw /sysroot
chroot /sysroot
passwd root
touch /.autorelabel        # SELinux relabels files on next boot
exit
exit
```

The relabel makes the next boot slower. That is normal; let it finish.

## Kernel arguments that stick

On modern RHEL, use `grubby` rather than editing GRUB files by hand:

```bash
sudo grubby --info=DEFAULT                          # current default kernel and args
sudo grubby --update-kernel=ALL --args="quiet"      # add an argument
sudo grubby --update-kernel=ALL --remove-args="quiet"
```

## Boot an older kernel

If a new kernel breaks booting, pick the previous entry in the GRUB menu. Once booted:

```bash
sudo grubby --default-kernel                         # what is default now
sudo grubby --set-default /boot/vmlinuz-<version>    # make the working one default
```
