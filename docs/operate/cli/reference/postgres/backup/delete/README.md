# nais postgres backup delete

```bash title="Usage"
nais postgres backup delete BACKUP [flags]
```

Irreversibly delete a standalone backup. Databases already restored from it are not affected. Cleanup continues asynchronously.

## Arguments

| Argument | Description |
| --- | --- |
| `BACKUP` | Name of the backup to delete |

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
# Delete a backup.
nais postgres backup delete my-backup -t my-team -e dev-gcp
```
