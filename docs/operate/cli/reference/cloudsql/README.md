# nais cloudsql

```bash title="Usage"
nais cloudsql COMMAND
```

Manage Google Cloud SQL instances, including listing, user management, password rotation, and direct database access.

## Available commands

| Command | Description |
| --- | --- |
| [`nais cloudsql enable-audit`](enable-audit/README.md) | Enable audit extension in SQL instance database. |
| [`nais cloudsql grant`](grant/README.md) | Grant yourself access to a SQL instance database. |
| [`nais cloudsql list`](list/README.md) | List Cloud SQL instances for a team. |
| [`nais cloudsql password`](password/README.md) | Manage SQL instance passwords. |
| [`nais cloudsql prepare`](prepare/README.md) | Prepare your SQL instance for use with personal accounts. |
| [`nais cloudsql proxy`](proxy/README.md) | Create a proxy to a SQL instance. |
| [`nais cloudsql psql`](psql/README.md) | Connect to the database using psql. |
| [`nais cloudsql revoke`](revoke/README.md) | Revoke database access granted by prepare. |
| [`nais cloudsql user`](user/README.md) | Manage users in your SQL instance. |
| [`nais cloudsql verify-audit`](verify-audit/README.md) | Verify audit extension and configuration in SQL instance database. |

## Options

`-r`, `--reason` (`string`)
:   Justification for accessing the database. Required for audit logging.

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
