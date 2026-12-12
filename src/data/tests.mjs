// Generated course test banks. 'answer' is the 0-based index of the correct option.
export const test1 = [
  {
    "q": "Which VM network mode gives the VM its own address on your real network?",
    "options": [
      "Bridged",
      "NAT",
      "Host-only",
      "Internal"
    ],
    "answer": 0,
    "explain": "Bridged mode connects the VM to the physical network like another computer. NAT hides it behind the host."
  },
  {
    "q": "How do you make an alias permanent for your user?",
    "options": [
      "Run the alias command once",
      "Add it to ~/.ssh/config",
      "Add it to /etc/hosts",
      "Add it to ~/.bashrc"
    ],
    "answer": 3,
    "explain": "~/.bashrc runs for every new interactive shell. Reload it with 'source ~/.bashrc'."
  },
  {
    "q": "Which file identifies the Linux distribution and version?",
    "options": [
      "/etc/distro.conf",
      "/etc/hostname",
      "/etc/os-release",
      "/proc/os"
    ],
    "answer": 2,
    "explain": "/etc/os-release contains NAME, VERSION and ID fields on all modern distributions."
  },
  {
    "q": "Which of these is a Type 2 (hosted) hypervisor?",
    "options": [
      "Proxmox VE",
      "Xen running on bare metal",
      "VMware ESXi",
      "VirtualBox"
    ],
    "answer": 3,
    "explain": "VirtualBox runs as an application on Windows, macOS or Linux, which makes it a Type 2 hypervisor."
  },
  {
    "q": "Where is optional, third-party application software often installed?",
    "options": [
      "/proc",
      "/opt",
      "/dev",
      "/run"
    ],
    "answer": 1,
    "explain": "/opt is reserved for add-on software packages that are not part of the distribution."
  },
  {
    "q": "What does tr 'a-z' 'A-Z' do to its input?",
    "options": [
      "Sorts the letters",
      "Counts the letters",
      "Deletes all letters",
      "Converts lowercase letters to uppercase"
    ],
    "answer": 3,
    "explain": "tr translates characters: echo hello | tr 'a-z' 'A-Z' prints HELLO."
  },
  {
    "q": "You delete the file a symbolic link points to. What happens to the link?",
    "options": [
      "It deletes itself",
      "It keeps the data",
      "It turns into a hard link",
      "It becomes broken (dangling)"
    ],
    "answer": 3,
    "explain": "A symlink points to a path. A hard link would keep the data, because it points to the same inode."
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
    "q": "Why is locate much faster than find?",
    "options": [
      "It skips hidden files",
      "It searches a prebuilt database (updated by updatedb)",
      "It only searches /home",
      "It scans disks in parallel"
    ],
    "answer": 1,
    "explain": "The trade-off: very new files are missing until the database is updated."
  },
  {
    "q": "Which command reports what kind of data a file contains?",
    "options": [
      "kind",
      "file",
      "type",
      "lsattr"
    ],
    "answer": 1,
    "explain": "file report.pdf → 'PDF document'. The shell builtin 'type' tells you what kind of command a name is."
  },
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
    "q": "What does sort -n do?",
    "options": [
      "Sorts numerically",
      "Removes duplicates",
      "Sorts by file date",
      "Sorts by name in reverse"
    ],
    "answer": 0,
    "explain": "Without -n, '10' sorts before '9', because text is compared character by character. sort -r reverses, and sort -u removes duplicates."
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
    "q": "What is the shell?",
    "options": [
      "A physical terminal device",
      "A type of filesystem",
      "The core of the operating system",
      "A program that reads and runs your commands"
    ],
    "answer": 3,
    "explain": "Bash is the most common shell. The terminal is just the window the shell runs in."
  },
  {
    "q": "Which command lists your environment variables?",
    "options": [
      "echo $ALL",
      "env",
      "showenv",
      "vars"
    ],
    "answer": 1,
    "explain": "env (or printenv) prints the environment. echo $NAME shows a single variable."
  },
  {
    "q": "Which environment variable lists the directories searched for commands?",
    "options": [
      "HOME",
      "PATH",
      "SHELL",
      "PWD"
    ],
    "answer": 1,
    "explain": "When you type a command, the shell looks for it in each directory listed in $PATH, in order."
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
    "q": "What does /dev contain?",
    "options": [
      "Deleted files",
      "Device files representing hardware such as disks",
      "Developer documentation",
      "Desktop shortcuts"
    ],
    "answer": 1,
    "explain": "For example /dev/sda (a disk) or /dev/null. 'Everything is a file' in Linux."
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
    "q": "Which command shows a file's inode number, size, permissions and timestamps?",
    "options": [
      "wc",
      "cut",
      "stat",
      "touch"
    ],
    "answer": 2,
    "explain": "stat shows all of a file's metadata at once."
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
    "q": "Which firmware standard is the modern replacement for BIOS?",
    "options": [
      "GRUB2",
      "POST",
      "initramfs",
      "UEFI"
    ],
    "answer": 3,
    "explain": "UEFI replaced the legacy BIOS. GRUB2 is a bootloader, and initramfs is an early boot filesystem."
  },
  {
    "q": "What is the root user's UID?",
    "options": [
      "65534",
      "0",
      "1000",
      "1"
    ],
    "answer": 1,
    "explain": "UID 0 has full privileges. Regular users on RHEL usually start at 1000; 65534 is often 'nobody'."
  },
  {
    "q": "What does cut -d: -f1 /etc/passwd print?",
    "options": [
      "Every UID",
      "Every login shell",
      "Every username",
      "Every home directory"
    ],
    "answer": 2,
    "explain": "-d: splits on colons, and -f1 picks the first field, which is the username."
  },
  {
    "q": "What does !! do in bash?",
    "options": [
      "Clears the history",
      "Runs the command as root",
      "Negates the exit code",
      "Repeats the previous command"
    ],
    "answer": 3,
    "explain": "A common use: sudo !! re-runs the last command with sudo."
  },
  {
    "q": "Why verify an ISO's SHA-256 checksum before installing?",
    "options": [
      "To activate the licence",
      "To make the download faster",
      "To confirm the file is not corrupted or tampered with",
      "To compress the image"
    ],
    "answer": 2,
    "explain": "Compare `sha256sum file.iso` with the checksum published by the vendor."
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
    "q": "What does grep '^#' file match?",
    "options": [
      "Lines that begin with #",
      "Lines containing # anywhere",
      "Lines without #",
      "Lines ending with #"
    ],
    "answer": 0,
    "explain": "^ anchors the match to the start of the line. Use grep -v '^#' to hide comment lines."
  },
  {
    "q": "What does tee do in 'cmd | tee out.txt'?",
    "options": [
      "Sends output to the printer",
      "Deletes the output",
      "Shows the output on screen AND saves it to a file",
      "Splits the output into two commands"
    ],
    "answer": 2,
    "explain": "Use tee -a to append instead of overwriting."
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
    "q": "How do user programs ask the kernel to do privileged work, such as reading a file?",
    "options": [
      "Through system calls",
      "Through environment variables",
      "By editing GRUB",
      "By writing to /etc/kernel"
    ],
    "answer": 0,
    "explain": "Programs run in user space and request kernel services (open, read, write, fork…) through system calls."
  },
  {
    "q": "Which command prints the running kernel version?",
    "options": [
      "kernel --version",
      "lsblk -k",
      "cat /etc/hostname",
      "uname -r"
    ],
    "answer": 3,
    "explain": "uname -r shows the kernel release, for example 6.12.0-55.el10.x86_64."
  },
  {
    "q": "What does 2>&1 mean?",
    "options": [
      "Send output to file descriptor 1 only",
      "Run two commands at once",
      "Ignore all errors",
      "Send standard error to the same place as standard output"
    ],
    "answer": 3,
    "explain": "Example: cmd > all.log 2>&1 writes output and errors to one file."
  },
  {
    "q": "In 'sort < names.txt', what does < do?",
    "options": [
      "Feeds the file in as standard input",
      "Appends to the file",
      "Writes output to the file",
      "Redirects errors"
    ],
    "answer": 0,
    "explain": "> and >> redirect output; < redirects input."
  },
  {
    "q": "In vim, how do you save and quit?",
    "options": [
      "Ctrl+Q",
      ":q!",
      "Ctrl+S",
      ":wq"
    ],
    "answer": 3,
    "explain": ":q! quits WITHOUT saving. Press Esc first to make sure you are in command mode."
  },
  {
    "q": "What does an inode store?",
    "options": [
      "File metadata (owner, permissions, timestamps, data location), but not the name",
      "Only the file's contents",
      "Only the filename",
      "The full directory path"
    ],
    "answer": 0,
    "explain": "Names live in directories, which map names to inode numbers. ls -i shows inode numbers."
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
    "q": "You deleted a file with rm by mistake. Is it in a recycle bin?",
    "options": [
      "Yes, type undo to restore it",
      "No: rm deletes permanently",
      "Only if you are root",
      "Yes, in ~/.Trash"
    ],
    "answer": 1,
    "explain": "The command line has no recycle bin. Use rm -i to be asked before each deletion, and keep backups."
  },
  {
    "q": "What does /proc contain?",
    "options": [
      "Old log files",
      "Installed program binaries",
      "Live information about the kernel and running processes",
      "Users' home directories"
    ],
    "answer": 2,
    "explain": "/proc is a virtual filesystem generated by the kernel, for example /proc/cpuinfo and /proc/meminfo."
  },
  {
    "q": "Where does a Type 1 hypervisor run?",
    "options": [
      "In the web browser",
      "On top of a desktop operating system",
      "Inside a container",
      "Directly on the server hardware"
    ],
    "answer": 3,
    "explain": "Type 1 (bare-metal) hypervisors such as ESXi, Proxmox VE, KVM and Hyper-V run directly on the hardware. Type 2 hypervisors run on top of a normal OS."
  }
];

