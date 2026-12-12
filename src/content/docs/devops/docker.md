---
title: Containers with Docker
description: Containers vs. VMs, installing Docker on RHEL, images, containers, Dockerfiles, networking, volumes, Docker Compose and container security.
sidebar:
  order: 4
---

## Containers vs. virtual machines

```
 Virtual machines                      Containers
┌───────┐┌───────┐                    ┌──────┐┌──────┐┌──────┐
│ App A ││ App B │                    │App A ││App B ││App C │
│Guest OS││Guest OS│                   └──────┘└──────┘└──────┘
└───────┘└───────┘                    ┌─────────────────────┐
┌─────────────────┐                   │  Container engine   │
│   Hypervisor    │                   ├─────────────────────┤
├─────────────────┤                   │  Host OS (one kernel)│
│    Hardware     │                   │      Hardware       │
└─────────────────┘                   └─────────────────────┘
```

| | Virtual machine | Container |
|---|---|---|
| Includes | A whole operating system | Only the app and its libraries |
| Starts in | Minutes | Seconds |
| Size | Gigabytes | Megabytes |
| Isolation | Strong (separate kernels) | Good (shared kernel) |

## Docker or Podman?

On RHEL, **Podman** is Red Hat's supported container tool: daemonless and rootless by default (see [Running containers with Podman](/sysadmin/containers-podman/)). **Docker** is the most widely used engine in the industry. The commands are almost identical: `podman run` = `docker run`. This guide uses Docker.

## Install Docker Engine on RHEL

```bash
sudo dnf remove -y podman-docker 2>/dev/null     # avoid the docker-to-podman shim conflicting
sudo dnf install -y dnf-plugins-core
sudo dnf config-manager --add-repo https://download.docker.com/linux/rhel/docker-ce.repo
sudo dnf install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo docker run --rm hello-world
```

Check the [official Docker installation page for RHEL](https://docs.docker.com/engine/install/rhel/) for the currently supported RHEL versions.

To run `docker` without `sudo`, add your user to the `docker` group (`sudo usermod -aG docker $USER`, then log in again).

:::caution
Membership in the `docker` group is effectively **root access** to the host. Only add trusted administrators.
:::

## Images and containers

```bash
docker pull nginx:stable                       # download an image from Docker Hub
docker images                                  # local images
docker run -d --name web -p 8080:80 nginx:stable
docker ps                                      # running containers (-a: include stopped)
docker logs -f web                             # follow its output
docker exec -it web sh                         # a shell inside the container
docker inspect web | less                      # every detail, as JSON
docker stop web && docker start web
docker rm -f web                               # remove it
```

`-p 8080:80` maps **host port 8080** to **container port 80**.

## Build your own image with a Dockerfile

```dockerfile
# Dockerfile
FROM nginx:stable-alpine
COPY site/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s CMD wget -qO- http://localhost/ || exit 1
```

```bash
mkdir site && echo '<h1>Built with Docker</h1>' > site/index.html
docker build -t mysite:1.0 .
docker run -d --name mysite -p 8080:80 mysite:1.0
curl http://localhost:8080
```

### Image layers

Each Dockerfile instruction creates a **layer**, and unchanged layers are cached. Put things that change **least** (base image, dependencies) first, and your code **last**, for fast rebuilds:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev          # cached until package*.json changes
COPY . .                       # your code changes often: keep it late
USER node                      # do not run as root
CMD ["node", "server.js"]
```

Add a `.dockerignore` file (with entries like `node_modules`, `.git` and `.env`) so these are never copied into the image.

## Volumes: keep data

```bash
docker volume create dbdata
docker run -d --name db -e MARIADB_ROOT_PASSWORD=ChangeMe \
  -v dbdata:/var/lib/mysql mariadb:lts
docker volume ls
```

Bind-mount a host folder instead with `-v /srv/site:/usr/share/nginx/html:ro`. On SELinux systems add `:Z` (or `:z` for shared content) so the container may read it.

## Networking

```bash
docker network create appnet
docker run -d --name db  --network appnet -e MARIADB_ROOT_PASSWORD=ChangeMe mariadb:lts
docker run -d --name app --network appnet -p 8080:80 myapp:1.0
# inside "app", the database is reachable simply as hostname "db"
```

Containers on the same user-defined network find each other **by name**.

## Docker Compose: multi-container apps

```yaml
# compose.yaml
services:
  db:
    image: mariadb:lts
    environment:
      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}
      MARIADB_DATABASE: wordpress
    volumes:
      - dbdata:/var/lib/mysql
    restart: unless-stopped

  wordpress:
    image: wordpress:latest
    depends_on:
      - db
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_USER: root
      WORDPRESS_DB_PASSWORD: ${DB_ROOT_PASSWORD}
      WORDPRESS_DB_NAME: wordpress
    restart: unless-stopped

volumes:
  dbdata:
```

```bash
echo "DB_ROOT_PASSWORD=ChangeMe-$(openssl rand -hex 8)" > .env   # keep .env out of Git
docker compose up -d
docker compose ps
docker compose logs -f wordpress
docker compose down          # stop and remove containers (volumes are kept)
```

## Container security

- Use **small, trusted base images** (official or verified publishers), and pin versions (`nginx:1.27`, not `latest`) for repeatable builds.
- Run as a **non-root user** (`USER` in the Dockerfile).
- **Never bake secrets** into images. Pass them at run time (environment variables, files or secrets).
- **Scan images** for known vulnerabilities, for example `docker run --rm aquasec/trivy image mysite:1.0`. See [DevSecOps](/devops/devsecops/).
- Publish only the ports you need, and only to `127.0.0.1` if a reverse proxy sits in front: `-p 127.0.0.1:8080:80`.

## Troubleshooting

| Symptom | Check |
|---|---|
| Container exits immediately | `docker logs <name>`: the main process ended or crashed |
| Port not reachable | `docker ps` (port mapping), the host firewall, whether the app listens on `0.0.0.0` inside the container |
| `permission denied` on a bind mount | SELinux: add `:Z`; or file ownership/UID inside the container |
| Disk filling up | `docker system df`, then `docker system prune` (removes unused data, so read the prompt) |

## Hands-on lab

1. Install Docker and run `hello-world`.
2. Run nginx with a port mapping and view it with `curl`.
3. Write a Dockerfile for a small static site, build it, and run it.
4. Give a database persistent storage with a named volume, and prove the data survives `docker rm`.
5. Deploy WordPress and MariaDB together with Docker Compose.
