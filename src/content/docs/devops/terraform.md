---
title: Infrastructure as Code with Terraform and OpenTofu
description: What Infrastructure as Code is, Terraform and OpenTofu basics (providers, resources, variables, outputs, state, modules), a hands-on lab that needs no cloud account, and combining it with Ansible.
sidebar:
  order: 5
---

**Infrastructure as Code (IaC)** means describing servers, networks, DNS records and storage in **text files**, then letting a tool create and update them. Like application code, those files live in Git, get reviewed, and can recreate the same environment any time.

## Why IaC?

| Manual (click in a console) | Infrastructure as Code |
|---|---|
| Hard to repeat exactly | Identical environments every time |
| Nobody knows who changed what | Every change is a reviewed Git commit |
| Slow to rebuild after a disaster | `apply` rebuilds it in minutes |
| Drift between servers | One source of truth |

**Declarative** tools (Terraform) describe the **end state** you want ("3 servers exist"). **Imperative** scripts list **steps** ("create a server, then another…").

**Provisioning vs. configuration:** Terraform **creates** infrastructure (VMs, networks, DNS). Ansible **configures** what runs inside it (packages, users, services). They work best together.

## Terraform or OpenTofu?

**Terraform** (by HashiCorp) is the best-known IaC tool. In 2023 its licence changed from open source (MPL) to the **Business Source License**. **OpenTofu** is a community fork under the Linux Foundation that stays open source (MPL 2.0). It uses the same language and workflow, with the command `tofu` instead of `terraform`.

Everything in this guide works with either tool. Just swap the command name.

## Install

```bash
# Terraform (HashiCorp repository)
sudo dnf install -y dnf-plugins-core
sudo dnf config-manager --add-repo https://rpm.releases.hashicorp.com/RHEL/hashicorp.repo
sudo dnf install terraform
terraform version
```

For OpenTofu, follow the instructions at opentofu.org, then check with `tofu version`.

## The building blocks

| Block | Purpose |
|---|---|
| **provider** | A plugin that talks to a platform: AWS, Azure, Google Cloud, Docker, Cloudflare and many more |
| **resource** | Something to create and manage (a VM, a container, a DNS record) |
| **variable** | An input, so the same code works for dev and prod |
| **output** | A value to show after `apply` (an IP address, a URL) |
| **state** | Terraform's record of what it created, in `terraform.tfstate` |
| **module** | A reusable folder of Terraform code |

## Hands-on: your first infrastructure (no cloud account needed)

This lab uses the **Docker provider**, so Terraform creates real containers on your own VM. It needs Docker installed (see [Docker](/devops/docker/)).

```hcl
# main.tf
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

resource "docker_image" "nginx" {
  name         = "nginx:stable"
  keep_locally = true
}

resource "docker_container" "web" {
  name  = var.container_name
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = var.host_port
  }
}
```

```hcl
# variables.tf
variable "container_name" {
  description = "Name of the web container"
  type        = string
  default     = "tf-web"
}

variable "host_port" {
  description = "Port on the host"
  type        = number
  default     = 8081
}
```

```hcl
# outputs.tf
output "url" {
  value = "http://localhost:${var.host_port}"
}
```

## The workflow

```bash
terraform init        # download the provider plugins
terraform fmt         # tidy the formatting
terraform validate    # catch syntax errors
terraform plan        # PREVIEW what will change; read it every time
terraform apply       # make it so (asks for "yes")
curl "$(terraform output -raw url)"
terraform show        # what Terraform manages now
```

Change something, for example `default = 8082`, then run `plan` again. Terraform shows exactly what it will replace. Override variables without editing files:

```bash
terraform apply -var="host_port=9090"
```

Tear it all down, and recreate it identically:

```bash
terraform destroy
terraform apply
```

## State: handle with care

`terraform.tfstate` maps your code to real resources, and it can contain **secrets**.

- **Never commit it to Git.** Add `*.tfstate*` and `.terraform/` to `.gitignore`. **Do** commit `.terraform.lock.hcl`, which pins provider versions.
- For teams, use **remote state**: a shared backend (an S3-compatible bucket, Terraform Cloud, a database) with **locking**, so two people cannot apply at once.
- Never edit state by hand. Use `terraform state list` and `terraform state show <resource>` to inspect it.

## Modules

Put reusable code in a folder and call it with different inputs:

```hcl
module "web_dev" {
  source         = "./modules/webserver"
  container_name = "web-dev"
  host_port      = 8081
}

module "web_prod" {
  source         = "./modules/webserver"
  container_name = "web-prod"
  host_port      = 8082
}
```

## Secrets

- Mark sensitive variables with `sensitive = true` so they are hidden in output.
- Pass secrets through environment variables (`TF_VAR_db_password`) or a secrets manager, never in `.tf` files or Git.
- Remember that state may still contain them, so protect the state backend.

## Terraform + Ansible together

```
terraform apply  →  creates VMs, networks and DNS; outputs IP addresses
       │
       └──▶ Ansible inventory  →  ansible-playbook site.yml  →  configures the servers
```

A common pattern is to output the new servers' IPs from Terraform and generate an Ansible inventory from them. See [Automation with Ansible](/ansible/introduction/).

## A Git-based infrastructure workflow

1. Open a branch, and change the `.tf` files.
2. CI runs `terraform fmt -check`, `validate` and `plan`, and posts the plan for review.
3. A reviewer reads the plan and approves the pull request.
4. After merging, CI (or an operator) runs `terraform apply`.

## Hands-on lab

1. Install Terraform or OpenTofu.
2. Use the Docker provider files above to create an nginx container, and reach it with `curl`.
3. Change the port, read the `plan`, and apply it.
4. Commit the code to Git with a correct `.gitignore` (no state files).
5. Destroy and recreate the environment from code.
