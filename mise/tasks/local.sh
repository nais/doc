#!/usr/bin/env bash
#MISE description="Setup and run the svdoc dev server"
#MISE depends=["setup"]
set -euo pipefail

mise run local:dev
