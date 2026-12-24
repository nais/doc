# nais apply

```bash title="Usage"
nais apply PATH [flags]
```

Apply Nais resource manifests (YAML) to a specific team and environment.
Accepts a single file or a directory containing multiple manifests.

For a single file, repeat --mixin to merge multiple YAML files in the order
provided. Later values win, but lists are concatenated without deduplication:
the same environment variable name in two mixins produces two list entries,
not an overwrite. Use --set to replace a list or update an existing entry.

Explicit --mixin flags disable automatic loading of &lt;base&gt;.&lt;env&gt;.yaml.
Include the environment mixin explicitly if it should also be applied.
The processing order is always base, mixins in the order provided, all --set
overrides, then all --append operations, regardless of flag positions.

When a directory is given, mixin files (&lt;base&gt;.&lt;env&gt;.yaml) are auto-loaded
and --set/--append/--mixin flags are disabled.

## Arguments

| Argument | Description |
| --- | --- |
| `PATH` | Path to a Nais manifest file or directory to apply<br>Shell completion suggests files ending in `.yaml`, `.yml` |

## Options

`--allow-ignored-fields` (`bool`)
:   Warn instead of failing when a manifest contains fields that nais apply ignores (e.g. `METADATA.NAMESPACE` or `METADATA.ANNOTATIONS`).

`--append` (`stringArray`)
:   Append one YAML value to a list as `KEY=VALUE` (e.g. spec.env={name: LOG_LEVEL, value: debug}). Creates missing lists. Can be repeated; applied in order after all --set overrides.

`--dry-run` (`bool`)
:   Preview which resources would be applied without making any changes.

`--mixin` (`stringSlice`)
:   YAML `FILE` deep-merged over the base manifest. Can be repeated; applied in order, with later values winning and lists concatenated. If omitted, an adjacent &lt;base&gt;.&lt;env&gt;.yaml is auto-loaded when present.

`--set` (`stringArray`)
:   Replace a field as `KEY=VALUE` using a dotted path with optional zero-based list indices (e.g. spec.env[0].value=debug). Values are parsed as YAML, including lists and maps. Can be repeated; applied in order.

`--timeout` (`duration`)
:   Maximum time to wait for resources to become ready when `--WAIT` is set. Examples: 30s, 5m, 10m.

`--wait` (`bool`)
:   Wait for applied resources to become ready before returning. Currently supported for `APPLICATION` resources; other kinds are skipped.

## Inherited options

`--config` (`string`)
:   Specify the `PATH` to the configuration file.

`--confirm-login` (`bool`)
:   Ask for confirmation before starting required login flows. Interactive terminals only.

`-e`, `--environment` (`string`)
:   Select or filter by Nais `ENVIRONMENT`, for example dev-gcp or prod-gcp. Overrides the environment configured with nais defaults set environment.

`--no-colors` (`bool`)
:   Disable colors in the output.

`--non-interactive` (`bool`)
:   Disable framework and context-aware prompts.

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.

## Examples

```bash
# Merge multiple mixins in order; later values win and lists are concatenated.
nais apply app.yaml --environment dev-fss --team nais --mixin app.dev-fss.yaml --mixin app.q2.yaml

# Replace the environment variable list.
nais apply app.yaml --environment dev-gcp --team nais --set 'spec.env=[{name: LOG_LEVEL, value: debug}]'

# Update a field in an existing list element.
nais apply app.yaml --environment dev-gcp --team nais --set 'spec.env[0].value=debug'

# Append an environment variable without replacing existing entries.
nais apply app.yaml --environment dev-gcp --team nais --append 'spec.env={name: LOG_LEVEL, value: debug}'
```