export const test2 = [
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
    "q": "Which process runs as PID 1 on RHEL?",
    "options": [
      "init.d",
      "sshd",
      "systemd",
      "bash"
    ],
    "answer": 2,
    "explain": "The kernel starts systemd as PID 1, and systemd starts everything else."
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
    "q": "An interface shows an address in 169.254.0.0/16. What does that usually mean?",
    "options": [
      "The DNS server is down",
      "It got no answer from a DHCP server",
      "It has a static public IP",
      "IPv6 is disabled"
    ],
    "answer": 1,
    "explain": "Link-local addresses are self-assigned when DHCP fails. Check the cable, the VLAN or the DHCP server."
  },
  {
    "q": "Compared with gzip, xz compression is usually…",
    "options": [
      "Smaller but slower",
      "Not supported by tar",
      "Larger but faster",
      "Identical"
    ],
    "answer": 0,
    "explain": "xz trades CPU time for better compression. Use tar -cJf for .tar.xz."
  },
  {
    "q": "How do you prove a file arrived on another server unchanged?",
    "options": [
      "Compare sha256sum results on both ends",
      "Check that ls shows the file",
      "Run du -h on both ends",
      "Compare file names"
    ],
    "answer": 0,
    "explain": "Matching SHA-256 checksums mean the contents are identical."
  },
  {
    "q": "What is the purpose of the initramfs?",
    "options": [
      "The GRUB configuration file",
      "A backup of /etc",
      "A swap area for boot",
      "A temporary early filesystem with the drivers needed to mount the real root"
    ],
    "answer": 3,
    "explain": "It lets the kernel reach storage (LVM, RAID, encrypted disks) before the real root filesystem is mounted."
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
    "q": "Which bootloader does RHEL use?",
    "options": [
      "The UEFI shell",
      "Syslinux only",
      "GRUB2",
      "LILO"
    ],
    "answer": 2,
    "explain": "GRUB2 shows the boot menu, loads the kernel and initramfs, and passes kernel parameters."
  },
  {
    "q": "What does the principle of least privilege mean?",
    "options": [
      "Use the root account for automation",
      "Disable all permissions",
      "Give each user and service only the access it needs",
      "Give everyone sudo to save time"
    ],
    "answer": 2,
    "explain": "Less access means less damage if an account is misused or compromised."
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
    "q": "How many usable host addresses are in a /24 network?",
    "options": [
      "256",
      "252",
      "255",
      "254"
    ],
    "answer": 3,
    "explain": "256 addresses minus the network address and the broadcast address."
  },
  {
    "q": "Which rsync options also preserve ACLs and extended attributes (including SELinux labels)?",
    "options": [
      "-aAX",
      "-z",
      "-v",
      "-n"
    ],
    "answer": 0,
    "explain": "-a keeps permissions, owners and times; -A adds ACLs; -X adds extended attributes. -n is a dry run."
  },
  {
    "q": "How do you boot into emergency mode ONCE from the GRUB menu?",
    "options": [
      "Delete the initrd line",
      "Press e and append systemd.unit=emergency.target to the linux line",
      "Append single-user=1",
      "Append init=3"
    ],
    "answer": 1,
    "explain": "Ctrl+X boots with the edited line. The change is not saved for future boots."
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
    "q": "What does traceroute (or tracepath) show?",
    "options": [
      "Which ports are open",
      "Network bandwidth",
      "DNS records for a domain",
      "Each router hop on the path to a destination"
    ],
    "answer": 3,
    "explain": "Where the replies stop, or the delay jumps, is where to investigate."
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
    "q": "What does tar -tzf backup.tar.gz do?",
    "options": [
      "Lists the archive's contents without extracting",
      "Deletes the archive",
      "Creates a new archive",
      "Extracts the archive"
    ],
    "answer": 0,
    "explain": "t = list, x = extract, c = create; z = gzip; f = the file name follows."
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
    "q": "What does the sudoers rule '%wheel ALL=(ALL) ALL' allow?",
    "options": [
      "User wheel may run one command",
      "Nobody may use sudo",
      "Members of group wheel may run any command as any user",
      "Only root may use sudo"
    ],
    "answer": 2,
    "explain": "The % means a group. This is RHEL's default rule for administrators."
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
    "q": "What is the network address of 192.168.1.130/25?",
    "options": [
      "192.168.1.127",
      "192.168.1.128",
      "192.168.1.130",
      "192.168.1.0"
    ],
    "answer": 1,
    "explain": "A /25 has blocks of 128 addresses: .0-.127 and .128-.255. 130 is in the second block."
  },
  {
    "q": "How do you add a kernel argument persistently to all kernels on RHEL?",
    "options": [
      "grubby --update-kernel=ALL --args=\"...\"",
      "Add it to /etc/sysctl.conf",
      "Add it to /etc/fstab",
      "Edit /boot/grub2/grub.cfg by hand"
    ],
    "answer": 0,
    "explain": "grubby updates the boot entries safely. Hand edits to grub.cfg are overwritten."
  },
  {
    "q": "What is rsync's main advantage for large or repeated copies?",
    "options": [
      "It compresses files permanently",
      "It transfers only what changed",
      "It needs no network",
      "It uses stronger encryption than SSH"
    ],
    "answer": 1,
    "explain": "rsync compares source and destination and sends only the differences, and it can resume interrupted copies."
  },
  {
    "q": "What does /etc/gshadow store?",
    "options": [
      "Group passwords and group administrators",
      "Group IDs only",
      "User password hashes",
      "sudo rules"
    ],
    "answer": 0,
    "explain": "User password hashes are in /etc/shadow; group names and IDs are in /etc/group."
  },
  {
    "q": "What does 'rsync -a src/ dest/' copy, because of the trailing slash on src/?",
    "options": [
      "Only hidden files",
      "Nothing; it is a dry run",
      "The directory src itself into dest/src",
      "The contents of src into dest"
    ],
    "answer": 3,
    "explain": "Without the trailing slash (rsync -a src dest/), rsync creates dest/src."
  },
  {
    "q": "Which systemd target matches classic runlevel 3 (multi-user, text)?",
    "options": [
      "rescue.target",
      "emergency.target",
      "graphical.target",
      "multi-user.target"
    ],
    "answer": 3,
    "explain": "Runlevel 5 maps to graphical.target, and runlevel 1 to rescue.target."
  },
  {
    "q": "Which of these is a private (RFC 1918) IPv4 address?",
    "options": [
      "10.20.30.40",
      "8.8.8.8",
      "172.32.0.1",
      "1.1.1.1"
    ],
    "answer": 0,
    "explain": "The private ranges are 10.0.0.0/8, 172.16.0.0/12 (172.16-172.31) and 192.168.0.0/16. 172.32.x.x is public."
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
    "q": "A file shows -rw-r-----. What can members of its group do?",
    "options": [
      "Read it only",
      "Read and write it",
      "Read, write and execute it",
      "Nothing"
    ],
    "answer": 0,
    "explain": "The three sets are owner (rw-), group (r--) and others (---). The group can only read."
  }
];

