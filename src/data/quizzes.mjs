// Generated quiz data. Edit the questions here; 'answer' is the 0-based index of the correct option.
export const linuxBasics = [
  {
    "q": "Which command prints the directory you are currently in?",
    "options": [
      "cd",
      "pwd",
      "ls",
      "whoami"
    ],
    "answer": 1,
    "explain": "pwd means 'print working directory'. ls lists files, cd changes directory, whoami prints your username."
  },
  {
    "q": "In a path, what does ~ stand for?",
    "options": [
      "Your home directory",
      "The /tmp directory",
      "The root directory /",
      "The previous directory"
    ],
    "answer": 0,
    "explain": "~ expands to the current user's home folder, for example /home/alice."
  },
  {
    "q": "Which directory holds most system configuration files?",
    "options": [
      "/opt",
      "/etc",
      "/var",
      "/usr"
    ],
    "answer": 1,
    "explain": "Configuration lives in /etc, for example /etc/hosts and /etc/ssh/sshd_config."
  },
  {
    "q": "Where are most log files stored?",
    "options": [
      "/usr/log",
      "/etc/log",
      "/tmp/log",
      "/var/log"
    ],
    "answer": 3,
    "explain": "/var holds data that changes, and /var/log holds the logs."
  },
  {
    "q": "Which command copies a directory and everything inside it?",
    "options": [
      "mv -c dir1 dir2",
      "cp dir1 dir2",
      "cp -r dir1 dir2",
      "cat dir1 > dir2"
    ],
    "answer": 2,
    "explain": "-r (recursive) tells cp to copy a directory with its contents. Without it, cp refuses to copy a directory."
  },
  {
    "q": "Which files does ls hide unless you add -a?",
    "options": [
      "Names starting with a dot (.)",
      "Files with no permissions",
      "Files owned by root",
      "Files in /tmp"
    ],
    "answer": 0,
    "explain": "Files like .bashrc are hidden by convention. ls -a (or ls -la) shows them."
  },
  {
    "q": "Which of these is an absolute path?",
    "options": [
      "/etc/hosts",
      "./hosts",
      "etc/hosts",
      "../etc/hosts"
    ],
    "answer": 0,
    "explain": "Absolute paths start with /, from the root of the tree, and work from any directory."
  },
  {
    "q": "What does Ctrl+C do in a terminal?",
    "options": [
      "Clears the screen",
      "Stops the command that is running",
      "Closes the terminal window",
      "Copies the selected text"
    ],
    "answer": 1,
    "explain": "Ctrl+C interrupts the running program. In most terminal apps, copying is Ctrl+Shift+C."
  },
  {
    "q": "Which command shows the last 20 lines of a file?",
    "options": [
      "tail -n 20 file",
      "cat -20 file",
      "less -20 file",
      "head -n 20 file"
    ],
    "answer": 0,
    "explain": "tail shows the end of a file; head shows the beginning. tail -f follows new lines live."
  },
  {
    "q": "You deleted a file with rm by mistake. Is it in a recycle bin?",
    "options": [
      "Yes, type undo to restore it",
      "No: rm deletes permanently",
      "Only if you are root",
      "Yes, in ~/.Trash"
    ],
    "answer": 1,
    "explain": "The command line has no recycle bin. Use rm -i to be asked before each deletion, and keep backups."
  }
];

