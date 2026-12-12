---
title: Cloud computing fundamentals
description: IaaS, PaaS and SaaS, regions and availability zones, cloud VMs, networking, storage, identity and security groups, cloud-init, and the shared responsibility model, provider-neutral.
sidebar:
  order: 7
---

**Cloud computing** means renting computing resources (servers, storage, databases, networks) from a provider over the internet, paying for what you use instead of buying hardware.

## Service models

| Model | You manage | Provider manages | Examples |
|---|---|---|---|
| **IaaS** (Infrastructure) | OS, apps, data | Hardware, network, virtualisation | Cloud VMs, block storage |
| **PaaS** (Platform) | Apps and data | Everything up to the runtime | Managed app platforms, managed databases |
| **SaaS** (Software) | Your data and users | Everything else | Email, office suites, CRM |

As a Linux administrator you will work mostly with **IaaS**: cloud VMs are just Linux servers.

## Deployment models

| Model | Meaning |
|---|---|
| **Public cloud** | Shared provider infrastructure (AWS, Azure, Google Cloud and others) |
| **Private cloud** | Cloud-style infrastructure for one organisation (for example OpenStack, or VMware in your own data centre) |
| **Hybrid cloud** | A mix of the two, connected together |

## Regions and availability zones

- A **region** is a geographic area (for example "US East").
- A region has several **availability zones (AZs)**: separate data centres with independent power and networking.
- Spread servers across **two or more AZs** so one data centre failing does not take you down.

## The same ideas, different names

| Concept | AWS | Azure | Google Cloud |
|---|---|---|---|
| Virtual machine | EC2 | Virtual Machines | Compute Engine |
| Private network | VPC | Virtual Network (VNet) | VPC |
| Firewall for VMs | Security groups | Network security groups | Firewall rules |
| Object storage | S3 | Blob Storage | Cloud Storage |
| Block storage (VM disks) | EBS | Managed Disks | Persistent Disk |
| Identity and access | IAM | Microsoft Entra ID + RBAC | IAM |
| Managed Kubernetes | EKS | AKS | GKE |

Learn the concepts once, and you can work on any provider.

## Cloud networking basics

```
Internet
   │
[ Internet gateway ]
   │
┌──────────── Virtual network 10.0.0.0/16 ─────────────┐
│ Public subnet 10.0.1.0/24     Private subnet 10.0.2.0/24 │
│  └ load balancer, bastion      └ app servers, databases   │
└────────────────────────────────────────────────────────┘
```

- **Public subnets** hold only what must face the internet: load balancers and a bastion host.
- **Private subnets** hold app servers and databases, with no direct internet exposure.
- **Security groups** (stateful firewalls attached to VMs) allow only the needed ports, from the needed sources. For example: SSH from your office IP only, and port 5432 only from the app servers.

## Storage types

| Type | Like | Use |
|---|---|---|
| **Block** | A virtual disk | OS disks, databases |
| **File** | An NFS/SMB share | Shared folders between servers |
| **Object** | Files in buckets over HTTPS | Backups, images, static websites, logs |

## Identity and access management (IAM)

- Give every person and every application its **own identity**. Never share the root/owner account.
- Turn on **multi-factor authentication** for humans.
- Grant **least privilege**: only the permissions a job actually needs.
- For apps running in the cloud, use **roles / managed identities** instead of long-lived access keys.

## Linux in the cloud

Cloud VMs boot from images and are configured on first boot by **cloud-init**:

```yaml
#cloud-config
hostname: web1
users:
  - name: admin
    groups: wheel
    sudo: "ALL=(ALL) NOPASSWD:ALL"
    ssh_authorized_keys:
      - ssh-ed25519 AAAAC3Nza... admin@laptop
packages:
  - nginx
runcmd:
  - systemctl enable --now nginx
```

Paste this as **user data** when creating a VM, and it comes up configured. Everything else in your Linux toolkit (systemd, firewalld, SELinux, logs) works the same in the cloud.

## The shared responsibility model

| The provider secures… | You secure… |
|---|---|
| Physical data centres, hardware, the virtualisation layer | The OS: patches, SSH, firewall, SELinux |
| The global network | Your security groups and network design |
| Managed service internals | IAM users, keys and permissions |
| | Your data: encryption, backups |

Most cloud breaches come from the **customer's** side: open storage buckets, leaked keys, wide-open security groups.

## Cost awareness

- You pay for what is **running**, even when idle. Stop or delete lab resources when finished.
- Set **budget alerts** on day one.
- Data **leaving** the cloud (egress) usually costs money.
- Use [Terraform](/devops/terraform/) so labs can be destroyed and recreated with one command.

## Hands-on lab

1. Using any provider's free tier, create a small Linux VM in a private network with a security group that allows SSH from your IP only.
2. Configure it at first boot with a cloud-init file that creates a user and installs nginx.
3. Open HTTP in the security group and reach the page.
4. Set a budget alert, then destroy everything you created.
