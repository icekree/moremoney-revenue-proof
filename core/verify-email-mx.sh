#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
  echo "usage: verify-email-mx.sh EMAIL_ADDRESS" >&2
  exit 64
fi

address=$1
case "$address" in
  *@*.*) ;;
  *)
    echo "INVALID_EMAIL_FORMAT" >&2
    exit 64
    ;;
esac

domain=${address##*@}
case "$domain" in
  .*|*.|*..*|*[!A-Za-z0-9.-]*)
    echo "INVALID_EMAIL_DOMAIN" >&2
    exit 64
    ;;
esac

if ! command -v dig >/dev/null 2>&1; then
  echo "DIG_UNAVAILABLE" >&2
  exit 69
fi

mx_records=$(dig +time=5 +tries=1 +short MX "$domain." 2>/dev/null || true)
if [ -z "$mx_records" ]; then
  echo "NO_MX domain=$domain" >&2
  exit 65
fi

if [ "$mx_records" = "0 ." ]; then
  echo "NULL_MX domain=$domain" >&2
  exit 65
fi

mx_count=$(printf '%s\n' "$mx_records" | awk 'NF { count += 1 } END { print count + 0 }')
echo "MX_OK domain=$domain count=$mx_count"