export const permissions = [
  {
    "q": "A file shows -rw-r-----. What can members of its group do?",
    "options": [
      "Read it only",
      "Read and write it",
      "Read, write and execute it",
      "Nothing"
    ],
    "answer": 0,
    "explain": "The three sets are owner (rw-), group (r--) and others (---). The group can only read."
  },
  {
    "q": "After chmod 750 file, what can 'others' do?",
    "options": [
      "Nothing",
      "Everything",
      "Read and execute",
      "Read only"
    ],
    "answer": 0,
    "explain": "7 = rwx for the owner, 5 = r-x for the group, 0 = no permissions for others."
  },
  {
    "q": "What does the x permission allow on a DIRECTORY?",
    "options": [
      "Entering it and reaching files inside by name",
      "Deleting the directory",
      "Listing the names inside",
      "Running the directory as a program"
    ],
    "answer": 0,
    "explain": "On a directory, x lets you cd into it and access entries. r is needed to list names, and w to create or delete files inside."
  },
  {
    "q": "How do you add alice to the wheel group WITHOUT removing her other groups?",
    "options": [
      "usermod -G wheel alice",
      "groupadd wheel alice",
      "usermod -aG wheel alice",
      "useradd -G wheel alice"
    ],
    "answer": 2,
    "explain": "-a means append. Without -a, -G replaces all supplementary groups with just the ones listed."
  },
  {
    "q": "Which file stores users' password hashes?",
    "options": [
      "/etc/passwd",
      "/etc/sudoers",
      "/etc/group",
      "/etc/shadow"
    ],
    "answer": 3,
    "explain": "/etc/passwd is readable by everyone, so the hashes live in /etc/shadow, which only root can read."
  },
  {
    "q": "What is the safest way to edit sudo rules?",
    "options": [
      "vi /etc/sudoers",
      "chmod 777 /etc/sudoers and edit it",
      "nano /etc/sudoers",
      "visudo (it checks syntax before saving)"
    ],
    "answer": 3,
    "explain": "visudo refuses to save a broken file, so a typo cannot lock everyone out of sudo. Use visudo -f /etc/sudoers.d/name for drop-in files."
  },
  {
    "q": "With umask 027, what permissions does a NEW file get?",
    "options": [
      "640 (rw-r-----)",
      "750 (rwxr-x---)",
      "644 (rw-r--r--)",
      "600 (rw-------)"
    ],
    "answer": 0,
    "explain": "New files start from 666. Masking out 027 leaves 640. New directories start from 777 and would get 750."
  },
  {
    "q": "How do you give user bob read access to a file without changing its owner or group?",
    "options": [
      "usermod -aG bob file",
      "chmod o+r file",
      "setfacl -m u:bob:r file",
      "chown bob file"
    ],
    "answer": 2,
    "explain": "An ACL adds a rule for one extra user. chmod o+r would let EVERYONE read the file."
  },
  {
    "q": "What does the setgid bit do on a directory?",
    "options": [
      "It hides the directory",
      "New files inside inherit the directory's group",
      "Only owners can delete their files",
      "Files inside run as the group"
    ],
    "answer": 1,
    "explain": "setgid (chmod g+s or 2xxx) on a shared folder keeps every new file in the team's group. The 'only delete your own files' behaviour is the sticky bit."
  },
  {
    "q": "Which command forces alice to change her password at next login?",
    "options": [
      "usermod -U alice",
      "passwd -l alice",
      "chage -M 0 alice",
      "chage -d 0 alice"
    ],
    "answer": 3,
    "explain": "chage -d 0 sets the last-change date to 'never', so the password is treated as expired. passwd -l locks the account instead."
  }
];

