# nais valkey create

```bash title="Usage"
nais valkey create NAME [flags]
```

This command creates a Valkey instance.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the Valkey instance |

## Options

`--max-memory-policy` (`string`)
:   `MAX_MEMORY_POLICY` for the Valkey instance. Defaults to `NO_EVICTION`.

`-m`, `--memory` (`string`)
:   `MEMORY` of the Valkey instance. Defaults to `GB_1`.

`--tier` (`string`)
:   `TIER` of the Valkey instance. Defaults to `HIGH_AVAILABILITY`.

`-y`, `--yes` (`bool`)
:   Automatic yes to prompts; assume 'yes' as answer to all prompts and run non-interactively.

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
# Create a Valkey instance named some-valkey with default settings.
nais valkey create some-valkey

# Create a Valkey instance named some-valkey with the specified |MEMORY|.
nais valkey create some-valkey --memory GB_4

# Create a Valkey instance named some-valkey with the specified |TIER|.
nais valkey create some-valkey --tier SINGLE_NODE

# Create a Valkey instance named some-valkey with the specified |MAX_MEMORY_POLICY|.
nais valkey create some-valkey --max-memory-policy ALLKEYS_LRU

# Create a Valkey instance named some-valkey with all possible options specified.
nais valkey create some-valkey --memory GB_4 --tier SINGLE_NODE --max-memory-policy ALLKEYS_LRU
```
