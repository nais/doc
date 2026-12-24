# nais auth login

```bash title="Usage"
nais auth login [flags]
```

Uses "gcloud auth login --update-adc" by default.

## Aliases

- `nais login`

## Options

`-n`, `--nais` (`bool`)
:   Login using login.nais.io instead of gcloud.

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

## Examples

```bash
# Log in to the Nais platform using gcloud.
nais auth login

# Log in to the Nais platform using login.nais.io.
nais auth login -n

# Log in to the Nais platform using gcloud and login.nais.io without prompts.
nais auth login -y
```
