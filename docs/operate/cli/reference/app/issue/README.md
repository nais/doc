# nais app issue

```bash title="Usage"
nais app issue NAME [flags]
```

Lists all active issues detected for a specific application, such as missing resources, configuration errors, or runtime problems.

## Aliases

- `nais app issues`

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the application to show issues for |

## Options

`--issuetype` (`string`)
:   Filter issues by issue type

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
