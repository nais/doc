# nais opensearch

```bash title="Usage"
nais opensearch COMMAND
```

Commands for creating, updating, deleting, and inspecting OpenSearch instances and their credentials.

## Aliases

- `nais opensearches`
- `nais os`

## Available commands

| Command | Description |
| --- | --- |
| [`nais opensearch create`](create/README.md) | Create an OpenSearch instance. |
| [`nais opensearch credentials`](credentials/README.md) | Create temporary credentials for an OpenSearch instance. |
| [`nais opensearch delete`](delete/README.md) | Delete an OpenSearch instance. |
| [`nais opensearch get`](get/README.md) | Get an OpenSearch instance. |
| [`nais opensearch list`](list/README.md) | List existing Opensearch instances. |
| [`nais opensearch update`](update/README.md) | Update an Opensearch instance. |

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
