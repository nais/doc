# Configuration

The CLI uses values from the configuration file as defaults for matching flags.

## Configuration file location

| Platform | Default path |
| --- | --- |
| Linux | `$XDG_CONFIG_HOME/nais/config.yaml` or `~/.config/nais/config.yaml` if `XDG_CONFIG_HOME` is unset |
| macOS | `~/Library/Application Support/nais/config.yaml` |
| Windows | `%AppData%\nais\config.yaml` |

`nais defaults list` shows the path to the active file. The global `--config <path>` flag overrides the default path:

```sh
nais defaults list --config /path/to/config.yaml
```

## Managing configuration

| Command | Description |
| --- | --- |
| [`nais defaults describe`](reference/defaults/describe/README.md) | Describe a configuration key. |
| [`nais defaults get`](reference/defaults/get/README.md) | Get one or more configuration values. |
| [`nais defaults list`](reference/defaults/list/README.md) | List configuration values. |
| [`nais defaults set`](reference/defaults/set/README.md) | Set a configuration value. |
| [`nais defaults unset`](reference/defaults/unset/README.md) | Unset one or more configuration values. |

## Configuration keys

### confirm-login

Ask before starting required Nais or Google Cloud login flows.

Defaults to `true`. When a command requires a Nais or Google Cloud login and you are using an interactive terminal, the CLI asks for confirmation before starting the required login flow. If you are already logged in, no confirmation is needed.

Set `nais defaults set confirm-login false` to start required login flows without this confirmation. This does not skip authentication or any browser interaction required by the login provider, and it does not disable other command confirmations.

Override it for one command with `--confirm-login=false` to skip the confirmation, or `--confirm-login=true` to ask.

Restore confirmations with `nais defaults set confirm-login true`, or remove the configured value with `nais defaults unset confirm-login` to use the built-in default.

### environment

Default Nais environment for resource selection and filtering.

The Nais environment in which to select or filter resources.

Set it with `nais defaults set environment <env>` to avoid repeating `--environment` on commands that use an environment.

Override it for one command with `--environment <env>` (or `-e <env>`), for example `nais app list --environment <env>`.

A stored environment also filters listings that would otherwise span environments, so check this default when resources seem to be missing.

Remove it with `nais defaults unset environment`; behavior without an environment depends on the command.

### team

Default Nais team for team-owned resources.

The Nais team whose applications, jobs, and other team-owned resources you want to work with. Use the team's name as shown in Nais Console.

Set it with `nais defaults set team <team>` to avoid repeating `--team` on commands that use a team.

Override it for one command with `--team <team>` (or `-t <team>`), for example `nais app list --team <team>`.

Selecting a team does not grant access to its resources. Remove the default with `nais defaults unset team`.