export const processesServices = [
  {
    "q": "Which command starts a service now AND at every boot?",
    "options": [
      "systemctl enable name",
      "systemctl start name",
      "systemctl enable --now name",
      "systemctl restart name"
    ],
    "answer": 2,
    "explain": "start means now, enable means at boot. enable --now does both in one step."
  },
  {
    "q": "Which signal does a plain 'kill PID' send?",
    "options": [
      "SIGTERM (15): ask it to stop cleanly",
      "SIGHUP (1)",
      "SIGKILL (9): force it",
      "SIGSTOP (19)"
    ],
    "answer": 0,
    "explain": "kill sends SIGTERM by default, giving the program a chance to clean up. Use kill -9 only as a last resort."
  },
  {
    "q": "Which nice value means the HIGHEST scheduling priority?",
    "options": [
      "-20",
      "100",
      "0",
      "19"
    ],
    "answer": 0,
    "explain": "Nice runs from -20 (most favoured) to 19 (least). Only root can set negative values."
  },
  {
    "q": "How do you read the logs of the sshd service?",
    "options": [
      "systemctl logs sshd",
      "journalctl -u sshd",
      "cat /var/log/sshd",
      "dmesg sshd"
    ],
    "answer": 1,
    "explain": "journalctl -u filters the journal by unit. Add -f to follow, or --since to limit the time."
  },
  {
    "q": "In top, which key sorts processes by memory use?",
    "options": [
      "M",
      "T",
      "K",
      "P"
    ],
    "answer": 0,
    "explain": "M sorts by memory, P by CPU. k kills a process and q quits."
  },
  {
    "q": "How do you make the systemd journal survive reboots?",
    "options": [
      "journalctl --persist",
      "Edit /etc/rsyslog.conf",
      "systemctl enable journal",
      "Create /var/log/journal and restart systemd-journald"
    ],
    "answer": 3,
    "explain": "With Storage=auto (the default), journald writes to disk only if /var/log/journal exists. You can also set Storage=persistent in journald.conf."
  },
  {
    "q": "systemctl status shows 'status=203/EXEC'. What does it mean?",
    "options": [
      "The WorkingDirectory is missing",
      "The program in ExecStart could not be executed",
      "The User= does not exist",
      "The port is already in use"
    ],
    "answer": 1,
    "explain": "203/EXEC means a wrong path, a missing file, or no execute permission. 217/USER means the user does not exist, and 200/CHDIR means the directory is missing."
  },
  {
    "q": "After editing a unit file, what must you run before restarting it?",
    "options": [
      "systemctl reset",
      "systemctl reload-units",
      "A full reboot",
      "systemctl daemon-reload"
    ],
    "answer": 3,
    "explain": "daemon-reload makes systemd re-read unit files. Without it, systemd keeps using the old version."
  },
  {
    "q": "Which target is a text-only, multi-user server state?",
    "options": [
      "emergency.target",
      "graphical.target",
      "rescue.target",
      "multi-user.target"
    ],
    "answer": 3,
    "explain": "graphical.target adds a desktop. rescue.target and emergency.target are for repairs."
  },
  {
    "q": "How do you find which process is listening on port 80?",
    "options": [
      "netstat -r",
      "ps aux | grep 80",
      "lsblk",
      "sudo ss -lntp | grep ':80 '"
    ],
    "answer": 3,
    "explain": "ss -lntp lists listening TCP sockets with the owning process. Running it with sudo shows every process name."
  }
];

