# nais job

```bash title="Usage"
nais job COMMAND
```

Commands for managing and inspecting your team's jobs, including listing, viewing issues and events, inspecting or triggering runs, and tailing logs.

## Aliases

- `nais jobs`

## Available commands

| Command | Description |
| --- | --- |
| [`nais job activity`](activity/README.md) | Show activity for a job. |
| [`nais job event`](event/README.md) | Show recent events for a job. |
| [`nais job issue`](issue/README.md) | Show issues for a job. |
| [`nais job list`](list/README.md) | List jobs in a team. |
| [`nais job log`](log/README.md) | Show logs for a job. |
| [`nais job run`](run/README.md) | Manage job runs. |
| [`nais job set`](set/README.md) | Update job configuration. |
| [`nais job trigger`](trigger/README.md) | Trigger a job manually. |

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
