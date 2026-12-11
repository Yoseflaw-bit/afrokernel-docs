---
title: "2. Inventory and ad hoc commands"
description: Organise hosts into groups, then run one-off commands across them with ad hoc Ansible.
sidebar:
  order: 2
---

## A static inventory (INI format)

```ini
# ~/ansible-lab/inventory
[web]
web1.lab.example.com
web2.lab.example.com

[db]
db1.lab.example.com ansible_host=192.168.50.21

[dev]
servera.lab.example.com

[prod:children]
web
db
```

- `[web]` is a **group**. A host can be in several groups.
- `[prod:children]` is a group **made of groups**.
- `ansible_host=` sets the real address when the name does not resolve.
- Two groups always exist: `all` (every host) and `ungrouped`.

Ranges save typing:

```ini
[web]
web[01:10].lab.example.com
```

The same inventory in YAML format:

```yaml
all:
  children:
    web:
      hosts:
        web1.lab.example.com:
        web2.lab.example.com:
    db:
      hosts:
        db1.lab.example.com:
          ansible_host: 192.168.50.21
```

## Check the inventory

```bash
ansible all --list-hosts
ansible web --list-hosts
ansible-inventory --graph
ansible-inventory --host db1.lab.example.com
```

## Ad hoc commands

Ad hoc commands run **one module** against some hosts. They are perfect for quick checks and one-off fixes.

```
ansible <hosts> -m <module> -a "<arguments>"
```

```bash
ansible all -m ansible.builtin.ping                         # can Ansible reach and use each host?
ansible web -m ansible.builtin.command -a "uptime"
ansible web -m ansible.builtin.dnf -a "name=httpd state=present"
ansible web -m ansible.builtin.service -a "name=httpd state=started enabled=yes"
ansible all -m ansible.builtin.copy -a "content='Managed by Ansible\n' dest=/etc/motd"
ansible db -m ansible.builtin.setup -a "filter=ansible_distribution*"
```

`ping` is not ICMP ping. It checks SSH, Python and the login, and replies `pong`.

| Status colour | Meaning |
|---|---|
| Green `SUCCESS` / `ok` | Already correct, nothing changed |
| Yellow `CHANGED` | Ansible changed something |
| Red `FAILED` / `UNREACHABLE` | Something went wrong |

:::caution
Prefer a real module over `command` or `shell`. `-m dnf -a "name=httpd"` is idempotent and reports changes correctly; `-a "dnf install -y httpd"` with `command` always reports CHANGED and cannot tell if work was needed.
:::

## Find modules and their options

```bash
ansible-doc -l | grep -i firewall        # list modules
ansible-doc ansible.builtin.dnf          # full documentation
ansible-doc -s ansible.builtin.user      # short snippet you can copy into a playbook
```

The **EXAMPLES** section at the bottom of `ansible-doc` output is gold. It works offline, too.

## Try it

1. Create an inventory with groups `web`, `db` and a parent group `prod`.
2. Ping every host.
3. With one ad hoc command, make sure `chrony` is installed on all hosts.
4. Find the module for managing firewalld rules with `ansible-doc -l`.
