# nais kubeconfig

```bash title="Usage"
nais kubeconfig [flags]
```

This requires that you have the gcloud command line tool installed, configured and logged in using:

"nais login"

## Options

`-c`, `--clear` (`bool`)
:   Clear existing kubeconfig.

`--exclude` (`stringSlice`)
:   Exclude `CLUSTER` from kubeconfig. Can be repeated.

`--onprem` (`bool`)
:   Include onprem/FSS clusters

`-o`, `--overwrite` (`bool`)
:   Overwrite existing kubeconfig entries if conflicts are found.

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
