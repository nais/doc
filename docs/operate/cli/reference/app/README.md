# nais app

```bash title="Usage"
nais app COMMAND
```

Commands for managing and inspecting your team's applications, including listing, viewing status, issues, and events, restarting, and tailing logs.

## Aliases

- `nais application`
- `nais applications`
- `nais apps`

## Available commands

| Command | Description |
| --- | --- |
| [`nais app activity`](activity/README.md) | Show activity for an application. |
| [`nais app delete`](delete/README.md) | Delete an application. |
| [`nais app env`](env/README.md) | Show environment variables for an application. |
| [`nais app event`](event/README.md) | Show recent events for an application. |
| [`nais app file`](file/README.md) | Show mounted files for an application. |
| [`nais app issue`](issue/README.md) | Show issues for an application. |
| [`nais app label`](label/README.md) | Manage labels for an application. |
| [`nais app list`](list/README.md) | List applications in a team. |
| [`nais app log`](log/README.md) | Show logs for an application. |
| [`nais app restart`](restart/README.md) | Restart an application. |
| [`nais app set`](set/README.md) | Update application configuration. |
| [`nais app status`](status/README.md) | Show instance status for an application. |
| [`nais app stop`](stop/README.md) | Stop an application. |

## Options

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
