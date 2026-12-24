# nais device gateway describe

```bash title="Usage"
nais device gateway describe GATEWAY [flags]
```

Show detailed information about a specific gateway, including its endpoint, IP addresses, routes, and access group IDs.

## Arguments

| Argument | Description |
| --- | --- |
| `GATEWAY` | Name of the gateway to inspect |

## Options

`-o`, `--output` (`string`)
:   Format output (yaml or json).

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
