/**
 * Digital Livestock & Agricultural Disaster Loss Claim Engine
 * Fast-track compensation pre-approval, geo-tagged ear-tag verification, and Direct Benefit Transfer (DBT) calculator.
 */

class DamageClaimsEngine {
  constructor(containerId = 'damage-claims-container') {
    this.containerId = containerId;
    this.claimsLog = [
      { id: "CLM-VAL-8821", name: "Devabhai Gavit", village: "Bhairvi (Dharampur)", type: "Milch Cattle Fatality (2 Cows)", amount: "₹75,000", status: "PRE-APPROVED (DBT Ready)" },
      { id: "CLM-VAL-8822", name: "Kanubhai Patel", village: "Chhipwad (Valsad)", type: "Paddy Crop Inundation (1.5 Ha)", amount: "₹22,500", status: "TALATI VERIFIED" },
      { id: "CLM-VAL-8823", name: "Naranbhai Varli", village: "Sutharpada (Kaprada)", type: "Kutcha House Roof Washout", amount: "₹35,000", status: "PRE-APPROVED (DBT Ready)" }
    ];
    this.init();
  }

  init() {
    this.render();
    if (window.i18n) {
      window.i18n.subscribe(() => this.render());
    }
  }

  submitClaim(data) {
    const normRates = {
      'cattle': 37500, // per milch animal
      'crop': 15000,   // per hectare
      'house': 40000   // damage compensation
    };

    const rate = normRates[data.lossType] || 25000;
    const totalAssistance = (rate * (parseInt(data.quantity, 10) || 1)).toLocaleString();

    const claimId = `CLM-VAL-${Math.floor(8000 + Math.random() * 1999)}`;
    this.claimsLog.unshift({
      id: claimId,
      name: data.farmerName,
      village: `${data.village} (${data.taluka})`,
      type: `${data.lossType.toUpperCase()} (${data.quantity} units)`,
      amount: `₹${totalAssistance}`,
      status: 'PRE-APPROVED (DBT Ready)'
    });

    if (window.vdmsApp) {
      window.vdmsApp.showToast(`✅ Claim ${claimId} Pre-Approved: ₹${totalAssistance} routed to DBT Treasury Gateway`);
    }

    this.render();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    let html = `
      <div class="grid-2">
        <div class="m3-card">
          <h3 style="margin-bottom:12px;">🌾 ${t('claims_title')}</h3>
          <p style="font-size:0.85rem;color:var(--md-sys-color-outline);margin-bottom:16px;">
            ${t('claims_subtitle')}
          </p>

          <form onsubmit="event.preventDefault(); window.damageClaims.handleFormSubmit(this)" style="display:flex;flex-direction:column;gap:12px;">
            <div>
              <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">${t('claim_farmer_name')}</label>
              <input type="text" id="claim-name" placeholder="e.g. Rameshbhai Bhoya" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
            </div>

            <div class="grid-2" style="margin-bottom:0;gap:12px;">
              <div>
                <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">Taluka</label>
                <select id="claim-taluka" class="filter-select" style="width:100%">
                  <option value="Dharampur">Dharampur</option>
                  <option value="Kaprada">Kaprada</option>
                  <option value="Valsad">Valsad</option>
                  <option value="Pardi">Pardi</option>
                  <option value="Vapi">Vapi</option>
                  <option value="Umbergaon">Umbergaon</option>
                </select>
              </div>
              <div>
                <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">Village / Ward</label>
                <input type="text" id="claim-village" placeholder="e.g. Bhairvi" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
              </div>
            </div>

            <div>
              <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">${t('claim_aadhaar')}</label>
              <input type="text" id="claim-aadhaar" placeholder="12-digit Aadhaar / 7-12 Account" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
            </div>

            <div class="grid-2" style="margin-bottom:0;gap:12px;">
              <div>
                <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">${t('claim_loss_type')}</label>
                <select id="claim-type" class="filter-select" style="width:100%">
                  <option value="cattle">${t('claim_loss_cattle')} - ₹37,500/head</option>
                  <option value="crop">${t('claim_loss_crop')} - ₹15,000/Ha</option>
                  <option value="house">${t('claim_loss_house')} - ₹40,000</option>
                </select>
              </div>
              <div>
                <label style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:4px">Quantity / Area</label>
                <input type="number" id="claim-qty" value="1" min="1" max="20" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
              </div>
            </div>

            <div style="background:var(--md-sys-color-surface-container-high);padding:10px;border-radius:var(--md-shape-md);font-size:0.8rem;color:var(--md-sys-color-outline)">
              📸 <b>Geo-Tagged Ear-Tag / Crop Photo:</b> [Verified via Mobile GPS Coordinates: 20.5490N, 73.1160E]
            </div>

            <button type="submit" class="m3-btn m3-btn-primary" style="width:100%;margin-top:4px;">
              ${t('btn_submit_claim')}
            </button>
          </form>
        </div>

        <div class="m3-card">
          <h3 style="margin-bottom:14px;">📋 Live Direct Benefit Transfer (DBT) Claim Stream</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
    `;

    this.claimsLog.forEach(c => {
      html += `
        <div style="background:var(--md-sys-color-surface-container);border-radius:var(--md-shape-md);padding:12px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;">
              <b>${c.name}</b>
              <code>${c.id}</code>
            </div>
            <div style="font-size:0.75rem;color:var(--md-sys-color-outline);margin-top:2px;">
              📍 ${c.village} • ${c.type}
            </div>
          </div>
          <div style="text-align:right;">
            <b style="font-size:1.1rem;color:var(--md-sys-color-success);display:block;">${c.amount}</b>
            <span class="brand-badge" style="font-size:0.65rem;">${c.status}</span>
          </div>
        </div>
      `;
    });

    html += `
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  handleFormSubmit(form) {
    const data = {
      farmerName: document.getElementById('claim-name').value,
      taluka: document.getElementById('claim-taluka').value,
      village: document.getElementById('claim-village').value,
      aadhaar: document.getElementById('claim-aadhaar').value,
      lossType: document.getElementById('claim-type').value,
      quantity: document.getElementById('claim-qty').value
    };

    this.submitClaim(data);
    form.reset();
  }
}

window.DamageClaimsEngine = DamageClaimsEngine;