export const storage = [
  {
    "q": "Which command shows block devices with filesystem type, label and UUID?",
    "options": [
      "df -h",
      "mount -a",
      "lsblk -f",
      "free -h"
    ],
    "answer": 2,
    "explain": "lsblk -f (or blkid) shows UUIDs and labels, which you use in /etc/fstab."
  },
  {
    "q": "In LVM, what is the correct build order?",
    "options": [
      "LV, then VG, then PV",
      "VG, then PV, then LV",
      "PV, then VG, then LV",
      "PV, then LV, then VG"
    ],
    "answer": 2,
    "explain": "Physical volumes (disks or partitions) are pooled into a volume group, which is carved into logical volumes."
  },
  {
    "q": "In lvcreate, what is the difference between -L and -l?",
    "options": [
      "-L sets a label; -l sets a log",
      "There is no difference",
      "-L takes a size like 500M; -l takes a number of extents",
      "-L takes extents; -l takes a size"
    ],
    "answer": 2,
    "explain": "Read the task carefully: sizes in MiB or GiB use -L, and sizes in extents (or %FREE) use -l."
  },
  {
    "q": "Which command grows a logical volume AND its filesystem in one step?",
    "options": [
      "resize2fs +1G",
      "lvextend -r -L +1G /dev/vg/lv",
      "lvresize --fs-only",
      "xfs_growfs -L +1G /dev/vg/lv"
    ],
    "answer": 1,
    "explain": "-r (--resizefs) tells lvextend to grow the filesystem too, whether it is XFS or ext4."
  },
  {
    "q": "Can you shrink an XFS filesystem?",
    "options": [
      "Yes, with xfs_growfs -s",
      "Only while it is mounted",
      "No: XFS can only grow",
      "Yes, with resize2fs"
    ],
    "answer": 2,
    "explain": "XFS supports growing only. To shrink, you must back up, recreate it smaller and restore. ext4 can shrink while unmounted."
  },
  {
    "q": "What should you run after editing /etc/fstab and BEFORE rebooting?",
    "options": [
      "fsck /etc/fstab",
      "mount -a (after systemctl daemon-reload)",
      "systemctl restart fstab",
      "swapon -a"
    ],
    "answer": 1,
    "explain": "mount -a tries every fstab entry now. If it errors, fix it while you still have a working shell, instead of booting into emergency mode."
  },
  {
    "q": "In /etc/fstab, what goes in the mount point field for a swap entry?",
    "options": [
      "auto",
      "none",
      "/dev/swap",
      "/swap"
    ],
    "answer": 1,
    "explain": "Swap is not mounted on a directory. A typical entry is: UUID=... none swap defaults 0 0"
  },
  {
    "q": "Which fstab option makes an NFS mount wait for the network?",
    "options": [
      "network",
      "nofail",
      "_netdev",
      "defaults"
    ],
    "answer": 2,
    "explain": "_netdev marks the filesystem as needing the network, so the system mounts it only after networking is up."
  },
  {
    "q": "Which command activates all swap listed in /etc/fstab?",
    "options": [
      "swap --on",
      "swapon -a",
      "mkswap -a",
      "free -s"
    ],
    "answer": 1,
    "explain": "mkswap formats swap space, and swapon -a activates it. Check the result with swapon --show."
  },
  {
    "q": "In an autofs map, what does & mean in: * -rw server:/home/&",
    "options": [
      "It is replaced by the name matched by *",
      "Run in the background",
      "All shares on the server",
      "Any single character"
    ],
    "answer": 0,
    "explain": "Accessing /mountpoint/alice matches * as 'alice', and & becomes 'alice', so autofs mounts server:/home/alice."
  }
];

