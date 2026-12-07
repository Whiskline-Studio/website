#!/usr/bin/env bash
# Move um issue/PR para um Status do Project (adiciona ao Project se ainda não estiver).
# Uso: project-set-status.sh <url-do-item> "<status>"
# Requer: GH_TOKEN (PAT com escopo "project"), PROJECT_OWNER e PROJECT_NUMBER.
set -euo pipefail

ITEM_URL="$1"
STATUS_NAME="$2"

PROJECT_ID=$(gh project view "$PROJECT_NUMBER" --owner "$PROJECT_OWNER" --format json --jq '.id')
FIELDS=$(gh project field-list "$PROJECT_NUMBER" --owner "$PROJECT_OWNER" --format json)
FIELD_ID=$(jq -r '.fields[] | select(.name=="Status") | .id' <<<"$FIELDS")
OPTION_ID=$(jq -r --arg n "$STATUS_NAME" '.fields[] | select(.name=="Status") | .options[] | select(.name==$n) | .id' <<<"$FIELDS")

if [ -z "$OPTION_ID" ]; then
  echo "Status '$STATUS_NAME' não existe no Project" >&2
  exit 1
fi

set_status() {
  # item-add é idempotente: se já estiver no Project, devolve o id existente
  local item_id
  item_id=$(gh project item-add "$PROJECT_NUMBER" --owner "$PROJECT_OWNER" --url "$1" --format json --jq '.id')

  gh project item-edit --id "$item_id" --project-id "$PROJECT_ID"     --field-id "$FIELD_ID" --single-select-option-id "$OPTION_ID"

  echo "OK: $1 -> $STATUS_NAME"
}

# Se for um PR que fecha issues (Closes #N), move o card da issue em vez de criar um card para o PR.
TARGETS=""
if [[ "$ITEM_URL" == */pull/* ]]; then
  TARGETS=$(gh pr view "$ITEM_URL" --json closingIssuesReferences --jq '.closingIssuesReferences[].url')
fi
[ -z "$TARGETS" ] && TARGETS="$ITEM_URL"

while IFS= read -r url; do
  set_status "$url"
done <<<"$TARGETS"
