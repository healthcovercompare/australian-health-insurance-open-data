export const OPEN_DATA_BASE = 'https://healthcovercompare.com.au/open-data';
export const MCP_ENDPOINT = 'https://healthcovercompare.com.au/api/mcp';

export const DATASET_FILES = Object.freeze({
  "au-47-health-funds-2026": "au-47-health-funds-2026.json",
  "au-white-label-health-funds-2026": "au-white-label-health-funds-2026.json",
  "au-cheapest-mls-hospital-by-state": "au-cheapest-mls-hospital-by-state.json",
  "au-private-hospital-agreements": "au-private-hospital-agreements.json",
  "au-mbs-surgical-gap-2027": "au-mbs-surgical-gap-2027.json",
  "au-active-health-insurance-deals": "au-active-health-insurance-deals.json",
  "au-ambulance-cover-by-state-2026": "au-ambulance-cover-by-state-2026.json",
  "au-oshc-ovhc-visa-rates-2026": "au-oshc-ovhc-visa-rates-2026.json",
  "au-medicare-mbs-2027-summary": "au-medicare-mbs-2027-summary.json",
});

export function calculateAtoMls2026_27(incomeAud, { family = false, dependentChildren = 0 } = {}) {
  const extraKids = Math.max(0, Math.trunc(dependentChildren) - 1);
  const mult = family ? 2 : 1;
  const addCap = family ? extraKids * 1500 : 0;
  const t0 = 105000 * mult + addCap;
  const t1 = 123000 * mult + addCap;
  const t2 = 164000 * mult + addCap;
  const inc = Number(incomeAud) || 0;
  const [atoTier, mlsRate] =
    inc <= t0 ? ['Base', 0] : inc <= t1 ? ['Tier 1', 0.01] : inc <= t2 ? ['Tier 2', 0.0125] : ['Tier 3', 0.015];
  return { mlsIncomeAud: inc, atoTier, mlsRate, annualMlsTaxAud: Math.round(inc * mlsRate * 100) / 100 };
}

export async function fetchAusHealthDataset(datasetId = 'au-47-health-funds-2026') {
  const file = DATASET_FILES[datasetId];
  if (!file) throw new Error(`Unknown datasetId: ${datasetId}`);
  const res = await fetch(`${OPEN_DATA_BASE}/${file}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${file}`);
  return res.json();
}
