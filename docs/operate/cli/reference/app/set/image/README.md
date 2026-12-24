# nais app set image

```bash title="Usage"
nais app set image NAME [flags]
```

Rolls the application back (or forward) to a previously deployed container image. An interactive selector of previous releases is shown. Changes are temporary and will be overwritten on next deploy.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to change the image for |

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

`-o`, `--output` (`string`)
:   Format output (table or json).

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.

## Examples

```bash
# Select an image to roll back to interactively.
nais app set image my-app -e dev
```
