# nais kafka

```bash title="Usage"
nais kafka COMMAND
```

Commands for managing Kafka topics and credentials for your team.

## Aliases

- `nais kafkas`

## Available commands

| Command | Description |
| --- | --- |
| [`nais kafka credentials`](credentials/README.md) | Create temporary credentials for Kafka. |
| [`nais kafka grant-access`](grant-access/README.md) | Grant a user's service-user access to a Kafka Topic. |
| [`nais kafka list`](list/README.md) | List Kafka topics in a team. |
| [`nais kafka list-grants`](list-grants/README.md) | List access grants for a Kafka topic. |
| [`nais kafka revoke-grant`](revoke-grant/README.md) | Revoke a user's service-user access to a Kafka topic. |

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
