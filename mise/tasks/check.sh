#!/usr/bin/env bash
#MISE description="Run all checks (lint, svelte-check, tests and Action pinning)"
#MISE depends=["check:lint", "check:svelte-check", "check:test", "check:ratchet"]
set -euo pipefail
