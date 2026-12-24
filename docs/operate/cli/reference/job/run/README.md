# nais job run

```bash title="Usage"
nais job run COMMAND
```

Commands for listing, inspecting, and deleting individual runs of a job.

## Available commands

| Command | Description |
| --- | --- |
| [`nais job run delete`](delete/README.md) | Delete a job run. |
| [`nais job run list`](list/README.md) | List runs for a job. |
| [`nais job run status`](status/README.md) | Show status and instances for a job run. |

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
