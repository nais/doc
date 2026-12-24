# nais valkey

```bash title="Usage"
nais valkey COMMAND
```

Commands for creating, updating, deleting, and inspecting Valkey instances and their credentials.

## Aliases

- `nais valkeys`

## Available commands

| Command | Description |
| --- | --- |
| [`nais valkey create`](create/README.md) | Create a Valkey instance. |
| [`nais valkey credentials`](credentials/README.md) | Create temporary credentials for a Valkey instance. |
| [`nais valkey delete`](delete/README.md) | Delete a Valkey instance. |
| [`nais valkey get`](get/README.md) | Get a Valkey instance. |
| [`nais valkey list`](list/README.md) | List existing Valkey instances. |
| [`nais valkey update`](update/README.md) | Update a Valkey instance. |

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
