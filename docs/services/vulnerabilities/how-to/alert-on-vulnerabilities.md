---
description: Set up Prometheus or Grafana alerts for critical and known exploited vulnerabilities in your workloads.
tags: [how-to, vulnerabilities, alerting, prometheus, grafana]
---

# Alert on vulnerabilities

Use Nais workload metrics to alert your team when vulnerabilities exceed your chosen thresholds. Each vulnerability is counted once per workload and canonical ID, using its highest severity. Suppressed vulnerabilities are excluded.

!!! warning "Migration"
    Replace `workload_cluster`, `workload_namespace`, and `workload_name` selectors with `environment`, `team`, and `workload`. The `workload_type` label is no longer exported, and severity `UNASSIGNED` is now `UNKNOWN`.

    The metrics `nais_workload_vulnerabilities_priority` and `nais_workload_risk_score` are no longer exported. Replace rules that use them with severity or KEV alerts, choosing thresholds for your team's needs.

    Rules that still use the old labels match nothing and never fire. For example, replace:

    ```promql
    sum by (workload_name, workload_cluster, severity) (nais_workload_vulnerabilities{severity="CRITICAL", workload_namespace="<MY-TEAM>"}) > 0
    ```

    with:

    ```promql
    max by (environment, team, workload) (nais_workload_vulnerabilities{severity="CRITICAL", team="<MY-TEAM>"}) > 0
    ```

    Use `max` instead of `sum`, and `team` instead of `workload_namespace`. You do not need a `k8s_cluster_name` selector: it is added to the rule automatically, and any value you set is replaced.

Use `max`, not `sum`, across replicas: each replica exports counts for the same workloads.

Each series has the labels `environment`, `team` and `workload`, and `nais_workload_vulnerabilities` also has `severity`. Like your other metrics, each series also has `k8s_cluster_name` (the workload's cluster) and `namespace` (the team).

A `PrometheusRule` only sees workloads in the environment where the rule is deployed. To cover workloads in several environments, deploy the rule to each of them.

## Prerequisites

- Your workload has an SBOM generated via [nais/docker-build-push](sbom.md)
- You are familiar with [basic Prometheus alerting](../../../observability/alerting/how-to/prometheus-basic.md)

## Alert on critical vulnerabilities

Create a `PrometheusRule` in your namespace that triggers an alert when the number of critical vulnerabilities exceeds zero.

???+ note ".nais/alert-vulnerabilities.yaml"

    ```yaml
    apiVersion: monitoring.coreos.com/v1
    kind: PrometheusRule
    metadata:
      name: vulnerability-alerts
      namespace: <MY-TEAM>
      labels:
        team: <MY-TEAM>
    spec:
      groups:
        - name: vulnerability-alerts
          rules:
            - alert: CriticalVulnerability
              expr: max by (environment, team, workload) (nais_workload_vulnerabilities{severity="CRITICAL", team="<MY-TEAM>"}) > 0
              for: 10m
              annotations:
                summary: "Critical vulnerability detected in {{ $labels.workload }} ({{ $labels.environment }})"
                consequence: "The workload is running with one or more critical vulnerabilities."
                action: "Go to Nais Console and handle the vulnerability for {{ $labels.workload }}."
              labels:
                namespace: <MY-TEAM>
                severity: critical
    ```

## Alert on known exploitation

Use `nais_workload_vulnerabilities_kev` to alert on vulnerabilities listed in the [CISA KEV catalog :octicons-link-external-16:](https://www.cisa.gov/known-exploited-vulnerabilities-catalog).

The KEV series is absent until the catalog is loaded. An absent series does not mean zero known exploited vulnerabilities.

???+ note ".nais/alert-kev-vulnerabilities.yaml"

    ```yaml
    apiVersion: monitoring.coreos.com/v1
    kind: PrometheusRule
    metadata:
      name: kev-vulnerability-alerts
      namespace: <MY-TEAM>
      labels:
        team: <MY-TEAM>
    spec:
      groups:
        - name: kev-vulnerability-alerts
          rules:
            - alert: KnownExploitedVulnerability
              expr: max by (environment, team, workload) (nais_workload_vulnerabilities_kev{team="<MY-TEAM>"}) > 0
              for: 10m
              annotations:
                summary: "Known exploited vulnerability detected in {{ $labels.workload }} ({{ $labels.environment }})"
                consequence: "The workload has one or more vulnerabilities with known exploitation."
                action: "Open Nais Console and handle the vulnerability for {{ $labels.workload }}."
              labels:
                namespace: <MY-TEAM>
                severity: critical
    ```

## Activate alerts

Deploy the rule to every environment where your workloads run.

=== "Automatically"
    Add the rule file to your application repository and deploy it with [Nais GitHub Action](../../../build/how-to/build-and-deploy.md) to each environment.

=== "Manually"
    Apply the rule file you created, for example:

    ```bash
    kubectl apply -f .nais/alert-kev-vulnerabilities.yaml
    ```

## Send alerts to a dedicated Slack channel

By default, alerts are sent to your team's standard Slack channel. If you want to send vulnerability alerts to a dedicated channel, create an `AlertmanagerConfig`.

See [Advanced Prometheus alerting](../../../observability/alerting/how-to/prometheus-advanced.md) for a complete example with a custom Slack channel and webhook.

## Create alerts in Grafana

Alternatively, you can create alerts directly in Grafana without deploying Kubernetes resources:

1. Open Grafana and go to **Alerting → Alert rules**
2. Click **New alert rule**
3. Select the Prometheus/Mimir data source that contains `nais_workload_*` metrics and use e.g.:
   ```promql
   max by (environment, team, workload) (nais_workload_vulnerabilities_kev{team="<MY-TEAM>"})
   ```
4. Set the threshold and connect to a Slack contact point

A Grafana alert rule is not deployed to an environment, so it is not limited to one. Keep `environment` in the `by` clause to get one alert per environment.

See [Create alert in Grafana](../../../observability/alerting/how-to/grafana.md) for a complete step-by-step guide.

## Check metric coverage

Check scan coverage in Nais Console before treating a missing series as a clean workload. Workloads without a scanned image have no series. Scanned workloads export all five severity values (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `UNKNOWN`), including zeros.

??? note "Metric update delay"
    New scans and suppressions appear in metrics at the next successful refresh, up to 5 minutes later, plus normal metrics propagation time. Alerts clear only after Prometheus collects the updated metrics. New advisories appear after the next vulnerability database update and rescan, followed by a metrics refresh.

## Learn more

- [Basic Prometheus alerting](../../../observability/alerting/how-to/prometheus-basic.md)
- [Advanced Prometheus alerting](../../../observability/alerting/how-to/prometheus-advanced.md)
- [Create alert in Grafana](../../../observability/alerting/how-to/grafana.md)
