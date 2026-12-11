---
title: Installing software
description: Package managers explained, with side-by-side dnf (RHEL, Fedora) and apt (Ubuntu, Debian) commands.
sidebar:
  order: 8
---

On Linux you rarely download installers from websites. Instead, a **package manager** installs software from trusted **repositories** (online catalogues), handles dependencies, and keeps everything updated with one command. It is like an app store for the whole system.

| Distribution family | Package format | Tool |
|---|---|---|
| RHEL, Fedora, Rocky, AlmaLinux | `.rpm` | `dnf` |
| Ubuntu, Debian, Mint | `.deb` | `apt` |

## Side by side

| Task | RHEL / Fedora | Ubuntu / Debian |
|---|---|---|
| Refresh the catalogue | (automatic) | `sudo apt update` |
| Search | `dnf search nginx` | `apt search nginx` |
| Details | `dnf info nginx` | `apt show nginx` |
| Install | `sudo dnf install nginx` | `sudo apt install nginx` |
| Remove | `sudo dnf remove nginx` | `sudo apt remove nginx` |
| Update everything | `sudo dnf upgrade` | `sudo apt update && sudo apt upgrade` |
| List installed | `dnf list installed` | `apt list --installed` |
| Which package has this file? | `dnf provides /usr/bin/dig` | `dpkg -S /usr/bin/dig` |

## Where repositories are configured

- **RHEL / Fedora:** `.repo` files in `/etc/yum.repos.d/`. See `dnf repolist`.
- **Ubuntu / Debian:** files in `/etc/apt/sources.list.d/`.

:::caution
Only add repositories you trust. A repository can install **any** software on your system as root.
:::

## Universal app formats

Some desktop apps are packaged to run on **any** distribution:

- **Flatpak**: `flatpak install flathub org.gnome.Calculator`
- **Snap** (mainly Ubuntu): `sudo snap install <app>`

## Try it

1. Search for `htop`, read its details, install it, run it, and remove it.
2. Find which package provides the `dig` command, and install it.
3. Run a full system update.

More detail: [Managing software (RHCSA)](/rhcsa/managing-software/).
