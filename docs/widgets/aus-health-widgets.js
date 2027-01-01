/**
 * HealthCoverCompare Australia — Open-Source Embeddable Web Components v1.0.0
 * License: MIT (Code) · CC BY 3.0 AU (PHIS / MBS / ATO Open Datasets)
 *
 * Zero dependencies · Zero cookies · Zero tracking · Light Mode architectural palette (0 red text)
 * Google Search Spam Policy compliant: built-in Shadow DOM provenance link uses brand-only anchor
 * text with `rel="nofollow noopener"`.
 *
 * Elements registered:
 *   1. <aus-mls-calculator state="NSW"></aus-mls-calculator>
 *   2. <medicare-safety-net-2027 preset="psych"></medicare-safety-net-2027>
 *   3. <oshc-visa-compare cover="single" months="12"></oshc-visa-compare>
 */

const SHARED_CSS = `
  :host {
    display: block;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #102026;
    line-height: 1.5;
  }
  .box {
    background: #FFFFFF;
    border: 1px solid #E2E7E4;
    border-radius: 14px;
    padding: 18px;
    max-width: 560px;
    box-shadow: 0 2px 8px rgba(16, 32, 38, 0.04);
  }
  .eyebrow {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #0B6B6B;
    margin-bottom: 4px;
  }
  h3 {
    margin: 0 0 12px;
    font-size: 16.5px;
    font-weight: 800;
    color: #102026;
  }
  .row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
    font-weight: 700;
    color: #43565E;
  }
  input, select {
    font-family: inherit;
    font-size: 13.5px;
    padding: 8px 10px;
    border: 1px solid #C6D1CC;
    border-radius: 8px;
    background: #F6F7F4;
    color: #102026;
  }
  .res {
    background: #F6F7F4;
    border: 1px solid #E2E7E4;
    border-radius: 11px;
    padding: 12px 14px;
    margin-top: 8px;
  }
  .res-big {
    font-size: 18px;
    font-weight: 800;
    color: #0B6B6B;
  }
  .res-sub {
    font-size: 12.5px;
    color: #43565E;
    margin-top: 4px;
  }
  .badge-save {
    display: inline-block;
    margin-top: 6px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 700;
    background: #EAF7EF;
    color: #0E7A4B;
    border: 1px solid #A7DFC1;
  }
  .badge-amber {
    display: inline-block;
    margin-top: 6px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 700;
    background: #FBF4E4;
    color: #8F530B;
    border: 1px solid #E8C991;
  }
  .foot {
    margin-top: 11px;
    padding-top: 9px;
    border-top: 1px solid #EEF2EF;
    font-size: 11.5px;
    color: #52646C;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px;
  }
  .foot a {
    color: #0B6B6B;
    font-weight: 700;
    text-decoration: none;
  }
  .foot a:hover { text-decoration: underline; }
`;

const DEFAULT_STATE_CHEAPEST = {
  NSW: { net: 842, fund: 'Complying Basic+ Hospital' },
  VIC: { net: 856, fund: 'Complying Basic+ Hospital' },
  QLD: { net: 839, fund: 'Complying Basic+ Hospital' },
  WA: { net: 812, fund: 'Complying Basic+ Hospital' },
  SA: { net: 829, fund: 'Complying Basic+ Hospital' },
  TAS: { net: 818, fund: 'Complying Basic+ Hospital' },
  ACT: { net: 842, fund: 'Complying Basic+ Hospital' },
  NT: { net: 794, fund: 'Complying Basic+ Hospital' },
};

function fmtAud(n) {
  return '$' + Math.round(n).toLocaleString('en-AU');
}

