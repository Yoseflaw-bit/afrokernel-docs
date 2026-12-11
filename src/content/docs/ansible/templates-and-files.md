---
title: "6. Templates and managing files"
description: Deploy files with copy, edit them safely with lineinfile and blockinfile, and generate configs with Jinja2 templates.
sidebar:
  order: 6
---

## Pick the right file module

| Goal | Module |
|---|---|
| Create a directory, set owner/mode, make a link | `ansible.builtin.file` |
| Copy a static file, or write fixed content | `ansible.builtin.copy` |
| Generate a file that differs per host | `ansible.builtin.template` |
| Make sure **one line** is present or changed | `ansible.builtin.lineinfile` |
| Manage a **block** of lines | `ansible.builtin.blockinfile` |
| Download a file from managed hosts to the control node | `ansible.builtin.fetch` |
| Check if a file exists | `ansible.builtin.stat` |

## file and copy

```yaml
- name: Create a directory
  ansible.builtin.file:
    path: /srv/app
    state: directory
    owner: apache
    group: apache
    mode: "0755"

- name: Copy a file from the project
  ansible.builtin.copy:
    src: files/app.conf
    dest: /etc/app.conf
    mode: "0644"
    backup: true          # keep the previous version with a timestamp

- name: Remove a file
  ansible.builtin.file:
    path: /tmp/old.log
    state: absent
```

:::tip
Quote modes: `mode: "0644"`. Unquoted, YAML may read `0644` as an octal number and set the wrong permissions.
:::

## lineinfile and blockinfile

```yaml
- name: Disable root login over SSH
  ansible.builtin.lineinfile:
    path: /etc/ssh/sshd_config.d/01-hardening.conf
    regexp: '^PermitRootLogin'
    line: 'PermitRootLogin no'
    create: true
    mode: "0600"
  notify: Restart sshd

- name: Add hosts entries
  ansible.builtin.blockinfile:
    path: /etc/hosts
    block: |
      192.168.50.10 web1.lab.example.com web1
      192.168.50.21 db1.lab.example.com db1
```

`blockinfile` wraps the lines in `# BEGIN ANSIBLE MANAGED BLOCK` markers, so it can find and update them later.

## Jinja2 templates

A template is a normal file with **placeholders**. Put templates in `templates/` and end them with `.j2`.

```jinja
{# templates/motd.j2 #}
{{ ansible_managed }}

Welcome to {{ inventory_hostname }}
OS:      {{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }}
IP:      {{ ansible_facts['default_ipv4']['address'] }}
Admins:  {{ admins | join(', ') }}
{% if inventory_hostname in groups['prod'] %}
*** PRODUCTION SYSTEM: changes are audited ***
{% endif %}
```

```yaml
- name: Deploy the message of the day
  hosts: all
  become: true
  vars:
    admins: [yosef, kiya]
  tasks:
    - name: Render motd
      ansible.builtin.template:
        src: templates/motd.j2
        dest: /etc/motd
        mode: "0644"
```

Jinja2 cheat sheet:

| Syntax | Meaning |
|---|---|
| `{{ var }}` | Insert a value |
| `{% if %} … {% endif %}` | Condition |
| `{% for x in list %} … {% endfor %}` | Loop |
| `{# comment #}` | Comment (not in output) |
| `{{ list \| join(', ') }}` | Filter: join a list |
| `{{ name \| default('none') }}` | Filter: fallback value |
| `{{ ansible_managed }}` | "This file is managed by Ansible" warning line |

A loop in a template, generating `/etc/hosts` from the inventory:

```jinja
{# templates/hosts.j2 #}
127.0.0.1 localhost
{% for host in groups['all'] %}
{{ hostvars[host]['ansible_facts']['default_ipv4']['address'] }} {{ host }}
{% endfor %}
```

## Try it

1. Create `/srv/reports` owned by `root:wheel` with mode `2770`.
2. Use `lineinfile` to set `PasswordAuthentication no` for SSH, with a handler that restarts `sshd`.
3. Write a `motd.j2` template that shows the hostname, OS and IP, and deploy it to all hosts.