export const networking = [
  {
    "q": "Which tool makes a PERSISTENT IP address change on RHEL?",
    "options": [
      "ifconfig",
      "route add",
      "ip addr add",
      "nmcli connection modify"
    ],
    "answer": 3,
    "explain": "ip addr add changes only the running state, which is lost at reboot. nmcli saves the setting in the connection profile."
  },
  {
    "q": "After nmcli connection modify, how do you apply the change?",
    "options": [
      "systemctl restart network",
      "nmcli connection up <name>",
      "nmcli reload all",
      "Only by rebooting"
    ],
    "answer": 1,
    "explain": "Re-activating the connection applies the new settings immediately."
  },
  {
    "q": "Which command sets the hostname persistently?",
    "options": [
      "hostnamectl set-hostname server1.example.com",
      "nmcli hostname-set server1",
      "echo server1 > /etc/hosts",
      "hostname server1.example.com"
    ],
    "answer": 0,
    "explain": "hostnamectl writes /etc/hostname. The plain hostname command changes it only until the next reboot."
  },
  {
    "q": "Why can 'getent hosts name' and 'dig name' give different answers?",
    "options": [
      "They are always identical",
      "dig reads /etc/hosts first",
      "getent only does IPv6",
      "getent follows nsswitch.conf (including /etc/hosts); dig asks DNS directly"
    ],
    "answer": 3,
    "explain": "Applications resolve names the way getent does. If dig works but your app does not, check /etc/hosts and nsswitch.conf."
  },
  {
    "q": "Which TCP port does HTTPS use by default?",
    "options": [
      "80",
      "22",
      "8443",
      "443"
    ],
    "answer": 3,
    "explain": "80 is HTTP, 443 is HTTPS, and 22 is SSH."
  },
  {
    "q": "How do you make a firewall-cmd change survive a reboot?",
    "options": [
      "Use --save-now",
      "Use --permanent, then firewall-cmd --reload",
      "Use --add-service alone",
      "Restart the network service"
    ],
    "answer": 1,
    "explain": "Without --permanent, changes are runtime only. --reload applies the permanent configuration. Alternatively, --runtime-to-permanent saves the runtime state."
  },
  {
    "q": "ss shows a service listening on 127.0.0.1:3000. Who can connect to it?",
    "options": [
      "Only IPv6 clients",
      "Nobody: the port is closed",
      "Only programs on the same machine",
      "Any computer on the network"
    ],
    "answer": 2,
    "explain": "127.0.0.1 is the loopback address. It is a good choice for apps that sit behind a proxy or a tunnel."
  },
  {
    "q": "ping 1.1.1.1 works, but ping google.com fails. What is the likely problem?",
    "options": [
      "The default gateway",
      "The network cable",
      "DNS resolution",
      "The firewall on google.com"
    ],
    "answer": 2,
    "explain": "Reaching the internet by IP proves the network path works. Failing by name points to DNS."
  },
  {
    "q": "Which command shows your default gateway?",
    "options": [
      "hostname -I",
      "ip route",
      "ip link",
      "ss -lnt"
    ],
    "answer": 1,
    "explain": "Look for the line starting with 'default via'."
  },
  {
    "q": "Why should you not edit /etc/resolv.conf by hand on RHEL?",
    "options": [
      "NetworkManager rewrites it; set DNS on the connection instead",
      "Linux does not use it",
      "SELinux blocks all edits",
      "It is read-only for root"
    ],
    "answer": 0,
    "explain": "Use nmcli connection modify <name> ipv4.dns \"...\", then bring the connection up."
  }
];

export const selinux = [
  {
    "q": "Which command shows the current SELinux mode?",
    "options": [
      "sestatus -m",
      "setenforce",
      "selinux --mode",
      "getenforce"
    ],
    "answer": 3,
    "explain": "getenforce prints Enforcing, Permissive or Disabled. sestatus gives more detail."
  },
  {
    "q": "Which file sets the SELinux mode persistently?",
    "options": [
      "/etc/selinux/config",
      "/etc/selinux.conf",
      "/etc/sysconfig/selinux-mode",
      "Only the kernel command line"
    ],
    "answer": 0,
    "explain": "Set SELINUX=enforcing or permissive there. The change takes effect at the next boot."
  },
  {
    "q": "Which part of an SELinux context matters most in the targeted policy?",
    "options": [
      "The role",
      "The level",
      "The type (ending in _t)",
      "The user"
    ],
    "answer": 2,
    "explain": "Most targeted policy rules say which process type (domain) may access which file type."
  },
  {
    "q": "Which command shows the SELinux context of files?",
    "options": [
      "ls -s",
      "stat -c %a",
      "getfacl",
      "ls -Z"
    ],
    "answer": 3,
    "explain": "ps -eZ shows process contexts, and id -Z shows your own."
  },
  {
    "q": "How do you PERSISTENTLY label a custom directory /web for Apache?",
    "options": [
      "setsebool -P httpd_web on",
      "semanage fcontext -a -t httpd_sys_content_t \"/web(/.*)?\", then restorecon -Rv /web",
      "chcon -R -t httpd_sys_content_t /web",
      "restorecon -Rv /web on its own"
    ],
    "answer": 1,
    "explain": "chcon changes are lost at the next relabel. semanage records the rule in the policy, and restorecon applies it."
  },
  {
    "q": "How do you allow Apache to listen on TCP port 8081?",
    "options": [
      "firewall-cmd --add-port=8081/tcp only",
      "setsebool -P httpd_port_8081 on",
      "chcon -t http_port_t 8081",
      "semanage port -a -t http_port_t -p tcp 8081"
    ],
    "answer": 3,
    "explain": "SELinux labels ports too. You may ALSO need to open the port in firewalld, but that is a separate layer."
  },
  {
    "q": "How do you make an SELinux boolean change persistent?",
    "options": [
      "getsebool -P name",
      "semanage permanent name",
      "setsebool -P name on",
      "setsebool name on"
    ],
    "answer": 2,
    "explain": "Without -P, the boolean resets at reboot."
  },
  {
    "q": "How do you find recent SELinux denials?",
    "options": [
      "dmesg | grep deny",
      "journalctl -u selinux",
      "ausearch -m AVC -ts recent",
      "cat /etc/selinux/denials"
    ],
    "answer": 2,
    "explain": "AVC messages are SELinux denials. sealert -a /var/log/audit/audit.log explains them in plain English."
  },
  {
    "q": "What does setenforce 0 do?",
    "options": [
      "Relabels the filesystem",
      "Switches to enforcing mode",
      "Switches to permissive mode until the next reboot",
      "Disables SELinux permanently"
    ],
    "answer": 2,
    "explain": "Permissive mode logs denials without blocking. It is useful for testing, never as a fix."
  },
  {
    "q": "A file moved with mv into /var/www/html gets 403 errors. Why?",
    "options": [
      "mv keeps the file's original SELinux label",
      "mv removes all labels",
      "mv makes files executable",
      "Apache cannot read moved files at all"
    ],
    "answer": 0,
    "explain": "Run restorecon -Rv /var/www/html to apply the correct label for the new location. cp, by contrast, creates a new file with the destination's label."
  }
];

