# nais cloudsql grant

```bash title="Usage"
nais cloudsql grant APP_NAME [flags]
```

This is done by temporarily adding your user to the list of users that can administrate Cloud SQL instances and creating a user with your email.

Not needed if you are a member of a Cloud SQL IAM group on the instance; use prepare --group to grant access to the group instead.

## Arguments

| Argument | Description |
| --- | --- |
| `APP_NAME` | Name of the application whose Cloud SQL database you need access to |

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
