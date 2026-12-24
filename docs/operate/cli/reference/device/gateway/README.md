# nais device gateway

```bash title="Usage"
nais device gateway COMMAND
```

Commands for listing, describing, and granting access to naisdevice gateways.

## Available commands

| Command | Description |
| --- | --- |
| [`nais device gateway describe`](describe/README.md) | Describe a gateway. |
| [`nais device gateway grant-access`](grant-access/README.md) | Grant yourself access to a privileged gateway. |
| [`nais device gateway list`](list/README.md) | List gateways. |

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
