# nais kafka grant-access

```bash title="Usage"
nais kafka grant-access USERNAME TOPIC [flags]
```

It adds an ACL entry for a user on a Kafka Topic with the specified access level.

## Arguments

| Argument | Description |
| --- | --- |
| `USERNAME` | Name of the Kafka service user to grant access to |
| `TOPIC` | Name of the Kafka topic to grant access to |

## Options

`-a`, `--access` (`string`)
:   Access `LEVEL` (readwrite, read and write).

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
