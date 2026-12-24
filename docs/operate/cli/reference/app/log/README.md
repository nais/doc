# nais app log

```bash title="Usage"
nais app log NAME [flags]
```

Fetch and stream logs from an application.

## Aliases

- `nais app logs`

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to show logs for |

## Options

`-c`, `--container` (`stringSlice`)
:   Filter logs to a specific `CONTAINER`. Can be repeated.

`-i`, `--instance` (`stringSlice`)
:   Filter by instance. Can be repeated

`-l`, `--limit` (`int`)
:   Maximum number of initial log lines.

`--raw-query` (`string`)
:   Provide a raw query to filter logs. See https://grafana.com/docs/loki/latest/logql/ for syntax.

`-s`, `--since` (`duration`)
:   How far back in time to start the initial batch. Examples: 300s, 1h, 2h45m. Defaults to 1h.

`--with-labels` (`bool`)
:   Include labels in log output.

`--with-timestamps` (`bool`)
:   Include timestamps in log output.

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

`-o`, `--output` (`string`)
:   Format output (table or json).

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.
