# nais job event

```bash title="Usage"
nais job event NAME [flags]
```

Shows workload warnings and restarts, newest first. Events are retained for 30 days and can span multiple job runs. Use job issue for active issues or job activity for the audit log.

## Aliases

- `nais job events`

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the job |

## Options

`--after` (`string`)
:   Continue after a cursor from the previous page. Reuse its --from and --to bounds.

`--from` (`string`)
:   Include events at or after this RFC3339 timestamp.

`-l`, `--limit` (`int`)
:   Maximum events per page (1–100).

`-o`, `--output` (`string`)
:   Format output (table or json).

`--to` (`string`)
:   Include events before this RFC3339 timestamp. Defaults to now.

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
