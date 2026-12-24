# nais app activity

```bash title="Usage"
nais app activity NAME [flags]
```

Displays recent events for a specific application, such as deployments and configuration changes. Results can be filtered by activity type.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to show activity for |

## Options

`--activity-type` (`stringSlice`)
:   Filter by activity type. Can be repeated.

`-l`, `--limit` (`int`)
:   Maximum number of activity entries to fetch.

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
