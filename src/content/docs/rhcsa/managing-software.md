---
title: "2. Managing software"
description: "RHCSA: configure RPM repositories, install and remove packages with dnf and rpm, and manage Flatpak remotes and apps."
sidebar:
  order: 3
---

## Configure an RPM repository

Repositories are defined in `.repo` files under `/etc/yum.repos.d/`.

```ini
# /etc/yum.repos.d/lab.repo
[lab-baseos]
name=Lab BaseOS
baseurl=http://repo.lab.example.com/rhel10/BaseOS
enabled=1
gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-redhat-release

[lab-appstream]
name=Lab AppStream
baseurl=http://repo.lab.example.com/rhel10/AppStream
enabled=1
gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-redhat-release
```

Or let dnf write the file for you:

```bash
sudo dnf config-manager --add-repo http://repo.lab.example.com/rhel10/BaseOS
```

That file has no `gpgkey` line. Edit it afterwards to set `gpgcheck` and `gpgkey` exactly as the task asks.

Check that it works:

```bash
dnf repolist            # enabled repositories
dnf repolist all        # including disabled ones
sudo dnf clean all      # clear cached metadata after changing repos
```

:::tip
The `[id]` in brackets must be unique and have no spaces. A typo in `baseurl` is the most common reason a repo "does not work". Open the URL with `curl` to test it.
:::

## Install, remove and query packages with dnf

```bash
dnf search httpd                  # search names and summaries
dnf info httpd                    # details about a package
dnf provides /usr/sbin/semanage   # which package provides this file?
sudo dnf install httpd            # install (with dependencies)
sudo dnf remove httpd             # remove
sudo dnf update                   # update everything
dnf list installed | grep httpd
dnf group list                    # package groups
sudo dnf group install "Development Tools"
sudo dnf install ./local-package.rpm   # install a local .rpm file, resolving dependencies
```

## Query with rpm

`rpm` works on installed packages and local files, but does **not** resolve dependencies. Use it for questions, and dnf for installing.

```bash
rpm -qa | grep openssh        # all installed packages
rpm -qi openssh-server        # package information
rpm -ql openssh-server        # files installed by a package
rpm -qc openssh-server        # only its config files
rpm -qf /etc/ssh/sshd_config  # which package owns this file?
rpm -qpl package.rpm          # list files inside a not-yet-installed .rpm
```

## Flatpak

Flatpak installs desktop applications from **remotes**, separately from RPM packages.

```bash
flatpak remotes                                   # configured remotes
sudo flatpak remote-add --if-not-exists flathub \
  https://dl.flathub.org/repo/flathub.flatpakrepo # add a remote from a .flatpakrepo file
flatpak remote-ls flathub | head                  # browse what it offers
flatpak search calculator
sudo flatpak install flathub org.gnome.Calculator
flatpak list                                      # installed apps and runtimes
flatpak run org.gnome.Calculator
sudo flatpak uninstall org.gnome.Calculator
sudo flatpak remote-delete flathub
```

| Option | Scope |
|---|---|
| `--system` (default with sudo) | For all users, stored under `/var/lib/flatpak` |
| `--user` | For the current user only, stored under `~/.local/share/flatpak` |

:::note
In an exam or company network, you will be given the remote's `.flatpakrepo` URL or file. The commands are the same; only the address changes.
:::

## Practice tasks

1. Configure a repository named `local-baseos` pointing at a URL your lab provides, with GPG checking enabled.
2. Install the package that provides the `semanage` command, finding its name with `dnf provides`.
3. Find which package owns `/etc/chrony.conf` and list all its config files.
4. Add a Flatpak remote from a `.flatpakrepo` URL, install one application **for your user only**, then uninstall it.
