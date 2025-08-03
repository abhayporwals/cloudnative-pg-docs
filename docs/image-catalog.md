---
sidebar_position: 6
---

# Image Catalog

CloudNativePG provides a comprehensive catalog of PostgreSQL container images designed for Kubernetes deployments. This page details the available images and their characteristics.

## PostgreSQL Images

### Official PostgreSQL Images

CloudNativePG maintains official PostgreSQL images based on the PostgreSQL Global Development Group (PGDG) packages.

#### Image Repository

All PostgreSQL images are available from the GitHub Container Registry:

```
ghcr.io/cloudnative-pg/postgresql
```

#### Supported PostgreSQL Versions

CloudNativePG supports the following PostgreSQL versions:

| Version | Status | End of Life |
|---------|--------|-------------|
| PostgreSQL 16 | ✅ Supported | November 2028 |
| PostgreSQL 15 | ✅ Supported | November 2027 |
| PostgreSQL 14 | ✅ Supported | November 2026 |
| PostgreSQL 13 | ✅ Supported | November 2025 |
| PostgreSQL 12 | ⚠️ Limited Support | November 2024 |

#### Image Variants

##### Minimal Images

Minimal images contain only the essential PostgreSQL binaries and libraries:

```bash
ghcr.io/cloudnative-pg/postgresql:16.1
ghcr.io/cloudnative-pg/postgresql:15.5
ghcr.io/cloudnative-pg/postgresql:14.10
```

**Characteristics**:
- **Size**: ~50MB compressed
- **Security**: Distroless base image
- **Use case**: Production deployments
- **Features**: PostgreSQL only, no additional tools

##### Standard Images

Standard images include additional utilities and tools:

```bash
ghcr.io/cloudnative-pg/postgresql:16.1-standard
ghcr.io/cloudnative-pg/postgresql:15.5-standard
ghcr.io/cloudnative-pg/postgresql:14.10-standard
```

**Characteristics**:
- **Size**: ~100MB compressed
- **Security**: Distroless base image
- **Use case**: Development and debugging
- **Features**: PostgreSQL + utilities (pg_dump, pg_restore, etc.)

#### Architecture Support

All images support multiple architectures:

- **AMD64** (x86_64)
- **ARM64** (aarch64)
- **ARMv7** (arm32v7)

## Operator Images

### CloudNativePG Operator

The CloudNativePG operator is available in multiple variants:

#### Debian-based Images

```bash
ghcr.io/cloudnative-pg/cloudnative-pg:1.20.0
```

**Characteristics**:
- **Base**: Debian 12 distroless
- **Size**: ~50MB compressed
- **Security**: Minimal attack surface
- **Use case**: Production deployments

#### Red Hat UBI Images

```bash
ghcr.io/cloudnative-pg/cloudnative-pg:1.20.0-ubi9
```

**Characteristics**:
- **Base**: Red Hat UBI 9 micro
- **Size**: ~80MB compressed
- **Security**: Red Hat security patches
- **Use case**: OpenShift and Red Hat environments

## Extension Images

### PostGIS Extension

CloudNativePG provides PostGIS-enabled PostgreSQL images:

```bash
ghcr.io/cloudnative-pg/postgresql:16.1-postgis3.4
ghcr.io/cloudnative-pg/postgresql:15.5-postgis3.4
ghcr.io/cloudnative-pg/postgresql:14.10-postgis3.4
```

**Features**:
- **PostGIS**: Full spatial database support
- **GDAL**: Geospatial data abstraction library
- **Proj**: Cartographic projections library
- **GEOS**: Geometry engine

### TimescaleDB Extension

TimescaleDB images for time-series workloads:

```bash
ghcr.io/cloudnative-pg/postgresql:16.1-timescaledb2.11
ghcr.io/cloudnative-pg/postgresql:15.5-timescaledb2.11
```

**Features**:
- **TimescaleDB**: Time-series database extension
- **Hypertables**: Automatic partitioning
- **Continuous aggregates**: Materialized views for time-series data
- **Compression**: Automatic data compression

## Security Features

### Image Signing

All CloudNativePG images are signed using:

