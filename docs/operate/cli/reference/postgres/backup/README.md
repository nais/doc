# nais postgres backup

```bash title="Usage"
nais postgres backup COMMAND
```

Standalone backups are kept for a chosen number of days, independent of the database's point-in-time recovery window, and remain available after the source database is deleted.

## Available commands

| Command | Description |
| --- | --- |
| [`nais postgres backup create`](create/README.md) | Create a standalone backup of a Postgres instance. |
| [`nais postgres backup delete`](delete/README.md) | Delete a standalone Postgres backup. |
| [`nais postgres backup list`](list/README.md) | List standalone Postgres backups for a team. |
| [`nais postgres backup restore`](restore/README.md) | Restore a standalone backup to a new Postgres instance. |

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
