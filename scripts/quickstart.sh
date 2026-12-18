#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="357"
SKILL_SLUG="sal-objection-negotiation-playbook"
REPO_URL="https://github.com/vbc-official/sal-objection-negotiation-playbook.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Pricing & Discount Guardrails" "List price, approval tiers, minimum floor price, and allowed non-price levers."
  printf '  - %s: %s\n' "Verified Value & ROI Case" "Quantified business impact and Cost of Inaction already agreed by the buyer."
  printf '  - %s: %s\n' "Competitor Battlecards" "Verified TCO comparisons, hidden competitor fees, and architectural differentiators."
  printf '  - %s: %s\n' "Common Objection Log" "Top 10 recurring price, competitor, and timing objections from recent call recordings."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Objection-handling playbook covering Price, Competitor, and Timing responses."
  printf '%s\n' "2. [ ] Approved Give-Get trade matrix and discount approval thresholds."
  printf '%s\n' "3. [ ] Apples-to-apples competitor TCO comparison sheet."
  printf '%s\n' "4. [ ] CRM objection tracking tags for quarterly win/loss and ASP analysis."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
