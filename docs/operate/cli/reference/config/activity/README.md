# nais config activity

```bash title="Usage"
nais config activity NAME [flags]
```

Show the activity log for a specific configuration, including creation, updates, and deletions. Optionally filter by activity type.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the config |

## Options

`--activity-type` (`stringSlice`)
:   Filter by activity type. Can be repeated.

`-l`, `--limit` (`int`)
:   Maximum number of activity entries to fetch.

`-o`, `--output` (`string`)
:   Format output (table or json).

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
