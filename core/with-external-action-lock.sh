#!/bin/zsh

set -u

if (( $# < 2 )); then
  print -u2 "usage: with-external-action-lock.sh ACTION_KEY COMMAND [ARG ...]"
  exit 64
fi

action_key="$1"
shift

guard_root="${MOREMONEY_ACTION_GUARD_ROOT:-/Volumes/TiPlus_Data/08_Projects/.moremoney-action-guard}"
action_digest="$(printf '%s' "$action_key" | shasum -a 256 | awk '{print $1}')"
lock_root="$guard_root/locks"
completed_root="$guard_root/completed"
lock_dir="$lock_root/$action_digest.lock"
completed_file="$completed_root/$action_digest.done"

mkdir -p "$lock_root" "$completed_root"

if [[ -f "$completed_file" ]]; then
  print "ALREADY_COMPLETED action_sha256=$action_digest"
  exit 75
fi

if ! mkdir "$lock_dir" 2>/dev/null; then
  print "LOCKED action_sha256=$action_digest"
  exit 75
fi

cleanup_lock() {
  rmdir "$lock_dir" 2>/dev/null || true
}
trap cleanup_lock EXIT INT TERM HUP

if [[ -f "$completed_file" ]]; then
  print "ALREADY_COMPLETED action_sha256=$action_digest"
  exit 75
fi

"$@"
command_status=$?

if (( command_status == 0 )); then
  marker_tmp="$completed_root/$action_digest.$$.tmp"
  (
    umask 077
    printf 'completed_at=%s\naction_sha256=%s\n' "$(date -u '+%Y-%m-%dT%H:%M:%SZ')" "$action_digest" > "$marker_tmp"
  )
  mv "$marker_tmp" "$completed_file"
  print "COMPLETED action_sha256=$action_digest"
fi

exit "$command_status"
