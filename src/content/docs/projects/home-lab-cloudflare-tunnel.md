---
title: Host a website from your home lab with Cloudflare Tunnel
description: Publish an app running on a RHEL VM to the internet without opening any inbound ports.
sidebar:
  order: 1
---

This is how **afrokernel.com** itself is hosted: a RHEL 10 VM in a home lab, published through Cloudflare Tunnel.

## Architecture

~~~
Visitor → Cloudflare (DNS, HTTPS, protection)
        → Cloudflare Tunnel (outbound connection from the server)
        → cloudflared on RHEL
        → app on 127.0.0.1:3000
~~~

The server **connects out** to Cloudflare, so no inbound ports are opened on the server or router.

## Steps

1. Run your app as a systemd service, listening only on `127.0.0.1`.
2. Add your domain to Cloudflare and switch your registrar's nameservers to Cloudflare's.
3. Remove any old A records that point at your previous host.
4. In Cloudflare, create a tunnel and install `cloudflared` as a service on the server.
5. Add a published route: `yourdomain.com` → `http://127.0.0.1:3000`.
6. Add a redirect rule: `www` → root domain (301).

## Verify

~~~bash
curl -I http://127.0.0.1:3000        # app works locally
systemctl is-active cloudflared       # tunnel is running
dig @1.1.1.1 yourdomain.com +short    # public DNS resolves
curl -I https://yourdomain.com        # expect HTTP/2 200, server: cloudflare
~~~

:::caution
Treat the tunnel token like a password. Never commit it to git or show it in screenshots.
:::
