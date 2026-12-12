---
title: Reliability and operations
description: High availability, load balancing with HAProxy, scaling, SLIs, SLOs and error budgets, incident response, blameless post-mortems and runbooks.
sidebar:
  order: 10
---

Reliability engineering is about keeping services **available, fast and correct** for users, and recovering quickly when they are not.

## High availability (HA)

**Remove single points of failure**: anything that, if it breaks, takes the service down.

| Single point of failure | HA approach |
|---|---|
| One web server | Two or more behind a load balancer |
| One database | Replication with automatic failover |
| One data centre | Servers in multiple availability zones |
| One disk | RAID, plus replicated storage |
| One person who knows how | Runbooks and shared knowledge |

## Load balancing

A load balancer spreads traffic across servers and stops sending to unhealthy ones.

```
            ┌──▶ web1 :8080
Users ─▶ LB ├──▶ web2 :8080
            └──▶ web3 :8080   (health-checked)
```

A minimal **HAProxy** setup on RHEL:

```bash
sudo dnf install haproxy
```

```
# /etc/haproxy/haproxy.cfg  (frontend and backend sections)
frontend web_front
    bind *:80
    default_backend web_servers

backend web_servers
    balance roundrobin
    option httpchk GET /health
    server web1 192.168.50.11:8080 check
    server web2 192.168.50.12:8080 check
    server web3 192.168.50.13:8080 check
```

```bash
sudo haproxy -c -f /etc/haproxy/haproxy.cfg      # check the config
sudo setsebool -P haproxy_connect_any on          # SELinux: allow connecting to backend ports
sudo systemctl enable --now haproxy
sudo firewall-cmd --permanent --add-service=http && sudo firewall-cmd --reload
```

Stop one backend, and HAProxy's health check removes it from rotation within seconds.

## Scaling

| Type | How | Limit |
|---|---|---|
| **Vertical** (scale up) | Bigger server: more CPU and RAM | One machine's maximum; often needs a restart |
| **Horizontal** (scale out) | More servers behind a load balancer | The app must be **stateless**: keep sessions and files in shared storage or a database |

[Kubernetes](/devops/kubernetes/) and cloud autoscaling groups automate horizontal scaling.

## SLIs, SLOs and error budgets

| Term | Meaning | Example |
|---|---|---|
| **SLI** (indicator) | A measurement of user experience | % of requests that succeed within 300 ms |
| **SLO** (objective) | Your target for the SLI | 99.9% over 30 days |
| **SLA** (agreement) | A promise to customers, with penalties | Usually looser than the internal SLO |
| **Error budget** | The failure the SLO allows | 0.1% of 30 days ≈ **43 minutes** of downtime |

When the error budget is healthy, ship features faster. When it is spent, slow down and invest in reliability.

| Availability | Allowed downtime per year |
|---|---|
| 99% | ~3.65 days |
| 99.9% | ~8.8 hours |
| 99.99% | ~53 minutes |

## Disaster recovery

Agree on **RPO** (how much data you can lose) and **RTO** (how fast you must recover), then design backups and standby systems to meet them, and **test** them. See [Backup and recovery](/operations/backup-recovery/).

## Incident response

When something breaks:

1. **Detect:** an alert fires, or a user reports it.
2. **Respond:** name an **incident lead**. One person coordinates; others investigate.
3. **Communicate:** post regular status updates to the team and users, even "still investigating".
4. **Mitigate first:** restore service (roll back, fail over, scale up) **before** finding the root cause.
5. **Resolve:** fix the underlying problem.
6. **Learn:** write a post-mortem.

## Blameless post-mortems

Focus on **how the system allowed the failure**, not on who made a mistake. A useful template:

| Section | Content |
|---|---|
| Summary | What happened, impact, duration |
| Timeline | Detection, key actions, resolution, with times |
| Root cause | The technical and process causes ("5 whys") |
| What went well / badly | Honest notes |
| Action items | Specific fixes, each with an owner and a due date |

**Example:** afrokernel.com once had admin functions without server-side checks. The post-mortem action was not "be more careful". It was an **automated CI gate** that blocks the problem forever.

## Runbooks

A runbook is a step-by-step guide for a known situation, written **before** it happens:

```markdown
# Runbook: website returns 502 Bad Gateway
1. Check the app service:     systemctl status myapp
2. Check it listens:          ss -lntp | grep 3000
3. Read recent errors:        journalctl -u myapp -n 50
4. Restart if crashed:        sudo systemctl restart myapp
5. Still failing? Roll back:  point "current" at the previous release
6. Escalate to:               <name / channel>
```

Link runbooks from your alerts, so whoever is on call knows exactly what to do.

## Hands-on lab

1. Put two web servers behind HAProxy with health checks. Stop one and confirm traffic continues.
2. Define an SLI and an SLO for your website, and calculate its monthly error budget.
3. Write a runbook for your most likely outage.
4. Write a short blameless post-mortem for a problem you have fixed in your lab.
