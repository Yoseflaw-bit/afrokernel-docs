---
title: DevSecOps
description: Build security into every stage of the pipeline, with secret scanning, dependency and image scanning, SBOMs, least privilege, secure CI/CD and security gates.
sidebar:
  order: 9
---

**DevSecOps** means security is part of every step (code, build, deploy, run), done automatically by the pipeline, not checked once at the end by a separate team.

```
 Code ──────▶ Build ──────▶ Test ──────▶ Deploy ──────▶ Run
 secret scan   dependency    security      least         patching
 code review   scan, SBOM    gates         privilege     monitoring
               image scan                  signed        audit logs
                                           artifacts
```

## 1. Keep secrets out of code

- Use `.gitignore` for `.env`, keys and state files.
- Store secrets in a vault: the Jenkins credentials store, a cloud secrets manager, HashiCorp Vault or OpenBao, or Ansible Vault.
- Scan repositories for leaked secrets, before and after committing. **Gitleaks** is a popular open-source scanner:

```bash
# scan the current repository and its full history
docker run --rm -v "$PWD":/repo:Z zricethezav/gitleaks:latest git /repo -v
```

Older Gitleaks versions use `detect --source /repo` instead of `git /repo`. Check `--help` for your version.

:::danger
If a secret was ever committed, assume it is compromised: **revoke and replace it**. Deleting the file does not remove it from Git history.
:::

## 2. Scan dependencies

Most code in an application comes from third-party packages. Known vulnerabilities in them are a top risk.

```bash
npm audit                     # Node.js projects
npm audit --audit-level=high  # exit non-zero only for high/critical: useful in CI
```

Enable automated dependency updates in your Git platform (for example Dependabot or Renovate), so fixes arrive as pull requests.

## 3. Scan container images and files

**Trivy** scans images, filesystems and IaC files for vulnerabilities and misconfigurations:

```bash
docker run --rm aquasec/trivy:latest image nginx:stable
docker run --rm -v "$PWD":/src:Z aquasec/trivy:latest fs /src               # project folder
docker run --rm -v "$PWD":/src:Z aquasec/trivy:latest config /src           # Dockerfiles, Kubernetes YAML, Terraform
docker run --rm aquasec/trivy:latest image --format cyclonedx nginx:stable > sbom.json   # SBOM
```

An **SBOM** (Software Bill of Materials) lists every component in your software, so when a new vulnerability is announced you can check instantly whether you are affected.

## 4. Security gates in CI

Fail the build when something dangerous is found:

```groovy
stage('Security') {
    steps {
        sh 'npm audit --audit-level=critical'
        sh 'docker run --rm -v "$PWD":/src:Z aquasec/trivy:latest fs --exit-code 1 --severity CRITICAL /src'
    }
}
```

**A real example from AfroKernel:** the application pipeline runs a small script that reads every server function and **fails the build** if an admin function is missing its admin-only middleware. A missing permission check, which once let any visitor reach admin actions, can never be deployed again unnoticed. Write gates for **your own** known risks, not just generic scanners.

## 5. Least privilege everywhere

| Where | Practice |
|---|---|
| CI/CD | Deploy with a dedicated user whose sudo is limited to specific scripts |
| Git | Deploy keys scoped to one repository; tokens with minimal scopes and expiry dates |
| Containers | Run as non-root; drop capabilities; read-only filesystems where possible |
| Cloud | IAM roles with only the needed permissions |
| Kubernetes | RBAC; separate namespaces; restrict who can read Secrets |

## 6. Secure the pipeline itself

- Protect the `main` branch: require pull requests, reviews and passing checks.
- Keep Jenkins and its plugins **updated**. Build tools are attractive targets.
- Run builds on agents, not on the controller.
- Pin tool and base-image versions, so a compromised "latest" cannot slip in.
- Treat pipeline logs as sensitive: never print secrets.

## 7. Operate securely

- Patch automatically, and scan running systems regularly ([Hardening checklist](/operations/hardening/), OpenSCAP).
- Monitor and alert on suspicious activity ([Monitoring](/devops/monitoring/)).
- Keep audit logs centrally, where attackers cannot erase them.

## Compliance, briefly

Many organisations must prove security controls to auditors (for example CIS Benchmarks, PCI DSS for card payments, HIPAA for US health data, or SOC 2). Automated scans, version-controlled configuration and pipeline logs give you **evidence** instead of screenshots.

## Hands-on lab

1. Plant a fake API key in a test repository, commit it, and find it with Gitleaks.
2. Scan a public image (for example an old `nginx` tag) with Trivy and read the report.
3. Add a security stage to a Jenkins pipeline that fails on critical vulnerabilities.
4. Generate an SBOM for one of your images.
