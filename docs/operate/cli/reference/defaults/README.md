# nais defaults

```bash title="Usage"
nais defaults COMMAND
```

The `defaults` command allows you to set, get, unset and list values stored in the configuration file.

Configuration values act as defaults for various flags throughout the application.
Use `defaults list` to see configured values and documented settings. Other keys may also be set.
Use `defaults describe KEY` to read detailed documentation for a setting.

## Available commands

| Command | Description |
| --- | --- |
| [`nais defaults describe`](describe/README.md) | Describe a configuration key. |
| [`nais defaults get`](get/README.md) | Get one or more configuration values. |
| [`nais defaults list`](list/README.md) | List configuration values. |
| [`nais defaults set`](set/README.md) | Set a configuration value. |
| [`nais defaults unset`](unset/README.md) | Unset one or more configuration values. |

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

## Examples

```bash
# List configured values and documented keys.
nais defaults list

# Show the documentation for a key.
nais defaults describe KEY
```
