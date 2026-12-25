---
title: Linux vs Windows commands
description: The same everyday admin tasks side by side in the Linux shell, Windows PowerShell and the old Windows Command Prompt, plus the big differences between the two systems.
sidebar:
  order: 2
---

Many admins work with both Linux and Windows. This page puts the same tasks side by side, so you can move between them quickly.

- **Linux:** commands for the Bash shell on RHEL, Rocky or similar.
- **PowerShell:** the modern Windows shell, and the one to learn. Several Linux names such as `ls`, `cd`, `pwd`, `cat` and `ps` also work in PowerShell, as aliases for the PowerShell commands.
- **CMD:** the old Command Prompt, still common in older guides and scripts.

Words in `<angle brackets>` are placeholders. A dash (—) means there is no simple equivalent.

## The big differences

| Topic | Linux | Windows |
| --- | --- | --- |
| Most powerful account | `root` (use `sudo`) | Administrator (run the shell "as administrator") |
| Paths | `/etc/ssh/sshd_config`, forward slashes, one tree starting at `/` | `C:\Windows\System32`, backslashes, a letter per drive |
| Upper and lower case | Matters: `File.txt` and `file.txt` are different files | Usually doesn't matter |
| Settings | Text files, mostly in `/etc` | The Registry, Group Policy, and some files |
| Services | systemd (`systemctl`) | Services (`Get-Service`, `services.msc`) |
| Logs | journald (`journalctl`) and `/var/log` | Event Viewer (`Get-WinEvent`, `eventvwr.msc`) |
| Packages | dnf, rpm | winget, Microsoft Store, installers |
| Pipes pass | Text | Objects (with properties you can sort and filter) |
| Line endings in text files | LF | CRLF (can break Linux scripts copied from Windows) |
| Remote admin | SSH | PowerShell Remoting, RDP, and SSH (built in since Windows 10) |
| Scheduling | cron, systemd timers | Task Scheduler |
| Firewall | firewalld | Windows Defender Firewall |

## Getting help

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Help for a command | `man ls` · `ls --help` | `Get-Help Get-ChildItem -Examples` | `dir /?` |
| Find a command | `apropos network` | `Get-Command *network*` | `help` |
| Where is this program? | `which python3` | `Get-Command python` | `where python` |
| Command history | `history` | `Get-History` | `doskey /history` |
| Clear the screen | `clear` | `Clear-Host` (or `cls`) | `cls` |

## Files and folders

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Where am I? | `pwd` | `Get-Location` | `cd` |
| List files | `ls -la` | `Get-ChildItem -Force` | `dir /a` |
| Change folder | `cd /etc` | `Set-Location C:\Windows` | `cd C:\Windows` |
| Make a folder | `mkdir -p a/b/c` | `New-Item -ItemType Directory a\b\c` | `mkdir a\b\c` |
| Create an empty file | `touch notes.txt` | `New-Item notes.txt` | `type nul > notes.txt` |
| Copy a file | `cp a.txt b.txt` | `Copy-Item a.txt b.txt` | `copy a.txt b.txt` |
| Copy a folder | `cp -a src/ dst/` | `Copy-Item src dst -Recurse` | `robocopy src dst /E` |
| Move or rename | `mv old new` | `Move-Item old new` · `Rename-Item old new` | `move old new` · `ren old new` |
| Delete a file | `rm file` | `Remove-Item file` | `del file` |
| Delete a folder and contents | `rm -r folder` | `Remove-Item folder -Recurse` | `rmdir /s folder` |
| Create a link | `ln -s target link` | `New-Item -ItemType SymbolicLink -Path link -Target target` | `mklink link target` |

## Reading and searching text

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Show a file | `cat file` | `Get-Content file` | `type file` |
| Page through a file | `less file` | `Get-Content file \| more` | `more file` |
| First 10 lines | `head -n 10 file` | `Get-Content file -TotalCount 10` | — |
| Last 10 lines | `tail -n 10 file` | `Get-Content file -Tail 10` | — |
| Follow a log | `tail -f file` | `Get-Content file -Wait -Tail 10` | — |
| Search inside a file | `grep "error" file` | `Select-String "error" file` | `findstr "error" file` |
| Search all files in a folder tree | `grep -rn "error" /var/log` | `Get-ChildItem -Recurse \| Select-String "error"` | `findstr /s "error" *.*` |
| Filter command output | `ps aux \| grep nginx` | `Get-Process \| Where-Object Name -like "*nginx*"` | `tasklist \| findstr nginx` |
| Count lines | `wc -l file` | `(Get-Content file).Count` | `find /c /v "" file` |
| Compare two files | `diff a b` | `Compare-Object (Get-Content a) (Get-Content b)` | `fc a b` |
| Sort, without duplicates | `sort file \| uniq` | `Get-Content file \| Sort-Object -Unique` | `sort file` |
| Find files by name | `find / -name "*.log"` | `Get-ChildItem C:\ -Recurse -Filter *.log -ErrorAction SilentlyContinue` | `dir C:\*.log /s` |
| Edit a file | `nano file` · `vim file` | `notepad file` | `notepad file` |

