---
title: Building your first Linux virtual machine
description: Virtual machines and hypervisors explained, then create a VM, install Linux, update it and verify the hardware.
sidebar:
  order: 1.5
---

The safest way to learn Linux is in a **virtual machine (VM)**: a complete computer simulated inside your real one. Break it, snapshot it, delete it, and start again in minutes.

## VMs and hypervisors

A **hypervisor** is the software that runs VMs and shares the real hardware between them.

| | Type 1 ("bare metal") | Type 2 ("hosted") |
|---|---|---|
| Runs on | Directly on the hardware | On top of Windows, macOS or Linux |
| Examples | VMware ESXi, Proxmox VE, KVM, Hyper-V | VirtualBox, VMware Workstation/Fusion, GNOME Boxes |
| Used for | Servers, home labs, data centres | Learning on your laptop |

| Physical machine | Virtual machine |
|---|---|
| Real CPU, RAM, disks, network cards | Virtual hardware, carved out of the host's |
| Hours to rebuild | Minutes; can be snapshotted and cloned |
| One OS at a time | Many VMs side by side |

## Pick a distribution

| Distribution | Why choose it |
|---|---|
| **RHEL** | What employers and the RHCSA use. Free for individuals through the Red Hat Developer program |
| **Rocky Linux** / **AlmaLinux** | Free RHEL-compatible rebuilds: the same commands and skills |
| **Fedora** | Newer software; where RHEL features appear first |
| **Ubuntu Server** | Very popular in cloud and DevOps |

For the guides on this site, **RHEL** or a compatible rebuild is the best match.

## Download and verify the ISO

Download the installer image (ISO) from the distribution's official website, then check it was not corrupted or tampered with:

```bash
sha256sum rhel-*.iso          # compare with the checksum published on the download page
```

On Windows: `Get-FileHash .\rhel.iso -Algorithm SHA256` in PowerShell.

## Create the VM

Good starting resources for a lab server:

| Resource | Recommended | Notes |
|---|---|---|
| vCPU | 2 | |
| RAM | 2-4 GB | 4 GB if you want a desktop |
| Disk | 20-30 GB | Thin-provisioned (grows as used) |
| Firmware | **UEFI** | The modern standard. BIOS is the legacy option |
| Network | NAT or bridged | See below |

**Virtual network modes:**

| Mode | The VM… | Use it when |
|---|---|---|
| **NAT** | Reaches the internet through the host; hidden from your LAN | Simple learning on a laptop |
| **Bridged** | Gets its own address on your real network | Other machines must reach the VM (home lab servers) |
| **Host-only / internal** | Only talks to the host or other VMs | Isolated labs |

:::tip
Add a **second, empty virtual disk** (5-10 GB) now. You will need it for the partitioning, LVM and RAID labs, without risking the system disk.
:::

On a Linux host with KVM, you can create a VM from the command line:

```bash
sudo dnf install virt-install libvirt qemu-kvm
sudo systemctl enable --now libvirtd
osinfo-query os | grep -i rhel                   # find the right --os-variant name
sudo virt-install --name lab1 --memory 4096 --vcpus 2 \
  --disk size=25 --cdrom /var/lib/libvirt/images/rhel.iso \
  --os-variant rhel9.0 --network network=default
```

## Install Linux

The installer asks for a few things:

1. **Language and keyboard.**
2. **Installation destination:** pick the virtual disk. **Automatic partitioning** is fine to start; it creates `/boot`, `/boot/efi` (UEFI) and an LVM volume group with `/` and swap.
3. **Network and hostname:** enable the network card and set a hostname such as `lab1.lab.example.com`.
4. **Root password** and **a user account:** tick "Make this user administrator", which adds it to the `wheel` group for sudo.
5. **Software selection:** "Minimal Install" or "Server" for a lab server.

## After the first boot

```bash
sudo subscription-manager register        # RHEL only: connects to Red Hat's update repositories
sudo dnf upgrade -y
sudo reboot
```

## Verify the hardware and network

```bash
hostnamectl                 # OS, kernel, hostname, virtualization type
lscpu | head -15            # CPUs
free -h                     # memory
lsblk                       # disks and partitions
ip -br addr                 # network interfaces and IP addresses
ping -c 3 1.1.1.1           # internet reachable?
```

## How it boots

```
Firmware (UEFI/BIOS) → GRUB2 boot menu → Linux kernel + initramfs → systemd → login prompt
```

Each stage is explained in [Fixing boot problems](/troubleshooting/boot-issues/).

## Take a snapshot

Before experimenting, take a **snapshot** in your hypervisor and name it something like "clean install, updated". If you break something, revert in seconds.

## Hands-on lab

1. Create a VM with 2 vCPU, 4 GB RAM, a 25 GB system disk and a 10 GB extra disk.
2. Install RHEL (or a compatible rebuild) with a hostname and an admin user.
3. Update the system and reboot.
4. Verify CPU, memory, disks and network with the commands above.
5. Take a snapshot.
