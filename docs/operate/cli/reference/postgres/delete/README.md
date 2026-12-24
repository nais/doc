# nais postgres delete

```bash title="Usage"
nais postgres delete POSTGRES [flags]
```

Irreversibly delete a Postgres and all its data and backups. Workloads and bindings must no longer reference it.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the Postgres instance to delete |

## Options

`-y`, `--yes` (`bool`)
:   Confirm irreversible deletion without a prompt.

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
# Request deletion of an entire Postgres after removing its consumers.
nais postgres delete my-postgres -t my-team -e dev-gcp
```