## Permissions and users

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Who am I? | `whoami` · `id` | `whoami /all` | `whoami` |
| Show permissions | `ls -l file` · `getfacl file` | `Get-Acl file \| Format-List` | `icacls file` |
| Give a user read access | `setfacl -m u:alex:r file` | `icacls file /grant alex:R` | `icacls file /grant alex:R` |
| Change owner | `sudo chown alex file` | `icacls file /setowner alex` | `icacls file /setowner alex` |
| List local users | `cat /etc/passwd` · `getent passwd` | `Get-LocalUser` | `net user` |
| Create a user | `sudo useradd -m alex` then `sudo passwd alex` | `New-LocalUser alex -Password (Read-Host -AsSecureString)` | `net user alex * /add` |
| Add a user to the admin group | `sudo usermod -aG wheel alex` | `Add-LocalGroupMember -Group Administrators -Member alex` | `net localgroup Administrators alex /add` |
| Run as administrator | `sudo <command>` | Start PowerShell with "Run as administrator" | Start CMD with "Run as administrator" |

## Processes and services

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| List processes | `ps aux` | `Get-Process` | `tasklist` |
| Top CPU users | `top` | `Get-Process \| Sort-Object CPU -Descending \| Select-Object -First 10` | — |
| Stop a process by ID | `kill <pid>` | `Stop-Process -Id <pid>` | `taskkill /PID <pid>` |
| Stop a process by name | `pkill nginx` | `Stop-Process -Name notepad` | `taskkill /IM notepad.exe` |
| List services | `systemctl list-units --type=service` | `Get-Service` | `sc query` |
| Service status | `systemctl status sshd` | `Get-Service sshd` | `sc query sshd` |
| Start or stop a service | `sudo systemctl start sshd` | `Start-Service sshd` · `Stop-Service sshd` | `net start sshd` · `net stop sshd` |
| Restart a service | `sudo systemctl restart sshd` | `Restart-Service sshd` | — |
| Start at boot | `sudo systemctl enable sshd` | `Set-Service sshd -StartupType Automatic` | `sc config sshd start= auto` |

## Logs

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Recent system log entries | `journalctl -n 50` | `Get-WinEvent -LogName System -MaxEvents 50` | `wevtutil qe System /c:50 /f:text /rd:true` |
| Errors only | `journalctl -p err -b` | `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2} -MaxEvents 20` | — |
| Logs for one service | `journalctl -u sshd` | `Get-WinEvent -LogName "OpenSSH/Operational"` | — |
| Login attempts | `sudo journalctl -u sshd` · `/var/log/secure` | `Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625}` (failed logins) | — |
| Graphical log viewer | — | `eventvwr.msc` | `eventvwr` |

## Networking

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| IP addresses | `ip -br a` | `Get-NetIPAddress` | `ipconfig` |
| Full network details | `nmcli dev show` | `Get-NetIPConfiguration` | `ipconfig /all` |
| Routes | `ip route` | `Get-NetRoute` | `route print` |
| Ping | `ping -c 4 8.8.8.8` | `Test-Connection 8.8.8.8 -Count 4` | `ping 8.8.8.8` |
| Is a port open on a server? | `nc -zv host 443` | `Test-NetConnection host -Port 443` | — |
| Path to a host | `tracepath host` | `Test-NetConnection host -TraceRoute` | `tracert host` |
| DNS lookup | `dig afrokernel.com` | `Resolve-DnsName afrokernel.com` | `nslookup afrokernel.com` |
| Clear the DNS cache | `sudo resolvectl flush-caches` (if systemd-resolved is used) | `Clear-DnsClientCache` | `ipconfig /flushdns` |
| Listening ports | `sudo ss -lntp` | `Get-NetTCPConnection -State Listen` | `netstat -ano` |
| Fetch a web page | `curl -I https://afrokernel.com` | `Invoke-WebRequest https://afrokernel.com -Method Head` | `curl.exe -I https://afrokernel.com` |
| Hostname | `hostnamectl` | `$env:COMPUTERNAME` | `hostname` |
| SSH to a server | `ssh user@host` | `ssh user@host` | `ssh user@host` |
| Copy a file over SSH | `scp file user@host:/tmp/` | `scp file user@host:/tmp/` | `scp file user@host:/tmp/` |

