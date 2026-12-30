#!/usr/bin/env bash
# Rebase the current commit onto main and push it, trying again if another
# push lands in between.
#
# Lexi's run, her audit, the build stamp and the Worker (email links, /manager)
# all commit to main. When two overlap, main moves between our pull and our
# push and GitHub refuses the push. On 2026-12-28 that lost a whole Lexi run.
#
# Rebase prefers our changes to state files (-X theirs in a rebase means the
# commit being replayed, i.e. this workflow's own).
set -u

attempts=${PUSH_ATTEMPTS:-5}
for ((i = 1; i <= attempts; i++)); do
  if git pull --rebase --strategy-option=theirs origin main && git push origin HEAD:main; then
    exit 0
  fi
  # Leave no half-finished rebase behind for the next attempt.
  git rebase --abort 2>/dev/null || true
  if ((i < attempts)); then
    echo "Push attempt $i of $attempts failed; trying again."
    sleep $((i * ${PUSH_RETRY_DELAY:-3}))
  fi
done
echo "::error::Could not push to main after $attempts attempts."
exit 1
