# nais defaults set

```bash title="Usage"
nais defaults set KEY VALUE [flags]
```

Set `KEY` to `VALUE` in the configuration file. This value will be used as default for relevant flags throughout the application.

Suggested keys include documented settings and existing configuration keys. Other keys may also be set.

## Arguments

| Argument | Description |
| --- | --- |
| `KEY` | Name of the configuration key to set. |
| `VALUE` | Value to store for this key. |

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
# Set a default value.
nais defaults set KEY VALUE

# Store a value that contains spaces.
nais defaults set KEY "a value with spaces"
```
