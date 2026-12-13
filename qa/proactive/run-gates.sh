#!/usr/bin/env bash
set -euo pipefail

# QA-only gate inventory. TODO output is intentional until live prerequisites exist.
node --test qa/proactive/postgres-application-gates.test.cjs qa/proactive/frontend-gates.test.cjs