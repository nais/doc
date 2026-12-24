# nais postgres backup restore

```bash title="Usage"
nais postgres backup restore BACKUP POSTGRES [flags]
```

Create a new Postgres from a completed standalone backup. The new database is created in the same team and environment as the backup, with the backup's PostgreSQL version and extensions. Existing databases are not changed and no applications are moved to the new database. High availability is off and CPU and memory use platform defaults unless set; the disk defaults to the backup's size and cannot be smaller. Restoring continues asynchronously.

## Arguments

| Argument | Description |
| --- | --- |
| `BACKUP` | Select a completed backup to restore |
| `POSTGRES` | Name of the new Postgres instance |

## Options

`--cpu` (`string`)
:   Requested CPU, e.g. 100m. Defaults to the platform default.

`--disk-size` (`string`)
:   Requested disk size, e.g. 10Gi. Defaults to the backup's disk size and must not be smaller.

`--high-availability` (`string`)
:   Enable or disable high availability (true or false). Defaults to false.

`--memory` (`string`)
:   Requested memory, e.g. 512Mi. Defaults to the platform default.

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
# Restore a backup to a new Postgres.
nais postgres backup restore my-backup my-restored-postgres -t my-team -e dev-gcp

# Restore with high availability and more resources.
nais postgres backup restore my-backup my-restored-postgres -t my-team -e dev-gcp --high-availability true --cpu 500m --memory 2Gi
```
