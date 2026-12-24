# nais defaults unset

```bash title="Usage"
nais defaults unset KEY [KEY...] [flags]
```

Remove each `KEY` and its configured value from the configuration file.

## Arguments

| Argument | Description |
| --- | --- |
| `KEY` *Repeatable* | Name of the key to remove from the configuration file. |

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
# Remove a configured value.
nais defaults unset KEY

# Remove multiple configured values.
nais defaults unset KEY1 KEY2
```
