# nais job run delete

```bash title="Usage"
nais job run delete RUN-NAME [flags]
```

This command deletes an individual job run (a Kubernetes batch/v1 Job).

## Arguments

| Argument | Description |
| --- | --- |
| `RUN-NAME` | Name of the job run to delete |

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
# Delete a job run named my-job-20250318-120000 in environment dev.
nais job run delete my-job-20250318-120000 --environment dev
```
