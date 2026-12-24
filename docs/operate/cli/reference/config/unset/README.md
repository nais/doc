# nais config unset

```bash title="Usage"
nais config unset NAME [flags]
```

This command removes a key-value pair from a config.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the config |

## Options

`--key` (`string`)
:   Name of the key to unset.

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
# Unset a key from a config.
nais config unset my-config --environment dev --key OLD_SETTING
```
