# nais device

```bash title="Usage"
nais device COMMAND
```

Commands for managing your naisdevice connection, gateways, and configuration.

## Available commands

| Command | Description |
| --- | --- |
| [`nais device config`](config/README.md) | Adjust or view the naisdevice configuration. |
| [`nais device connect`](connect/README.md) | Connect your naisdevice. |
| [`nais device disconnect`](disconnect/README.md) | Disconnect your naisdevice. |
| [`nais device doctor`](doctor/README.md) | Check the health of your naisdevice. |
| [`nais device gateway`](gateway/README.md) | Interact with naisdevice gateways. |
| [`nais device status`](status/README.md) | Show the status of your naisdevice. |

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