export const troubleshooting = [
  {
    "q": "When something suddenly breaks, which question should you ask first?",
    "options": [
      "Should I reboot?",
      "Who caused it?",
      "What changed?",
      "Should I reinstall?"
    ],
    "answer": 2,
    "explain": "Most outages follow an update, a config edit, a reboot or a full disk. Check dnf history, recently modified files in /etc, and the logs."
  },
  {
    "q": "Which kernel argument interrupts boot so you can reset the root password?",
    "options": [
      "init=reset",
      "rescue=1",
      "single",
      "rd.break"
    ],
    "answer": 3,
    "explain": "rd.break stops in the initramfs before the real root is mounted. Then remount /sysroot read-write and chroot into it."
  },
  {
    "q": "After resetting the password in the rd.break shell, why touch /.autorelabel?",
    "options": [
      "Because GRUB requires it",
      "To make the next boot faster",
      "So SELinux relabels files, including the changed /etc/shadow",
      "To write a log entry"
    ],
    "answer": 2,
    "explain": "Without a relabel, /etc/shadow can have the wrong SELinux context, and logins fail."
  },
  {
    "q": "df says the disk is full, but du cannot find the large files. What is likely?",
    "options": [
      "There is a hidden partition",
      "The disk is failing",
      "A process is holding deleted files open",
      "The inodes are corrupted"
    ],
    "answer": 2,
    "explain": "Find them with lsof +L1, then restart the owning service to release the space."
  },
  {
    "q": "What does df -i show?",
    "options": [
      "Mount options",
      "I/O errors",
      "Inode usage per filesystem",
      "Disk read speed"
    ],
    "answer": 2,
    "explain": "A filesystem can run out of inodes (millions of tiny files) while space remains."
  },
  {
    "q": "How do you see errors from the PREVIOUS boot?",
    "options": [
      "dmesg -1",
      "journalctl -b -1 -p err",
      "journalctl --last-boot-only",
      "last -x"
    ],
    "answer": 1,
    "explain": "This needs a persistent journal, so create /var/log/journal ahead of time."
  },
  {
    "q": "A service hit 'start-limit-hit'. After fixing the cause, what do you run?",
    "options": [
      "kill -9 the service",
      "systemctl reset-failed name, then start it",
      "Reboot the server",
      "systemctl daemon-reload only"
    ],
    "answer": 1,
    "explain": "systemd stops retrying after too many quick failures. reset-failed clears that counter."
  },
  {
    "q": "What usually happens if /etc/fstab contains a wrong UUID?",
    "options": [
      "Nothing happens",
      "Networking fails",
      "The system drops into emergency mode at boot",
      "The kernel panics every time"
    ],
    "answer": 2,
    "explain": "Boot into the emergency shell, remount / read-write, fix fstab, run systemctl daemon-reload and mount -a, then reboot."
  },
  {
    "q": "Which tool collects configuration and logs into one support archive?",
    "options": [
      "journalctl --vacuum-size",
      "sos report",
      "tar -czf / ",
      "rpm -Va"
    ],
    "answer": 1,
    "explain": "Treat the archive as sensitive: it contains hostnames, IP addresses and configuration."
  },
  {
    "q": "What is a safe way to free space used by the systemd journal?",
    "options": [
      "truncate every log in /var/log",
      "rm -rf /var/log/journal/*",
      "journalctl --vacuum-size=500M",
      "dnf remove systemd"
    ],
    "answer": 2,
    "explain": "vacuum removes the oldest journal files safely. Deleting files under a running journald can cause problems."
  }
];

