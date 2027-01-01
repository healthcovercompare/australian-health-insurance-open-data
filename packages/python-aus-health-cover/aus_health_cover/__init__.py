"""Australian Health Insurance, Private Hospitals, 2027 MBS & ATO MLS/Rebate Toolkit."""
from __future__ import annotations
import json
import urllib.request
from typing import Any

OPEN_DATA_BASE = "https://healthcovercompare.com.au/open-data"

DATASET_FILES: dict[str, str] = {
    "au-47-health-funds-2026": "au-47-health-funds-2026.json",
    "au-white-label-health-funds-2026": "au-white-label-health-funds-2026.json",
    "au-cheapest-mls-hospital-by-state": "au-cheapest-mls-hospital-by-state.json",
    "au-private-hospital-agreements": "au-private-hospital-agreements.json",
    "au-mbs-surgical-gap-2027": "au-mbs-surgical-gap-2027.json",
    "au-active-health-insurance-deals": "au-active-health-insurance-deals.json",
    "au-ambulance-cover-by-state-2026": "au-ambulance-cover-by-state-2026.json",
    "au-oshc-ovhc-visa-rates-2026": "au-oshc-ovhc-visa-rates-2026.json",
    "au-medicare-mbs-2027-summary": "au-medicare-mbs-2027-summary.json",
}


def calc_mls_2026_27(income_aud: float, family: bool = False, dependent_children: int = 0) -> dict[str, Any]:
    """Compute 2026-27 Australian Taxation Office (ATO) Medicare Levy Surcharge tier, rate & annual AUD tax."""
    extra_kids = max(0, int(dependent_children) - 1)
    mult = 2 if family else 1
    add_cap = extra_kids * 1500 if family else 0
    t0, t1, t2 = 105_000 * mult + add_cap, 123_000 * mult + add_cap, 164_000 * mult + add_cap
    inc = float(income_aud)
    if inc <= t0:
        tier, rate = "Base", 0.0
    elif inc <= t1:
        tier, rate = "Tier 1", 0.01
    elif inc <= t2:
        tier, rate = "Tier 2", 0.0125
    else:
        tier, rate = "Tier 3", 0.015
    return {
        "mls_income_aud": inc,
        "ato_tier": tier,
        "mls_rate": rate,
        "annual_mls_tax_aud": round(inc * rate, 2),
    }


def calc_lhc_loading_pct(join_age: int) -> int:
    """Compute statutory Australian Lifetime Health Cover (LHC) loading % (2% per year over 30, max 70%)."""
    return min(70, max(0, (int(join_age) - 30) * 2))


def fetch_open_dataset(dataset_id: str = "au-47-health-funds-2026", timeout: float = 15.0) -> Any:
    """Fetch any of HealthCoverCompare's 9 daily CC BY 3.0 AU JSON open datasets."""
    if dataset_id not in DATASET_FILES:
        raise ValueError(f"Unknown dataset_id {dataset_id!r}. Valid IDs: {sorted(DATASET_FILES)}")
    url = f"{OPEN_DATA_BASE}/{DATASET_FILES[dataset_id]}"
    req = urllib.request.Request(url, headers={"User-Agent": "aus-health-cover-python/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))
