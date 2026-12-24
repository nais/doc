# nais job run status

```bash title="Usage"
nais job run status JOB [flags]
```

Shows the outcome and observed instances for the latest job run. Use `--run-name` to inspect a specific run.

## Arguments

| Argument | Description |
| --- | --- |
| `JOB` | Name of the job |

## Options

`-o`, `--output` (`string`)
:   Format output (table or json).

`--run-name` (`string`)
:   Name of the job run to inspect. Defaults to the latest run.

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
# Inspect the latest run in dev.
nais job run status my-job -e dev

# Inspect a specific run in dev.
nais job run status my-job --run-name my-job-20261015-120000 -e dev
```
