import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
