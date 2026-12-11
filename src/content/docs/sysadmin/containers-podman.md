---
title: Running containers with Podman
description: Run, manage and persist containers with Podman, including rootless containers that start at boot.
sidebar:
  order: 4
---

A **container** packages an application with everything it needs (libraries, settings) so it runs the same everywhere. Think of a shipping container: whatever is inside, the crane handles it the same way.

**Podman** is the container tool on RHEL and Fedora. Its commands match Docker's, but it needs **no background daemon** and can run containers as a **normal user** (rootless), which is safer.

```bash
sudo dnf install container-tools    # RHEL; on Fedora/Ubuntu: install "podman"
podman --version
```

## Images vs containers

- An **image** is the read-only template, like a recipe.
- A **container** is a running copy of an image, like the meal.

```bash
podman search nginx
podman pull docker.io/library/nginx:alpine
podman images
```

:::tip
Always use the **full image name** (`docker.io/library/nginx`, `registry.access.redhat.com/ubi9/ubi`). It removes any doubt about which registry the image comes from.
:::

## Run a container

```bash
podman run -d --name web -p 8080:80 docker.io/library/nginx:alpine
curl http://localhost:8080
```

| Option | Meaning |
|---|---|
| `-d` | Detached: run in the background |
| `--name web` | A name you choose, instead of a random one |
| `-p 8080:80` | Host port 8080 → container port 80 |

## Manage containers

```bash
podman ps                 # running containers
podman ps -a              # including stopped ones
podman logs web           # its output
podman exec -it web sh    # open a shell inside it (exit to leave)
podman stop web
podman start web
podman rm -f web          # delete it
podman rmi nginx:alpine   # delete the image
```

## Keep data with volumes

A container's own files disappear when it is deleted. Mount a folder from the host to keep data:

```bash
mkdir -p ~/site
echo "<h1>Hello from AfroKernel</h1>" > ~/site/index.html
podman run -d --name web -p 8080:80 \
  -v ~/site:/usr/share/nginx/html:Z \
  docker.io/library/nginx:alpine
curl http://localhost:8080
```

The `:Z` at the end sets the correct **SELinux** label so the container may read the folder. Without it you will see "Permission denied" on RHEL.

## Environment variables

Many images are configured with variables:

```bash
podman run -d --name db \
  -e MARIADB_ROOT_PASSWORD=ChangeMe123 \
  -v ~/dbdata:/var/lib/mysql:Z \
  docker.io/library/mariadb:latest
```

## Start a rootless container at boot (Quadlet)

Quadlet lets you describe a container in a small file, and systemd manages it like any other service. It needs Podman 4.4 or newer (RHEL 9.2+, RHEL 10, current Fedora).

```bash
mkdir -p ~/.config/containers/systemd
```

```ini
# ~/.config/containers/systemd/web.container
[Unit]
Description=AfroKernel demo web server

[Container]
Image=docker.io/library/nginx:alpine
PublishPort=8080:80
Volume=%h/site:/usr/share/nginx/html:Z

[Install]
WantedBy=default.target
```

```bash
podman rm -f web                       # remove the manual one first
systemctl --user daemon-reload         # Quadlet generates web.service
systemctl --user start web.service
systemctl --user status web.service
loginctl enable-linger $USER           # keep user services running after logout and at boot
```

`%h` means your home folder.

## Try it

1. Run nginx on port 8080 and view it with `curl`.
2. Serve your own `index.html` from a host folder using a volume.
3. Turn it into a Quadlet service that survives a reboot.
