# Australian Health Insurance, Medicare & Surgery Open Data + Remote MCP Server

[![Live Website](https://img.shields.io/badge/Live_App-healthcovercompare.com.au-0B6B6B?style=flat-square)](https://healthcovercompare.com.au/)
[![MCP Tools](https://img.shields.io/badge/Remote_MCP-12_Free_Tools-0E7A4B?style=flat-square)](https://healthcovercompare.com.au/open-data/)
[![License](https://img.shields.io/badge/Data_License-CC_BY_3.0_AU-102026?style=flat-square)](./LICENSE)
[![Glama MCP](https://img.shields.io/badge/Glama_MCP-au.com.healthcovercompare-0E7A4B?style=flat-square)](https://glama.ai/mcp/connectors/au.com.healthcovercompare/health-cover-au)
[![Live Explorer](https://img.shields.io/badge/GitHub_Pages-Live_Sandbox-0B6B6B?style=flat-square)](https://contentsirohi-sys.github.io/australian-health-insurance-open-data/)
[![Post-Quantum Verified](https://img.shields.io/badge/Integrity-ML--DSA--65_%2B_SHA3--256-0B6B6B?style=flat-square)](https://healthcovercompare.com.au/.well-known/pq-integrity.json)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-healthcovercompare-australian-health-insurance-open-data-0097b0d5/badge.svg)](https://www.tensorblock.co/mcp/servers/github-healthcovercompare-australian-health-insurance-open-data-0097b0d5)


Independent, machine-readable Australian health cover datasets and a **free, zero-authentication Remote MCP Server** published by **[HealthCoverCompare](https://healthcovercompare.com.au/)** — covering all **47 Australian health funds** (30 APRA-registered insurers + 17 white-label brands unmasked to their underwriters), **2026–27 ATO Medicare Levy Surcharge & Rebate tiers**, **1 Jul 2026 MBS Online rebates**, **1 Jan 2027 Extended Medicare Safety Net thresholds**, **137 $0 Medicare Urgent Care Clinics**, **5 approved OSHC & 7 OVHC visa cover insurers**, and **20 private vs public surgery out-of-pocket benchmarks**.

> **Live interactive calculators (zero login, zero phone numbers, zero paid rankings):**
> - [Compare All 47 Australian Health Funds](https://healthcovercompare.com.au/)
> - [2026–27 Medicare Levy Surcharge (MLS) Calculator](https://healthcovercompare.com.au/medicare-levy-surcharge-calculator/)
> - [Medicare Rebate & 2027 Safety Net Calculator](https://healthcovercompare.com.au/medicare-rebate-calculator/)
> - [Free $0 Bulk-Billed GP & 137 Medicare Urgent Care Clinics](https://healthcovercompare.com.au/free-bulk-billed-care-australia/)
> - [Surgery & Specialist Out-of-Pocket Estimator (16 Sept 2026 Law)](https://healthcovercompare.com.au/surgery-and-specialist-cost-estimator/)
> - [OSHC Student Visa 500 & 485/482 OVHC Comparator](https://healthcovercompare.com.au/oshc-compare/)
> - [Extras Insurance True Net ROI Calculator](https://healthcovercompare.com.au/extras-value-calculator/)

---

## Live Market Snapshot (Updated Daily at 2:00 AM AEST)

![Cheapest Australian MLS-Exempt Hospital Cover by State](charts/daily-market-pulse.png)

---

## Free Remote MCP Server (`https://healthcovercompare.com.au/api/mcp`)

Connect **Claude Desktop, Cursor, VS Code, Windsurf, or any Streamable HTTP MCP agent** directly with zero API keys:

```json
{
  "mcpServers": {
    "healthcovercompare-au": {
      "type": "streamable-http",
      "url": "https://healthcovercompare.com.au/api/mcp"
    }
  }
}
```

### 12 Deterministic Callable Tools

| Tool Name | What It Calculates (2026–27 / 2027 Australian Law) |
|---|---|
| `calculate_mls_2026_27` | Exact ATO 2026–27 MLS surcharge, Tier 1–3 rebate %, and cheapest complying hospital policy by state |
| `compare_aus_health_policies` | Whole-of-market policy ranking across all 47 funds (filter by tier, state, member-owned, white-label) |
| `audit_extras_roi` | Honest annual dental, optical, physio, psych & remedial massage claim-back vs premium ROI |
| `unmask_white_label_fund` | Unmasks all 17 Australian white-label brands (Qantas, AAMI, ING, Suncorp, Frank, etc.) to real underwriters |
| `check_hospital_agreements` | Private hospital agreement matrix across major Australian hospital groups |
| `calculate_medicare_rebate_and_safety_net` | 90 verified Jul/Nov 2026 MBS items + 1 Jan 2027 EMSN (`$2,804.30` / `$894.70`) math |
| `compare_oshc_ovhc_visa_cover` | All 5 OSHC (Visa 500) + 7 OVHC (485/482/600) insurers with DHA 15 March date & refund math |
| `calculate_lhc_loading_10yr` | 10-year Lifetime Health Cover (LHC) 2%/yr loading cost & 1 July age-31 deadline math |
| `calculate_prepay_vs_offset` | Pre-April 1 premium lock-in vs mortgage offset account break-even math |
| `find_free_urgent_care_and_ambulance` | State-by-state ambulance rules (QLD/TAS free vs VIC/NSW/WA/SA/ACT/NT) & 137 free Medicare UCCs |
| `check_waiting_periods_and_waivers` | 2/6/12-month waiting periods, Mental Health Once-in-a-Lifetime Waiver & transfer portability |
| `estimate_surgery_and_specialist_gap` | Public (`$0`) vs private insured (7 Gap Cover schemes) vs self-funded costs across 20 procedures |

Quick test via `curl`:

```bash
curl -s -X POST https://healthcovercompare.com.au/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

---

## Open Datasets (`open-data/`, CC BY 3.0 AU)

| Dataset | CSV | JSON | Live URL |
|---|---|---|---|
| All 47 Australian Health Funds (2026) | [`au-47-health-funds-2026.csv`](open-data/au-47-health-funds-2026.csv) | [`au-47-health-funds-2026.json`](open-data/au-47-health-funds-2026.json) | [Live Open Data Hub](https://healthcovercompare.com.au/open-data/) |
| 17 White-Label Brands Unmasked | [`au-white-label-health-funds-2026.csv`](open-data/au-white-label-health-funds-2026.csv) | [`au-white-label-health-funds-2026.json`](open-data/au-white-label-health-funds-2026.json) | [White-Label Matrix](https://healthcovercompare.com.au/compare/white-label-health-funds-australia/) |
| Cheapest MLS-Exempt Hospital by State | [`au-cheapest-mls-hospital-by-state.csv`](open-data/au-cheapest-mls-hospital-by-state.csv) | [`au-cheapest-mls-hospital-by-state.json`](open-data/au-cheapest-mls-hospital-by-state.json) | [MLS Calculator](https://healthcovercompare.com.au/medicare-levy-surcharge-calculator/) |
| Active Sign-Up Promos & Waivers | [`au-active-health-insurance-deals.csv`](open-data/au-active-health-insurance-deals.csv) | [`au-active-health-insurance-deals.json`](open-data/au-active-health-insurance-deals.json) | [Sign-Up Offers Audit](https://healthcovercompare.com.au/compare/health-insurance-sign-up-offers/) |
| 2026–27 Medicare MBS & Safety Net | [`au-medicare-mbs-2027-summary.csv`](open-data/au-medicare-mbs-2027-summary.csv) | [`au-medicare-mbs-2027-summary.json`](open-data/au-medicare-mbs-2027-summary.json) | [Medicare Calculator](https://healthcovercompare.com.au/medicare-rebate-calculator/) |
| OSHC & OVHC Visa Cover Rates | [`au-oshc-ovhc-visa-rates-2026.csv`](open-data/au-oshc-ovhc-visa-rates-2026.csv) | [`au-oshc-ovhc-visa-rates-2026.json`](open-data/au-oshc-ovhc-visa-rates-2026.json) | [OSHC Compare](https://healthcovercompare.com.au/oshc-compare/) |
| Private Hospital Agreements | [`au-private-hospital-agreements.csv`](open-data/au-private-hospital-agreements.csv) | [`au-private-hospital-agreements.json`](open-data/au-private-hospital-agreements.json) | [Funds & Hospitals](https://healthcovercompare.com.au/funds-and-hospitals/) |
| Ambulance Cover Rules by State | [`au-ambulance-cover-by-state-2026.csv`](open-data/au-ambulance-cover-by-state-2026.csv) | [`au-ambulance-cover-by-state-2026.json`](open-data/au-ambulance-cover-by-state-2026.json) | [Ambulance Guide](https://healthcovercompare.com.au/ambulance-cover-by-state/) |

---

## AI Agent & Markdown Discovery Endpoints

* **Token-Counted Markdown Twins (`~75%` fewer tokens):** Send `Accept: text/markdown` to any URL on `https://healthcovercompare.com.au/`
* **LLMs Index:** [llms.txt](https://healthcovercompare.com.au/llms.txt) · [llms-full.txt](https://healthcovercompare.com.au/llms-full.txt)
* **Structured AI Feeds:** [summary.json](https://healthcovercompare.com.au/ai/summary.json) · [faq.json (182 Q&As)](https://healthcovercompare.com.au/ai/faq.json) · [service.json](https://healthcovercompare.com.au/ai/service.json) · [feed.xml (RSS + WebSub)](https://healthcovercompare.com.au/feed.xml)
* **Agent Protocols:** [/.well-known/mcp.json](https://healthcovercompare.com.au/.well-known/mcp.json) · [/.well-known/agent-card.json](https://healthcovercompare.com.au/.well-known/agent-card.json) · [openapi.json](https://healthcovercompare.com.au/openapi.json)
* **Post-Quantum Integrity Proof (`ML-DSA-65` + `SHA3-256`):** [/.well-known/pq-integrity.json](https://healthcovercompare.com.au/.well-known/pq-integrity.json)

---

*Disclaimer: General factual information only based on official Australian Government PHIS, MBS Online, Services Australia, and ATO publications — not personal financial or medical advice. Full transparency & commercial disclosure: [healthcovercompare.com.au/how-we-make-money/](https://healthcovercompare.com.au/how-we-make-money/).*


---

## Agent Skill (`SKILL.md`) for Claude Code, Codex, Cursor & Gemini CLI

Install the Australian Health Insurance, ATO MLS & Medicare skill directly:

```bash
npx skills add contentsirohi-sys/australian-health-insurance-open-data
```

Indexed on [Glama MCP Connectors](https://glama.ai/mcp/connectors/au.com.healthcovercompare/health-cover-au) and the Official MCP Registry (`au.com.healthcovercompare/health-cover-au`).

---

## Free 1-Line Embeddable Web Components (`MIT`)

Live demo gallery: **https://contentsirohi-sys.github.io/australian-health-insurance-open-data/**

```html
<script type="module" src="https://healthcovercompare.com.au/widgets/aus-health-widgets.js"></script>
<aus-mls-calculator state="NSW"></aus-mls-calculator>
<medicare-safety-net-2027 preset="psych"></medicare-safety-net-2027>
<oshc-visa-compare cover="single" months="12"></oshc-visa-compare>
```