export const test3 = [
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
    "q": "On Ubuntu or Debian, which command installs a package?",
    "options": [
      "rpm -ivh",
      "dpkg -l",
      "yum get",
      "apt install"
    ],
    "answer": 3,
    "explain": "dpkg -l lists packages. rpm and yum belong to the RPM family."
  },
  {
    "q": "Is RAID a backup?",
    "options": [
      "Only for SSDs",
      "Yes, if it uses parity",
      "No: deletions and corruption are copied to every disk instantly",
      "Yes, RAID 1 is a full backup"
    ],
    "answer": 2,
    "explain": "RAID protects against a disk failing. Backups protect against everything else."
  },
  {
    "q": "What does RAID 1 do?",
    "options": [
      "Stripes data for speed with no redundancy",
      "Mirrors data across disks so one can fail without data loss",
      "Encrypts data",
      "Compresses data"
    ],
    "answer": 1,
    "explain": "RAID 0 is striping with no redundancy. RAID 5 and 6 use parity."
  },
  {
    "q": "What does 'dnf history undo <id>' do?",
    "options": [
      "Clears the dnf cache",
      "Shows only the last install",
      "Upgrades everything",
      "Reverses a previous package transaction"
    ],
    "answer": 3,
    "explain": "Run dnf history first to find the transaction ID."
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
    "q": "Why choose GPT over MBR for a new disk?",
    "options": [
      "GPT cannot hold LVM",
      "GPT works only on BIOS systems",
      "GPT supports disks larger than 2 TiB and many partitions",
      "MBR is required for UEFI"
    ],
    "answer": 2,
    "explain": "MBR is limited to 2 TiB and 4 primary partitions. UEFI systems use GPT."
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
    "q": "Which systemd timer option runs a job that was missed while the machine was off?",
    "options": [
      "OnBootSec=0",
      "Persistent=true",
      "RemainAfterExit=yes",
      "Restart=always"
    ],
    "answer": 1,
    "explain": "With Persistent=true, systemd runs the missed job at the next boot."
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
    "q": "What does an LVM snapshot store?",
    "options": [
      "Nothing until it is merged",
      "Only file names",
      "A full second copy of the volume",
      "Only the changes made to the original volume after the snapshot"
    ],
    "answer": 3,
    "explain": "That is why snapshots start small, but can fill up if many changes happen."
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
    "q": "In an autofs map, what does & mean in: * -rw server:/home/&",
    "options": [
      "It is replaced by the name matched by *",
      "Run in the background",
      "All shares on the server",
      "Any single character"
    ],
    "answer": 0,
    "explain": "Accessing /mountpoint/alice matches * as 'alice', and & becomes 'alice', so autofs mounts server:/home/alice."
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
    "q": "When is [ -z \"$var\" ] true?",
    "options": [
      "When var is a file name",
      "When var is not empty",
      "When var is empty",
      "When var is a number"
    ],
    "answer": 2,
    "explain": "-z tests for zero length. -n is the opposite."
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
  },
  {
    "q": "What does the cron schedule '*/10 * * * *' mean?",
    "options": [
      "At 10:00 every day",
      "At 10 minutes past every hour",
      "Every 10 hours",
      "Every 10 minutes"
    ],
    "answer": 3,
    "explain": "*/10 in the minute field is a step: 0, 10, 20, 30, 40, 50."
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
    "q": "Which command finds the package that provides a given file or command?",
    "options": [
      "dnf provides /path/or/command",
      "rpm -i",
      "dnf list installed",
      "rpm -qa"
    ],
    "answer": 0,
    "explain": "Example: dnf provides semanage → policycoreutils-python-utils."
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
    "q": "What does rpm -V package do?",
    "options": [
      "Removes the package",
      "Verifies installed files against the package's original metadata",
      "Shows the package version only",
      "Installs the package"
    ],
    "answer": 1,
    "explain": "rpm -V reports changed sizes, permissions or checksums. rpm -Va checks every package."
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
    "q": "Which fstab option makes an NFS mount wait for the network?",
    "options": [
      "network",
      "nofail",
      "_netdev",
      "defaults"
    ],
    "answer": 2,
    "explain": "_netdev marks the filesystem as needing the network, so the system mounts it only after networking is up."
  }
];

