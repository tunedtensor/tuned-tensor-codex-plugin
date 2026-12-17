#!/usr/bin/env bash
set -euo pipefail
if (( $# )); then echo "Usage: $0" >&2; exit 2; fi
if ! command -v tt >/dev/null; then
  echo "Install the CLI with npm install -g --ignore-scripts @tuned-tensor/cli" >&2
  exit 1
fi
tt --version
if ! tt commands describe "pipeline run" --json; then
  echo "The installed CLI lacks command discovery. Check tt pipeline run --help and upgrade for catalog support." >&2
  exit 1
fi
