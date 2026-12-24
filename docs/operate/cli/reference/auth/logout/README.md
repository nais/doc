# nais auth logout

```bash title="Usage"
nais auth logout [flags]
```

Log out of the Nais platform and remove credentials from your local machine.

## Aliases

- `nais logout`

## Options

`-n`, `--nais` (`bool`)
:   Logout using login.nais.io instead of gcloud.
    Should be used if you logged in using "nais login --nais".

`-y`, `--yes` (`bool`)
:   Automatically answer yes to all prompts.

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
