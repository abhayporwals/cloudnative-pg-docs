---
sidebar_position: 1
---

# CloudNativePG

CloudNativePG (CNPG) is an open-source
[operator](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/)
designed to manage [PostgreSQL](https://www.postgresql.org/) workloads on any
supported [Kubernetes](https://kubernetes.io) cluster.
It fosters cloud-neutrality through seamless deployment in private, public,
hybrid, and multi-cloud environments via its
distributed topology feature.

Built around DevOps principles, CloudNativePG embraces declarative
configuration and immutable infrastructure, ensuring reliability and automation
in database management.

At its core, CloudNativePG introduces a custom Kubernetes resource called
`Cluster`, representing a PostgreSQL cluster with:

- A single primary instance for write operations.
- Optional replicas for High Availability and read scaling.

These instances reside within a Kubernetes namespace, allowing applications to
connect seamlessly using operator-managed services. Failovers and switchovers
occur transparently, eliminating the need for manual intervention.

For applications inside the Kubernetes cluster, CNPG provides a microservice
database approach, enabling co-location of PostgreSQL clusters and applications
in the same namespace for optimized access.
For applications outside the cluster, CNPG offers flexible connectivity through
service templates and `LoadBalancer` services for direct TCP exposure.
Additionally, web applications can take advantage of the native connection
pooler based on PgBouncer.

CloudNativePG was originally built by [EDB](https://www.enterprisedb.com), then
released open source under Apache License 2.0.
The [source code repository is in GitHub](https://github.com/cloudnative-pg/cloudnative-pg).

:::note
Based on the Operator Capability Levels model,
users can expect a "Level V - Auto Pilot" subset of capabilities from the
CloudNativePG Operator.
:::

## Supported Kubernetes distributions

Each minor release of CloudNativePG is designed to work with a range of
Kubernetes versions, usually the ones supported by the CNCF at the time the
minor version was first released.

Please refer to the "Supported releases" page for details.

## Container images

The [CloudNativePG community](https://github.com/cloudnative-pg) maintains
container images for both the operator and PostgreSQL (the operand).

### Operator

The CloudNativePG operator container images are available on the
[`cloudnative-pg` project's GitHub Container Registry](https://github.com/cloudnative-pg/cloudnative-pg/pkgs/container/cloudnative-pg)
in three different flavors:

- Debian 12 distroless
- Red Hat UBI 9 micro (suffix `-ubi9`)

Red Hat UBI images are primarily intended for OLM consumption.

All container images are signed and include SBOM and provenance attestations,
provided separately for each architecture.

### Operands

The PostgreSQL operand container images are available for all
[PGDG supported versions of PostgreSQL](https://www.postgresql.org/),
across multiple architectures, directly from the
[`postgres-containers` project's GitHub Container Registry](https://github.com/cloudnative-pg/postgres-containers/pkgs/container/postgresql).

The [`minimal`](https://github.com/cloudnative-pg/postgres-containers#minimal-images)
and [`standard`](https://github.com/cloudnative-pg/postgres-containers#standard-images)
container images are signed and include SBOM and provenance attestations,
provided separately for each architecture.

Weekly jobs ensure that critical vulnerabilities (CVEs) in the entire stack are
promptly addressed.

Additionally, the community provides images for the PostGIS extension.

## Main features

- **Direct integration with the Kubernetes API server** for High Availability,
  eliminating the need for external tools.
- **Self-healing capabilities**, including:
    - Automated failover by promoting the most aligned replica.
    - Automatic recreation of failed replicas.
- **Planned switchover** of the primary instance by promoting a selected replica.
- **Declarative management** of key PostgreSQL configurations, including:
    - PostgreSQL settings.
    - Roles, users, and groups.
    - Databases, extensions, and schemas.
    - Tablespaces (including temporary tablespaces).
- **Flexible instance definition**, supporting any number of instances (minimum 1, maximum 15).
- **Native connection pooling** with PgBouncer integration.
- **Comprehensive backup and recovery** with support for multiple storage backends.
- **Advanced monitoring and observability** with Prometheus metrics and Grafana dashboards.
- **Multi-version PostgreSQL support** with seamless upgrade paths.
- **Security-first approach** with TLS encryption, certificate management, and RBAC integration.

## Quick Start

Ready to get started? Check out our Quick Start Guide to deploy your first PostgreSQL cluster on Kubernetes.

## Architecture

Learn about the Architecture of CloudNativePG and how it integrates with Kubernetes.

## Community

Join our community:
- [GitHub Discussions](https://github.com/cloudnative-pg/cloudnative-pg/discussions)
- [Slack Channel](https://cloud-native.slack.com/archives/C02V9A1N9DD)
- [Contributing Guide](https://github.com/cloudnative-pg/cloudnative-pg/blob/main/CONTRIBUTING.md)
