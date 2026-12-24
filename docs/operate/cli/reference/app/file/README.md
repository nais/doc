# nais app file

```bash title="Usage"
nais app file NAME [flags]
```

Lists all files mounted into the application from Secrets and Configs, with their paths and sources. Use 'nais secret get &lt;name&gt; --with-values' to inspect secret contents.

## Aliases

- `nais app files`

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to show mounted files for |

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
