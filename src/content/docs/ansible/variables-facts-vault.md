---
title: "4. Variables, facts and Ansible Vault"
description: Make playbooks reusable with variables, react to each host with facts, and protect secrets with Vault.
sidebar:
  order: 4
---

## Variables

Define a value once and use it everywhere with `{{ variable }}`:

```yaml
---
- name: Web server with variables
  hosts: web
  become: true
  vars:
    web_package: httpd
    web_service: httpd
    site_owner: AfroKernel

  tasks:
    - name: Install the web server
      ansible.builtin.dnf:
        name: "{{ web_package }}"
        state: present

    - name: Home page
      ansible.builtin.copy:
        content: "Site run by {{ site_owner }}\n"
        dest: /var/www/html/index.html
```

:::caution
When a value **starts** with `{{`, quote it: `name: "{{ web_package }}"`. Without quotes, YAML misreads it and the playbook fails to load.
:::

## Where variables can live

| Location | Applies to |
|---|---|
| `vars:` in the play | That play |
| `vars_files:` in the play | That play, loaded from a file |
| `group_vars/web.yml` | Every host in group `web` |
| `group_vars/all.yml` | Every host |
| `host_vars/web1.lab.example.com.yml` | One host |
| `-e "key=value"` on the command line | Everything, and wins over all others |

`group_vars/` and `host_vars/` sit next to your inventory or playbook and are loaded automatically.

```
ansible-lab/
├── ansible.cfg
├── inventory
├── group_vars/
│   ├── all.yml
│   └── web.yml
├── host_vars/
│   └── db1.lab.example.com.yml
└── site.yml
```

Precedence in one sentence: **more specific beats more general** (host beats group, group beats `all`), and `-e` beats everything.

## Facts: what Ansible learns about each host

At the start of a play, Ansible gathers **facts**: OS, IP addresses, memory, disks and more.

```bash
ansible web1.lab.example.com -m ansible.builtin.setup | less
```

```yaml
- name: Show some facts
  hosts: all
  tasks:
    - name: Print OS and IP
      ansible.builtin.debug:
        msg: >-
          {{ inventory_hostname }} runs
          {{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }}
          at {{ ansible_facts['default_ipv4']['address'] }}
          with {{ ansible_facts['memtotal_mb'] }} MB RAM
```

Skip fact gathering to speed up plays that do not need it:

```yaml
- name: Quick play
  hosts: all
  gather_facts: false
```

### Magic variables

| Variable | Contains |
|---|---|
| `inventory_hostname` | The host's name in the inventory |
| `groups['web']` | All hosts in group `web` |
| `hostvars['db1.lab.example.com']` | Another host's variables and facts |
| `group_names` | The groups the current host belongs to |

## Capture task output with register

```yaml
- name: Check uptime
  ansible.builtin.command: uptime
  register: up
  changed_when: false        # a read-only command should not report "changed"

- name: Show it
  ansible.builtin.debug:
    var: up.stdout
```

## Ansible Vault: encrypt secrets

Never store passwords in plain text in git. Vault encrypts whole files:

```bash
ansible-vault create group_vars/all/vault.yml     # opens an editor; content is encrypted on save
ansible-vault view group_vars/all/vault.yml
ansible-vault edit group_vars/all/vault.yml
ansible-vault encrypt secrets.yml                 # encrypt an existing file
ansible-vault rekey group_vars/all/vault.yml      # change the vault password
```

Inside the encrypted file:

```yaml
vault_db_password: S3cure!Pass
```

Use it like any variable, then provide the vault password at run time:

```bash
ansible-playbook site.yml --ask-vault-pass
ansible-playbook site.yml --vault-password-file ~/.vault_pass   # file with chmod 600, never in git
```

:::tip
A common convention: put secrets in `vault.yml` with a `vault_` prefix, and reference them from a normal `vars.yml` (`db_password: "{{ vault_db_password }}"`). Then you can still `grep` for where a variable is used.
:::

## Try it

1. Move the package name and site owner into `group_vars/web.yml`.
2. Write a play that prints each host's distribution, IP and RAM.
3. Create an encrypted `vault.yml` with a password variable and use it in a task.