export const scripting = [
  {
    "q": "What should the first line of a bash script be?",
    "options": [
      "#!/bin/bash",
      "#bash",
      "!#/bin/bash",
      "// bash"
    ],
    "answer": 0,
    "explain": "The shebang (#!) tells Linux which interpreter runs the file."
  },
  {
    "q": "Which variable holds the NUMBER of arguments passed to a script?",
    "options": [
      "$#",
      "$?",
      "$@",
      "$0"
    ],
    "answer": 0,
    "explain": "$@ holds all the arguments, $0 the script name, and $? the exit status of the last command."
  },
  {
    "q": "Which variable holds the exit status of the last command?",
    "options": [
      "$?",
      "$$",
      "$#",
      "$!"
    ],
    "answer": 0,
    "explain": "0 means success, and anything else means failure. $$ is the script's own PID, and $! is the PID of the last background job."
  },
  {
    "q": "Which test is true if a path is a regular file?",
    "options": [
      "[ -d path ]",
      "[ -z path ]",
      "[ -f path ]",
      "[ -x path ]"
    ],
    "answer": 2,
    "explain": "-d tests for a directory, -e for any existing path, -z for an empty string, and -x for executable."
  },
  {
    "q": "How do you compare two NUMBERS for equality inside [ ]?",
    "options": [
      "[ \"$a\" -eq \"$b\" ]",
      "[ $a -is $b ]",
      "[ $a <> $b ]",
      "[ $a := $b ]"
    ],
    "answer": 0,
    "explain": "-eq, -ne, -lt, -le, -gt and -ge compare integers. = compares strings."
  },
  {
    "q": "Which line stores the output of the date command in a variable?",
    "options": [
      "now=$(date)",
      "now=\"date\"",
      "now=${date}",
      "now=(date)"
    ],
    "answer": 0,
    "explain": "$( ) runs a command and substitutes its output. ${date} would expand a variable named date."
  },
  {
    "q": "Why should you write \"$1\" with quotes?",
    "options": [
      "It makes the script faster",
      "It converts the value to uppercase",
      "So a value containing spaces stays one argument",
      "Bash requires it for all variables"
    ],
    "answer": 2,
    "explain": "Unquoted, 'my file.txt' would split into two words: 'my' and 'file.txt'."
  },
  {
    "q": "What is the reliable way to process a file line by line?",
    "options": [
      "for line in file; do ...; done",
      "while read -r line; do ...; done < file",
      "loop file { ... }",
      "cat file | for line"
    ],
    "answer": 1,
    "explain": "for would loop over words, not lines. read -r keeps backslashes as they are."
  },
  {
    "q": "What does 'exit 0' at the end of a script signal?",
    "options": [
      "Restart the script",
      "Failure",
      "Success",
      "Pause the script"
    ],
    "answer": 2,
    "explain": "Use a non-zero exit code (exit 1, exit 2…) to signal errors to whatever called the script."
  },
  {
    "q": "When is [ -z \"$var\" ] true?",
    "options": [
      "When var is a file name",
      "When var is not empty",
      "When var is empty",
      "When var is a number"
    ],
    "answer": 2,
    "explain": "-z tests for zero length. -n is the opposite."
  }
];

