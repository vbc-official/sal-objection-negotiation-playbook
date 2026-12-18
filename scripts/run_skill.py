#!/usr/bin/env python3
"""Python runner and input validator for sal-objection-negotiation-playbook."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "357",
  "slug": "sal-objection-negotiation-playbook",
  "title": "Handling Price, Competitor, and Timing Objections Without Discounting",
  "description": "Equips sales teams with structured objection-handling frameworks and value-based give-get negotiation rules to protect ACV and avoid unreciprocated discounting.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Pricing & Discount Guardrails",
      "detail": "List price, approval tiers, minimum floor price, and allowed non-price levers."
    },
    {
      "field": "Verified Value & ROI Case",
      "detail": "Quantified business impact and Cost of Inaction already agreed by the buyer."
    },
    {
      "field": "Competitor Battlecards",
      "detail": "Verified TCO comparisons, hidden competitor fees, and architectural differentiators."
    },
    {
      "field": "Common Objection Log",
      "detail": "Top 10 recurring price, competitor, and timing objections from recent call recordings."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Acknowledge, Clarify, and Isolate the Objection",
      "actions": [
        "Validate the buyer's concern calmly without interrupting or immediately offering a discount.",
        "Ask clarifying questions to isolate whether price, timing, or internal priority is the true blocker."
      ]
    },
    {
      "stepTitle": "Re-Anchor on Quantified Value and TCO",
      "actions": [
        "Bring the conversation back to the buyer's agreed metrics and monthly Cost of Inaction.",
        "For competitor comparisons, normalize apples-to-apples TCO including implementation, support, and add-on fees."
      ]
    },
    {
      "stepTitle": "Adjust Scope or Structure Before Cutting Unit Price",
      "actions": [
        "Offer phased rollout, reduced initial seat count, or adjusted feature tiers to fit current-quarter budget.",
        "Preserve list unit rate so future expansion and renewal pricing remain anchored."
      ]
    },
    {
      "stepTitle": "Execute Structured Give-Get Trades",
      "actions": [
        "If a commercial concession is warranted, pair it with an explicit buyer 'Get' (e.g., 24-month term, upfront annual payment, signature by date X).",
        "Deliver the conditional offer in writing with a clear expiration date."
      ]
    },
    {
      "stepTitle": "Log Outcome and Escalate Floor Exceptions",
      "actions": [
        "Require deal-desk approval with documented business justification for any discount exceeding rep authority.",
        "Record the objection type and winning response in CRM for enablement review."
      ]
    }
  ],
  "rules": [
    "Give-Get Rule: 0% discount granted without >= 1 reciprocal buyer commitment (term length, payment speed, volume, or reference).",
    "Isolate Question: 'If we resolve [Objection], is there anything else preventing us from moving forward by [Date]?'",
    "Discount Authority Matrix: Rep (0-5%), Sales Manager (6-12%), VP/Deal Desk (>12% or non-standard terms)."
  ],
  "pitfalls": [
    "Dropping price on the first 'it's too expensive' comment without testing whether budget is actually the issue.",
    "Offering quarter-end discounts unconditionally, training buyers to wait until the last day of the quarter.",
    "Bad-mouthing competitors instead of objectively highlighting total cost and implementation risk."
  ],
  "checklist": [
    "Objection-handling playbook covering Price, Competitor, and Timing responses.",
    "Approved Give-Get trade matrix and discount approval thresholds.",
    "Apples-to-apples competitor TCO comparison sheet.",
    "CRM objection tracking tags for quarterly win/loss and ASP analysis."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
