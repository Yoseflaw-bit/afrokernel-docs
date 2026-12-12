---
title: "Chapter 24: Infrastructure as Code and advanced automation"
description: "Part 6 of the AfroKernel Linux & DevOps course. Objectives, lessons, a hands-on lab and self-checks for: infrastructure as code and advanced automation."
sidebar:
  order: 24
  label: "24. Infrastructure as Code and advanced automation"
---

**Part 6: DevOps and the capstone** · Chapter 24 of 25 · [Course overview](/course/overview/)

## What you will learn

- Explain IaC, and declarative vs. imperative
- Use Terraform/OpenTofu providers, resources, variables, outputs, state and modules
- Run plan, apply and destroy; handle state and secrets safely
- Combine Terraform with Ansible in a Git workflow

## Lessons

Read these guides in order. Each one has explanations, real commands and examples.

1. [Infrastructure as Code with Terraform and OpenTofu](/devops/terraform/)
2. [Automation with Ansible](/ansible/introduction/)

## Hands-on lab

Do this on your own lab VM, not on a production server. Take a snapshot first, so you can start again at any time.

1. Provision infrastructure with Terraform (the Docker provider lab)
2. Configure it with Ansible
3. Store everything in Git with a correct .gitignore
4. Change infrastructure through code, then destroy and recreate it

### Check your work

When you have finished, these commands should show the expected result:

```bash
terraform validate
terraform plan
terraform output
git status --ignored | grep tfstate
```

If something does not match, go back to the lesson, find the step, and try again. Breaking and fixing things is how you learn.

## Practice

- [Test 6: Linux + DevOps comprehensive capstone (at the end of Part 6)](/course/test-6/)
