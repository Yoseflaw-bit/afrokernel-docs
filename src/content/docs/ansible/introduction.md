---
title: "1. What is Ansible? Setting up"
description: Understand how Ansible works, then set up a control node, managed hosts, SSH keys and ansible.cfg.
sidebar:
  order: 1
---

**Ansible** lets you describe how your servers should look ("httpd installed and running, port 80 open, these users exist") in simple text files, and then makes it so on one server or a thousand.

Think of it as writing down your runbook once, and letting a tireless assistant carry it out perfectly every time.

## How it works

```
Control node (you run Ansible here)
   │  SSH
   ├──▶ web1   ─┐
   ├──▶ web2    ├─ managed hosts (no agent installed!)
   └──▶ db1    ─┘
```

- **Agentless:** managed hosts only need SSH and Python. Nothing to install on them.
- **Idempotent:** running the same playbook twice is safe. The second run changes nothing if everything is already correct.
- **Declarative:** you describe the *desired state*, not every command.

| Term | Meaning |
|---|---|
| **Control node** | The machine where you run Ansible |
| **Managed host** | A server Ansible configures |
| **Inventory** | The list of managed hosts, in groups |
| **Module** | A unit of work: install a package, copy a file, create a user |
| **Task** | One call to a module |
| **Play** | A list of tasks applied to a group of hosts |
| **Playbook** | A YAML file with one or more plays |
| **Role** | A reusable, packaged bundle of tasks, files and templates |
| **Collection** | A distributable package of modules and roles |

## Install on the control node

```bash
sudo dnf install ansible-core          # RHEL / Fedora
# Ubuntu: sudo apt install ansible-core  (or: python3 -m pip install --user ansible-core)
ansible --version
```

`ansible-core` contains the engine and the `ansible.builtin` modules. Extra modules come in **collections** (see [Roles and collections](/ansible/roles-and-collections/)).

## Prepare the managed hosts

Use a dedicated automation user with SSH keys and passwordless sudo. On **each managed host**:

```bash
sudo useradd ansible
sudo passwd ansible
echo 'ansible ALL=(ALL) NOPASSWD: ALL' | sudo tee /etc/sudoers.d/ansible
sudo chmod 440 /etc/sudoers.d/ansible
```

On the **control node**, as the user who will run Ansible:

```bash
ssh-keygen -t ed25519
ssh-copy-id ansible@web1.lab.example.com
ssh ansible@web1.lab.example.com 'sudo whoami'    # must print: root, without a password prompt
```

:::tip
Get SSH and sudo working by hand **first**. Most "Ansible problems" in a new lab are really SSH or sudo problems.
:::

## A project folder and ansible.cfg

Keep each project in its own folder. Ansible reads `ansible.cfg` from the **current directory** first, so every project carries its own settings.

```bash
mkdir ~/ansible-lab && cd ~/ansible-lab
```

```ini
# ~/ansible-lab/ansible.cfg
[defaults]
inventory = ./inventory
remote_user = ansible
host_key_checking = true

[privilege_escalation]
become = true
become_method = sudo
become_user = root
become_ask_pass = false
```

```bash
ansible --version | grep "config file"     # confirms WHICH ansible.cfg is used
ansible-config dump --only-changed         # shows your non-default settings
```

## Try it

1. Install `ansible-core` on a control node.
2. Create the `ansible` user with passwordless sudo on two lab VMs, and set up key-based SSH to both.
3. Create `~/ansible-lab/ansible.cfg` and confirm with `ansible --version` that it is the one in use.

Next: [Inventory and ad hoc commands](/ansible/inventory-and-ad-hoc/).
