# nais kafka credentials

```bash title="Usage"
nais kafka credentials [flags]
```

Creates temporary Kafka credentials in the selected Nais environment. Output format can be env (default), kcat, or java.

## Options

`-o`, `--output` (`string`)
:   Output format (env, kcat, java). Defaults to env.

`--ttl` (`string`)
:   Time-to-live for the credentials (e.g. '1d', '7d'). Maximum 30 days.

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
# Create Kafka credentials in environment dev, valid for 1 day, output as environment variables.
nais kafka credentials --environment dev --ttl 1d

# Create Kafka credentials and output kcat configuration files.
nais kafka credentials --environment dev --ttl 1d --output kcat

# Create Kafka credentials and output Java configuration files.
nais kafka credentials --environment dev --ttl 1d --output java
```
