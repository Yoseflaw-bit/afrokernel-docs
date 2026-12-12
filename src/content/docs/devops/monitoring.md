---
title: Monitoring and observability
description: Metrics, logs and traces, health checks and alerts, and a hands-on Prometheus, Node Exporter and Grafana stack with Docker Compose.
sidebar:
  order: 8
---

**Monitoring** tells you **that** something is wrong. **Observability** helps you understand **why**.

## The three pillars

| Pillar | What | Example | Tools |
|---|---|---|---|
| **Metrics** | Numbers over time | CPU 85%, 120 requests/s, p95 latency 300 ms | Prometheus, Grafana |
| **Logs** | Event records | `ERROR db connection refused` | journald, rsyslog, Loki, ELK/OpenSearch |
| **Traces** | One request's path through many services | Web → API → DB, with the time spent in each | OpenTelemetry, Jaeger |

## What to monitor

| Layer | Watch |
|---|---|
| Infrastructure | CPU, memory, disk space and I/O, network, load ([Performance monitoring](/operations/performance-monitoring/)) |
| Services | Is the process up? Is the port open? |
| Application | Request rate, **errors**, **latency** (response time) |
| User experience | Can a real user load the page? (an external uptime check) |

The **golden signals** for any service are **latency, traffic, errors and saturation**.

## Health checks

Give every service a simple health endpoint that load balancers, Kubernetes and monitoring can call:

```bash
curl -fsS http://localhost:8080/health && echo UP || echo DOWN
```

## Hands-on: Prometheus + Node Exporter + Grafana

- **Node Exporter** exposes Linux metrics (CPU, memory, disk, network).
- **Prometheus** scrapes and stores them.
- **Grafana** draws dashboards.

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

rule_files:
  - /etc/prometheus/alerts.yml

scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ["localhost:9090"]
  - job_name: node
    static_configs:
      - targets: ["node-exporter:9100"]
```

```yaml
# alerts.yml
groups:
  - name: basic
    rules:
      - alert: InstanceDown
        expr: up == 0
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "{{ $labels.instance }} is down"
      - alert: DiskAlmostFull
        expr: (node_filesystem_avail_bytes{fstype!~"tmpfs|overlay"} / node_filesystem_size_bytes{fstype!~"tmpfs|overlay"}) < 0.10
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "Less than 10% disk space left on {{ $labels.instance }} {{ $labels.mountpoint }}"
```

```yaml
# compose.yaml
services:
  prometheus:
    image: prom/prometheus:latest
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro,Z
      - ./alerts.yml:/etc/prometheus/alerts.yml:ro,Z
      - promdata:/prometheus
    ports:
      - "127.0.0.1:9090:9090"
    restart: unless-stopped

  node-exporter:
    image: prom/node-exporter:latest
    command:
      - "--path.rootfs=/host"
    pid: host
    volumes:
      - /:/host:ro,rslave
    restart: unless-stopped

  grafana:
    image: grafana/grafana:latest
    ports:
      - "127.0.0.1:3000:3000"
    volumes:
      - grafanadata:/var/lib/grafana
    restart: unless-stopped

volumes:
  promdata:
  grafanadata:
```

```bash
docker compose up -d          # or: podman-compose up -d
```

1. Open `http://localhost:9090/targets` (through an SSH tunnel if the server is remote): both targets should be **UP**.
2. In Prometheus, try `100 - (avg(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)` to see CPU use as a percentage.
3. Open Grafana at `http://localhost:3000` (first login `admin` / `admin`, then change it). Add a **Prometheus** data source with URL `http://prometheus:9090`.
4. Import a community **Node Exporter** dashboard from grafana.com's dashboard library.

The ports are bound to `127.0.0.1`, so nothing is exposed to your network. Reach them with `ssh -L 3000:127.0.0.1:3000 server`.

## Alerts that people trust

- Alert on **symptoms users feel** (site down, errors high), not every CPU spike.
- Every alert should be **actionable**: say what is wrong and link a runbook.
- Use a `for:` duration so brief blips do not page anyone.
- Too many noisy alerts teach people to ignore them. Review and prune regularly.

Prometheus sends alerts to **Alertmanager**, which groups them and notifies by email, chat or paging tools.

## Centralised logging

Send every server's logs to one place, so you can search everything and keep logs even if a server is lost:

- Simple: **rsyslog** forwarding to a central log server ([Logging](/sysadmin/logging/)).
- Larger: **Loki + Grafana**, or the **ELK/OpenSearch** stack.

## Hands-on lab

1. Start the Prometheus, Node Exporter and Grafana stack, and confirm both targets are UP.
2. Build a Grafana panel showing CPU and memory use.
3. Trigger the `InstanceDown` alert by stopping node-exporter for 2 minutes, and watch it fire in Prometheus.
4. Add a second server's Node Exporter as a target.
