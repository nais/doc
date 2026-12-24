# nais postgres get

```bash title="Usage"
nais postgres get POSTGRES [flags]
```

Show configured settings and a coarse platform-reported status, not SQL connectivity, workload readiness, or completion of end-to-end resource updates. Omitted resource requests are not configured; defaults are not inferred. Detailed provisioning stages are unavailable.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the Postgres instance to inspect |

## Options

`-o`, `--output` (`string`)
:   Format output (table or json).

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
# Describe a Postgres in a specific environment.
nais postgres get my-postgres -t my-team -e dev-gcp

# Resolve the environment of an existing Postgres and show configuration as JSON.
nais postgres get my-postgres -t my-team --output json
```
