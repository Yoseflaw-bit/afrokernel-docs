---
title: "8. Troubleshooting Ansible"
description: Find and fix playbook problems with verbosity, check mode, step mode, linting and the most common error messages.
sidebar:
  order: 8
---

## Your debugging toolkit

```bash
ansible-playbook --syntax-check site.yml      # YAML and structure problems
ansible-playbook --list-tasks site.yml        # what would run, in order
ansible-playbook --list-hosts site.yml        # on which hosts
ansible-playbook --check --diff site.yml      # dry run with file differences
ansible-playbook -v site.yml                  # more detail (-vv, -vvv; -vvvv shows SSH)
ansible-playbook --step site.yml              # confirm each task: y / n / c(ontinue)
ansible-playbook --start-at-task "Deploy config" site.yml
ansible-playbook --limit web1.lab.example.com site.yml   # just one host
```

Print anything while a play runs:

```yaml
- name: Inspect a variable
  ansible.builtin.debug:
    var: ansible_facts['default_ipv4']
```

Keep a log of every run in `ansible.cfg`:

```ini
[defaults]
log_path = ./ansible.log
```

## Lint before you run

```bash
sudo dnf install ansible-lint     # or: python3 -m pip install --user ansible-lint
ansible-lint site.yml
```

It flags bad practices, such as missing task names, `command` where a module exists, or unquoted `{{ }}` values.

## Common errors and fixes

| Message (shortened) | Usual cause | Fix |
|---|---|---|
| `UNREACHABLE! … Permission denied (publickey)` | SSH key or user wrong | Test `ssh ansible@host` by hand; check `remote_user` |
| `UNREACHABLE! … Could not resolve hostname` | DNS or inventory name | Use `ansible_host=` with the IP, or fix DNS |
| `Missing sudo password` | User needs a sudo password | Add `NOPASSWD` in sudoers, or run with `-K` |
| `couldn't resolve module/action 'x'` | Typo, or collection not installed | `ansible-doc -l`, `ansible-galaxy collection install …` |
| `mapping values are not allowed here` | YAML indentation, or a missing space after `:` | Check indentation with spaces only |
| `We were unable to read either as JSON nor YAML` / templating error with `{{` | Value starting with `{{` not quoted | Quote it: `"{{ var }}"` |
| `'dict object' has no attribute 'x'` | Variable or fact does not exist on that host | `debug` it; use `default()`; check `gather_facts` |
| `Destination directory … does not exist` | Parent folder missing | Create it first with the `file` module |
| A task always shows `changed` | Using `command`/`shell` | Use a real module, or add `changed_when:` |

## A calm method

1. Re-run with `-v` and read the **first** error, not the last.
2. Run the failing module **ad hoc** against one host to isolate it.
3. Check the managed host itself: logs, `systemctl status`, SELinux denials.
4. Fix one thing, re-run with `--limit` on that host, then run everywhere.

See also: [A troubleshooting method that works](/troubleshooting/methodology/).

## Try it

1. Break your playbook on purpose with bad indentation and read the `--syntax-check` error.
2. Run with `--check --diff` against a host where a config file differs, and read the diff.
3. Run `ansible-lint` and fix every warning it shows.
