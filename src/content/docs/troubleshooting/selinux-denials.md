---
title: Fixing SELinux denials
description: Find SELinux denials, understand them, and fix them properly instead of turning SELinux off.
sidebar:
  order: 5
---

When file permissions look correct but a service still gets "Permission denied", SELinux is often the reason.

:::danger
`setenforce 0` is a diagnostic test, not a fix. Turn enforcing back on and fix the actual label, port or boolean.
:::

## Step 1: is SELinux involved?

```bash
getenforce                                    # Enforcing / Permissive / Disabled
sudo ausearch -m AVC -ts recent               # denials in the last 10 minutes
sudo journalctl -t setroubleshoot --since "1 hour ago"
```

For plain-English explanations and suggested fixes, install the troubleshooter:

```bash
sudo dnf install setroubleshoot-server
sudo sealert -a /var/log/audit/audit.log
```

## Step 2: apply the right fix

Almost every denial is one of three things.

### Wrong file label

Files moved with `mv` keep their old label; files created elsewhere get the wrong one.

```bash
ls -Z /var/www/html/index.html               # see the current label
sudo restorecon -Rv /var/www/html            # reset to the policy default
```

If you serve content from a **custom directory**, teach the policy about it, then restore:

```bash
sudo semanage fcontext -a -t httpd_sys_content_t "/srv/site(/.*)?"
sudo restorecon -Rv /srv/site
```

### Non-standard port

```bash
sudo semanage port -l | grep http_port_t
sudo semanage port -a -t http_port_t -p tcp 8081
```

### A boolean controls the behaviour

Booleans switch optional behaviour on or off, for example letting a web server make outbound network connections (as a reverse proxy does):

```bash
getsebool -a | grep httpd
sudo setsebool -P httpd_can_network_connect on     # -P makes it persistent
```

## Step 3: verify

Repeat the action that failed, then confirm no new denials appear:

```bash
sudo ausearch -m AVC -ts recent
```
