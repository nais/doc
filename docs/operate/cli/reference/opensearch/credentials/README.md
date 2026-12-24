# nais opensearch credentials

```bash title="Usage"
nais opensearch credentials NAME [flags]
```

Creates temporary credentials for accessing an OpenSearch instance. The credentials are printed to stdout as environment variables.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the OpenSearch instance to create credentials for |

## Options

`-p`, `--permission` (`string`)
:   Permission level for the credentials (READ, WRITE, READWRITE, ADMIN).

`--ttl` (`string`)
:   Time-to-live for the credentials (e.g. '1d', '7d'). Maximum 30 days.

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
# Create read credentials for an OpenSearch instance named my-opensearch in environment dev, valid for 1 day.
nais opensearch credentials my-opensearch --environment dev --permission READ --ttl 1d
```
