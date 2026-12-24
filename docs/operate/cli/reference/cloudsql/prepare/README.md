# nais cloudsql prepare

```bash title="Usage"
nais cloudsql prepare APP_NAME [flags]
```

Prepare grants access to tables and sequences in the chosen schema using the application credentials.
By default, access is granted to cloudsqliamuser (individual IAM database users).
Use --group to grant access to an existing Cloud SQL IAM group instead.
Group membership determines who inherits the group's database privileges.

## Arguments

| Argument | Description |
| --- | --- |
| `APP_NAME` | Name of the application whose Cloud SQL database should have access prepared |

## Options

`--all-privileges` (`bool`)
:   Grant all privileges on the schema to the recipient.

`--group` (`string`)
:   Grant access to this Cloud SQL IAM group instead of cloudsqliamuser.

`--schema` (`string`)
:   Schema to grant access to.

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
