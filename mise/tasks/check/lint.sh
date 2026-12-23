#!/usr/bin/env bash
#MISE description="Run prettier and eslint on svdoc"
#MISE depends=["setup"]
#MISE dir="svdoc"
set -euo pipefail

pnpm run lint
