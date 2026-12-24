# nais app set

```bash title="Usage"
nais app set COMMAND
```

Commands for updating application settings such as environment variables and replicas. Changes are temporary and will be overwritten on next deploy.

## Available commands

| Command | Description |
| --- | --- |
| [`nais app set env`](env/README.md) | Set environment variables for an application. |
| [`nais app set image`](image/README.md) | Set the container image for an application. |
| [`nais app set replicas`](replicas/README.md) | Set replica count for an application. |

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
