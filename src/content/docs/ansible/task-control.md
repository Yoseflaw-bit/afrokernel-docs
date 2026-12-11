---
title: "5. Loops, conditions, handlers and error handling"
description: Control how tasks run with loops, when conditions, handlers, blocks and tags.
sidebar:
  order: 5
---

## Loops

```yaml
- name: Install several packages
  ansible.builtin.dnf:
    name: "{{ item }}"
    state: present
  loop:
    - git
    - vim-enhanced
    - tmux
```

Many modules accept a list directly, which is faster than a loop:

```yaml
- name: Install several packages in one transaction
  ansible.builtin.dnf:
    name: [git, vim-enhanced, tmux]
    state: present
```

Loop over a list of dictionaries:

```yaml
- name: Create users
  ansible.builtin.user:
    name: "{{ item.name }}"
    groups: "{{ item.groups }}"
    append: true
  loop:
    - { name: alice, groups: wheel }
    - { name: bob, groups: developers }
```

## Conditions with when

```yaml
- name: Install httpd only on Red Hat family systems
  ansible.builtin.dnf:
    name: httpd
    state: present
  when: ansible_facts['os_family'] == "RedHat"

- name: Only on hosts with at least 2 GB RAM
  ansible.builtin.debug:
    msg: "Big enough for the database"
  when: ansible_facts['memtotal_mb'] >= 2048

- name: Combine conditions (a list means AND)
  ansible.builtin.debug:
    msg: "RHEL web server"
  when:
    - ansible_facts['distribution'] == "RedHat"
    - inventory_hostname in groups['web']
```

Do **not** wrap variables in `{{ }}` inside `when:`. It is already an expression.

## Handlers: restart only when something changed

A handler runs **once**, at the end of the play, and **only if** a task that notifies it reported `changed`.

```yaml
---
- name: Configure Apache
  hosts: web
  become: true

  tasks:
    - name: Deploy httpd config
      ansible.builtin.template:
        src: templates/httpd.conf.j2
        dest: /etc/httpd/conf/httpd.conf
      notify: Restart httpd

  handlers:
    - name: Restart httpd
      ansible.builtin.service:
        name: httpd
        state: restarted
```

The `notify:` text must match the handler's `name:` exactly.

## Controlling failure

```yaml
- name: Check if the app is installed
  ansible.builtin.command: rpm -q myapp
  register: app
  failed_when: false          # never fail; we just want to know
  changed_when: false

- name: Report
  ansible.builtin.debug:
    msg: "myapp is {{ 'installed' if app.rc == 0 else 'missing' }}"

- name: Fail with a clear message if disk space is low
  ansible.builtin.fail:
    msg: "Less than 1 GB free on /"
  when: (ansible_facts['mounts'] | selectattr('mount', 'equalto', '/') | first).size_available < 1073741824
```

## Blocks: try, rescue, always

```yaml
- name: Update with a safety net
  block:
    - name: Update the application
      ansible.builtin.dnf:
        name: myapp
        state: latest
  rescue:
    - name: Roll back if the update failed
      ansible.builtin.dnf:
        name: myapp-1.0
        state: present
        allow_downgrade: true
  always:
    - name: Make sure the service is running either way
      ansible.builtin.service:
        name: myapp
        state: started
```

## Tags: run only part of a playbook

```yaml
- name: Install packages
  ansible.builtin.dnf:
    name: httpd
    state: present
  tags: packages

- name: Deploy config
  ansible.builtin.template:
    src: templates/httpd.conf.j2
    dest: /etc/httpd/conf/httpd.conf
  tags: config
```

```bash
ansible-playbook site.yml --tags config
ansible-playbook site.yml --skip-tags packages
ansible-playbook site.yml --list-tags
```

## Try it

1. Create three users from a list with one looped task.
2. Install a package only on hosts whose distribution is `RedHat`.
3. Deploy a config file with a handler that restarts the service, then run twice and confirm the handler runs only the first time.
4. Write a block that tries a task, and on failure prints a friendly message.
