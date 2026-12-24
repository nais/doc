# nais alpha mcp serve

```bash title="Usage"
nais alpha mcp serve [flags]
```

Start the MCP server with the specified transport.

Examples:
  # Start with stdio transport (default, for Claude Desktop)
  nais alpha mcp serve

  # Start with HTTP transport on a specific port
  nais alpha mcp serve --transport http --listen 127.0.0.1:8080

  # Start with SSE transport
  nais alpha mcp serve --transport sse --listen 127.0.0.1:8080

  # Restrict to specific teams
  nais alpha mcp serve --team my-team --team other-team

  # Set rate limit
  nais alpha mcp serve --rate-limit 20

## Options

`-l`, `--listen` (`string`)
:   Address to listen on (for http/sse transports). The server has no authentication; only bind to non-loopback addresses on trusted networks.

`--log-file` (`string`)
:   Write logs to file instead of stderr.

`-r`, `--rate-limit` (`int`)
:   Maximum requests per minute (0 = unlimited).

`--transport` (`string`)
:   Transport type (stdio, http, sse).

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
