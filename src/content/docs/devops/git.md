---
title: Git and version control
description: Git from first commit to branches, merges, conflicts, remotes, SSH keys, tags and team workflows, plus managing Linux configuration with Git.
sidebar:
  order: 2
---

**Version control** records every change to your files: who changed what, when and why. You can go back to any earlier version, and many people can work on the same project safely. **Git** is the version control system almost everyone uses.

## Install and configure

```bash
sudo dnf install git
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global --list
```

## The three areas

```
working directory ──git add──▶ staging area ──git commit──▶ repository (history)
   (your files)                (next commit)                 (.git folder)
```

## First repository

```bash
mkdir myproject && cd myproject
git init
echo "# My project" > README.md
git status                      # README.md is "untracked"
git add README.md               # stage it
git commit -m "Add README"      # save a snapshot
git log --oneline               # history, one line per commit
```

## Everyday commands

| Command | Does |
|---|---|
| `git status` | What changed, and what is staged |
| `git diff` | Changes not yet staged |
| `git diff --staged` | Changes staged for the next commit |
| `git add file` / `git add -A` | Stage one file / all changes |
| `git commit -m "msg"` | Save staged changes |
| `git log --oneline --graph` | Visual history |
| `git restore file` | Throw away unstaged changes to a file |
| `git restore --staged file` | Unstage, keeping the changes |
| `git show <commit>` | What one commit changed |

:::tip
Write commit messages that say **why**: "Fix SELinux label for /srv/web" beats "update". Your future self will thank you.
:::

## Ignore files with .gitignore

```
# .gitignore
node_modules/
dist/
*.log
.env
*.tfstate
```

:::danger
Never commit secrets (passwords, API keys, private keys, `.env` files). Removing them later does not erase them from the history. If a secret is committed, **change the secret** immediately.
:::

## Branches

A branch is a separate line of work. Experiment without touching `main`.

```bash
git switch -c feature/add-logo     # create and switch to a new branch
# ...edit, add, commit...
git switch main                    # back to main
git branch                         # list branches
git merge feature/add-logo         # bring the feature into main
git branch -d feature/add-logo     # delete the merged branch
```

## Merge conflicts

A conflict happens when two branches change the **same lines**. Git marks them in the file:

```
<<<<<<< HEAD
ServerName www.example.com
=======
ServerName example.com
>>>>>>> feature/rename
```

To resolve it:

1. Edit the file: keep the right version (or combine them), and delete the `<<<<<<<`, `=======` and `>>>>>>>` lines.
2. `git add file`
3. `git commit` (Git suggests a merge message).

Changed your mind? `git merge --abort` returns to how things were before the merge.

## Remote repositories (GitHub, GitLab, Bitbucket)

```bash
git remote add origin git@github.com:you/myproject.git
git push -u origin main            # first push; later just: git push
git pull                           # fetch and merge others' changes
git clone git@github.com:you/myproject.git
```

### Authentication

| Method | Use |
|---|---|
| **SSH key** on your account | Your own laptop or workstation |
| **Deploy key** (one repository, optionally read-only) | A server that needs one repository |
| **Personal access token** (HTTPS) | Scripts and tools that cannot use SSH. Give it the fewest permissions and an expiry date |

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub         # paste into GitHub: Settings → SSH and GPG keys
ssh -T git@github.com             # → Hi you! You've successfully authenticated
```

afrokernel.com's server uses a **deploy key**: it can only access the one website repository, so a leak could not touch anything else.

## Tags and releases

```bash
git tag -a v1.0 -m "First public release"
git push origin v1.0
git tag                           # list tags
```

## Undoing things safely

| Situation | Command |
|---|---|
| Fix the last commit message (not yet pushed) | `git commit --amend` |
| Undo a pushed commit safely | `git revert <commit>` (adds a new commit that reverses it) |
| See any earlier version of a file | `git show <commit>:path/to/file` |
| Recover "lost" commits | `git reflog` |

Avoid `git reset --hard` and `git push --force` on shared branches: they rewrite history that others already have.

## Team workflows

| Workflow | How it works | Good for |
|---|---|---|
| **GitHub flow** | Short-lived feature branches → pull request → review → merge to `main` → deploy | Most teams, continuous delivery |
| **Trunk-based** | Very small changes merged to `main` daily, often behind feature flags | Fast-moving teams with strong CI |
| **Gitflow** | `develop`, `release` and `hotfix` branches | Scheduled, versioned releases |

A **pull request** (merge request on GitLab) lets others review a branch, and lets CI test it, before it reaches `main`.

## Git for Linux administrators

Keep server configuration under version control:

```bash
sudo dnf install etckeeper        # from EPEL: puts /etc under Git automatically
sudo etckeeper init
sudo etckeeper commit "Baseline"
sudo git -C /etc log --oneline    # every package install and config change is recorded
```

And keep **Infrastructure as Code** (Ansible playbooks, Terraform files, Jenkinsfiles) in Git repositories, reviewed through pull requests like application code.

## Hands-on lab

1. Create a repository, commit three changes, and view the history with `git log --oneline --graph`.
2. Create a branch, change a line, change the same line on `main`, merge, and resolve the conflict.
3. Push the repository to GitHub using SSH authentication.
4. Tag a release and push the tag.
