---
title: "7. Roles and collections"
description: Package your automation into reusable roles, install collections, and use RHEL System Roles.
sidebar:
  order: 7
---

As playbooks grow, put related tasks, files, templates and defaults into a **role**: a folder with a standard layout that you can reuse and share.

## Create a role

```bash
mkdir -p roles && cd roles
ansible-galaxy role init webserver
cd ..
```

```
roles/webserver/
├── defaults/main.yml    # default variables (lowest priority, meant to be overridden)
├── files/               # static files for copy
├── handlers/main.yml    # handlers
├── meta/main.yml        # author, dependencies
├── tasks/main.yml       # the main task list
├── templates/           # Jinja2 templates
└── vars/main.yml        # role variables (high priority, not meant to be overridden)
```

**roles/webserver/defaults/main.yml**

```yaml
---
web_package: httpd
web_port: 80
```

**roles/webserver/tasks/main.yml**

```yaml
---
- name: Install the web server
  ansible.builtin.dnf:
    name: "{{ web_package }}"
    state: present

- name: Deploy the home page
  ansible.builtin.template:
    src: index.html.j2
    dest: /var/www/html/index.html
    mode: "0644"

- name: Start and enable the service
  ansible.builtin.service:
    name: httpd
    state: started
    enabled: true
```

**roles/webserver/templates/index.html.j2**

```jinja
<h1>{{ inventory_hostname }}</h1>
<p>Deployed by the webserver role.</p>
```

## Use the role

```yaml
---
- name: Web servers
  hosts: web
  become: true
  roles:
    - role: webserver
      vars:
        web_port: 8080
```

Or inside tasks:

```yaml
  tasks:
    - name: Apply the webserver role
      ansible.builtin.import_role:
        name: webserver
```

`import_role` is processed when the playbook loads (static); `include_role` runs when reached (dynamic, so it can be used with loops and conditions).

## Install roles and collections

Collections add modules beyond `ansible.builtin`. The two you will use most:

| Collection | Examples |
|---|---|
| `ansible.posix` | `firewalld`, `mount`, `selinux`, `seboolean`, `authorized_key` |
| `community.general` | `lvg`, `lvol`, `filesystem`, `parted`, `sefcontext` |

```bash
ansible-galaxy collection install ansible.posix community.general
ansible-galaxy collection list
```

For a project, list requirements in a file so anyone can reproduce your setup:

```yaml
# collections/requirements.yml
---
collections:
  - name: ansible.posix
  - name: community.general
```

```bash
ansible-galaxy collection install -r collections/requirements.yml -p collections/
```

Then tell Ansible where to find them in `ansible.cfg`:

```ini
[defaults]
collections_path = ./collections:~/.ansible/collections:/usr/share/ansible/collections
roles_path = ./roles:~/.ansible/roles:/usr/share/ansible/roles
```

## RHEL System Roles

Red Hat ships tested roles for common admin jobs: time sync, networking, SELinux, firewall, storage, users and more.

```bash
sudo dnf install rhel-system-roles
ls /usr/share/ansible/collections/ansible_collections/redhat/rhel_system_roles/roles/
```

Example: configure time synchronisation on every host.

```yaml
---
- name: Configure time synchronisation
  hosts: all
  become: true
  vars:
    timesync_ntp_servers:
      - hostname: 0.pool.ntp.org
        iburst: true
      - hostname: 1.pool.ntp.org
        iburst: true
  roles:
    - redhat.rhel_system_roles.timesync
```

Each role documents its variables in a README under `/usr/share/doc/rhel-system-roles/`.

:::tip
Before writing your own role for a common task, check whether a system role or a well-maintained collection already does it.
:::

## Try it

1. Convert your web server playbook into a `webserver` role with a default port variable.
2. Install `ansible.posix` and `community.general` from a `requirements.yml` into your project.
3. Use the `timesync` system role to point all hosts at the NTP servers of your choice.
