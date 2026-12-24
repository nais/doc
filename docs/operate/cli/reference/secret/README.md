# nais secret

```bash title="Usage"
nais secret COMMAND
```

Commands for listing, creating, viewing, updating, and deleting secrets for a team across environments.

## Aliases

- `nais secrets`

## Available commands

| Command | Description |
| --- | --- |
| [`nais secret activity`](activity/README.md) | Show activity for a secret. |
| [`nais secret create`](create/README.md) | Create a new secret. |
| [`nais secret delete`](delete/README.md) | Delete a secret. |
| [`nais secret get`](get/README.md) | Get details about a secret. |
| [`nais secret list`](list/README.md) | List secrets for a team. |
| [`nais secret set`](set/README.md) | Set a key-value pair in a secret. |
| [`nais secret unset`](unset/README.md) | Unset a key from a secret. |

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
