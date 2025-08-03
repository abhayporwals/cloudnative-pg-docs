---
sidebar_position: 1
---

# Samples & Examples

This page provides practical examples and sample configurations for common CloudNativePG use cases.

## Basic Cluster Examples

### Simple 3-Instance Cluster

A basic PostgreSQL cluster with 3 instances (1 primary + 2 replicas):

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgresql-cluster
spec:
  instances: 3
  storage:
    size: 10Gi
```

### Cluster with Custom PostgreSQL Version

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgresql-15-cluster
spec:
  instances: 3
  imageName: ghcr.io/cloudnative-pg/postgresql:15.5
  storage:
    size: 20Gi
```

### Cluster with Resource Limits

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: resource-limited-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  resources:
    requests:
      cpu: 500m
      memory: 1Gi
    limits:
      cpu: 2000m
      memory: 4Gi
```

## High Availability Examples

### Multi-Zone High Availability

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: ha-multi-zone-cluster
spec:
  instances: 3
  storage:
    size: 100Gi
  postgresql:
    parameters:
      synchronous_commit: "on"
      synchronous_standby_names: "*"
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchExpressions:
              - key: cnpg.io/cluster
                operator: In
                values:
                  - ha-multi-zone-cluster
          topologyKey: topology.kubernetes.io/zone
```

### Cluster with Node Affinity

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: node-affinity-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
        - matchExpressions:
          - key: node-role.kubernetes.io/postgres
            operator: In
            values:
            - "true"
```

## Security Examples

### Cluster with TLS Encryption

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: tls-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  postgresql:
    parameters:
      ssl: "on"
      ssl_cert_file: "/etc/postgresql/server.crt"
      ssl_key_file: "/etc/postgresql/server.key"
  certificates:
    serverTLSSecret: postgresql-server-tls
    replicationTLSSecret: postgresql-replication-tls
```

### Cluster with Custom Roles

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: custom-roles-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  bootstrap:
    initdb:
      database: appdb
      owner: appuser
      secret:
        name: postgresql-app-secret
  postgresql:
    parameters:
      max_connections: "200"
```

## Backup and Recovery Examples

### Cluster with WAL Archiving

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: wal-archive-cluster
spec:
  instances: 3
  storage:
    size: 100Gi
  postgresql:
    parameters:
      archive_mode: "on"
      archive_command: "wal-g wal-push %p"
  walStorage:
    size: 10Gi
```

### Cluster with Backup Configuration

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: backup-cluster
spec:
  instances: 3
  storage:
    size: 100Gi
  backup:
    retentionPolicy: "30d"
    volumeSnapshot:
      className: csi-aws-vsc
```

## Monitoring Examples

### Cluster with Monitoring Labels

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: monitored-cluster
  labels:
    app: postgresql
    environment: production
    team: database
spec:
  instances: 3
  storage:
    size: 50Gi
  monitoring:
    enabled: true
    disableDefaultQueries: false
```

## Connection Pooling Examples

### Cluster with PgBouncer

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: pooler-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  pooler:
    enabled: true
    instances: 2
    resources:
      requests:
        cpu: 100m
        memory: 128Mi
      limits:
        cpu: 500m
        memory: 512Mi
```

## Application Integration Examples

### Cluster with Application Database

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: app-database
spec:
  instances: 3
  storage:
    size: 50Gi
  bootstrap:
    initdb:
      database: myapp
      owner: myapp_user
      secret:
        name: app-database-secret
  postgresql:
    parameters:
      shared_preload_libraries: "pg_stat_statements"
```

### Cluster with Extensions

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: extensions-cluster
spec:
  instances: 3
  storage:
    size: 50Gi
  bootstrap:
    initdb:
      database: appdb
      owner: appuser
      secret:
        name: app-secret
  postgresql:
    parameters:
      shared_preload_libraries: "pg_stat_statements,pgcrypto"
```

## Complete Production Example

Here's a comprehensive example for a production PostgreSQL cluster:

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: production-postgresql
  labels:
    app: postgresql
    environment: production
    team: database
spec:
  instances: 5
  imageName: ghcr.io/cloudnative-pg/postgresql:15.5
  
  storage:
    size: 500Gi
    storageClass: ssd-storage-class
  
  postgresql:
    parameters:
      max_connections: "500"
      shared_buffers: "2GB"
      effective_cache_size: "6GB"
      maintenance_work_mem: "256MB"
      checkpoint_completion_target: "0.9"
      wal_buffers: "16MB"
      default_statistics_target: "100"
      random_page_cost: "1.1"
      effective_io_concurrency: "200"
      work_mem: "4MB"
      min_wal_size: "1GB"
      max_wal_size: "4GB"
      max_worker_processes: "8"
      max_parallel_workers_per_gather: "4"
      max_parallel_workers: "8"
      max_parallel_maintenance_workers: "4"
  
  resources:
    requests:
      cpu: 2000m
      memory: 4Gi
    limits:
      cpu: 4000m
      memory: 8Gi
  
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchExpressions:
              - key: cnpg.io/cluster
                operator: In
                values:
                  - production-postgresql
          topologyKey: topology.kubernetes.io/zone
  
  backup:
    retentionPolicy: "30d"
    volumeSnapshot:
      className: csi-aws-vsc
  
  monitoring:
    enabled: true
  
  pooler:
    enabled: true
    instances: 3
    resources:
      requests:
        cpu: 500m
        memory: 512Mi
      limits:
        cpu: 1000m
        memory: 1Gi
```

## Next Steps

- **Deploy a sample cluster** - Try one of the examples above
- **Customize for your needs** - Modify the configurations to match your requirements
- **Explore advanced features** - Check out the Configuration section
- **Set up monitoring** - Configure Prometheus and Grafana dashboards 