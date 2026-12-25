---
title: Essential commands cheat sheet
description: The Linux commands you will use every day, grouped by task, with short examples for RHEL, Rocky and other RHEL-family systems.
sidebar:
  order: 1
---

The commands you will use most, grouped by task. Examples are for RHEL, Rocky Linux and AlmaLinux; most work on any Linux. Words in `<angle brackets>` are placeholders: replace them, including the brackets.

Tip: add `--help` to almost any command for a short summary, or run `man <command>` for the full manual. Press `q` to leave the manual.

## Moving around and looking at files

| Task | Command |
| --- | --- |
| Where am I? | `pwd` |
| List files, including hidden ones | `ls -la` |
| List newest files last | `ls -ltr` |
| Change directory | `cd /etc` |
| Go to your home directory | `cd` or `cd ~` |
| Go back to the previous directory | `cd -` |
| Go up one level | `cd ..` |
| Show a folder as a tree | `tree -L 2` (install with `sudo dnf install tree`) |
| What type of file is this? | `file <name>` |

## Creating, copying, moving and deleting

| Task | Command |
| --- | --- |
| Create an empty file | `touch notes.txt` |
| Create a directory (and parents) | `mkdir -p projects/lab/test` |
| Copy a file | `cp file.txt /tmp/` |
| Copy a directory, keeping permissions | `cp -a /etc/nginx /root/nginx-backup` |
| Move or rename | `mv old.txt new.txt` |
| Delete a file | `rm file.txt` |
| Delete a directory and everything in it | `rm -r <dir>` (no undo: check the path first) |
| Delete an empty directory | `rmdir <dir>` |
| Create a shortcut (symbolic link) | `ln -s /opt/app/releases/build-32 /opt/app/current` |

## Reading and editing text

| Task | Command |
| --- | --- |
| Read a file page by page | `less /var/log/messages` (`/word` searches, `q` quits) |
| Print a whole file | `cat file.txt` |
| First or last 20 lines | `head -n 20 file` · `tail -n 20 file` |
| Follow a log as it grows | `tail -f /var/log/secure` (Ctrl+C to stop) |
| Edit a file (beginner-friendly) | `nano file.txt` (Ctrl+O saves, Ctrl+X exits) |
| Edit a file (vim) | `vim file.txt` (`i` to type, Esc then `:wq` to save and quit) |
| Count lines | `wc -l file.txt` |
| Compare two files | `diff old.conf new.conf` |
| Sort lines and remove duplicates | `sort file.txt \| uniq` |
| Count how often each line appears | `sort file.txt \| uniq -c \| sort -rn` |

## Searching

| Task | Command |
| --- | --- |
| Search inside files | `grep -rn "error" /var/log/` |
| Search, ignoring upper/lower case | `grep -i "failed" /var/log/secure` |
| Show lines that do NOT match | `grep -v "^#" /etc/ssh/sshd_config` |
| Find files by name | `find / -name "*.conf" 2>/dev/null` |
| Find files bigger than 100 MB | `find / -type f -size +100M 2>/dev/null` |
| Find files changed in the last day | `find /etc -mtime -1` |
| Find a command's location | `which nginx` · `type ll` |
| Which package owns this file? | `rpm -qf /etc/ssh/sshd_config` |

`2>/dev/null` hides "Permission denied" messages so the results are easier to read.

## Pipes and redirection

| Task | Command |
| --- | --- |
| Send output to a file (overwrite) | `ls -la > list.txt` |
| Add output to the end of a file | `echo "done" >> log.txt` |
| Send errors to a file | `command 2> errors.txt` |
| Send output and errors to one file | `command > all.txt 2>&1` |
| Pass output to another command | `ps aux \| grep nginx` |
| See output and save it at the same time | `command \| tee output.txt` |
| Write to a root-owned file | `echo "text" \| sudo tee -a /etc/file` |
| Run the next command only if the first worked | `sudo nginx -t && sudo systemctl reload nginx` |

## Permissions and ownership

| Task | Command |
| --- | --- |
| Show permissions | `ls -l file` |
| Change permissions (numbers) | `chmod 640 file` (owner rw, group r, others none) |
| Change permissions (letters) | `chmod u+x script.sh` · `chmod go-w file` |
| Change owner and group | `sudo chown user:group file` |
| Change owner of a whole directory | `sudo chown -R nginx:nginx /var/www/site` |
| Default permissions for new files | `umask` (027 is common on servers) |
| Give one extra user access (ACL) | `setfacl -m u:alex:r report.txt` |
| Show ACLs | `getfacl report.txt` |
| Find setuid programs (audit) | `find / -perm -4000 -type f 2>/dev/null` |

| Number | Letters | Meaning |
| --- | --- | --- |
| 7 | rwx | read, write, execute |
| 6 | rw- | read, write |
| 5 | r-x | read, execute |
| 4 | r-- | read only |
| 0 | --- | nothing |

## Users and groups

