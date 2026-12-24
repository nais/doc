# nais validate

```bash title="Usage"
nais validate FILE [FILE...] [flags]
```

Validate Nais manifest files (YAML/JSON) against the Nais JSON schema. Accepts one or more file paths.

## Arguments

| Argument | Description |
| --- | --- |
| `FILE` *Repeatable* | Path to a Nais manifest file to validate<br>Shell completion suggests files ending in `.yaml`, `.yml`, `.json` |

## Options

`--var` (`stringSlice`)
:   Template variable in `KEY=VALUE` form. Can be repeated.

`-f`, `--vars-file` (`string`)
:   Path to the `FILE` containing template variables in JSON or YAML format.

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