export const ansible = [
  {
    "q": "What must be installed on Ansible MANAGED hosts?",
    "options": [
      "The Ansible agent",
      "Nothing special: just SSH and Python",
      "A Puppet client",
      "Docker"
    ],
    "answer": 1,
    "explain": "Ansible is agentless. The control node connects over SSH and runs modules with the host's Python."
  },
  {
    "q": "What does 'idempotent' mean for a playbook?",
    "options": [
      "It runs faster each time",
      "It encrypts its variables",
      "Running it again makes no further changes if everything is already correct",
      "It runs on all hosts in parallel"
    ],
    "answer": 2,
    "explain": "A second run should show changed=0. That is a sign of good, module-based tasks."
  },
  {
    "q": "Which file lists the hosts Ansible manages, in groups?",
    "options": [
      "The inventory",
      "The vault file",
      "The playbook",
      "A role"
    ],
    "answer": 0,
    "explain": "Check it with ansible-inventory --graph or ansible all --list-hosts."
  },
  {
    "q": "Which ad hoc command tests that Ansible can reach and use every host?",
    "options": [
      "ansible all -m ansible.builtin.ping",
      "ping all",
      "ansible -t all",
      "ansible-playbook --ping"
    ],
    "answer": 0,
    "explain": "The ping module checks SSH, Python and login. It is not an ICMP ping."
  },
  {
    "q": "Why must name: \"{{ pkg }}\" be in quotes when the value starts with {{ ?",
    "options": [
      "Quotes make it run faster",
      "Jinja2 requires quotes everywhere",
      "Quotes keep the value secret",
      "Unquoted, YAML would read { as the start of a dictionary"
    ],
    "answer": 3,
    "explain": "Quote any value that begins with {{. Values that only contain {{ later in the string are fine without quotes."
  },
  {
    "q": "When does a handler run?",
    "options": [
      "At the end of the play, only if a task that notified it reported changed",
      "Every time the playbook runs",
      "At the very start of the play",
      "Only when a task fails"
    ],
    "answer": 0,
    "explain": "That makes handlers ideal for 'restart the service only if its config changed'."
  },
  {
    "q": "Which tool encrypts secrets such as passwords in Ansible files?",
    "options": [
      "Only gpg",
      "ansible-secret",
      "ansible-crypt",
      "ansible-vault"
    ],
    "answer": 3,
    "explain": "Supply the password at run time with --ask-vault-pass or --vault-password-file."
  },
  {
    "q": "Which file sets variables for every host in the group 'web'?",
    "options": [
      "defaults/web",
      "host_vars/web.yml",
      "group_vars/web.yml",
      "vars/web.conf"
    ],
    "answer": 2,
    "explain": "group_vars/ and host_vars/ next to the inventory or playbook are loaded automatically."
  },
  {
    "q": "Which options do a dry run that also shows file differences?",
    "options": [
      "--test",
      "--simulate",
      "--check --diff",
      "--dry-run-diff"
    ],
    "answer": 2,
    "explain": "Check mode predicts changes without making them, and --diff shows what would change inside files."
  },
  {
    "q": "How do you install the ansible.posix collection?",
    "options": [
      "ansible-galaxy collection install ansible.posix",
      "ansible-collection add ansible.posix",
      "pip install posix",
      "dnf install ansible.posix"
    ],
    "answer": 0,
    "explain": "For projects, list collections in collections/requirements.yml and install them with -r."
  }
];

