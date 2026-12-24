# nais postgres create

```bash title="Usage"
nais postgres create POSTGRES [flags]
```

Create a new Postgres instance. Provisioning continues asynchronously.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the new Postgres instance |

## Options

`--cpu` (`string`)
:   Requested CPU, e.g. 100m.

`--disk-size` (`string`)
:   Requested disk size, e.g. 10Gi.

`--high-availability` (`bool`)
:   Enable high availability (third instance and synchronous replication).

`--memory` (`string`)
:   Requested memory, e.g. 512Mi.

`--recovery-window-days` (`int`)
:   Point-in-time recovery window in days (2-30). Defaults to the platform default.

`--version` (`string`)
:   PostgreSQL major version (18).

`-y`, `--yes` (`bool`)
:   Confirm without a prompt.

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
# Select the destination environment interactively and create a Postgres with platform defaults.
nais postgres create my-postgres -t my-team

# Create a Postgres in a specific environment.
nais postgres create my-postgres -t my-team -e dev-gcp

# Create a Postgres that can be restored up to 14 days back in time.
nais postgres create my-postgres -t my-team -e dev-gcp --recovery-window-days 14

# Create a highly available Postgres with custom resources.
nais postgres create my-postgres -t my-team -e dev-gcp --high-availability --cpu 100m --memory 512Mi --disk-size 10Gi
```
