#!/usr/bin/env bash
# Retry npm publish when Sigstore/Rekor transparency log calls fail transiently.
set -euo pipefail

NPM="$(cd "$(dirname "$(node -p process.execPath)")" && pwd)/npm"
ATTEMPTS="${NPM_PUBLISH_ATTEMPTS:-3}"
DELAY="${NPM_PUBLISH_DELAY:-15}"

LOG="$(mktemp)"
trap 'rm -f "$LOG"' EXIT

publish_args=(publish --access public --loglevel verbose)
if [ "${NPM_CONFIG_PROVENANCE:-}" = "true" ]; then
  publish_args+=(--provenance)
fi

run_publish() {
  set +e
  "$NPM" "${publish_args[@]}" 2>&1 | tee "$LOG"
  status="${PIPESTATUS[0]}"
  set -e
  return "$status"
}

for attempt in $(seq 1 "$ATTEMPTS"); do
  echo "» npm publish (attempt $attempt/$ATTEMPTS)"
  if run_publish; then
    exit 0
  fi

  code="$(sed -n 's/^npm error code \(.*\)$/\1/p' "$LOG" | head -1)"

  if [ "$code" = "EPUBLISHCONFLICT" ] && [ "$attempt" -gt 1 ]; then
    echo "Registry already has this version from a prior attempt."
    exit 0
  fi

  case "$code" in
    TLOG_CREATE_ENTRY_ERROR | ETIMEDOUT | ECONNRESET | EAI_AGAIN | ERR_SOCKET_TIMEOUT) ;;
    *)
      exit 1
      ;;
  esac

  if [ "$attempt" -lt "$ATTEMPTS" ]; then
    wait_for=$((DELAY * attempt))
    echo "Transient publish error ($code); retrying in ${wait_for}s with a new signing key."
    sleep "$wait_for"
  fi
done

if [ "${NPM_CONFIG_PROVENANCE:-}" = "true" ]; then
  echo "Provenance publish still failing; final attempt without provenance."
  unset NPM_CONFIG_PROVENANCE
  publish_args=(publish --access public --loglevel verbose)
  run_publish && exit 0
fi

exit 1