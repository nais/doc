# nais app label set

```bash title="Usage"
nais app label set NAME [flags]
```

Sets one or more labels on an application. Use --label KEY=VALUE and repeat the flag for multiple labels.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to set labels for |

## Options

`-l`, `--label` (`stringSlice`)
:   Set label in `KEY=VALUE` form. Can be repeated.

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
