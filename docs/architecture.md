---
sidebar_position: 3
---

# Architecture

:::note
For a deeper understanding, we recommend reading our article on the CNCF
blog post titled ["Recommended Architectures for PostgreSQL in Kubernetes"](https://www.cncf.io/blog/2023/09/29/recommended-architectures-for-postgresql-in-kubernetes/),
which provides valuable insights into best practices and design
considerations for PostgreSQL deployments in Kubernetes.
:::

This documentation page provides an overview of the key architectural
considerations for implementing a robust business continuity strategy when
deploying PostgreSQL in Kubernetes. These considerations include:

- **[Deployments in _stretched_](#multi-availability-zone-kubernetes-clusters)
  vs. [_non-stretched_ clusters](#single-availability-zone-kubernetes-clusters)**:
  Evaluating the differences between deploying in stretched clusters (across 3
  or more availability zones) versus non-stretched clusters (within a single
  availability zone).
- [**Reservation of `postgres` worker nodes**](#reserving-nodes-for-postgresql-workloads): Isolating PostgreSQL workloads by
  dedicating specific worker nodes to `postgres` tasks, ensuring optimal
  performance and minimizing interference from other workloads.
- [**PostgreSQL architectures within a single Kubernetes cluster**](#postgresql-architecture):
  Designing effective PostgreSQL deployments within a single Kubernetes cluster
  to meet high availability and performance requirements.
- [**PostgreSQL architectures across Kubernetes clusters for disaster recovery**](#deployments-across-kubernetes-clusters):
  Planning and implementing PostgreSQL architectures that span multiple
  Kubernetes clusters to provide comprehensive disaster recovery capabilities.

## Synchronizing the state

PostgreSQL is a database management system and, as such, it needs to be treated
as a **stateful workload** in Kubernetes. While stateless applications
mainly use traffic redirection to achieve High Availability (HA) and
Disaster Recovery (DR), in the case of a database, state must be replicated in
multiple locations, preferably in a continuous and instantaneous way, by
adopting either of the following two strategies:

- *storage-level replication*, normally persistent volumes
- *application-level replication*, in this specific case PostgreSQL

CloudNativePG relies on application-level replication, for a simple reason: the
PostgreSQL database management system comes with robust and reliable
built-in **physical replication** capabilities based on **Write Ahead Log (WAL)
shipping**, which have been used in production by millions of users all over
the world for over a decade.

PostgreSQL supports both asynchronous and synchronous streaming replication
over the network, as well as asynchronous file-based log shipping (normally
used as a fallback option, for example, to store WAL files in an object store).
Replicas are usually called *standby servers* and can also be used for
read-only workloads, thanks to the *Hot Standby* feature.

:::important
**We recommend against storage-level replication with PostgreSQL**, although
CloudNativePG allows you to adopt that strategy. For more information, please refer
to the talk given by Chris Milsted and Gabriele Bartolini at KubeCon NA 2022 entitled
["Data On Kubernetes, Deploying And Running PostgreSQL And Patterns For Databases In a Kubernetes Cluster"](https://www.youtube.com/watch?v=99uSJXkKpeI&ab_channel=CNCF%5BCloudNativeComputingFoundation%5D)
where this topic was covered in detail.
:::

## Kubernetes architecture

Kubernetes natively provides the possibility to span separate physical
locations - also known as data centers, failure zones, or more frequently
**availability zones** - connected to each other via redundant, low-latency,
private network connectivity.

Being a distributed system, the recommended minimum number of availability
zones for a Kubernetes cluster is three (3), in order to make the control
plane resilient to the failure of a single zone.
For details, please refer to
["Running in multiple zones"](https://kubernetes.io/docs/setup/best-practices/multiple-zones/).
This means that **each data center is active at any time** and can run workloads
simultaneously.

:::note
Most of the public Cloud Providers' managed Kubernetes services already
provide 3 or more availability zones in each region.
:::

### Multi-availability zone Kubernetes clusters

The multi-availability zone Kubernetes architecture with three (3) or more
zones is the one that we recommend for PostgreSQL usage.
This scenario is typical of Kubernetes services managed by Cloud Providers.

<!-- Image removed: Kubernetes cluster spanning over 3 independent data centers -->

Such an architecture enables the CloudNativePG operator to control the full
lifecycle of a `Cluster` resource across the zones within a single Kubernetes
cluster, by treating all the availability zones as active: this includes, among
other operations,
scheduling the workloads in a declarative manner (based on
affinity rules, tolerations and node selectors), automated failover,
self-healing, and updates. All will work seamlessly across the zones in a single
Kubernetes cluster.

Please refer to the ["PostgreSQL architecture"](#postgresql-architecture)
section below for details on how you can design your PostgreSQL clusters within
the same Kubernetes cluster through shared-nothing deployments at the storage,
worker node, and availability zone levels.

## PostgreSQL Architecture

CloudNativePG supports several PostgreSQL architectures to meet different requirements:

### Single Primary with Replicas

The most common architecture consists of:
- **1 Primary instance** - Handles all write operations
- **N Replica instances** - Handle read operations and provide high availability

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgresql-cluster
spec:
  instances: 3  # 1 primary + 2 replicas
  storage:
    size: 10Gi
```

### High Availability Configuration

For production environments, we recommend:
- **3 instances minimum** for high availability
- **Cross-zone deployment** for disaster recovery
- **Synchronous replication** for data consistency

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: ha-postgresql-cluster
spec:
  instances: 3
  postgresql:
    parameters:
      synchronous_commit: "on"
      synchronous_standby_names: "*"
  storage:
    size: 100Gi
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchExpressions:
              - key: cnpg.io/cluster
                operator: In
                values:
                  - ha-postgresql-cluster
          topologyKey: kubernetes.io/hostname
```

## Key Components

### Operator

The CloudNativePG operator is responsible for:
- **Cluster lifecycle management** - Creating, updating, and deleting PostgreSQL clusters
- **High availability** - Managing failovers and switchovers
- **Backup and recovery** - Coordinating backup operations
- **Monitoring** - Collecting metrics and health information

### Instance Manager

Each PostgreSQL instance runs an instance manager that:
- **Manages PostgreSQL processes** - Starting, stopping, and monitoring PostgreSQL
- **Handles replication** - Managing WAL shipping and streaming replication
- **Coordinates with the operator** - Reporting status and receiving commands

### Connection Pooler

CloudNativePG includes a built-in PgBouncer connection pooler that:
- **Improves performance** - Reduces connection overhead
- **Provides load balancing** - Distributes read queries across replicas
- **Enhances scalability** - Manages connection limits efficiently

## Network Architecture

### Internal Communication

- **Operator ↔ Instance Manager**: Kubernetes API and direct HTTP communication
- **Primary ↔ Replicas**: PostgreSQL streaming replication
- **Applications ↔ PostgreSQL**: Kubernetes services and direct connections

### External Access

- **LoadBalancer services** for external access
- **NodePort services** for development environments
- **Ingress controllers** for web-based applications

## Storage Architecture

### Persistent Volumes

CloudNativePG uses Kubernetes Persistent Volumes for:
- **Data storage** - PostgreSQL data directory
- **WAL storage** - Write-ahead log files
- **Backup storage** - Backup files and archives

### Storage Classes

Recommended storage classes:
- **SSD-based storage** for production workloads
- **Network-attached storage** for high availability
- **Local storage** for development and testing

## Security Architecture

### Authentication

- **Kubernetes RBAC** for operator access
- **PostgreSQL authentication** for database access
- **Certificate-based authentication** for secure connections

### Encryption

- **TLS encryption** for network communication
- **Data encryption at rest** using storage encryption
- **Backup encryption** for sensitive data

## Monitoring and Observability

### Metrics

CloudNativePG exposes metrics for:
- **PostgreSQL performance** - Query statistics, connection counts
- **Cluster health** - Instance status, replication lag
- **Resource usage** - CPU, memory, disk usage

### Logging

Comprehensive logging for:
- **Operator operations** - Cluster lifecycle events
- **PostgreSQL logs** - Database operations and errors
- **Instance manager logs** - Process management events

## Disaster Recovery

### Backup Strategy

- **Continuous WAL archiving** for point-in-time recovery
- **Scheduled base backups** for full recovery
- **Cross-region backup storage** for disaster recovery

### Recovery Procedures

- **Automated failover** within the same cluster
- **Manual failover** to standby clusters
- **Point-in-time recovery** from backups

This architecture provides a robust, scalable, and maintainable PostgreSQL deployment on Kubernetes that meets enterprise requirements for high availability, security, and disaster recovery. 