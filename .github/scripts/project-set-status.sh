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

# PR: move o card da issue, nunca cria um card para o PR.
#   1) issues ligadas ao PR (Closes #N)
#   2) senão, o número da issue no nome da branch (<tipo>/<nº>-<descrição>)
#   3) senão, não faz nada (evita card duplicado/avulso no Project)
if [[ "$ITEM_URL" == */pull/* ]]; then
  TARGETS=$(gh pr view "$ITEM_URL" --json closingIssuesReferences --jq '.closingIssuesReferences[].url')
  if [ -z "$TARGETS" ] && [[ "${HEAD_REF:-}" =~ ^[a-z]+/([0-9]+)- ]]; then
    TARGETS="https://github.com/${GITHUB_REPOSITORY}/issues/${BASH_REMATCH[1]}"
  fi
  if [ -z "$TARGETS" ]; then
    echo "PR sem issue vinculada (Closes #N) e branch fora do padrão <tipo>/<nº>-<descrição>; nada a fazer."
    exit 0
  fi
else
  TARGETS="$ITEM_URL"
fi

while IFS= read -r url; do
  set_status "$url"
done <<<"$TARGETS"
