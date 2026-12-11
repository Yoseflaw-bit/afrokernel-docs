---
title: "3. Writing your first playbook"
description: YAML basics, the structure of a play, and a complete web server playbook you can run.
sidebar:
  order: 3
---

## YAML in two minutes

Playbooks are written in **YAML**. Only a few rules matter:

- **Indentation with spaces** (never tabs) shows structure. Two spaces is the convention.
- `key: value` is a setting. Note the space after the colon.
- `- item` is a list entry.
- Start the file with `---`.

```yaml
---
name: Alice              # key: value
languages:               # a list
  - bash
  - python
address:                 # a nested dictionary
  city: Addis Ababa
  country: Ethiopia
```

## Anatomy of a playbook

```yaml
---
- name: Configure web servers          # a PLAY
  hosts: web                            # which inventory group
  become: true                          # run tasks as root
  tasks:
    - name: Install Apache              # a TASK
      ansible.builtin.dnf:              # the MODULE
        name: httpd                     # module arguments
        state: present
```

## A complete example: a working web server

```yaml
---
- name: Deploy a simple web server
  hosts: web
  become: true

  tasks:
    - name: Install httpd and firewalld
      ansible.builtin.dnf:
        name:
          - httpd
          - firewalld
        state: present

    - name: Create the home page
      ansible.builtin.copy:
        content: "Welcome to {{ inventory_hostname }}, managed by Ansible\n"
        dest: /var/www/html/index.html
        mode: "0644"

    - name: Start and enable httpd
      ansible.builtin.service:
        name: httpd
        state: started
        enabled: true

    - name: Start and enable firewalld
      ansible.builtin.service:
        name: firewalld
        state: started
        enabled: true

    - name: Open HTTP in the firewall
      ansible.posix.firewalld:
        service: http
        permanent: true
        immediate: true
        state: enabled
```

`ansible.posix.firewalld` comes from the `ansible.posix` collection. Install it with `ansible-galaxy collection install ansible.posix` if needed.

## Run it safely

```bash
ansible-playbook --syntax-check site.yml   # catch YAML mistakes
ansible-playbook --check --diff site.yml   # dry run: show what WOULD change
ansible-playbook site.yml                  # do it
ansible-playbook site.yml                  # run again: everything should be "ok", nothing "changed"
curl http://web1.lab.example.com
```

The final **PLAY RECAP** summarises each host:

```
web1.lab.example.com : ok=6  changed=5  unreachable=0  failed=0  skipped=0
```

On the second run you want `changed=0`. That proves your playbook is **idempotent**.

:::tip
Always give tasks a clear `name:`. The names become your log, and they make failures easy to locate.
:::

## Several plays in one playbook

```yaml
---
- name: Web tier
  hosts: web
  become: true
  tasks:
    - name: Install httpd
      ansible.builtin.dnf:
        name: httpd
        state: present

- name: Database tier
  hosts: db
  become: true
  tasks:
    - name: Install MariaDB
      ansible.builtin.dnf:
        name: mariadb-server
        state: present
```

## Try it

1. Write `site.yml` that installs httpd, deploys a home page, starts the service and opens the firewall.
2. Run it with `--check --diff` first, then for real.
3. Run it again and confirm `changed=0`.
4. Add a second play that installs `mariadb-server` on the `db` group.
