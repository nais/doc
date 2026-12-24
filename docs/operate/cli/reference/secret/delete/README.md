# nais secret delete

```bash title="Usage"
nais secret delete NAME [flags]
```

This command deletes a secret and all its values.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the secret |

## Options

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
# Delete a secret named my-secret in environment dev.
nais secret delete my-secret --environment dev
```
