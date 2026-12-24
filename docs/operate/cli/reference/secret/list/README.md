# nais secret list

```bash title="Usage"
nais secret list [flags]
```

This command lists all secrets for a given team.

## Options

`-l`, `--label` (`stringSlice`)
:   Filter by label in `KEY=VALUE` form. Can be repeated.

`-o`, `--output` (`string`)
:   Format output (table or json).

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
# List all secrets for the team.
nais secret list

# List secrets in a specific environment.
nais secret list --environment dev
```
