---
title: "Chapter 19: Linux automation and configuration management"
description: "Part 5 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: linux automation and configuration management."
sidebar:
  order: 19
  label: "19. Linux automation and configuration management"
---

**Part 5: Linux enterprise administration** · Chapter 19 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain configuration management, consistency and idempotency
- Write Ansible inventories, ad hoc commands and playbooks
- Use variables, facts, loops, conditionals, handlers, templates, roles and Vault
- Compare Ansible, Puppet and Chef; automate installation with Kickstart

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [What is Ansible?](/ansible/introduction/)
2. [Your first playbook](/ansible/first-playbook/)
3. [Roles and collections](/ansible/roles-and-collections/)
4. [Automating admin tasks](/ansible/automating-admin-tasks/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Create an inventory with two groups
2. Write a playbook that installs packages, creates users and configures services
3. Deploy a configuration file from a template to several servers
4. Run it twice and confirm changed=0

### Check your work

When you have finished, these commands should show the expected result:

```bash
ansible all -m ansible.builtin.ping
ansible-playbook --syntax-check site.yml
ansible-playbook site.yml   # second run: changed=0
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Quiz: Ansible automation](/quizzes/ansible/)
- [Test 5: Linux enterprise administration (at the end of Part 5)](/course/test-5/)
