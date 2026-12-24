# nais postgres psql

```bash title="Usage"
nais postgres psql POSTGRES [flags]
```

Connect to a Nais Postgres database using time-limited personal access and verified TLS through a local relay tunnel. If --reason is omitted, prompt for an audit reason interactively.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the Postgres instance to connect to |

## Options

`--access-level` (`string`)
:   Access level: read, write, admin (application database owner privileges), or maintain (instance monitoring and maintenance).

`--database` (`string`)
:   Database name for psql (default app).

`--reason` (`string`)
:   Reason for personal access (at least 10 characters); prompted if omitted interactively.

`--ttl` (`duration`)
:   Requested lifetime (default 30m, maximum 1h).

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
