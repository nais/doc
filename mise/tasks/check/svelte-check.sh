#!/usr/bin/env bash
#MISE description="Run svelte-check on svdoc"
#MISE depends=["setup"]
#MISE dir="svdoc"
set -euo pipefail

pnpm run check
