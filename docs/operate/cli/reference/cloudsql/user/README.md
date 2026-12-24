# nais cloudsql user

```bash title="Usage"
nais cloudsql user COMMAND
```

Commands for adding, listing, and dropping users in a Cloud SQL instance.

## Aliases

- `nais cloudsql users`

## Available commands

| Command | Description |
| --- | --- |
| [`nais cloudsql user add`](add/README.md) | Add a user to a SQL instance. |
| [`nais cloudsql user drop`](drop/README.md) | Drop a user from a SQL instance database. |
| [`nais cloudsql user list`](list/README.md) | List users in a SQL instance database. |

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

`-r`, `--reason` (`string`)
:   Justification for accessing the database. Required for audit logging.

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.
