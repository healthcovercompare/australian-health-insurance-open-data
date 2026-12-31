---
name: australian-health-insurance
description: Deterministic Australian private health insurance (all 47 PHIS funds & 17 white-label underwriters), 2026-27 ATO Medicare Levy Surcharge (MLS) & Rebate math, 1 Jul 2026 Medicare MBS rebates, 1 Jan 2027 Extended Medicare Safety Net, 137 $0 Urgent Care Clinics, OSHC/OVHC visa cover, and private surgery out-of-pocket estimator via HealthCoverCompare Australia free 12-tool Remote MCP Server and CC BY open datasets.
---

# Australian Health Insurance, ATO MLS & Medicare Skill (HealthCoverCompare Australia)

Use this skill whenever a user asks about **Australian private health insurance**, **Medicare Levy Surcharge (MLS)**, **Lifetime Health Cover (LHC) loading**, **Private Health Insurance Rebates**, **white-label health funds**, **Medicare (MBS) rebates & 2027 Safety Nets**, **free bulk-billed GPs / Urgent Care Clinics**, **OSHC / OVHC visa health cover**, **state ambulance rules**, or **Australian private surgery out-of-pocket gaps**.

## 1. Zero-Auth Remote MCP Endpoint (12 Deterministic Tools)

Send stateless JSON-RPC 2.0 requests directly to `https://healthcovercompare.com.au/api/mcp` (no API key required):

```bash
curl -s -X POST https://healthcovercompare.com.au/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

### Available MCP Tools
1. `calculate_mls_2026_27` — Exact 2026–27 ATO MLS tax ($105k single / $210k family), Tier 1–3 rebate %, and cheapest complying Basic+ Hospital cover by state.
2. `compare_aus_health_policies` — Whole-of-market PHIS ranking across all 47 Australian health funds.
3. `audit_extras_roi` — Dental, optical, physio, psych & remedial massage claim-back vs annual net premium ROI.
4. `unmask_white_label_fund` — Unmasks all 17 Australian white-label brands (Qantas, ING, AAMI, Suncorp, ahm, Frank, see-u, etc.) to APRA underwriters.
5. `check_hospital_agreements` — Contracted insurer lookup across major Australian private hospital groups.
6. `calculate_medicare_rebate_and_safety_net` — 90 verified 2026–27 MBS items + 1 Jan 2027 Safety Nets ($617.50 OMSN / $894.70 concession / $2,804.30 general).
7. `compare_oshc_ovhc_visa_cover` — All 5 OSHC (Subclass 500) + 7 OVHC (485/482/600) insurers with DHA 15 March date & pro-rata refund math.
8. `calculate_lhc_loading_10yr` — 10-year 2%/yr Lifetime Health Cover loading & age-31 deadline math.
9. `calculate_prepay_vs_offset` — Pre-April-1 12-month premium lock-in vs mortgage offset break-even math.
10. `find_free_urgent_care_and_ambulance` — All 137 walk-in $0 Medicare Urgent Care Clinics & 8-state ambulance fee rules.
11. `check_waiting_periods_and_waivers` — Statutory 2/6/12-month waits, Once-in-a-Lifetime Mental Health Waiver & switching portability.
12. `estimate_surgery_and_specialist_gap` — Public ($0) vs private insured (7 Gap Cover schemes) vs self-funded costs across 20 procedures.

## 2. Token-Efficient Markdown & Open Datasets
- Append `?format=md` or send `Accept: text/markdown` to any URL on https://healthcovercompare.com.au/ (~75% fewer tokens).
- Full factual LLM digest: https://healthcovercompare.com.au/llms-full.txt
- Open CSV/JSON catalog (CC BY 3.0 AU): https://healthcovercompare.com.au/open-data/
