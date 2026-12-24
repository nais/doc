# nais postgres

```bash title="Usage"
nais postgres COMMAND
```

Manage Nais Postgres databases and brokered personal access.

## Available commands

| Command | Description |
| --- | --- |
| [`nais postgres backup`](backup/README.md) | Manage standalone Postgres backups. |
| [`nais postgres clone`](clone/README.md) | Clone a Postgres instance to a new database. |
| [`nais postgres create`](create/README.md) | Create a Postgres instance. |
| [`nais postgres delete`](delete/README.md) | Request deletion of an entire Postgres instance. |
| [`nais postgres get`](get/README.md) | Get Postgres details and readiness. |
| [`nais postgres list`](list/README.md) | List Nais Postgres databases for a team. |
| [`nais postgres proxy`](proxy/README.md) | Expose a Nais Postgres relay tunnel locally. |
| [`nais postgres psql`](psql/README.md) | Connect to Nais Postgres via psql. |
| [`nais postgres update`](update/README.md) | Update a Postgres instance. |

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
