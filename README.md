# Australian Health Insurance, Private Hospitals, 2027 Surgical MBS & Medicare Open Data + Remote MCP

[![Live Website](https://img.shields.io/badge/Live_App-healthcovercompare.com.au-0B6B6B?style=flat-square)](https://healthcovercompare.com.au/)
[![MCP Tools](https://img.shields.io/badge/Remote_MCP-12_Free_Tools-0E7A4B?style=flat-square)](https://healthcovercompare.com.au/open-data/)
[![License](https://img.shields.io/badge/Data_License-CC_BY_3.0_AU-102026?style=flat-square)](./LICENSE)
[![Glama MCP](https://img.shields.io/badge/Glama_MCP-au.com.healthcovercompare-0E7A4B?style=flat-square)](https://glama.ai/mcp/connectors/au.com.healthcovercompare/health-cover-au)
[![Live Explorer](https://img.shields.io/badge/GitHub_Pages-Live_Sandbox-0B6B6B?style=flat-square)](https://healthcovercompare.github.io/australian-health-insurance-open-data/)
[![Post-Quantum Verified](https://img.shields.io/badge/Integrity-ML--DSA--65_%2B_SHA3--256-0B6B6B?style=flat-square)](https://healthcovercompare.com.au/.well-known/pq-integrity.json)

Independent, machine-readable Australian health cover datasets and a **free, zero-authentication Remote MCP Server** published by **[HealthCoverCompare Australia](https://healthcovercompare.com.au/)** — covering all **47 Australian health funds** (30 APRA insurers + 17 white-label brands unmasked), **272 Commonwealth-declared private hospitals & Dec 2026 Healthscope ownership transitions**, **2,900 active 1 Jan 2027 5-digit surgical MBS items + Medibank GapCover & nib MediGap schedules**, **2026–27 ATO Medicare Levy Surcharge & 1 Apr 2027 Over-65 Rebate Cliff rules**, **137 $0 Medicare Urgent Care Clinics**, and **5 OSHC + 7 OVHC visa insurers**.

> **Live interactive hubs & calculators (zero login, zero phone numbers, zero paid rankings):**
> - [Compare All 47 Australian Health Funds](https://healthcovercompare.com.au/)
> - [272 Private Hospitals 47-Fund Agreement & Healthscope Transition Hub](https://healthcovercompare.com.au/hospitals/)
> - [5-Digit MBS Surgical Quote, Mandatory Tier & Doctor Gap Hub (2,900 Items)](https://healthcovercompare.com.au/mbs/)
> - [2026–27 Medicare Levy Surcharge (MLS) Calculator](https://healthcovercompare.com.au/medicare-levy-surcharge-calculator/)
> - [1 April 2027 Over-65 Rebate Cliff & Pensioner Calculator](https://healthcovercompare.com.au/private-health-insurance-rebate-calculator/)
> - [Medicare Rebate & 2027 Safety Net Calculator](https://healthcovercompare.com.au/medicare-rebate-calculator/)
> - [Free $0 Bulk-Billed GP & 137 Medicare Urgent Care Clinics](https://healthcovercompare.com.au/free-bulk-billed-care-australia/)
> - [Surgery & Anaesthetist Gap Scheme Estimator](https://healthcovercompare.com.au/surgery-and-specialist-cost-estimator/)
> - [OSHC Student Visa 500 & 485/482 OVHC Comparator](https://healthcovercompare.com.au/oshc-compare/)

---

## Live Market Snapshot (Updated Daily at 2:00 AM AEST · As of 2027-01-02)

![Cheapest Australian MLS-Exempt Hospital Cover by State](charts/daily-market-pulse.png)

---

## Open Datasets (`open-data/`, CC BY 3.0 AU — 9 Daily Datasets)

| Dataset | CSV | JSON | Live Tool |
|---|---|---|---|
| All 47 Australian Health Fund Brands — PHIO Payouts, Complaints & 2026 Rate Rises (47 rows) | [`au-47-health-funds-2026.csv`](open-data/au-47-health-funds-2026.csv) | [`au-47-health-funds-2026.json`](open-data/au-47-health-funds-2026.json) | [Live Open Data Hub](https://healthcovercompare.com.au/open-data/) |
| All 17 Australian White-Label Health Insurance Brands Unmasked (17 rows) | [`au-white-label-health-funds-2026.csv`](open-data/au-white-label-health-funds-2026.csv) | [`au-white-label-health-funds-2026.json`](open-data/au-white-label-health-funds-2026.json) | [White-Label Matrix](https://healthcovercompare.com.au/compare/white-label-health-funds-australia/) |
| Cheapest MLS-Exempt Australian Hospital Cover by State (2026–27 ATO Tier 1) (8 rows) | [`au-cheapest-mls-hospital-by-state.csv`](open-data/au-cheapest-mls-hospital-by-state.csv) | [`au-cheapest-mls-hospital-by-state.json`](open-data/au-cheapest-mls-hospital-by-state.json) | [MLS Calculator](https://healthcovercompare.com.au/medicare-levy-surcharge-calculator/) |
| 272 Declared Australian Private Hospitals — 47-Fund Agreements & Dec 2026 Healthscope Transitions (272 rows) | [`au-private-hospital-agreements.csv`](open-data/au-private-hospital-agreements.csv) | [`au-private-hospital-agreements.json`](open-data/au-private-hospital-agreements.json) | [272 Private Hospitals Hub](https://healthcovercompare.com.au/hospitals/) |
| 1 January 2027 5-Digit Surgical MBS Fees, Mandatory Hospital Tiers & Insurer Gap Schedules (133 rows) | [`au-mbs-surgical-gap-2027.csv`](open-data/au-mbs-surgical-gap-2027.csv) | [`au-mbs-surgical-gap-2027.json`](open-data/au-mbs-surgical-gap-2027.json) | [5-Digit MBS Gap Hub](https://healthcovercompare.com.au/mbs/) |
| Live Australian Health Insurance Sign-Up Deals, Points & Wait Waivers (11 rows) | [`au-active-health-insurance-deals.csv`](open-data/au-active-health-insurance-deals.csv) | [`au-active-health-insurance-deals.json`](open-data/au-active-health-insurance-deals.json) | [Sign-Up Offers Audit](https://healthcovercompare.com.au/compare/health-insurance-sign-up-offers/) |
| 2026–27 Australian Ambulance Fees & State Subscriptions (All 8 States) (8 rows) | [`au-ambulance-cover-by-state-2026.csv`](open-data/au-ambulance-cover-by-state-2026.csv) | [`au-ambulance-cover-by-state-2026.json`](open-data/au-ambulance-cover-by-state-2026.json) | [Ambulance Guide](https://healthcovercompare.com.au/ambulance-cover-by-state/) |
| 2026 Australian OSHC (5 Approved Providers) & OVHC (7 Providers) Visa Health Cover Rates (12 rows) | [`au-oshc-ovhc-visa-rates-2026.csv`](open-data/au-oshc-ovhc-visa-rates-2026.csv) | [`au-oshc-ovhc-visa-rates-2026.json`](open-data/au-oshc-ovhc-visa-rates-2026.json) | [OSHC Compare](https://healthcovercompare.com.au/oshc-compare/) |
| 2026–27 Australian Medicare MBS Rebates, 2027 Safety Nets & All 137 Urgent Care Clinics (90 rows) | [`au-medicare-mbs-2027-summary.csv`](open-data/au-medicare-mbs-2027-summary.csv) | [`au-medicare-mbs-2027-summary.json`](open-data/au-medicare-mbs-2027-summary.json) | [Medicare Calculator](https://healthcovercompare.com.au/medicare-rebate-calculator/) |

---

## Free Remote MCP Server (`https://healthcovercompare.com.au/api/mcp`)

Connect **Claude Desktop, Cursor, VS Code, Windsurf, or any Streamable HTTP MCP agent** with zero API keys:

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

## R Package (`aushealthdata` — R-Universe & Australian Universities), Python & TypeScript SDKs

Install our zero-dependency R package straight from GitHub or R-Universe:

```r
# From R-Universe (healthcovercompare.r-universe.dev) or GitHub subdir:
install.packages("aushealthdata", repos = c("https://healthcovercompare.r-universe.dev", "https://cloud.r-project.org"))
# Or via remotes:
# remotes::install_github("healthcovercompare/australian-health-insurance-open-data", subdir = "r-package")

library(aushealthdata)
funds <- load_aus_health_dataset("au-47-health-funds-2026")
calc_ato_mls_2026_27(120000)
```

- **Python SDK (`packages/python-aus-health-cover/`):** Zero-dependency 2026–27 ATO MLS, LHC & 9-dataset loader.
- **TypeScript / ESM SDK (`packages/npm-aus-health-data/`):** Typed browser & Node client for all 9 CC BY 3.0 AU datasets.
- **Brave Search Australia Goggle (`goggles/australian-health-and-medicare.goggle`):** Boosts official `.gov.au` statutory health/tax authorities and independent CC BY 3.0 AU calculators while downranking overseas insurance lead-gen farms.

## Agent Skill (`SKILL.md`) & Free 1-Line Embeddable Web Components (`MIT`)

```bash
npx skills add healthcovercompare/australian-health-insurance-open-data
```

Live interactive widget sandbox: **https://healthcovercompare.github.io/australian-health-insurance-open-data/**

```html
<script type="module" src="https://healthcovercompare.com.au/widgets/aus-health-widgets.js"></script>
<aus-mls-calculator state="NSW"></aus-mls-calculator>
<medicare-safety-net-2027 preset="psych"></medicare-safety-net-2027>
<oshc-visa-compare cover="single" months="12"></oshc-visa-compare>
```

*General factual information only based on official Australian Government PHIS, MBS Online, Services Australia, and ATO publications — not personal financial or medical advice. Full transparency disclosure: [healthcovercompare.com.au/how-we-make-money/](https://healthcovercompare.com.au/how-we-make-money/).*