## Firewall

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Show rules | `sudo firewall-cmd --list-all` | `Get-NetFirewallRule -Enabled True` | `netsh advfirewall firewall show rule name=all` |
| Allow a port | `sudo firewall-cmd --permanent --add-port=8080/tcp` then `--reload` | `New-NetFirewallRule -DisplayName "Web 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow` | `netsh advfirewall firewall add rule name="Web 8080" dir=in action=allow protocol=TCP localport=8080` |

## Disks and system information

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Free disk space | `df -h` | `Get-PSDrive -PSProvider FileSystem` | `wmic logicaldisk get name,freespace,size` (old) |
| Disks and partitions | `lsblk` | `Get-Disk` · `Get-Partition` | `diskpart` then `list disk` |
| Folder size | `du -sh folder` | `(Get-ChildItem folder -Recurse \| Measure-Object Length -Sum).Sum / 1MB` | — |
| Memory | `free -h` | `Get-CimInstance Win32_OperatingSystem \| Select-Object TotalVisibleMemorySize, FreePhysicalMemory` | `systeminfo` |
| OS version | `cat /etc/os-release` | `Get-ComputerInfo -Property OsName, OsVersion` | `ver` · `systeminfo` |
| Uptime | `uptime` | `(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime` | `systeminfo \| find "Boot Time"` |
| Environment variables | `env` · `echo $PATH` | `Get-ChildItem Env:` · `$env:PATH` | `set` · `echo %PATH%` |
| Reboot | `sudo systemctl reboot` | `Restart-Computer` | `shutdown /r /t 0` |
| Shut down | `sudo systemctl poweroff` | `Stop-Computer` | `shutdown /s /t 0` |

## Packages and updates

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Search for software | `dnf search firefox` | `winget search firefox` | `winget search firefox` |
| Install | `sudo dnf install firefox` | `winget install Mozilla.Firefox` | `winget install Mozilla.Firefox` |
| Update everything | `sudo dnf upgrade` | `winget upgrade --all` | `winget upgrade --all` |
| List installed software | `rpm -qa` | `winget list` | `winget list` |
| Remove | `sudo dnf remove firefox` | `winget uninstall Mozilla.Firefox` | `winget uninstall Mozilla.Firefox` |

## Archives and scheduling

| Task | Linux | PowerShell | CMD |
| --- | --- | --- | --- |
| Make a zip | `zip -r site.zip site/` | `Compress-Archive site site.zip` | `tar -a -cf site.zip site` |
| Extract a zip | `unzip site.zip` | `Expand-Archive site.zip -DestinationPath out` | `tar -xf site.zip` |
| tar archives | `tar czf a.tar.gz dir` | `tar czf a.tar.gz dir` (tar is built into Windows 10 and later) | same |
| List scheduled jobs | `crontab -l` · `systemctl list-timers` | `Get-ScheduledTask` | `schtasks /query` |
| Schedule a daily job | `crontab -e`, add `30 2 * * * /root/backup.sh` | `Register-ScheduledTask` with `New-ScheduledTaskTrigger -Daily -At 2:30am` | `schtasks /create /tn Backup /tr C:\backup.bat /sc daily /st 02:30` |

## Tips when switching

- **In PowerShell, think objects, not text.** `Get-Process | Sort-Object CPU -Descending` sorts by a property; there's no need to cut columns out of text like on Linux.
- **Aliases can mislead.** In Windows PowerShell 5.1, `curl` and `wget` are aliases for `Invoke-WebRequest`, which takes different options. Type `curl.exe` to get the real curl.
- **Fix Windows line endings** in a script copied to Linux with `sed -i 's/\r$//' script.sh` (or `dos2unix script.sh` if installed).
- **Quote paths with spaces** on both systems: `cd "C:\Program Files"` and `cd "/mnt/My Files"`.
- **Use the same habits on both:** run with the least privilege, back up before changing, and test commands on a lab machine first.