| Task | Command |
| --- | --- |
| Who am I? | `whoami` · `id` |
| Who is logged in? | `who` · `w` |
| Create a user | `sudo useradd -m alex` |
| Set a password | `sudo passwd alex` |
| Create a user with a set ID and no login shell | `sudo useradd -u 34526 -s /sbin/nologin svcuser` |
| Add a user to a group (keep other groups) | `sudo usermod -aG wheel alex` |
| Create a group | `sudo groupadd admins` |
| Delete a user and their home | `sudo userdel -r alex` |
| Password ageing details | `sudo chage -l alex` |
| What can this user run with sudo? | `sudo -l -U alex` |
| Run a command as another user | `sudo -u nginx whoami` |
| Check sudo settings for mistakes | `sudo visudo -c` |

## Processes

| Task | Command |
| --- | --- |
| All processes | `ps aux` |
| Live view (CPU, memory) | `top` (`q` quits) · `htop` if installed |
| Find a process by name | `pgrep -a nginx` |
| Stop a process politely | `kill <pid>` |
| Force-stop a process | `kill -9 <pid>` (last resort) |
| Stop processes by name | `pkill -f myscript.py` |
| Run with lower priority | `nice -n 10 ./backup.sh` |
| Keep running after you log out | `nohup ./long-job.sh &` |
| Jobs in this shell | `jobs` · `fg` · `bg` |

## Services and logs (systemd)

| Task | Command |
| --- | --- |
| Service status | `systemctl status <name>` |
| Start, stop, restart | `sudo systemctl start\|stop\|restart <name>` |
| Reload config without a full restart | `sudo systemctl reload nginx` |
| Start at boot (and now) | `sudo systemctl enable --now <name>` |
| Don't start at boot (and stop now) | `sudo systemctl disable --now <name>` |
| Is it running? Is it enabled? | `systemctl is-active <name>` · `systemctl is-enabled <name>` |
| List failed services | `systemctl --failed` |
| List scheduled timers | `systemctl list-timers` |
| Reload after editing a unit file | `sudo systemctl daemon-reload` |
| Logs for a service | `journalctl -u <name> -n 50` |
| Follow logs live | `journalctl -u <name> -f` |
| Logs since a time | `journalctl --since "1 hour ago"` |
| Only errors from this boot | `journalctl -p err -b` |

## Packages (dnf and rpm)

| Task | Command |
| --- | --- |
| Install a package | `sudo dnf install <pkg>` |
| Remove a package | `sudo dnf remove <pkg>` |
| Update everything | `sudo dnf upgrade` |
| Security updates only | `sudo dnf upgrade --security` |
| Search for a package | `dnf search <word>` |
| Which package provides a command? | `dnf provides */semanage` |
| Package details | `dnf info <pkg>` |
| List installed packages | `rpm -qa \| sort` |
| History of installs and updates | `sudo dnf history` |
| Does the system need a reboot? | `sudo dnf needs-restarting -r` |
| Check installed files for changes | `sudo rpm -Va` |

## Disks, filesystems and LVM

| Task | Command |
| --- | --- |
| Free space per filesystem | `df -h` |
| Size of each item in a folder | `du -sh *` |
| Biggest folders under /var | `sudo du -h /var --max-depth=1 \| sort -h` |
| Disks and partitions | `lsblk` · `lsblk -f` (with filesystems) |
| UUID of a partition | `sudo blkid` |
| Mount and unmount | `sudo mount /dev/sdb1 /mnt` · `sudo umount /mnt` |
| Test /etc/fstab without rebooting | `sudo mount -a` |
| Create a partition | `sudo fdisk /dev/sdb` or `sudo parted /dev/sdb` |
| Make a filesystem | `sudo mkfs.xfs /dev/sdb1` |
| LVM overview | `sudo pvs` · `sudo vgs` · `sudo lvs` |
| Create a logical volume | `sudo lvcreate -n data -L 5G vgdata` |
| Grow a volume and its filesystem | `sudo lvextend -r -L +2G /dev/vgdata/data` |
| Swap in use | `swapon --show` · `free -h` |

## Networking

| Task | Command |
| --- | --- |
| IP addresses | `ip -br a` |
| Routes and default gateway | `ip route` |
| Network connections (NetworkManager) | `nmcli con show` |
| Set a static IP | `sudo nmcli con mod <con> ipv4.method manual ipv4.addresses 192.168.1.10/24 ipv4.gateway 192.168.1.1 ipv4.dns 1.1.1.1` then `sudo nmcli con up <con>` |
| Hostname | `hostnamectl` · `sudo hostnamectl set-hostname web01` |
| Can I reach it? | `ping -c 3 192.168.1.1` |
| Path to a host | `tracepath rockylinux.org` |
| DNS lookup | `dig afrokernel.com` · `dig MX gmail.com +short` |
| Listening ports | `sudo ss -lntp` |
| Fetch a web page's headers | `curl -I https://afrokernel.com` |
| Download a file | `curl -LO <url>` |
| Watch traffic | `sudo tcpdump -i <iface> -nn port 53` |

## Firewall (firewalld)

