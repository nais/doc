<!-- Imported from nais/cli docs/_index.md. Edit the upstream file. -->

# Nais CLI

Use the Nais CLI (`nais`) to manage your team's resources from the terminal. You can check the status of your applications and stream their logs.

## Installation

=== "macOS"
    Install `nais` with [Homebrew :octicons-link-external-16:](https://brew.sh/):

    ```bash
    brew tap nais/tap
    brew trust nais/tap
    brew install nais
    ```

=== "Ubuntu / Debian"
    Add the Nais package repository and install `nais` on an AMD64 machine:

    ```bash
    sudo install -d -m 0755 /etc/apt/keyrings
    NAIS_GPG_KEY="/etc/apt/keyrings/nav_nais_gar.asc"
    curl -fsSL "https://europe-north1-apt.pkg.dev/doc/repo-signing-key.gpg" | sudo dd of="$NAIS_GPG_KEY"
    echo "deb [arch=amd64 signed-by=$NAIS_GPG_KEY] https://europe-north1-apt.pkg.dev/projects/nais-io nais-ppa main" | sudo tee /etc/apt/sources.list.d/nav_nais_gar.list
    sudo apt update
    sudo apt install nais
    ```

=== "Windows"
    Install `nais` with [Scoop :octicons-link-external-16:](https://scoop.sh/) in PowerShell:

    ```powershell
    scoop bucket add nais https://github.com/nais/scoop-bucket
    scoop install nais-cli
    ```

=== "Manual download"
    Download the archive for your operating system and processor from [GitHub Releases :octicons-link-external-16:](https://github.com/nais/cli/releases/latest). Extract the executable to a directory on your `PATH`.

Check that the CLI is available in your terminal:

```shell
nais --version
```

## Authentication

By default, `nais login` uses the [Google Cloud CLI :octicons-link-external-16:](https://cloud.google.com/sdk/docs/install). Run the following command and follow the instructions in your browser:

```shell
nais login
```

If the CLI also asks you to log in to Nais, accept the prompt. Some commands require both Google and Nais credentials.

To sign in only to Nais without `gcloud`, use [`nais login --nais`](reference/auth/login/README.md).

## Getting started

List your team's applications. Replace `my-team` with your team name:

```shell
nais app list --team my-team
```

Choose an application from the list. Replace `my-app` and `my-environment` with its name and environment to stream its logs:

```shell
nais app log my-app --team my-team --environment my-environment
```

Press `Ctrl+C` to stop streaming.

You can [set a default team and environment](configuration.md) to avoid repeating these flags. Browse the [CLI commands](reference/README.md) or run `nais --help` to see what else you can do.

## Shell completion

Run the command for your shell to enable completion in the current session. Add it to your shell profile to enable completion in new sessions.

=== "Bash"
    ```bash
    source <(nais completion bash)
    ```

=== "Zsh"
    ```zsh
    source <(nais completion zsh)
    ```

=== "Fish"
    ```fish
    nais completion fish | source
    ```

## Updating the CLI

Use the same method you used to install the CLI.

=== "macOS"
    ```bash
    brew upgrade nais
    ```

=== "Ubuntu / Debian"
    ```bash
    sudo apt update
    sudo apt install --only-upgrade nais
    ```

=== "Windows"
    ```powershell
    scoop update nais-cli
    ```

=== "Manual download"
    Download the [latest release :octicons-link-external-16:](https://github.com/nais/cli/releases/latest) for your platform and replace the executable on your `PATH`.