- **Cosign**: Keyless signing with OIDC
- **SBOM**: Software Bill of Materials
- **Provenance**: Build provenance attestations

### Vulnerability Scanning

Images are regularly scanned for vulnerabilities:

- **Automated scanning**: Daily vulnerability checks
- **CVE monitoring**: Critical vulnerability alerts
- **Patch management**: Rapid security updates
- **Compliance**: CIS benchmarks compliance

### Base Image Security

- **Distroless images**: Minimal attack surface
- **Non-root execution**: Security by default
- **Regular updates**: Security patch management
- **Multi-stage builds**: Optimized for security

## Using Images

### Specifying Images in Clusters

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgresql-cluster
spec:
  instances: 3
  imageName: ghcr.io/cloudnative-pg/postgresql:16.1
  storage:
    size: 10Gi
```

### Using Different Variants

```yaml
# Standard image with utilities
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgresql-standard
spec:
  instances: 3
  imageName: ghcr.io/cloudnative-pg/postgresql:16.1-standard
  storage:
    size: 10Gi
```

### Using Extension Images

```yaml
# PostGIS-enabled cluster
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: postgis-cluster
spec:
  instances: 3
  imageName: ghcr.io/cloudnative-pg/postgresql:16.1-postgis3.4
  storage:
    size: 50Gi
```

## Image Maintenance

### Update Policy

- **Security updates**: Released within 24 hours
- **Minor version updates**: Released within 1 week
- **Major version updates**: Released within 1 month
- **End-of-life**: 6 months notice before deprecation

### Version Compatibility

- **Operator compatibility**: Check version matrix
- **PostgreSQL compatibility**: Follow PostgreSQL release schedule
- **Extension compatibility**: Aligned with PostgreSQL versions
- **Kubernetes compatibility**: Tested with supported K8s versions

### Migration Guidelines

When upgrading PostgreSQL versions:

1. **Review compatibility**: Check application compatibility
2. **Test thoroughly**: Validate in staging environment
3. **Plan migration**: Use rolling update strategy
4. **Monitor closely**: Watch for issues during upgrade
5. **Rollback plan**: Prepare rollback procedures

## Custom Images

### Building Custom Images

You can build custom PostgreSQL images:

```dockerfile
FROM ghcr.io/cloudnative-pg/postgresql:16.1

# Add custom extensions
RUN apt-get update && apt-get install -y \
    postgresql-16-custom-extension \
    && rm -rf /var/lib/apt/lists/*

# Custom configuration
COPY custom-postgresql.conf /etc/postgresql/postgresql.conf
```

### Best Practices

- **Base on official images**: Use CloudNativePG images as base
- **Minimize layers**: Optimize Dockerfile for size
- **Security scanning**: Scan custom images regularly
- **Version tagging**: Use semantic versioning
- **Documentation**: Document customizations

## Troubleshooting

### Common Issues

#### Image Pull Errors

```bash
# Check image availability
docker pull ghcr.io/cloudnative-pg/postgresql:16.1

# Verify image digest
docker images --digests
```

#### Architecture Mismatch

```bash
# Check node architecture
kubectl get nodes -o wide

# Use multi-arch images
imageName: ghcr.io/cloudnative-pg/postgresql:16.1
```

#### Extension Issues

```bash
# Check extension availability
kubectl exec -it <pod-name> -- psql -c "\dx"

# Verify extension installation
kubectl exec -it <pod-name> -- ls /usr/share/postgresql/16/extension/
```

## Next Steps

- **Choose appropriate images** - Select based on your requirements
- **Plan image updates** - Schedule regular updates
- **Monitor security** - Stay informed about vulnerabilities
- **Test customizations** - Validate custom images thoroughly

For more information:
- **Image repository**: [GitHub Container Registry](https://github.com/cloudnative-pg/postgres-containers/pkgs/container/postgresql)
- **Security advisories**: [GitHub Security](https://github.com/cloudnative-pg/cloudnative-pg/security/advisories)
- **Release notes**: [GitHub Releases](https://github.com/cloudnative-pg/cloudnative-pg/releases) 