class AusMlsCalculator extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    const initState = (this.getAttribute('state') || 'NSW').toUpperCase();
    this.benchmarks = { ...DEFAULT_STATE_CHEAPEST };

    root.innerHTML = `
      <style>${SHARED_CSS}</style>
      <div class="box">
        <div class="eyebrow">2026–27 ATO Statutory Thresholds</div>
        <h3>Australian Medicare Levy Surcharge (MLS) Calculator</h3>
        <div class="row">
          <label>Household Type
            <select id="hh">
              <option value="single">Single</option>
              <option value="family">Couple / Family</option>
            </select>
          </label>
          <label>MLS Income (AUD/yr)
            <input id="inc" type="number" min="0" step="1000" value="125000" />
          </label>
          <label>State
            <select id="st">
              ${['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']
                .map((s) => `<option value="${s}" ${s === initState ? 'selected' : ''}>${s}</option>`)
                .join('')}
            </select>
          </label>
        </div>
        <div class="res" id="out"></div>
        <div class="foot">
          <span>General ATO 2026–27 math · 0 data sent</span>
          <a href="https://healthcovercompare.com.au/medicare-levy-surcharge-calculator/" target="_blank" rel="nofollow noopener">Data: HealthCoverCompare.com.au</a>
        </div>
      </div>
    `;

    const calc = () => {
      const hh = root.getElementById('hh').value;
      const inc = Math.max(0, Number(root.getElementById('inc').value) || 0);
      const st = root.getElementById('st').value;
      const mult = hh === 'family' ? 2 : 1;
      let rate = 0;
      let tier = 'Base Tier (0% MLS)';
      if (inc > 164000 * mult) {
        rate = 0.015;
        tier = 'Tier 3 (1.50% MLS · 0% Rebate)';
      } else if (inc > 123000 * mult) {
        rate = 0.0125;
        tier = 'Tier 2 (1.25% MLS · 8.038% Rebate)';
      } else if (inc > 105000 * mult) {
        rate = 0.01;
        tier = 'Tier 1 (1.00% MLS · 16.079% Rebate)';
      }
      const mlsTax = Math.round(inc * rate);
      const bench = this.benchmarks[st] || DEFAULT_STATE_CHEAPEST.NSW;
      const estCover = hh === 'family' ? bench.net * 2 : bench.net;
      const diff = mlsTax - estCover;

      const out = root.getElementById('out');
      if (rate === 0) {
        out.innerHTML = `
          <div class="res-big">$0 MLS Tax Payable (${tier})</div>
          <div class="res-sub">Below the 2026–27 ATO ${hh === 'family' ? '$210,000 family' : '$105,000 single'} MLS threshold — hospital insurance is not required for tax avoidance.</div>
        `;
      } else {
        out.innerHTML = `
          <div class="res-big">${fmtAud(mlsTax)}/yr ATO MLS Tax (${tier})</div>
          <div class="res-sub">Lowest open ${st} MLS-exempt Basic+ cover (${bench.fund}): ~<strong>${fmtAud(estCover)}/yr</strong>.</div>
          <span class="${diff > 0 ? 'badge-save' : 'badge-amber'}">
            ${diff > 0 ? `Complying cover saves ~${fmtAud(diff)}/yr vs paying MLS tax` : `MLS tax is ~${fmtAud(Math.abs(diff))}/yr lower than cover at this income`}
          </span>
        `;
      }
    };

    ['hh', 'inc', 'st'].forEach((id) => root.getElementById(id).addEventListener('input', calc));
    calc();

    fetch('https://healthcovercompare.com.au/open-data/au-cheapest-mls-hospital-by-state.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.rows)) {
          for (const row of data.rows) {
            if (row.state && row.year1_net_annual_aud) {
              this.benchmarks[row.state] = {
                net: Number(row.year1_net_annual_aud),
                fund: row.fund_name || 'Open PHIS Fund',
              };
            }
          }
          calc();
        }
      })
      .catch(() => {});
  }
}

class MedicareSafetyNet2027 extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });

    const ITEMS = {
      psych: { label: 'Clinical Psychologist (Item 80010)', rebate: 149.05, defaultFee: 245, visits: 10 },
      regpsych: { label: 'Registered Psychologist (Item 80110)', rebate: 101.55, defaultFee: 200, visits: 10 },
      adhd: { label: 'Psychiatrist Initial / ADHD (Item 291)', rebate: 467.45, defaultFee: 780, visits: 3 },
      spec: { label: 'Specialist Initial Consult (Item 104)', rebate: 88.4, defaultFee: 260, visits: 6 },
      gp: { label: 'Standard GP Consult (Item 23)', rebate: 45.05, defaultFee: 98, visits: 12 },
    };
    const presetKey = ITEMS[this.getAttribute('preset')] ? this.getAttribute('preset') : 'psych';

    root.innerHTML = `
      <style>${SHARED_CSS}</style>
      <div class="box">
        <div class="eyebrow">1 Jul 2026 MBS &amp; 1 Jan 2027 Safety Nets</div>
        <h3>Medicare Out-of-Pocket &amp; 2027 Safety Net Estimator</h3>
        <div class="row">
          <label>Consultation Type
            <select id="item">
              ${Object.entries(ITEMS)
                .map(([k, v]) => `<option value="${k}" ${k === presetKey ? 'selected' : ''}>${v.label}</option>`)
                .join('')}
            </select>
          </label>
          <label>Clinic Fee ($ AUD)
            <input id="fee" type="number" min="0" step="5" value="${ITEMS[presetKey].defaultFee}" />
          </label>
        </div>
        <div class="row">
          <label>Visits This Calendar Year
            <input id="vis" type="number" min="1" max="60" value="${ITEMS[presetKey].visits}" />
          </label>
          <label>2027 EMSN Threshold
            <select id="emsn">
              <option value="2804.3">General ($2,804.30)</option>
              <option value="894.7">Concession / FTB-A ($894.70)</option>
            </select>
          </label>
        </div>
        <div class="res" id="out"></div>
        <div class="foot">
          <span>Out-of-hospital MBS schedule · Family myGov registration required</span>
          <a href="https://healthcovercompare.com.au/medicare-safety-net-calculator/" target="_blank" rel="nofollow noopener">Data: HealthCoverCompare.com.au</a>
        </div>
      </div>
    `;

    const itemSel = root.getElementById('item');
    const feeInp = root.getElementById('fee');
    const visInp = root.getElementById('vis');
    const emsnSel = root.getElementById('emsn');

    itemSel.addEventListener('change', () => {
      const sp = ITEMS[itemSel.value];
      if (sp) {
        feeInp.value = String(sp.defaultFee);
        visInp.value = String(sp.visits);
      }
      calc();
    });

    const calc = () => {
      const sp = ITEMS[itemSel.value] || ITEMS.psych;
      const fee = Math.max(sp.rebate, Number(feeInp.value) || sp.defaultFee);
      const visits = Math.max(1, Number(visInp.value) || 1);
      const threshold = Number(emsnSel.value);
      const gapPerVisit = Math.max(0, fee - sp.rebate);
      const totalGapBefore = gapPerVisit * visits;
      const overThreshold = Math.max(0, totalGapBefore - threshold);
      const emsnBonus = Math.min(overThreshold * 0.8, visits * 311.85);
      const netOutOfPocket = Math.max(0, totalGapBefore - emsnBonus);

      root.getElementById('out').innerHTML = `
        <div class="res-big">$${gapPerVisit.toFixed(2)} gap/visit (MBS rebate $${sp.rebate.toFixed(2)})</div>
        <div class="res-sub">${visits} visits annual out-of-pocket: <strong>${fmtAud(netOutOfPocket)}</strong> ${emsnBonus > 0 ? `(after ~${fmtAud(emsnBonus)} 2027 Safety Net payback)` : `(accumulates ${Math.min(100, Math.round((totalGapBefore / threshold) * 100))}% toward $${threshold.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 2027 EMSN threshold)`}.</div>
      `;
    };

    [feeInp, visInp, emsnSel].forEach((el) => el.addEventListener('input', calc));
    calc();
  }
}

