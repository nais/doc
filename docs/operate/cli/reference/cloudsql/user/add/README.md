# nais cloudsql user add

```bash title="Usage"
nais cloudsql user add APP_NAME USERNAME PASSWORD [flags]
```

Will grant a user access to tables in public schema.

## Arguments

| Argument | Description |
| --- | --- |
| `APP_NAME` | Name of the application whose Cloud SQL database should have a user added |
| `USERNAME` | Username of the new database user |
| `PASSWORD` | Password for the new database user |

## Options

`--privilege` (`string`)
:   The privilege to grant to the user.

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
