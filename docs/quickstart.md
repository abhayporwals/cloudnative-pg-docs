---
sidebar_position: 5
---

# Quick Start

This section guides you through testing a PostgreSQL cluster on your local machine by
deploying CloudNativePG on a local Kubernetes cluster
using either [Kind](https://kind.sigs.k8s.io/) or
[Minikube](https://kubernetes.io/docs/setup/learning-environment/minikube/).

:::warning
The instructions contained in this section are for demonstration,
testing, and practice purposes only and must not be used in production.
:::

Like any other Kubernetes application, CloudNativePG is deployed using
regular manifests written in YAML.

By following the instructions on this page you should be able to start a PostgreSQL
cluster on your local Kubernetes installation and experiment with it.

:::important
Make sure that you have `kubectl` installed on your machine in order
to connect to the Kubernetes cluster. Please follow the Kubernetes documentation
on [how to install `kubectl`](https://kubernetes.io/docs/tasks/tools/install-kubectl/).
:::

## Part 1: Setup the local Kubernetes playground

The first part is about installing Minikube or Kind. Please spend some time
reading about the systems and decide which one to proceed with.
After setting up one of them, please proceed with part 2.

We also provide instructions for setting up monitoring with Prometheus and
Grafana for local testing/evaluation, in [part 4](#part-4-monitor-clusters-with-prometheus-and-grafana)

### Minikube

Minikube is a tool that makes it easy to run Kubernetes locally. Minikube runs a
single-node Kubernetes cluster inside a Virtual Machine (VM) on your laptop for
users looking to try out Kubernetes or develop with it day-to-day. Normally, it
is used in conjunction with VirtualBox.

You can find more information in the official [Kubernetes documentation on how to
install Minikube](https://kubernetes.io/docs/tasks/tools/install-minikube) in your local personal environment.
When you installed it, run the following command to create a minikube cluster:

```bash
minikube start
```

This will create the Kubernetes cluster, and you will be ready to use it.
Verify that it works with the following command:

```bash
kubectl get nodes
```

You will see one node called `minikube`.

### Kind

If you do not want to use a virtual machine hypervisor, then Kind is a tool for running
local Kubernetes clusters using Docker container "nodes" (Kind stands for "Kubernetes IN Docker" indeed).

Install `kind` on your environment following the instructions in the [Quickstart](https://kind.sigs.k8s.io/docs/user/quick-start),
then create a Kubernetes cluster with:

```bash
kind create cluster --name pg
```

## Part 2: Install CloudNativePG

Now that you have a Kubernetes installation up and running
on your laptop, you can proceed with CloudNativePG installation.

Please refer to the ["Installation"](../docs/installation-upgrade.md) section and then proceed
with the deployment of a PostgreSQL cluster.

## Part 3: Deploy a PostgreSQL cluster

As with any other deployment in Kubernetes, to deploy a PostgreSQL cluster
you need to apply a configuration file that defines your desired `Cluster`.

The following sample file defines a simple `Cluster` using the default storage class to allocate
disk space:

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: cluster-example
spec:
  instances: 3

  storage:
    size: 1Gi
```

:::note
For more detailed information about the available options, please refer
to the API Reference section.
:::

## Part 4: Monitor clusters with Prometheus and Grafana

For local testing and evaluation, you can set up monitoring with Prometheus and Grafana.

### Install Prometheus Operator

```bash
kubectl create namespace monitoring
kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/kube-prometheus/main/manifests/setup/0-namespace.yaml
kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/kube-prometheus/main/manifests/setup/
kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/kube-prometheus/main/manifests/
```

### Access Grafana

```bash
kubectl port-forward -n monitoring svc/grafana 3000:3000
```

Then open your browser and go to `http://localhost:3000`. The default credentials are:
- Username: `admin`
- Password: `admin`

## Next Steps

Now that you have a basic PostgreSQL cluster running, you can:

1. **Explore the Architecture** - Learn about how CloudNativePG works
2. **Configure Security** - Set up TLS certificates and RBAC
3. **Set up Backup & Recovery** - Configure automated backups
4. **Monitor Your Cluster** - Set up Prometheus and Grafana dashboards
5. **Scale Your Cluster** - Add more replicas for high availability

For production deployments, make sure to review the Security and Backup & Recovery sections. 