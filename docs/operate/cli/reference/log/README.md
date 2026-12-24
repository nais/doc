# nais log

```bash title="Usage"
nais log [flags]
```

Fetch and stream logs from a team.

## Aliases

- `nais logs`

## Options

`-l`, `--limit` (`int`)
:   Maximum number of initial log lines.

`--raw-query` (`string`)
:   Provide a raw query to filter logs. See https://grafana.com/docs/loki/latest/logql/ for syntax.

`-s`, `--since` (`duration`)
:   How far back in time to start the initial batch.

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

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.
