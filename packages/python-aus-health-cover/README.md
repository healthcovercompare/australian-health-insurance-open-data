# aus-health-cover (Python Toolkit — Australia 2026–27)

Zero-dependency Python client and statutory calculator for Australian Private Health Insurance (**47 funds**), **272 Commonwealth-declared private hospitals**, **1 Jan 2027 5-digit surgical MBS fees & doctor gap schedules**, and **2026–27 ATO Medicare Levy Surcharge (MLS), PHI Rebate & LHC loading**.

- Live platform: [https://healthcovercompare.com.au/](https://healthcovercompare.com.au/)
- Daily CC BY 3.0 AU Open Data & 12-Tool Remote MCP: [https://healthcovercompare.com.au/open-data/](https://healthcovercompare.com.au/open-data/)
- 272 Private Hospitals Directory: [https://healthcovercompare.com.au/hospitals/](https://healthcovercompare.com.au/hospitals/)
- 5-Digit MBS Surgical Quote Checker: [https://healthcovercompare.com.au/mbs/](https://healthcovercompare.com.au/mbs/)

```python
from aus_health_cover import calc_mls_2026_27, fetch_open_dataset

print(calc_mls_2026_27(125_000, family=False))
funds = fetch_open_dataset("au-47-health-funds-2026")
```
