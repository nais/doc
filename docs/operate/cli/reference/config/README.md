# nais config

```bash title="Usage"
nais config COMMAND
```

Commands for listing, creating, viewing, updating, and deleting configuration values for a team across environments.

## Available commands

| Command | Description |
| --- | --- |
| [`nais config activity`](activity/README.md) | Show activity for a config. |
| [`nais config create`](create/README.md) | Create a new config. |
| [`nais config delete`](delete/README.md) | Delete a config. |
| [`nais config get`](get/README.md) | Get details about a config. |
| [`nais config list`](list/README.md) | List config for a team. |
| [`nais config set`](set/README.md) | Set a key-value pair in a config. |
| [`nais config unset`](unset/README.md) | Unset a key from a config. |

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
