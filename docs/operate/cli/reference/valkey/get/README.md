# nais valkey get

```bash title="Usage"
nais valkey get NAME [flags]
```

This command describes a Valkey instance, listing its current configuration and access list.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the Valkey instance |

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
# Describe an existing Valkey instance named some-valkey in environment dev.
nais valkey get some-valkey --environment dev
```
