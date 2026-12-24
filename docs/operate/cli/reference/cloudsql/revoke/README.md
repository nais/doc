# nais cloudsql revoke

```bash title="Usage"
nais cloudsql revoke APP_NAME [flags]
```

Revoke removes access for cloudsqliamuser by default, or for an existing Cloud SQL IAM group with --group.
This uses the application credentials and affects tables, sequences and default privileges in the chosen schema.

## Arguments

| Argument | Description |
| --- | --- |
| `APP_NAME` | Name of the application whose Cloud SQL database access should be revoked |

## Options

`--group` (`string`)
:   Revoke access from this Cloud SQL IAM group instead of cloudsqliamuser.

`--schema` (`string`)
:   The schema to revoke privileges from.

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