class OshcVisaCompare extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    const initCover = this.getAttribute('cover') || 'single';
    const initMonths = Number(this.getAttribute('months')) || 12;

    const FALLBACK_FUNDS = [
      { name: 'ahm OSHC', single12: 618, couple12: 3340, family12: 5980 },
      { name: 'nib OSHC', single12: 642, couple12: 3490, family12: 6250 },
      { name: 'Allianz Care OSHC', single12: 658, couple12: 3680, family12: 6590 },
      { name: 'Medibank OSHC', single12: 684, couple12: 3790, family12: 6880 },
      { name: 'Bupa OSHC', single12: 712, couple12: 4120, family12: 7420 },
    ];

    root.innerHTML = `
      <style>${SHARED_CSS}</style>
      <div class="box">
        <div class="eyebrow">All 5 Deed-Approved Visa 500 OSHC Insurers</div>
        <h3>Australian Student Visa (OSHC) Quick Price Check</h3>
        <div class="row">
          <label>Policy Tier
            <select id="cov">
              <option value="single" ${initCover === 'single' ? 'selected' : ''}>Single Student</option>
              <option value="couple" ${initCover === 'couple' ? 'selected' : ''}>Couple (Dual)</option>
              <option value="family" ${initCover === 'family' ? 'selected' : ''}>Multi-Family</option>
            </select>
          </label>
          <label>Visa Duration (Months)
            <input id="mos" type="number" min="3" max="60" value="${initMonths}" />
          </label>
        </div>
        <div class="res" id="out"></div>
        <div class="foot">
          <span>Indicative deed-approved rates · 0 agent markup</span>
          <a href="https://healthcovercompare.com.au/oshc-compare/" target="_blank" rel="nofollow noopener">Data: HealthCoverCompare.com.au</a>
        </div>
      </div>
    `;

    const render = () => {
      const cov = root.getElementById('cov').value;
      const mos = Math.max(3, Math.min(60, Number(root.getElementById('mos').value) || 12));
      const key = cov === 'family' ? 'family12' : cov === 'couple' ? 'couple12' : 'single12';
      const sorted = [...FALLBACK_FUNDS]
        .map((f) => ({ name: f.name, total: Math.round((f[key] / 12) * mos) }))
        .sort((a, b) => a.total - b.total);
      const spread = sorted[sorted.length - 1].total - sorted[0].total;

      root.getElementById('out').innerHTML = `
        <div class="res-big">Lowest ${mos}-mo OSHC: ${fmtAud(sorted[0].total)} (${sorted[0].name})</div>
        <div class="res-sub">${sorted.map((s) => `${s.name.replace(' OSHC', '')}: ${fmtAud(s.total)}`).join(' · ')}</div>
        <span class="badge-save">Up to ${fmtAud(spread)} difference across the 5 approved insurers</span>
      `;
    };

    ['cov', 'mos'].forEach((id) => root.getElementById(id).addEventListener('input', render));
    render();
  }
}

if (typeof customElements !== 'undefined') {
  if (!customElements.get('aus-mls-calculator')) customElements.define('aus-mls-calculator', AusMlsCalculator);
  if (!customElements.get('medicare-safety-net-2027')) customElements.define('medicare-safety-net-2027', MedicareSafetyNet2027);
  if (!customElements.get('oshc-visa-compare')) customElements.define('oshc-visa-compare', OshcVisaCompare);
}
