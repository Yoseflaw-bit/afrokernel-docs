---
title: SSH basics
description: Connect to servers securely, use keys instead of passwords, and forward ports.
sidebar:
  order: 1
---

## Connect

```bash
ssh user@192.168.1.20
```

## Use a key instead of a password

```bash
ssh-keygen -t ed25519            # create a key pair (press Enter for defaults)
ssh-copy-id user@192.168.1.20    # install your public key on the server
```

## Forward a port (tunnel)

View a web app that only listens on the server's `127.0.0.1:4321`, from your own browser:

```bash
ssh -L 4321:127.0.0.1:4321 user@192.168.1.20
```

Then open `http://localhost:4321`. No firewall ports needed.
