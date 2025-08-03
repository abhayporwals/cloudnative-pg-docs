---
sidebar_position: 4
---

# Installation & Upgrade

This guide covers how to install and upgrade CloudNativePG on your Kubernetes cluster.

## Prerequisites

Before installing CloudNativePG, ensure you have:

- **Kubernetes cluster** (version 1.24 or later)
- **kubectl** configured to communicate with your cluster
- **Helm** (optional, for Helm-based installation)
- **Storage class** configured for persistent volumes

## Installation Methods

### Method 1: Using Helm (Recommended)

Helm is the recommended way to install CloudNativePG as it provides easy management and upgrades.

#### Add the Helm Repository

```bash
helm repo add cnpg https://cloudnative-pg.github.io/charts
helm repo update
```

#### Install CloudNativePG

```bash
helm install cnpg cnpg/cloudnative-pg \
  --namespace cnpg-system \
  --create-namespace
```

#### Verify Installation

```bash
kubectl get pods -n cnpg-system
kubectl get crd | grep postgresql.cnpg.io
```

### Method 2: Using kubectl

You can also install CloudNativePG directly using kubectl.

#### Install CRDs and Operator

```bash
kubectl apply -f https://raw.githubusercontent.com/cloudnative-pg/cloudnative-pg/release-1.20/releases/cnpg-1.20.0.yaml
```

#### Verify Installation

```bash
kubectl get pods -n cnpg-system
kubectl get crd | grep postgresql.cnpg.io
```

### Method 3: Using Operator Lifecycle Manager (OLM)

For OpenShift or clusters with OLM installed:

```bash
kubectl apply -f https://raw.githubusercontent.com/cloudnative-pg/cloudnative-pg/release-1.20/config/olm/catalog-source.yaml
```

## Configuration

### Basic Configuration

The default installation works for most use cases. You can customize the installation by creating a values file:

```yaml
# values.yaml
replicaCount: 1

image:
  repository: ghcr.io/cloudnative-pg/cloudnative-pg
  tag: "1.20.0"
  pullPolicy: IfNotPresent

serviceAccount:
  create: true
  annotations: {}
  name: ""

rbac:
  create: true

resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 250m
    memory: 256Mi

nodeSelector: {}

tolerations: []

affinity: {}
```

### Advanced Configuration

#### Custom Resource Limits

```yaml
resources:
  limits:
    cpu: 1000m
    memory: 1Gi
  requests:
    cpu: 500m
    memory: 512Mi
```

#### Node Affinity

```yaml
affinity:
  nodeAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
      nodeSelectorTerms:
      - matchExpressions:
        - key: kubernetes.io/os
          operator: In
          values:
          - linux
```

#### Pod Security Context

```yaml
podSecurityContext:
  fsGroup: 1000
  runAsNonRoot: true
  runAsUser: 1000
```

## Upgrading CloudNativePG

### Helm-based Upgrade

If you installed using Helm, upgrading is straightforward:

```bash
# Update the repository
helm repo update

# Upgrade the release
helm upgrade cnpg cnpg/cloudnative-pg \
  --namespace cnpg-system \
  --version 1.20.0
```

### kubectl-based Upgrade

For kubectl installations:

```bash
# Apply the new version
kubectl apply -f https://raw.githubusercontent.com/cloudnative-pg/cloudnative-pg/release-1.20/releases/cnpg-1.20.0.yaml
```

### Upgrade Considerations

#### Pre-upgrade Checklist

1. **Backup your clusters** - Always create backups before upgrading
2. **Check compatibility** - Verify your PostgreSQL version is supported
3. **Review release notes** - Check for breaking changes
4. **Test in staging** - Upgrade a test environment first

#### Post-upgrade Verification

```bash
# Check operator status
kubectl get pods -n cnpg-system

# Verify CRDs
kubectl get crd | grep postgresql.cnpg.io

# Check cluster status
kubectl get postgresql -A
```

## Uninstalling CloudNativePG

### Helm-based Uninstall

```bash
helm uninstall cnpg -n cnpg-system
kubectl delete namespace cnpg-system
```

### kubectl-based Uninstall

```bash
kubectl delete -f https://raw.githubusercontent.com/cloudnative-pg/cloudnative-pg/release-1.20/releases/cnpg-1.20.0.yaml
```

:::warning
Uninstalling the operator will not delete your PostgreSQL clusters. You must manually delete them first if desired.
:::

## Troubleshooting

### Common Issues

#### Operator Not Starting

```bash
# Check operator logs
kubectl logs -n cnpg-system deployment/cnpg-controller-manager

# Check events
kubectl get events -n cnpg-system --sort-by='.lastTimestamp'
```

#### CRDs Not Installed

```bash
# Verify CRDs
kubectl get crd | grep postgresql.cnpg.io

# Reinstall if missing
kubectl apply -f https://raw.githubusercontent.com/cloudnative-pg/cloudnative-pg/release-1.20/releases/cnpg-1.20.0.yaml
```

#### Permission Issues

```bash
# Check RBAC
kubectl get clusterrole,clusterrolebinding | grep cnpg

# Verify service account
kubectl get serviceaccount -n cnpg-system
```

### Getting Help

If you encounter issues:

1. **Check the logs** - Operator and instance manager logs
2. **Review documentation** - This guide and API reference
3. **Community support** - GitHub discussions and Slack
4. **File an issue** - GitHub issues for bugs

## Next Steps

After successful installation:

1. **Deploy your first cluster** - Follow the [Quick Start](../docs/quickstart.md) guide
2. **Configure monitoring** - Set up Prometheus and Grafana
3. **Set up backups** - Configure backup and recovery
4. **Review security** - Implement TLS and RBAC

For production deployments, make sure to review the Security and Backup & Recovery sections. 