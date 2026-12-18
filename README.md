# Handling Price, Competitor, and Timing Objections Without Discounting (Xử lý từ chối về giá, đối thủ và thời điểm mà không cần giảm giá)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-objection-negotiation-playbook` | **License:** MIT

- **EN:** Equips sales teams with structured objection-handling frameworks and value-based give-get negotiation rules to protect ACV and avoid unreciprocated discounting.
- **VI:** **Xử lý từ chối về giá, đối thủ và thời điểm mà không cần giảm giá** - Trang bị cho đội bán hàng khung xử lý phản đối có cấu trúc và nguyên tắc đàm phán trao đổi giá trị (give-get) nhằm bảo vệ giá trị hợp đồng ACV và tránh giảm giá đơn phương.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Handling Price, Competitor, and Timing Objections Without Discounting** (**Xử lý từ chối về giá, đối thủ và thời điểm mà không cần giảm giá**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Responding to late-stage price pushback, competitor price-matching requests, or 'let's revisit next quarter' stalls.
- Training AEs on give-get negotiation trades before entering procurement or renewal discussions.
- Auditing discount patterns when average selling price (ASP) erodes at quarter-end.

**Sample Prompts (EN / VI):**
- *"Use `sal-objection-negotiation-playbook` to execute Handling Price, Competitor, and Timing Objections Without Discounting for my current project."*
- *"Áp dụng skill `sal-objection-negotiation-playbook` (Xử lý từ chối về giá, đối thủ và thời điểm mà không cần giảm giá) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Handling Price, Competitor, and Timing Objections Without Discounting."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Diagnose before defending: isolate whether an objection is a smokescreen, a missing value link, or a real constraint.
- Never give a price concession without receiving a measurable commercial commitment in return (Give-Get).
- Trade non-margin levers (payment terms, multi-year commitment, case study rights, scope phasing) before cutting unit price.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Pricing & Discount Guardrails** | List price, approval tiers, minimum floor price, and allowed non-price levers. |
| **Verified Value & ROI Case** | Quantified business impact and Cost of Inaction already agreed by the buyer. |
| **Competitor Battlecards** | Verified TCO comparisons, hidden competitor fees, and architectural differentiators. |
| **Common Objection Log** | Top 10 recurring price, competitor, and timing objections from recent call recordings. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Pricing & Discount Guardrails": "<List price, approval tiers, minimum floor price,>",
  "Verified Value & ROI Case": "<Quantified business impact and Cost of Inaction >",
  "Competitor Battlecards": "<Verified TCO comparisons, hidden competitor fees>",
  "Common Objection Log": "<Top 10 recurring price, competitor, and timing o>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Acknowledge, Clarify, and Isolate the Objection
  - Validate the buyer's concern calmly without interrupting or immediately offering a discount.
  - Ask clarifying questions to isolate whether price, timing, or internal priority is the true blocker.

### Step 2: Re-Anchor on Quantified Value and TCO
  - Bring the conversation back to the buyer's agreed metrics and monthly Cost of Inaction.
  - For competitor comparisons, normalize apples-to-apples TCO including implementation, support, and add-on fees.

### Step 3: Adjust Scope or Structure Before Cutting Unit Price
  - Offer phased rollout, reduced initial seat count, or adjusted feature tiers to fit current-quarter budget.
  - Preserve list unit rate so future expansion and renewal pricing remain anchored.

### Step 4: Execute Structured Give-Get Trades
  - If a commercial concession is warranted, pair it with an explicit buyer 'Get' (e.g., 24-month term, upfront annual payment, signature by date X).
  - Deliver the conditional offer in writing with a clear expiration date.

### Step 5: Log Outcome and Escalate Floor Exceptions
  - Require deal-desk approval with documented business justification for any discount exceeding rep authority.
  - Record the objection type and winning response in CRM for enablement review.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Give-Get Rule: 0% discount granted without >= 1 reciprocal buyer commitment (term length, payment speed, volume, or reference).
- Isolate Question: 'If we resolve [Objection], is there anything else preventing us from moving forward by [Date]?'
- Discount Authority Matrix: Rep (0-5%), Sales Manager (6-12%), VP/Deal Desk (>12% or non-standard terms).

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Dropping price on the first 'it's too expensive' comment without testing whether budget is actually the issue.
- [!] Offering quarter-end discounts unconditionally, training buyers to wait until the last day of the quarter.
- [!] Bad-mouthing competitors instead of objectively highlighting total cost and implementation risk.

### Verification Checklist
- [ ] Objection-handling playbook covering Price, Competitor, and Timing responses.
- [ ] Approved Give-Get trade matrix and discount approval thresholds.
- [ ] Apples-to-apples competitor TCO comparison sheet.
- [ ] CRM objection tracking tags for quarterly win/loss and ASP analysis.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-objection-negotiation-playbook.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-objection-negotiation-playbook` (Windows) or `~/.gemini/config/plugins/sal-objection-negotiation-playbook` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-objection-negotiation-playbook/` into `.agents/skills/sal-objection-negotiation-playbook` or `.claude/skills/sal-objection-negotiation-playbook`.

### Repository Layout / Cấu trúc tệp
```text
sal-objection-negotiation-playbook/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-objection-negotiation-playbook/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
