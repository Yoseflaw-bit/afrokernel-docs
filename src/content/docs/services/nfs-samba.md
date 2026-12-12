---
title: NFS server and Samba file sharing
description: Share directories between Linux machines with NFS, and with Windows using Samba, including permissions, SELinux and troubleshooting.
sidebar:
  order: 4
---

| | NFS | Samba (SMB/CIFS) |
|---|---|---|
| Best for | Linux ↔ Linux | Linux ↔ Windows (and macOS) |
| Port | 2049 (NFSv4) | 445 |
| Users | Matched by UID/GID numbers | Samba's own user database |

The NFS **client** side (mount, fstab, autofs) is covered in [File systems (RHCSA)](/rhcsa/file-systems/). This guide builds the **server**.

## NFS server

```bash
sudo dnf install nfs-utils
sudo mkdir -p /srv/nfs/share
sudo chown nobody:nobody /srv/nfs/share
sudo chmod 2775 /srv/nfs/share
```

Define what to share, and with whom, in `/etc/exports`:

```
/srv/nfs/share   192.168.50.0/24(rw,sync,root_squash)
/srv/nfs/public  *(ro,sync)
```

| Option | Meaning |
|---|---|
| `rw` / `ro` | Read-write or read-only |
| `sync` | Write to disk before replying (safer) |
| `root_squash` | Client root becomes `nobody`: **keep this on** |
| `no_root_squash` | Client root stays root on the share: dangerous, avoid |

```bash
sudo systemctl enable --now nfs-server
sudo exportfs -rav                    # apply /etc/exports
sudo exportfs -v                      # show what is shared
sudo firewall-cmd --permanent --add-service=nfs
sudo firewall-cmd --permanent --add-service=rpc-bind --add-service=mountd   # needed for NFSv3 and showmount
sudo firewall-cmd --reload
```

From a client:

```bash
showmount -e nfsserver                # list exports (needs rpc-bind/mountd open)
sudo mount -t nfs nfsserver:/srv/nfs/share /mnt
touch /mnt/test && ls -l /mnt
```

:::caution
NFS trusts the client's **UID numbers**. If `alice` is UID 1001 on one machine and 1005 on another, file ownership will look wrong. Keep UIDs consistent across machines, or use central identity (FreeIPA/LDAP).
:::

## Samba server

```bash
sudo dnf install samba samba-client
sudo groupadd smbusers
sudo mkdir -p /srv/samba/share
sudo chgrp smbusers /srv/samba/share
sudo chmod 2770 /srv/samba/share
sudo semanage fcontext -a -t samba_share_t "/srv/samba/share(/.*)?"
sudo restorecon -Rv /srv/samba/share
```

Add a share at the end of `/etc/samba/smb.conf`:

```ini
[share]
    comment = Team share
    path = /srv/samba/share
    valid users = @smbusers
    writable = yes
    browseable = yes
    create mask = 0660
    directory mask = 2770
```

Samba users must exist in Linux **and** have a Samba password:

```bash
sudo useradd -M -s /sbin/nologin -G smbusers alice   # no home, no shell: share access only
sudo smbpasswd -a alice
testparm                                              # check smb.conf syntax
sudo systemctl enable --now smb
sudo firewall-cmd --permanent --add-service=samba && sudo firewall-cmd --reload
```

Test from Linux:

```bash
smbclient -L //sambaserver -U alice                   # list shares
smbclient //sambaserver/share -U alice                # FTP-like shell: ls, put, get
sudo dnf install cifs-utils
sudo mount -t cifs //sambaserver/share /mnt -o username=alice
```

From Windows: open File Explorer and type `\\sambaserver\share`.

For a persistent CIFS mount, keep the password out of `/etc/fstab` by using a credentials file:

```
# /root/.smbcred   (chmod 600)
username=alice
password=YourPassword
```

```
//sambaserver/share  /mnt/share  cifs  credentials=/root/.smbcred,_netdev  0 0
```

## Troubleshooting

| Symptom | Check |
|---|---|
| NFS `access denied by server` | Client IP not covered in `/etc/exports`; run `exportfs -rav` after edits |
| NFS hangs on mount | Firewall on 2049; `rpcinfo -p nfsserver` |
| NFS files owned by `nobody` | UID mismatch, or root squashed (expected for root) |
| Samba `NT_STATUS_LOGON_FAILURE` | Missing `smbpasswd -a`, or the user is not in `valid users` |
| Samba `NT_STATUS_ACCESS_DENIED` | Linux permissions or the SELinux label (`samba_share_t`) |

## Hands-on lab

1. Export `/srv/nfs/share` read-write to your lab network and mount it from a client.
2. Make the client mount persistent with `_netdev` in `/etc/fstab`, and reboot to test.
3. Create a Samba share for group `smbusers` and access it with `smbclient`.
4. Break the SELinux label on the Samba share, observe the access denial, and fix it.
