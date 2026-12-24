# nais device config set

```bash title="Usage"
nais device config set SETTING VALUE [flags]
```

Set a naisdevice configuration value. The setting name and a boolean value (true/false) are required.

## Arguments

| Argument | Description |
| --- | --- |
| `SETTING` | Name of the naisdevice setting to update |
| `VALUE` | Value to set<br>Allowed values: `true`, `false` (case-insensitive) |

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
