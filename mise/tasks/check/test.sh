#!/usr/bin/env bash
#MISE description="Run unit tests for svdoc"
#MISE depends=["setup"]
#MISE dir="svdoc"
set -euo pipefail

pnpm test
