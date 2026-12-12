---
title: Apache web server
description: Install Apache httpd, host a website, configure virtual hosts, read the logs and fix common problems.
sidebar:
  order: 1
---

**Apache HTTP Server** (`httpd` on RHEL, `apache2` on Ubuntu) is one of the most widely used web servers. It listens for web requests and sends back pages.

```
Browser ──HTTP :80 / HTTPS :443──▶ Apache ──▶ files in /var/www/html
```

## Install and start

```bash
sudo dnf install httpd
sudo systemctl enable --now httpd
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --reload
curl -I http://localhost          # expect: HTTP/1.1 403 Forbidden (the default test page) or 200 OK
```

The `403` from a fresh install is normal: it is Apache's welcome page, shown when `/var/www/html` is empty.

## Where things live (RHEL)

| Path | Purpose |
|---|---|
| `/etc/httpd/conf/httpd.conf` | Main configuration |
| `/etc/httpd/conf.d/*.conf` | Your own config files (virtual hosts, apps) |
| `/var/www/html/` | Default document root (website files) |
| `/var/log/httpd/access_log` | Every request |
| `/var/log/httpd/error_log` | Errors and warnings |

## Host your first page

```bash
echo '<h1>Hello from AfroKernel</h1>' | sudo tee /var/www/html/index.html
curl http://localhost
```

## Virtual hosts: several sites on one server

Apache picks the site based on the **name in the request** (`Host:` header).

```bash
sudo mkdir -p /var/www/site1 /var/www/site2
echo '<h1>Site 1</h1>' | sudo tee /var/www/site1/index.html
echo '<h1>Site 2</h1>' | sudo tee /var/www/site2/index.html
```

```apache
# /etc/httpd/conf.d/sites.conf
<VirtualHost *:80>
    ServerName site1.lab.example.com
    DocumentRoot /var/www/site1
    ErrorLog /var/log/httpd/site1_error.log
    CustomLog /var/log/httpd/site1_access.log combined
</VirtualHost>

<VirtualHost *:80>
    ServerName site2.lab.example.com
    DocumentRoot /var/www/site2
    ErrorLog /var/log/httpd/site2_error.log
    CustomLog /var/log/httpd/site2_access.log combined
</VirtualHost>
```

```bash
sudo apachectl configtest          # must say: Syntax OK
sudo systemctl reload httpd
curl -H "Host: site1.lab.example.com" http://localhost
curl -H "Host: site2.lab.example.com" http://localhost
```

The `-H "Host: ..."` trick tests virtual hosts before DNS exists.

:::tip
Always run `apachectl configtest` before `reload`. A typo then never takes your sites down.
:::

## Content outside /var/www (SELinux)

Files in a custom location need the right SELinux type, or Apache gets `403 Forbidden` even with correct permissions:

```bash
sudo semanage fcontext -a -t httpd_sys_content_t "/srv/web(/.*)?"
sudo restorecon -Rv /srv/web
```

Apache also needs to **read** the files and **enter** every directory on the path (`r` on files, `x` on directories).

## Reverse proxy: put Apache in front of an app

Many apps (Node.js, Python) listen on a local port. Apache can forward requests to them:

```apache
# /etc/httpd/conf.d/app.conf
<VirtualHost *:80>
    ServerName app.lab.example.com
    ProxyPreserveHost On
    ProxyPass        / http://127.0.0.1:3000/
    ProxyPassReverse / http://127.0.0.1:3000/
</VirtualHost>
```

```bash
sudo setsebool -P httpd_can_network_connect on    # allow Apache to connect to the app
sudo apachectl configtest && sudo systemctl reload httpd
```

## HTTP status codes you will see

| Code | Meaning | Usual cause |
|---|---|---|
| `200` | OK | All good |
| `301` / `302` | Redirect | Moved, or HTTP → HTTPS |
| `403` | Forbidden | File permissions, SELinux label, or no index file |
| `404` | Not found | Wrong path or DocumentRoot |
| `500` | Server error | App or config error, check `error_log` |
| `502` / `503` | Bad gateway / unavailable | The proxied app is down |

## Troubleshooting checklist

```bash
systemctl status httpd
sudo apachectl configtest
sudo ss -lntp | grep httpd                 # listening on 80/443?
sudo tail -f /var/log/httpd/error_log      # watch while you reload the page
sudo ausearch -m AVC -ts recent            # SELinux denials?
sudo firewall-cmd --list-services          # http/https allowed?
```

## Hands-on lab

1. Install Apache, open the firewall, and serve a custom `index.html`.
2. Create two virtual hosts and test each with `curl -H "Host: ..."`.
3. Serve a site from `/srv/web` with the correct SELinux label.
4. Break it on purpose (remove the label with `chcon -t default_t`), read the 403 and the AVC denial, then fix it with `restorecon`.

Next: [HTTPS and TLS certificates](/services/https-tls/).
