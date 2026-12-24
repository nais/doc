# nais defaults describe

```bash title="Usage"
nais defaults describe KEY [flags]
```

Show the summary, detailed documentation, and configured value for the documented configuration key `KEY`.

**Configured values reflect only the configuration file, not environment overrides or built-in flag defaults.**

## Arguments

| Argument | Description |
| --- | --- |
| `KEY` | Name of the documented configuration key to describe.<br>Case-insensitive |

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
# Show a documented key's description and configured value.
nais defaults describe KEY
```