export const test4 = [
  {
    "q": "How do you give an existing Linux user a Samba password?",
    "options": [
      "smbpasswd -a username",
      "testparm -u username",
      "useradd -s samba username",
      "passwd username"
    ],
    "answer": 0,
    "explain": "Samba keeps its own password database, separate from /etc/shadow."
  },
  {
    "q": "Which tool rotates, compresses and removes old log files?",
    "options": [
      "journalctl --rotate-files",
      "logrotate",
      "rsync",
      "tar"
    ],
    "answer": 1,
    "explain": "Its settings live in /etc/logrotate.conf and /etc/logrotate.d/."
  },
  {
    "q": "What does journalctl -p err show?",
    "options": [
      "Errors from the last boot only",
      "Only messages of exactly err",
      "Only kernel errors",
      "Messages with priority err and anything more severe"
    ],
    "answer": 3,
    "explain": "Priorities, most severe first: emerg, alert, crit, err, warning, notice, info, debug."
  },
  {
    "q": "What does the NFS option root_squash do?",
    "options": [
      "Gives client root full root access",
      "Compresses the share",
      "Maps the client's root user to an unprivileged user on the share",
      "Blocks all non-root users"
    ],
    "answer": 2,
    "explain": "Keep it on. no_root_squash is dangerous."
  },
  {
    "q": "What is Apache's default document root on RHEL?",
    "options": [
      "/srv/www",
      "/home/www",
      "/var/www/html",
      "/etc/httpd/html"
    ],
    "answer": 2,
    "explain": "Website files go here unless a virtual host sets another DocumentRoot."
  },
  {
    "q": "Which service synchronises time on RHEL?",
    "options": [
      "crond",
      "chronyd",
      "ntpdate",
      "timed"
    ],
    "answer": 1,
    "explain": "Configure servers in /etc/chrony.conf and check them with chronyc sources."
  },
  {
    "q": "In rsyslog, which prefix forwards logs over TCP?",
    "options": [
      "#",
      "->",
      "@",
      "@@"
    ],
    "answer": 3,
    "explain": "@@logserver:514 means TCP; a single @ means UDP."
  },
  {
    "q": "What is the safe way to give credentials to a persistent CIFS mount in /etc/fstab?",
    "options": [
      "A credentials= file readable only by root",
      "An environment variable",
      "username= and password= directly in fstab",
      "Leave the password empty"
    ],
    "answer": 0,
    "explain": "fstab is world-readable, so the password goes in a separate file with mode 600."
  },
  {
    "q": "Behind a reverse proxy, what does 502 Bad Gateway usually mean?",
    "options": [
      "The certificate expired",
      "The page does not exist",
      "The user is not logged in",
      "The backend application is down or unreachable"
    ],
    "answer": 3,
    "explain": "Check the app service and its port: systemctl status, ss -lntp."
  },
  {
    "q": "Where must the journal directory exist for logs to persist across reboots (with Storage=auto)?",
    "options": [
      "/var/log/journal",
      "/run/log/journal",
      "/etc/systemd/journal",
      "/tmp/journal"
    ],
    "answer": 0,
    "explain": "/run/log/journal is in memory and is lost at reboot."
  },
  {
    "q": "Which file on RHEL records logins, sudo and SSH authentication events?",
    "options": [
      "/var/log/messages",
      "/var/log/auth.log",
      "/var/log/boot.log",
      "/var/log/secure"
    ],
    "answer": 3,
    "explain": "Ubuntu and Debian use /var/log/auth.log instead."
  },
  {
    "q": "What does the logger command do?",
    "options": [
      "Writes a message into the system log",
      "Rotates logs",
      "Deletes old logs",
      "Reads the last log lines"
    ],
    "answer": 0,
    "explain": "Example: logger -t backup 'Backup finished OK'."
  },
  {
    "q": "Which SELinux type should a Samba share directory have?",
    "options": [
      "httpd_sys_content_t",
      "samba_share_t",
      "user_home_t",
      "nfs_t"
    ],
    "answer": 1,
    "explain": "Set it persistently with semanage fcontext -a -t samba_share_t, then restorecon."
  },
  {
    "q": "Why does accurate time matter on servers?",
    "options": [
      "It makes the CPU faster",
      "It only affects the desktop clock",
      "It is only needed for cron",
      "Log correlation, TLS certificate checks and authentication all depend on it"
    ],
    "answer": 3,
    "explain": "Even a few minutes of drift can break Kerberos logins and confuse incident timelines."
  },
  {
    "q": "How do you set the system time zone?",
    "options": [
      "Edit /etc/hostname",
      "date --zone",
      "hwclock --tz",
      "timedatectl set-timezone Region/City"
    ],
    "answer": 3,
    "explain": "timedatectl list-timezones shows the valid names."
  },
  {
    "q": "Which command checks sshd configuration syntax?",
    "options": [
      "systemctl test sshd",
      "sshd -t",
      "sshd --check",
      "ssh -T"
    ],
    "answer": 1,
    "explain": "No output means OK. sshd -T prints the effective settings."
  },
  {
    "q": "What does Fail2ban do?",
    "options": [
      "Rotates SSH keys",
      "Monitors disk space",
      "Encrypts SSH traffic",
      "Temporarily bans IP addresses after repeated failed logins"
    ],
    "answer": 3,
    "explain": "Use ignoreip so your own network is never banned."
  },
  {
    "q": "Which ssh option connects through a jump (bastion) host?",
    "options": [
      "-X",
      "-J",
      "-L",
      "-p"
    ],
    "answer": 1,
    "explain": "ssh -J bastion user@internal. In ~/.ssh/config, the setting is ProxyJump."
  },
  {
    "q": "Which command checks Apache's configuration before a reload?",
    "options": [
      "systemctl test httpd",
      "apache --lint",
      "httpd --verify-all",
      "apachectl configtest"
    ],
    "answer": 3,
    "explain": "It must print 'Syntax OK'."
  },
  {
    "q": "What is the Apache package called on RHEL?",
    "options": [
      "httpd",
      "nginx",
      "lighttpd",
      "apache2"
    ],
    "answer": 0,
    "explain": "Ubuntu and Debian call it apache2."
  },
  {
    "q": "What must a web server send to browsers along with its certificate?",
    "options": [
      "Nothing else",
      "The root CA's private key",
      "The intermediate certificate(s): the chain",
      "Its own private key"
    ],
    "answer": 2,
    "explain": "A missing intermediate causes 'unable to get local issuer certificate' errors."
  },
  {
    "q": "Which ssh option creates a LOCAL port forward?",
    "options": [
      "-R",
      "-L",
      "-D",
      "-J"
    ],
    "answer": 1,
    "explain": "-R is a remote forward, -D a SOCKS proxy, and -J a jump host."
  },
  {
    "q": "What permissions should ~/.ssh and authorized_keys have?",
    "options": [
      "~/.ssh 700 and authorized_keys 600",
      "Both 644",
      "~/.ssh 755 and authorized_keys 666",
      "Both 777"
    ],
    "answer": 0,
    "explain": "sshd ignores keys whose files are writable by others."
  },
  {
    "q": "How does Apache choose between name-based virtual hosts?",
    "options": [
      "By the Host header the browser sends",
      "By a cookie",
      "By the client's IP address",
      "Randomly"
    ],
    "answer": 0,
    "explain": "Test without DNS: curl -H 'Host: site1.example.com' http://server/"
  },
  {
    "q": "Which command checks smb.conf for errors?",
    "options": [
      "testparm",
      "smbstatus",
      "samba -t",
      "smbcheck"
    ],
    "answer": 0,
    "explain": "Run it after every change, before restarting smb."
  },
  {
    "q": "Which sshd setting stops direct root logins?",
    "options": [
      "AllowRoot off",
      "RootLogin false",
      "DenyRoot yes",
      "PermitRootLogin no"
    ],
    "answer": 3,
    "explain": "Admins log in as themselves and use sudo instead."
  },
  {
    "q": "Which file defines what an NFS server shares?",
    "options": [
      "/etc/hosts.allow",
      "/etc/fstab",
      "/etc/samba/smb.conf",
      "/etc/exports"
    ],
    "answer": 3,
    "explain": "Each line gives a directory, which clients may mount it, and options such as rw and sync."
  },
  {
    "q": "What does ssh-agent do?",
    "options": [
      "Generates new keys automatically",
      "Holds your decrypted keys so you type the passphrase only once",
      "Runs the SSH server",
      "Blocks attackers"
    ],
    "answer": 1,
    "explain": "Load a key with ssh-add."
  },
  {
    "q": "Which SELinux boolean lets Apache act as a reverse proxy to a local app?",
    "options": [
      "httpd_enable_homedirs",
      "httpd_use_nfs",
      "httpd_tty_comm",
      "httpd_can_network_connect"
    ],
    "answer": 3,
    "explain": "setsebool -P httpd_can_network_connect on"
  },
  {
    "q": "What does HTTP status 301 mean?",
    "options": [
      "Server error",
      "Not found",
      "Moved permanently: a redirect",
      "Forbidden"
    ],
    "answer": 2,
    "explain": "Commonly used to send http:// visitors to https://."
  },
  {
    "q": "Which command shows a certificate's validity dates?",
    "options": [
      "openssl x509 -in cert.crt -noout -dates",
      "cat cert.crt | grep date",
      "certtool --expiry",
      "openssl dates cert.crt"
    ],
    "answer": 0,
    "explain": "Add -subject -issuer to see who it was issued to and by."
  },
  {
    "q": "How should a TLS private key be protected?",
    "options": [
      "World-readable so Apache can find it",
      "Emailed to the team",
      "Stored in the web root",
      "Mode 600, readable only by root, never shared or committed to Git"
    ],
    "answer": 3,
    "explain": "Anyone holding the key can impersonate your site."
  },
  {
    "q": "What does mod_ssl add to Apache?",
    "options": [
      "Database access",
      "TLS/HTTPS support",
      "Load balancing",
      "PHP support"
    ],
    "answer": 1,
    "explain": "Install it with dnf install mod_ssl, then open https in the firewall."
  },
  {
    "q": "Why is SFTP preferred over classic FTP?",
    "options": [
      "SFTP encrypts credentials and data over a single SSH port",
      "SFTP needs no authentication",
      "FTP is faster and safer",
      "FTP is no longer able to transfer files"
    ],
    "answer": 0,
    "explain": "Classic FTP sends usernames and passwords in clear text."
  },
  {
    "q": "What does Let's Encrypt's HTTP challenge require?",
    "options": [
      "A paid account",
      "Port 22 open to the internet",
      "The domain must be reachable from the internet on port 80",
      "A wildcard DNS record"
    ],
    "answer": 2,
    "explain": "If the server is not publicly reachable, use the DNS challenge instead."
  },
  {
    "q": "After editing /etc/exports, which command applies the change?",
    "options": [
      "showmount -e",
      "exportfs -rav",
      "mount -a",
      "systemctl reload fstab"
    ],
    "answer": 1,
    "explain": "-r re-exports everything, -a applies all entries, -v shows what happened."
  },
  {
    "q": "Apache returns 403 for files in /srv/web even though permissions are correct. The likely cause?",
    "options": [
      "The SELinux label is wrong (not httpd_sys_content_t)",
      "DNS is broken",
      "The disk is full",
      "The firewall is closed"
    ],
    "answer": 0,
    "explain": "Fix it with semanage fcontext plus restorecon. Check with ausearch -m AVC."
  },
  {
    "q": "Which TCP port does NFSv4 use?",
    "options": [
      "2049",
      "445",
      "139",
      "21"
    ],
    "answer": 0,
    "explain": "NFSv4 needs only port 2049. NFSv3 and showmount also need rpcbind (111) and mountd."
  },
  {
    "q": "You move SSH to port 2222 on RHEL. What else is needed?",
    "options": [
      "Reinstall openssh",
      "Nothing: editing sshd_config is enough",
      "Label the port with semanage (ssh_port_t) and open it in the firewall",
      "Disable SELinux"
    ],
    "answer": 2,
    "explain": "SELinux blocks sshd from binding to unlabelled ports."
  },
  {
    "q": "Which command shows the time servers chrony is using?",
    "options": [
      "chronyc sources -v",
      "ntpq -show",
      "timedatectl list-servers",
      "date --sync"
    ],
    "answer": 0,
    "explain": "^* marks the server currently selected."
  }
];

