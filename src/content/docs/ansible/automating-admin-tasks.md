---
title: "9. Automating common admin tasks"
description: Ready-to-adapt playbook recipes for packages, repositories, users, SSH keys, scheduled jobs, storage, SELinux and firewalls.
sidebar:
  order: 9
---

These recipes turn everyday admin work into code. Each one is safe to run again and again.

## Repositories and packages

```yaml
- name: Configure an internal repository
  ansible.builtin.yum_repository:
    name: internal-baseos
    description: Internal BaseOS mirror
    baseurl: http://repo.lab.example.com/rhel/BaseOS
    gpgcheck: true
    gpgkey: file:///etc/pki/rpm-gpg/RPM-GPG-KEY-redhat-release
    enabled: true

- name: Install a package group and keep everything updated
  ansible.builtin.dnf:
    name:
      - "@Development Tools"
      - tmux
    state: latest
```

## Users, groups and SSH keys

```yaml
- name: Create the developers group
  ansible.builtin.group:
    name: developers
    gid: 3000

- name: Create a user with a hashed password
  ansible.builtin.user:
    name: alice
    groups: developers
    append: true
    shell: /bin/bash
    password: "{{ vault_alice_password | password_hash('sha512') }}"
    update_password: on_create

- name: Install alice's public key
  ansible.posix.authorized_key:
    user: alice
    key: "{{ lookup('ansible.builtin.file', 'files/alice.pub') }}"

- name: Give developers sudo to restart httpd only
  ansible.builtin.copy:
    dest: /etc/sudoers.d/developers
    content: "%developers ALL=(root) /usr/bin/systemctl restart httpd\n"
    mode: "0440"
    validate: /usr/sbin/visudo -cf %s
```

`validate:` checks the sudoers syntax **before** installing the file, so a typo cannot lock you out.

## Scheduled jobs

```yaml
- name: Nightly backup cron job
  ansible.builtin.cron:
    name: nightly backup
    user: root
    minute: "30"
    hour: "2"
    job: /usr/local/bin/backup.sh

- name: Run a command once, at a future time
  ansible.posix.at:
    command: /usr/local/bin/report.sh
    count: 20
    units: minutes
```

## Storage: partition, LVM, filesystem, mount

```yaml
- name: Create a partition for LVM
  community.general.parted:
    device: /dev/vdb
    number: 1
    label: gpt
    flags: [lvm]
    state: present

- name: Create the volume group
  community.general.lvg:
    vg: vgdata
    pvs: /dev/vdb1

- name: Create a 1 GiB logical volume
  community.general.lvol:
    vg: vgdata
    lv: lvweb
    size: 1g

- name: Make an XFS filesystem
  community.general.filesystem:
    fstype: xfs
    dev: /dev/vgdata/lvweb

- name: Mount it now and at boot
  ansible.posix.mount:
    path: /srv/web
    src: /dev/vgdata/lvweb
    fstype: xfs
    state: mounted
```

`state: mounted` both mounts the filesystem **and** writes `/etc/fstab`.

## SELinux

```yaml
- name: Keep SELinux enforcing
  ansible.posix.selinux:
    policy: targeted
    state: enforcing

- name: Allow httpd to make network connections
  ansible.posix.seboolean:
    name: httpd_can_network_connect
    state: true
    persistent: true

- name: Label a custom web root
  community.general.sefcontext:
    target: "/srv/web(/.*)?"
    setype: httpd_sys_content_t
    state: present

- name: Apply the label
  ansible.builtin.command: restorecon -Rv /srv/web
  register: relabel
  changed_when: relabel.stdout | length > 0
```

## Firewall

```yaml
- name: Open services and ports
  ansible.posix.firewalld:
    service: "{{ item }}"
    permanent: true
    immediate: true
    state: enabled
  loop: [http, https]

- name: Open a custom port
  ansible.posix.firewalld:
    port: 8088/tcp
    permanent: true
    immediate: true
    state: enabled
```

## Reboot when needed

```yaml
- name: Check whether a reboot is required after updates
  ansible.builtin.command: needs-restarting -r
  register: reboot_check
  failed_when: reboot_check.rc not in [0, 1]
  changed_when: false

- name: Reboot and wait for the host to come back
  ansible.builtin.reboot:
    reboot_timeout: 600
  when: reboot_check.rc == 1
```

`needs-restarting` comes from the `dnf-utils` / `yum-utils` package.

## Try it

1. Write one playbook that creates a group, two users with keys, and a sudoers rule validated by `visudo`.
2. Automate the full LVM workflow above on a spare disk.
3. Patch all hosts, then reboot only those that need it.