| Task | Command |
| --- | --- |
| Is it running? What is allowed? | `sudo firewall-cmd --state` · `sudo firewall-cmd --list-all` |
| Allow a service permanently | `sudo firewall-cmd --permanent --add-service=http` |
| Allow a port permanently | `sudo firewall-cmd --permanent --add-port=8080/tcp` |
| Remove a port | `sudo firewall-cmd --permanent --remove-port=8080/tcp` |
| Apply permanent changes | `sudo firewall-cmd --reload` |

## SELinux

| Task | Command |
| --- | --- |
| Current mode | `getenforce` · `sestatus` |
| Labels on files | `ls -Z /var/www` |
| Labels on processes | `ps -eZ \| grep nginx` |
| Restore the correct labels | `sudo restorecon -Rv /var/www/site` |
| Set a label rule for a new folder | `sudo semanage fcontext -a -t httpd_sys_content_t "/srv/site(/.*)?"` then `restorecon` |
| Allow a service on a new port | `sudo semanage port -a -t http_port_t -p tcp 8088` |
| List and set booleans | `getsebool -a \| grep httpd` · `sudo setsebool -P httpd_can_network_connect on` |
| Recent denials | `sudo ausearch -m AVC -ts recent` |

## Archives and compression

| Task | Command |
| --- | --- |
| Create a compressed archive | `tar czf backup.tar.gz /etc` |
| List what's inside | `tar tzf backup.tar.gz` |
| Extract into a folder | `tar xzf backup.tar.gz -C /tmp/restore` |
| Keep ACLs and SELinux labels | `tar --acls --xattrs --selinux -czpf etc.tar.gz /etc` |
| Compress one file | `gzip big.log` · `gunzip big.log.gz` |
| Zip files | `zip -r site.zip site/` · `unzip site.zip` |

## Remote access and copying

| Task | Command |
| --- | --- |
| Log in to another server | `ssh user@192.168.1.10` |
| Make a key pair | `ssh-keygen -t ed25519` |
| Copy your key to a server | `ssh-copy-id user@192.168.1.10` |
| Copy a file to a server | `scp file.txt user@host:/tmp/` |
| Copy a file from a server | `scp user@host:/var/log/messages .` |
| Sync a folder (only changes) | `rsync -av site/ user@host:/var/www/site/` |
| Run one command remotely | `ssh user@host "df -h"` |

## Scheduling

| Task | Command |
| --- | --- |
| Edit your cron jobs | `crontab -e` |
| List your cron jobs | `crontab -l` |
| Run something once at a set time | `echo "/root/backup.sh" \| at 23:00` |
| List and remove at jobs | `atq` · `atrm <job>` |
| systemd timers | `systemctl list-timers` |

Cron time format: `minute hour day-of-month month day-of-week`. For example `30 2 * * *` means every day at 02:30, and `0 9 * * 1-5` means 09:00 Monday to Friday.

## System information and boot

| Task | Command |
| --- | --- |
| Operating system version | `cat /etc/os-release` |
| Kernel version | `uname -r` |
| How long has it been running? | `uptime` |
| CPU and memory | `lscpu` · `free -h` |
| Hardware summary | `sudo dmidecode -t system` |
| Kernel messages | `sudo dmesg -T \| tail` |
| Current and default boot target | `systemctl get-default` |
| Boot to text mode by default | `sudo systemctl set-default multi-user.target` |
| Reboot or shut down | `sudo systemctl reboot` · `sudo systemctl poweroff` |

## Containers (Podman)

| Task | Command |
| --- | --- |
| Run a container in the background | `podman run -d --name web -p 8080:80 docker.io/library/nginx` |
| List running and all containers | `podman ps` · `podman ps -a` |
| Logs of a container | `podman logs web` |
| Open a shell inside | `podman exec -it web /bin/bash` |
| Stop and remove | `podman stop web` · `podman rm web` |
| List and remove images | `podman images` · `podman rmi <image>` |

## Shell shortcuts

| Keys or command | What it does |
| --- | --- |
| Tab | Complete a command or file name (press twice to see options) |
| Ctrl+R | Search your command history |
| Ctrl+C | Stop the running command |
| Ctrl+L | Clear the screen |
| Ctrl+A · Ctrl+E | Jump to the start · end of the line |
| `!!` | Repeat the last command (`sudo !!` repeats it with sudo) |
| `history` | Show past commands |
| `alias ll='ls -la'` | Make a shortcut (add it to `~/.bashrc` to keep it) |

## Commands to type slowly

These cause real damage when the path or target is wrong. Read the line twice before pressing Enter, and have a backup.

| Command | Why it's risky |
| --- | --- |
| `rm -rf <path>` | Deletes everything under the path, with no undo |
| `dd of=/dev/sdX` | Overwrites a whole disk; one wrong letter wipes the wrong disk |
| `mkfs` on the wrong device | Erases the filesystem |
| `chmod -R 777` | Gives everyone full access; a security hole, not a fix |
| `> file` | Empties the file at once |
| Editing `/etc/fstab` or `sudoers` | A mistake can stop the boot or lock you out of sudo: test with `mount -a` and `visudo -c` |