export const test5 = [
  {
    "q": "Which command validates a BIND zone file?",
    "options": [
      "named-checkconf -z only",
      "named-checkzone",
      "rndc verify",
      "dig +check"
    ],
    "answer": 1,
    "explain": "named-checkconf checks named.conf; named-checkzone checks a zone file."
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
    "q": "On RHEL, how do you enable account lockout after repeated failed logins?",
    "options": [
      "usermod -L --auto",
      "authselect enable-feature with-faillock",
      "passwd --lockout",
      "chage -L 5"
    ],
    "answer": 1,
    "explain": "Then tune deny and unlock_time in /etc/security/faillock.conf."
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
    "q": "What does the kernel's OOM killer do?",
    "options": [
      "Kills idle SSH sessions",
      "Cleans the page cache nightly",
      "Optimises memory layout",
      "Stops processes when the system runs out of memory"
    ],
    "answer": 3,
    "explain": "Find its actions with journalctl -k | grep -i oom."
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
  },
  {
    "q": "Which record type is used for reverse lookups (IP to name)?",
    "options": [
      "PTR",
      "CNAME",
      "A",
      "TXT"
    ],
    "answer": 0,
    "explain": "PTR records live in in-addr.arpa (IPv4) or ip6.arpa (IPv6) zones."
  },
  {
    "q": "What does 'dig -x 192.168.50.10' do?",
    "options": [
      "A zone transfer",
      "A ping test",
      "A lookup of its MX record",
      "A reverse lookup for that IP"
    ],
    "answer": 3,
    "explain": "It queries the PTR record in the matching in-addr.arpa zone."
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
    "q": "Which record tells the world where to deliver email for a domain?",
    "options": [
      "A",
      "NS",
      "MX",
      "SOA"
    ],
    "answer": 2,
    "explain": "MX records have a priority: the lower number is tried first."
  },
  {
    "q": "What does a CNAME record create?",
    "options": [
      "A mail route",
      "A reverse entry",
      "A zone delegation",
      "An alias pointing to another name"
    ],
    "answer": 3,
    "explain": "Example: www IN CNAME web1."
  },
  {
    "q": "What is the 3-2-1 backup rule?",
    "options": [
      "3 full backups and 2 incrementals",
      "3 servers, 2 RAID arrays, 1 snapshot",
      "3 copies, on 2 different media, 1 off-site",
      "3 backups a day for 2 weeks, kept 1 year"
    ],
    "answer": 2,
    "explain": "Off-site protects against fire, theft and ransomware on the main site."
  },
  {
    "q": "Why should a DNS server not be an open recursive resolver on the internet?",
    "options": [
      "It can be abused for amplification attacks",
      "It breaks reverse lookups",
      "It disables caching",
      "It makes zones load slower"
    ],
    "answer": 0,
    "explain": "Restrict recursion with allow-query / allow-recursion to your own networks."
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
    "q": "What is the reverse zone name for 192.168.50.0/24?",
    "options": [
      "50.168.192.arpa",
      "192.168.50.in-addr.arpa",
      "50.168.192.in-addr.arpa",
      "in-addr.arpa.192.168.50"
    ],
    "answer": 2,
    "explain": "The network octets are written backwards, followed by .in-addr.arpa."
  },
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
    "q": "What does a DNS A record map?",
    "options": [
      "A name to another name",
      "A name to an IPv4 address",
      "An IP address to a name",
      "A domain to its mail server"
    ],
    "answer": 1,
    "explain": "AAAA maps to IPv6, PTR does the reverse, CNAME creates an alias, and MX names the mail server."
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
    "q": "vmstat shows a high 'wa' value. What is the bottleneck?",
    "options": [
      "Too little swap",
      "Network bandwidth",
      "Disk I/O: CPUs are waiting for storage",
      "CPU calculation"
    ],
    "answer": 2,
    "explain": "Investigate further with iostat -xz."
  },
  {
    "q": "In a zone file, what does a trailing dot (web1.example.com.) mean?",
    "options": [
      "The record is disabled",
      "The name is fully qualified; do not append the zone name",
      "The line is a comment",
      "The name is an alias"
    ],
    "answer": 1,
    "explain": "Without the dot, BIND appends the zone name, which leads to bugs like web1.example.com.example.com."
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
    "q": "What does RTO (Recovery Time Objective) describe?",
    "options": [
      "How often backups run",
      "How long a restore may take before it hurts the business",
      "How long backups are kept",
      "How much data you can afford to lose"
    ],
    "answer": 1,
    "explain": "RPO (Recovery Point Objective) describes how much data loss is acceptable."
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
    "q": "Which command finds SUID programs?",
    "options": [
      "chmod -R -s /",
      "find / -xdev -perm -4000",
      "find / -suid",
      "ls -s /"
    ],
    "answer": 1,
    "explain": "Every SUID program runs with its owner's privileges. Know why each one exists."
  },
  {
    "q": "After editing a zone file, what must you change so secondary servers pick it up?",
    "options": [
      "Delete the cache file",
      "Restart the client",
      "Increase the SOA serial number",
      "Change the TTL to 0"
    ],
    "answer": 2,
    "explain": "Secondaries only transfer the zone when the serial grows. The YYYYMMDDnn format makes this easy."
  },
  {
    "q": "A 2-CPU server shows a load average of 4.0. What does it mean?",
    "options": [
      "Load average ignores CPU count",
      "It is idle",
      "It is exactly fully used",
      "It is overloaded: about twice as much work as it can run at once"
    ],
    "answer": 3,
    "explain": "Compare load with nproc. Load equal to the CPU count means fully busy."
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
    "q": "In 'free -h', which column shows how much memory programs can still get?",
    "options": [
      "available",
      "total",
      "free",
      "shared"
    ],
    "answer": 0,
    "explain": "Linux uses spare RAM as cache and releases it on demand, so 'free' looks misleadingly low."
  },
  {
    "q": "What is sar useful for?",
    "options": [
      "Partitioning disks",
      "Real-time packet capture",
      "Scanning for malware",
      "Seeing historical performance data, such as last night's CPU use"
    ],
    "answer": 3,
    "explain": "Enable collection with systemctl enable --now sysstat."
  },
  {
    "q": "What does an incremental backup copy?",
    "options": [
      "Changes since the last full backup only",
      "Changes since the last backup of any type",
      "Everything, every time",
      "Only deleted files"
    ],
    "answer": 1,
    "explain": "A differential copies changes since the last FULL backup."
  }
];

