#!/usr/bin/env bash
#MISE description="Format svdoc with prettier"
#MISE depends=["setup"]
#MISE dir="svdoc"
set -euo pipefail

pnpm run format
