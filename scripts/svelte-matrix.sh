#!/bin/bash
# Runs the Playwright tests against several Svelte versions, in a throwaway worktree, so that this working tree and
# its lockfile are left alone. Optionally with the library's src taken from another git ref, to see what an older
# version of the library does with today's tests.
#
#   scripts/svelte-matrix.sh [--src <git ref>] [--tests <playwright test filter>] <svelte version> [<svelte version>...]
#   scripts/svelte-matrix.sh 5.58.0 5.58.1 5.60.2
#   scripts/svelte-matrix.sh --src v0.9.67-aholland-1 5.43.7 5.60.2
#   scripts/svelte-matrix.sh --tests probe 5.43.7 5.58.0 5.58.1     (what Svelte itself does in each version)
#
# The tests are the ones committed at HEAD. Results: one summary per version on the screen, full output in the
# directory named at the end. It uses demo-server ports of its own (5491 and 5492), which must be free, so it can
# run beside an ordinary test run.
set -euo pipefail
export DND_TEST_PORT=5491

SRC_REF=""
if [ "${1:-}" = "--src" ]; then
    SRC_REF="$2"
    shift 2
fi
TESTS=""
if [ "${1:-}" = "--tests" ]; then
    TESTS="$2"
    shift 2
fi
if [ $# -eq 0 ]; then
    echo "usage: $0 [--src <git ref>] [--tests <playwright test filter>] <svelte version>..." >&2
    exit 2
fi

REPO="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/svelte-dnd-matrix.XXXXXX")"
TREE="$WORK/tree"
OUT="$WORK/results"
mkdir -p "$OUT"

git -C "$REPO" worktree add --detach "$TREE" HEAD >/dev/null
cleanup() { git -C "$REPO" worktree remove --force "$TREE" >/dev/null 2>&1 || true; }
trap cleanup EXIT

cd "$TREE"
if [ -n "$SRC_REF" ]; then
    git checkout "$SRC_REF" -- src
fi
pnpm install --frozen-lockfile >"$OUT/install.log" 2>&1

LABEL="${SRC_REF:-HEAD}"
for VERSION in "$@"; do
    LOG="$OUT/svelte-$VERSION.log"
    pnpm add -D "svelte@$VERSION" >"$OUT/add-$VERSION.log" 2>&1
    INSTALLED="$(node -p "require('./node_modules/svelte/package.json').version")"
    if [ "$INSTALLED" != "$VERSION" ]; then
        echo "ERROR: asked for svelte $VERSION but $INSTALLED is installed" >&2
        exit 1
    fi
    # shellcheck disable=SC2086 -- the filter may be several words
    pnpm exec playwright test $TESTS --reporter=list >"$LOG" 2>&1 || true
    echo "=== library src: $LABEL, svelte $VERSION"
    grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)' "$LOG" | sed 's/^ */    /' || echo "    NO SUMMARY: see $LOG"
    grep -E '^\s+✘' "$LOG" | sed -E 's/ \([0-9.]+(ms|s|m)\)$//; s/^ *✘ +[0-9]+ /    FAILED /' | sort -u || true
    grep -E '^PROBE ' "$LOG" | sed 's/^/    /' || true
done
echo "full output: $OUT"
