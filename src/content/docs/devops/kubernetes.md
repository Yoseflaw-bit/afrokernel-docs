---
title: Kubernetes fundamentals
description: Why Kubernetes exists, its architecture, and hands-on pods, deployments, services, ConfigMaps, Secrets, scaling, rolling updates and troubleshooting on a single-node lab cluster.
sidebar:
  order: 6
---

Containers solve "it works on my machine". **Kubernetes** (often written **K8s**) solves "now run hundreds of containers across many servers, keep them healthy, and update them without downtime".

## What Kubernetes does for you

- **Schedules** containers onto servers with free capacity.
- **Restarts** containers that crash, and replaces failed servers' workloads.
- **Scales** an app up or down.
- **Rolls out** new versions gradually, and rolls back on failure.
- **Load-balances** traffic between copies of an app.

## Architecture

```
┌──────────── Control plane ────────────┐
│ API server · scheduler · controllers  │
│ etcd (the cluster's database)         │
└───────────────────┬───────────────────┘
                    │  (kubectl talks to the API server)
     ┌──────────────┼──────────────┐
┌────┴─────┐   ┌────┴─────┐   ┌────┴─────┐
│ Worker 1 │   │ Worker 2 │   │ Worker 3 │
│ kubelet  │   │ kubelet  │   │ kubelet  │
│ pods...  │   │ pods...  │   │ pods...  │
└──────────┘   └──────────┘   └──────────┘
```

| Object | What it is |
|---|---|
| **Pod** | The smallest unit: one or more containers that share a network address |
| **Deployment** | Keeps N identical pods running, and handles updates |
| **Service** | A stable name and address that load-balances to pods |
| **Namespace** | A folder to separate teams or environments |
| **ConfigMap** | Non-secret configuration |
| **Secret** | Sensitive configuration: passwords, tokens |

You describe the **desired state** in YAML. Kubernetes works constantly to make reality match it.

## A lab cluster

For learning, a **single-node** cluster is enough. Common options:

| Tool | Runs |
|---|---|
| **k3s** | A lightweight, certified Kubernetes. Great on a lab VM |
| **kind** | Kubernetes inside Docker containers. Great on a laptop |
| **minikube** | A local cluster in a VM or container |

Install k3s on a lab VM (read the script first if you prefer: `curl -sfL https://get.k3s.io -o k3s-install.sh`):

```bash
curl -sfL https://get.k3s.io | sh -
sudo k3s kubectl get nodes
mkdir -p ~/.kube && sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config && sudo chown $USER ~/.kube/config
kubectl get nodes                  # if kubectl is installed separately
```

:::note
On RHEL with firewalld, k3s needs its pod and service networks trusted, or traffic between pods is blocked. Follow the k3s documentation's firewalld steps, or use a dedicated lab VM. Kubernetes releases about three versions a year; check kubernetes.io/releases for the supported versions.
:::

## First deployment

```yaml
# web.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  labels:
    app: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:stable
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              memory: 128Mi
          readinessProbe:
            httpGet:
              path: /
              port: 80
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  type: NodePort
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
      nodePort: 30080
```

```bash
kubectl apply -f web.yaml
kubectl get deployments,pods,services
curl http://localhost:30080
```

The Service finds its pods by **label** (`app: web`). The `readinessProbe` makes sure traffic only goes to pods that actually answer.

## Everyday kubectl

| Command | Does |
|---|---|
| `kubectl get pods -o wide` | Pods, with node and IP |
| `kubectl describe pod <name>` | Details plus **events**: the first place to look when something is wrong |
| `kubectl logs <pod>` / `-f` | Container output |
| `kubectl exec -it <pod> -- sh` | Shell inside a container |
| `kubectl delete -f web.yaml` | Remove what the file created |
| `kubectl get all -n <namespace>` | Everything in a namespace |
| `kubectl explain deployment.spec` | Built-in documentation for any field |

## Scaling and rolling updates

```bash
kubectl scale deployment web --replicas=5
kubectl set image deployment/web nginx=nginx:1.27     # start a rolling update
kubectl rollout status deployment/web
kubectl rollout history deployment/web
kubectl rollout undo deployment/web                   # roll back
```

Kubernetes replaces pods a few at a time, so the app stays available throughout.

## ConfigMaps and Secrets

```bash
kubectl create configmap web-config --from-literal=SITE_NAME=AfroKernel
kubectl create secret generic db-cred --from-literal=password='S3cure!'
```

```yaml
# inside the container spec
          env:
            - name: SITE_NAME
              valueFrom:
                configMapKeyRef:
                  name: web-config
                  key: SITE_NAME
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: db-cred
                  key: password
```

:::caution
Kubernetes Secrets are only **base64-encoded** by default, not encrypted. Restrict who can read them (RBAC), enable encryption at rest in production, and never commit Secret YAML with real values to Git.
:::

## Namespaces

```bash
kubectl create namespace staging
kubectl apply -f web.yaml -n staging
kubectl get pods -n staging
```

## Troubleshooting pods

| Status | Meaning | Check |
|---|---|---|
| `Pending` | Cannot be scheduled | `describe`: not enough CPU/memory, or a missing volume |
| `ImagePullBackOff` | Image cannot be downloaded | Image name/tag, registry access |
| `CrashLoopBackOff` | Starts, then crashes, repeatedly | `kubectl logs <pod> --previous` |
| `Running` but no traffic | Service not matching pods | Labels/selector, `kubectl get endpoints web` |

## Hands-on lab

1. Install k3s (or kind) and confirm the node is `Ready`.
2. Deploy the `web` Deployment and Service, and reach it with `curl`.
3. Scale to 5 replicas, then delete one pod and watch Kubernetes replace it.
4. Perform a rolling update to a new image tag, then roll back.
5. Inject a ConfigMap value and a Secret into the container as environment variables.
