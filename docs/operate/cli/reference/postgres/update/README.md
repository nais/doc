# nais postgres update

```bash title="Usage"
nais postgres update POSTGRES [flags]
```

Compare configured values with the requested changes before updating provided fields. Current resource values are configured requests, not effective runtime resources or SQL readiness. A subsequent nais apply may overwrite API updates on manifest-managed Postgres.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the Postgres instance to update |

## Options

`--cpu` (`string`)
:   Requested CPU, e.g. 100m.

`--disk-size` (`string`)
:   Requested disk size, e.g. 10Gi.

`--high-availability` (`string`)
:   Enable or disable high availability (true or false).

`--memory` (`string`)
:   Requested memory, e.g. 512Mi.

`--recovery-window-days` (`int`)
:   Point-in-time recovery window in days (2-30). Shortening permanently removes older backups.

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
# Change requested CPU and memory.
nais postgres update my-postgres -t my-team -e dev-gcp --cpu 200m --memory 1Gi

# Disable high availability.
nais postgres update my-postgres -t my-team -e dev-gcp --high-availability false

# Change the point-in-time recovery window to 14 days.
nais postgres update my-postgres -t my-team -e dev-gcp --recovery-window-days 14
```