export const test6 = [
  {
    "q": "By default, how are Kubernetes Secrets stored?",
    "options": [
      "Hashed",
      "Base64-encoded, not encrypted",
      "In plain files on every node",
      "Encrypted with AES-256"
    ],
    "answer": 1,
    "explain": "Enable encryption at rest, and restrict access with RBAC."
  },
  {
    "q": "What is an SBOM?",
    "options": [
      "A Kubernetes object",
      "A backup format",
      "A list of every component in a piece of software",
      "A load-balancing method"
    ],
    "answer": 2,
    "explain": "When a new vulnerability is announced, an SBOM tells you instantly whether you are affected."
  },
  {
    "q": "How should the terraform.tfstate file be handled?",
    "options": [
      "Kept out of Git and stored in a protected (remote, locked) backend",
      "Emailed to the team",
      "Committed to Git with the code",
      "Deleted after every apply"
    ],
    "answer": 0,
    "explain": "State maps code to real resources, and it can contain secrets."
  },
  {
    "q": "For fast Docker rebuilds, how should a Dockerfile be ordered?",
    "options": [
      "Code first, dependencies last",
      "One giant RUN line",
      "Rarely changing steps (base image, dependencies) first, application code last",
      "Order does not matter"
    ],
    "answer": 2,
    "explain": "Unchanged layers are reused from the cache."
  },
  {
    "q": "A container exits immediately after starting. What do you check first?",
    "options": [
      "docker system prune",
      "docker logs <container>",
      "The host's BIOS",
      "docker network ls"
    ],
    "answer": 1,
    "explain": "The main process probably crashed or finished. Its output usually says why."
  },
  {
    "q": "Which command rolls a Deployment back to its previous version?",
    "options": [
      "kubectl rollout undo deployment/<name>",
      "kubectl delete deployment",
      "kubectl rollback now",
      "kubectl apply --undo"
    ],
    "answer": 0,
    "explain": "Use kubectl rollout history to see the revisions first."
  },
  {
    "q": "Which command creates a new branch and switches to it?",
    "options": [
      "git merge feature-x",
      "git branch --go feature-x",
      "git switch -c feature-x",
      "git checkout --new"
    ],
    "answer": 2,
    "explain": "git checkout -b feature-x is the older equivalent."
  },
  {
    "q": "How do Terraform and Ansible usually divide the work?",
    "options": [
      "Terraform provisions infrastructure; Ansible configures what runs inside it",
      "Terraform replaces Linux",
      "They do exactly the same job",
      "Ansible creates cloud networks, Terraform installs packages"
    ],
    "answer": 0,
    "explain": "A common pattern: Terraform outputs IP addresses, which become the Ansible inventory."
  },
  {
    "q": "In CI/CD, what is an artifact?",
    "options": [
      "The built, packaged output that gets deployed",
      "A failed build",
      "A Git branch",
      "A test report only"
    ],
    "answer": 0,
    "explain": "Archiving artifacts makes deployments repeatable, and lets you redeploy an older version."
  },
  {
    "q": "Why is adding a user to the 'docker' group risky?",
    "options": [
      "It exposes the Docker API to the internet",
      "It disables SELinux",
      "It deletes images",
      "It effectively grants root access to the host"
    ],
    "answer": 3,
    "explain": "Anyone who can run containers can mount the host's filesystem."
  },
  {
    "q": "What is the main purpose of an error budget?",
    "options": [
      "To limit spending on cloud",
      "To balance shipping new features against reliability, based on the SLO",
      "To budget for new hardware",
      "To count bugs per developer"
    ],
    "answer": 1,
    "explain": "With a 99.9% SLO, about 43 minutes of downtime are 'allowed' per 30 days."
  },
  {
    "q": "You hit a merge conflict and edited the file to keep the right lines. What next?",
    "options": [
      "git add the file, then git commit",
      "Delete the repository",
      "git reset --hard",
      "git push --force"
    ],
    "answer": 0,
    "explain": "Or run git merge --abort to cancel the merge entirely."
  },
  {
    "q": "How do you safely undo a commit that is already pushed to a shared branch?",
    "options": [
      "Delete the commit on GitHub",
      "git revert <commit>",
      "git reset --hard and force push",
      "git commit --amend"
    ],
    "answer": 1,
    "explain": "revert adds a new commit that reverses the change, so it does not rewrite shared history."
  },
  {
    "q": "How do you keep a database container's data when the container is removed?",
    "options": [
      "Use a bigger image",
      "Run it as root",
      "Store it in a volume",
      "Use docker commit"
    ],
    "answer": 2,
    "explain": "Named volumes (or bind mounts) live outside the container's own filesystem."
  },
  {
    "q": "Terraform is 'declarative'. What does that mean?",
    "options": [
      "You list every command in order",
      "It cannot be automated",
      "You describe the desired end state, and the tool works out the steps",
      "It only works with Docker"
    ],
    "answer": 2,
    "explain": "Imperative scripts list the steps; declarative tools describe the result."
  },
  {
    "q": "What is OpenTofu?",
    "options": [
      "An open-source (MPL) fork of Terraform under the Linux Foundation",
      "A Kubernetes distribution",
      "A container runtime",
      "A monitoring tool"
    ],
    "answer": 0,
    "explain": "It uses the same language; the command is tofu instead of terraform."
  },
  {
    "q": "What is a Git deploy key?",
    "options": [
      "A Jenkins plugin",
      "A password for all repositories",
      "A key that signs releases",
      "An SSH key that grants access to a single repository"
    ],
    "answer": 3,
    "explain": "Ideal for servers: a leak affects only that one repository."
  },
  {
    "q": "What is a blue-green deployment?",
    "options": [
      "Update servers one by one",
      "Deploy only on weekends",
      "Run the new version beside the old one, then switch all traffic at once",
      "Send 5% of traffic first"
    ],
    "answer": 2,
    "explain": "Rollback is instant: switch back. Sending a small share of traffic first is a canary."
  },
  {
    "q": "What is a Jenkinsfile?",
    "options": [
      "The admin password file",
      "The pipeline defined as code, stored in the project's repository",
      "Jenkins' log file",
      "A plugin list"
    ],
    "answer": 1,
    "explain": "Pipeline as Code means pipeline changes are versioned and reviewed like any other code."
  },
  {
    "q": "What is the smallest deployable unit in Kubernetes?",
    "options": [
      "A pod",
      "A namespace",
      "A deployment",
      "A node"
    ],
    "answer": 0,
    "explain": "A pod holds one or more containers that share a network address."
  },
  {
    "q": "A real API key was committed to a public Git repository. What should you do first?",
    "options": [
      "Revoke and replace the key immediately",
      "Delete the file and push",
      "Rename the variable",
      "Make the repository private and do nothing else"
    ],
    "answer": 0,
    "explain": "Deleting the file does not remove it from Git history, and bots scan public repositories within minutes."
  },
  {
    "q": "Which are the three pillars of observability?",
    "options": [
      "CPU, RAM and disk",
      "Dev, test and prod",
      "Metrics, logs and traces",
      "Alerts, dashboards and tickets"
    ],
    "answer": 2,
    "explain": "Metrics show trends, logs show events, and traces follow a request through services."
  },
  {
    "q": "What does 'docker run -p 8080:80 nginx' do with ports?",
    "options": [
      "Opens both ports on the firewall",
      "Maps container port 8080 to host port 80",
      "Maps host port 8080 to container port 80",
      "Runs two containers"
    ],
    "answer": 2,
    "explain": "The format is HOST:CONTAINER."
  },
  {
    "q": "What are availability zones?",
    "options": [
      "Countries",
      "Separate data centres within one region, with independent power and networking",
      "Pricing tiers",
      "Different cloud providers"
    ],
    "answer": 1,
    "explain": "Spread servers across zones to survive one data centre failing."
  },
  {
    "q": "What is a key benefit of Infrastructure as Code?",
    "options": [
      "Unlimited free cloud resources",
      "No need for any Linux knowledge",
      "Servers never fail",
      "Environments are repeatable, version-controlled and reviewed"
    ],
    "answer": 3,
    "explain": "The same code builds identical dev, test and prod environments."
  },
  {
    "q": "What is Docker Compose for?",
    "options": [
      "Compressing images",
      "Scanning images",
      "Building kernels",
      "Defining and running multi-container applications from one YAML file"
    ],
    "answer": 3,
    "explain": "docker compose up -d starts everything; docker compose down stops it."
  },
  {
    "q": "What is a cloud security group?",
    "options": [
      "A stateful virtual firewall attached to instances",
      "A team of security engineers",
      "An IAM user group",
      "An antivirus product"
    ],
    "answer": 0,
    "explain": "Allow only the needed ports, from the needed sources."
  },
  {
    "q": "In IaaS cloud computing, who patches the guest operating system?",
    "options": [
      "The cloud provider",
      "You, the customer",
      "The hardware vendor",
      "Nobody: cloud VMs never need patches"
    ],
    "answer": 1,
    "explain": "That is the shared responsibility model: the provider secures the infrastructure, you secure what you run on it."
  },
  {
    "q": "What does a Kubernetes Deployment do?",
    "options": [
      "Stores secrets",
      "Provides a stable network address",
      "Schedules cron jobs only",
      "Keeps the desired number of pod replicas running, and manages rolling updates"
    ],
    "answer": 3,
    "explain": "A ReplicaSet underneath keeps the count."
  },
  {
    "q": "How do containers differ from virtual machines?",
    "options": [
      "Containers include their own kernel",
      "Containers cannot run on Linux",
      "VMs start faster",
      "Containers share the host's kernel; VMs each run a full OS"
    ],
    "answer": 3,
    "explain": "That is why containers are smaller and start in seconds."
  },
  {
    "q": "Continuous Delivery vs. Continuous Deployment: what is the difference?",
    "options": [
      "Deployment requires no tests",
      "Delivery skips testing",
      "Delivery keeps every change ready to release with a manual approval; Deployment releases automatically",
      "They mean exactly the same"
    ],
    "answer": 2,
    "explain": "Both rely on automated build and test (CI)."
  },
  {
    "q": "What is a canary release?",
    "options": [
      "Deploying to a test server only",
      "Sending a small share of traffic to the new version first",
      "A rollback strategy",
      "Releasing without tests"
    ],
    "answer": 1,
    "explain": "If the metrics look good, gradually increase the new version's share."
  },
  {
    "q": "A pod shows CrashLoopBackOff. Which command helps most?",
    "options": [
      "kubectl logs <pod> --previous",
      "kubectl get nodes",
      "kubectl scale --replicas=0",
      "kubectl delete namespace"
    ],
    "answer": 0,
    "explain": "--previous shows the output of the container instance that crashed."
  },
  {
    "q": "What does Prometheus do?",
    "options": [
      "Draws dashboards only",
      "Deploys containers",
      "Collects logs only",
      "Scrapes and stores metrics as time series, and evaluates alert rules"
    ],
    "answer": 3,
    "explain": "Grafana is usually used for the dashboards."
  },
  {
    "q": "Where should Jenkins pipelines get passwords and keys from?",
    "options": [
      "Hard-coded in the Jenkinsfile",
      "Printed in the build log",
      "A text file in the repository",
      "The Jenkins credentials store, via withCredentials"
    ],
    "answer": 3,
    "explain": "Jenkins masks credential values in the logs."
  },
  {
    "q": "What does 'terraform plan' do?",
    "options": [
      "Applies the changes",
      "Shows what would change, without changing anything",
      "Destroys the infrastructure",
      "Downloads providers only"
    ],
    "answer": 1,
    "explain": "Read the plan every time before running apply."
  },
  {
    "q": "Which Git command stages changes for the next commit?",
    "options": [
      "git commit",
      "git add",
      "git push",
      "git stage-all"
    ],
    "answer": 1,
    "explain": "git add puts changes in the staging area, and git commit saves them to history."
  },
  {
    "q": "What is .gitignore for?",
    "options": [
      "Hiding commits from history",
      "Blocking users",
      "Ignoring merge conflicts",
      "Listing files Git should not track, such as secrets, builds and logs"
    ],
    "answer": 3,
    "explain": "It does not remove files that are already tracked. Use git rm --cached for those."
  },
  {
    "q": "Which kubectl command shows a pod's events (scheduling failures, image pull errors)?",
    "options": [
      "kubectl top pod",
      "kubectl get events --pod-only",
      "kubectl explain pod",
      "kubectl describe pod <name>"
    ],
    "answer": 3,
    "explain": "The Events section at the bottom is the first place to look."
  },
  {
    "q": "How does a Kubernetes Service find its pods?",
    "options": [
      "By pod IP addresses typed by hand",
      "Through a label selector that matches the pods' labels",
      "Through the node name",
      "Through DNS only"
    ],
    "answer": 1,
    "explain": "If the labels do not match, the Service has no endpoints."
  }
];

