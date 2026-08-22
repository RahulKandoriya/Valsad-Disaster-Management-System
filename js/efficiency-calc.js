/**
 * 1/10th Team Size & 90% Cost Reduction Architecture Engine
 * Comprehensive Bottleneck Solutions, Manpower Allocation Breakdown, and Interactive ROI Calculator.
 */

class EfficiencyCalculator {
  constructor(containerId = 'efficiency-calculator-container') {
    this.containerId = containerId;
    this.scale = 100; // % scale
    this.autoAdoption = 100; // %
    this.activeTab = 'roi'; // 'roi' | 'bottlenecks'
    this.init();
  }

  init() {
    this.render();
  }

  setTab(tab) {
    this.activeTab = tab;
    this.render();
  }

  updateScale(val) {
    this.scale = parseInt(val, 10);
    this.render();
  }

  updateAdoption(val) {
    this.autoAdoption = parseInt(val, 10);
    this.render();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const baseLegacyStaff = 146;
    const baseLegacyCostLakhs = 485; // ₹4.85 Cr
    const baseLegacyLatency = 95; // mins

    const adoptionFactor = this.autoAdoption / 100;
    const scaleFactor = this.scale / 100;

    const modernStaff = Math.round(12 * scaleFactor + (baseLegacyStaff * (1 - adoptionFactor) * scaleFactor * 0.4));
    const modernCostLakhs = Math.round(48.5 * scaleFactor + (baseLegacyCostLakhs * (1 - adoptionFactor) * scaleFactor * 0.4));
    const modernLatency = (2.8 + (baseLegacyLatency - 2.8) * (1 - adoptionFactor)).toFixed(1);

    const staffSaved = Math.round(baseLegacyStaff * scaleFactor) - modernStaff;
    const costSavedLakhs = (baseLegacyCostLakhs * scaleFactor) - modernCostLakhs;
    const costSavedCrores = (costSavedLakhs / 100).toFixed(2);
    const savingsPercent = Math.round((costSavedLakhs / (baseLegacyCostLakhs * scaleFactor)) * 100);

    let html = `
      <div class="sop-header-bar" style="margin-bottom:16px;">
        <div class="sop-hazard-pills">
          <button class="m3-chip ${this.activeTab === 'roi' ? 'active' : ''}" onclick="window.efficiencyCalc.setTab('roi')">
            📊 Mathematical ROI & Manpower Model
          </button>
          <button class="m3-chip ${this.activeTab === 'bottlenecks' ? 'active' : ''}" onclick="window.efficiencyCalc.setTab('bottlenecks')">
            ⚡ 8 Critical Operational Bottlenecks & Tech Fixes
          </button>
        </div>
      </div>
    `;

    if (this.activeTab === 'roi') {
      html += `
        <div class="m3-card" style="margin-bottom:24px;">
          <h3>📊 Interactive 1/10th Staff & Cost Efficiency Engine</h3>
          <p style="color:var(--md-sys-color-outline);margin-bottom:20px;">
            Simulate how autonomous IoT telemetry, multichannel CAP broadcasting, and QR shelter logistics eliminate manual control room overheads across Valsad District.
          </p>

          <div class="grid-2" style="margin-bottom:20px;">
            <div>
              <label style="font-size:0.85rem;font-weight:600;display:flex;justify-content:space-between;">
                <span>Automated Technology Adoption Rate</span>
                <b>${this.autoAdoption}% Full Automation</b>
              </label>
              <input type="range" min="20" max="100" value="${this.autoAdoption}" oninput="window.efficiencyCalc.updateAdoption(this.value)" style="width:100%;margin-top:8px;">
            </div>
            <div>
              <label style="font-size:0.85rem;font-weight:600;display:flex;justify-content:space-between;">
                <span>District Operational Scale (Disaster Mobilization)</span>
                <b>${this.scale}% Mobilization</b>
              </label>
              <input type="range" min="50" max="150" value="${this.scale}" oninput="window.efficiencyCalc.updateScale(this.value)" style="width:100%;margin-top:8px;">
            </div>
          </div>

          <div class="grid-3">
            <div class="m3-card kpi-card">
              <div class="kpi-icon-box green">👥</div>
              <div class="kpi-info">
                <span class="kpi-title">Core Team Size</span>
                <span class="kpi-value">${modernStaff} Operators</span>
                <span class="kpi-trend up">Reduced from ${Math.round(baseLegacyStaff * scaleFactor)} staff (${staffSaved} saved)</span>
              </div>
            </div>
            <div class="m3-card kpi-card">
              <div class="kpi-icon-box blue">💰</div>
              <div class="kpi-info">
                <span class="kpi-title">Annual Operating Cost</span>
                <span class="kpi-value">₹${(modernCostLakhs / 100).toFixed(2)} Cr</span>
                <span class="kpi-trend down">${savingsPercent}% Net Cost Cut (₹${costSavedCrores} Cr Saved)</span>
              </div>
            </div>
            <div class="m3-card kpi-card">
              <div class="kpi-icon-box amber">⚡</div>
              <div class="kpi-info">
                <span class="kpi-title">Avg. Incident Triage Latency</span>
                <span class="kpi-value">${modernLatency} Mins</span>
                <span class="kpi-trend up">34x Faster than Legacy 95 Mins</span>
              </div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div class="m3-card">
            <h4 style="margin-bottom:14px;">📉 Legacy vs. VDMS Automated Manpower Allocation</h4>
            <div class="table-container">
              <table class="m3-table">
                <thead>
                  <tr>
                    <th>Operational Sub-System</th>
                    <th>Legacy Manual Staff</th>
                    <th>VDMS Automated Team</th>
                    <th>Optimization Ratio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>DEOC Command Desk</td><td>18 Officers</td><td><b>3 Multi-Role Commanders</b></td><td><span class="ready-badge">6:1 Lean</span></td></tr>
                  <tr><td>Taluka Control Desks (6 Talukas)</td><td>36 Revenue Staff</td><td><b>3 Cloud Supervisors</b></td><td><span class="ready-badge">12:1 Lean</span></td></tr>
                  <tr><td>Physical River Gauge Watchers</td><td>24 Field Watchers</td><td><b>0 (IoT Sensors)</b></td><td><span class="ready-badge">100% Automated</span></td></tr>
                  <tr><td>Loudspeaker Police Jeeps</td><td>20 Staff</td><td><b>1 CAP Controller</b></td><td><span class="ready-badge">20:1 Lean</span></td></tr>
                  <tr><td>Shelter Pen & Paper Counters</td><td>28 Camp Staff</td><td><b>2 Digital Logistics Leads</b></td><td><span class="ready-badge">14:1 Lean</span></td></tr>
                  <tr><td>SitRep Collation Clerks</td><td>8 Data Clerks</td><td><b>0 (AI Auto-Compiled)</b></td><td><span class="ready-badge">100% Automated</span></td></tr>
                  <tr><td>Equipment Dispatch Clerks</td><td>12 Dispatchers</td><td><b>1 Algorithmic Lead</b></td><td><span class="ready-badge">12:1 Lean</span></td></tr>
                  <tr><td>Field Volunteer Liaisons</td><td>20 Staff</td><td><b>2 Aapda Mitra Leads</b></td><td><span class="ready-badge">10:1 Lean</span></td></tr>
                  <tr style="font-weight:700;background:var(--md-sys-color-surface-container-high)">
                    <td>TOTAL PERSONNEL</td>
                    <td>146 Staff</td>
                    <td><b>12 Tactical Operators</b></td>
                    <td><span class="gauge-status-badge success">1/12th Team Size</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="m3-card">
            <h4 style="margin-bottom:14px;">💡 Financial Budget Reallocation (₹4.36 Cr Annual Savings)</h4>
            <p style="font-size:0.85rem;color:var(--md-sys-color-outline);margin-bottom:14px;">
              By replacing repetitive manual tasks with automated IoT telemetry, mobile QR verification, and automated reporting, the saved ₹4.36 Crore is redirected to permanent mitigation:
            </p>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;font-size:0.85rem;">
              <li style="background:var(--md-sys-color-surface-container);padding:10px;border-radius:var(--md-shape-md);">
                <b>🌊 Auranga Embankment Construction:</b> ₹2.20 Cr for reinforced flood bunds along Chhipwad & Kailash Road.
              </li>
              <li style="background:var(--md-sys-color-surface-container);padding:10px;border-radius:var(--md-shape-md);">
                <b>☀️ Multipurpose Cyclone Shelter Upgrades:</b> ₹1.10 Cr for rooftop solar microgrids across 20 MPCS coastal shelters.
              </li>
              <li style="background:var(--md-sys-color-surface-container);padding:10px;border-radius:var(--md-shape-md);">
                <b>🚤 Modern Search & Rescue Fleet:</b> ₹65 Lakhs for additional 40HP FRP rescue boats and Level-A Hazmat suits.
              </li>
              <li style="background:var(--md-sys-color-surface-container);padding:10px;border-radius:var(--md-shape-md);">
                <b>📡 Cloud & Sensor Mesh Telemetry:</b> ₹41 Lakhs for full 5-year LoRaWAN & satellite backup bandwidth.
              </li>
            </ul>
          </div>
        </div>
      `;
    } else {
      // Bottlenecks & Solutions Tab
      html += `
        <div class="grid-2">
          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-primary);">
            <span class="popup-tag danger">BOTTLENECK 1</span>
            <h4>Madhuban Dam Release Communication Lag</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Manual phone calls from dam engineers take 90+ minutes to reach downstream villages. Water arrives at Vapi/Chala before residents can evacuate.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> Direct SCADA webhook integration + Hydrodynamic Wave Modeler calculates 2.5-hour arrival velocity and triggers automated Common Alerting Protocol (CAP) Gujarati IVR calls and audio sirens 3 hours in advance.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-error);">
            <span class="popup-tag error">BOTTLENECK 2</span>
            <h4>Auranga Night Flash Floods in Valsad City</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Dharampur cloudbursts cause Auranga to surge 8m in 3 hours at 2:00 AM, trapping sleeping residents in Chhipwad and Kailash Road.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> Upstream Bhairvi radar gauge calculates rate-of-rise (&Delta;h/&Delta;t > 0.35m/hr) and triggers electronic sirens and cell-broadcast loud alarms 3.8 hours before water reaches city level.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-warning);">
            <span class="popup-tag warning">BOTTLENECK 3</span>
            <h4>Vapi GIDC Industrial Chemical Gas Leaks</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Flooding short-circuits chemical scrubbers; Chlorine/Ammonia leaks into streets; rescuers enter blind without proper respiratory suits.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> Live GPCB meteorological wind-vector data feeds into the embedded Gaussian Plume Modeler, overlaying the exact toxic gas footprint on the GIS map and auto-alerting downwind sectors.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-success);">
            <span class="popup-tag success">BOTTLENECK 4</span>
            <h4>Shelter Food Waste & Ghost Relief Beneficiaries</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Paper registers lead to 22% relief kit duplication and food spoilage in central kitchens.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> 2-second QR-code check-in syncs with central kitchens in Valsad and Vapi, forecasting exact meal production demands 3 hours ahead with zero food spoilage.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-primary);">
            <span class="popup-tag info">BOTTLENECK 5</span>
            <h4>5-Hour Daily Manual SitRep Reporting</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> 8 data clerks spend 4-6 hours calling 6 talukas to consolidate messy spreadsheets for GSDMA Gandhinagar.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> 1-Click Automated SitRep Generator compiles official GSDMA/NDMA PDF and CSV situation reports in 0.5 seconds directly from live telemetry and shelter databases.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-error);">
            <span class="popup-tag danger">BOTTLENECK 6</span>
            <h4>Grid & Mobile Tower Blackouts During Disasters</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> 1077 and 112 phone lines fail when cell towers lose grid power; citizens cannot communicate.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> 100% Offline PWA (Service Worker) + Auto-GPS Compressed SMS SOS composer that transmits over 1-bar cellular or Amateur HAM Radio (VU2VLS).</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-warning);">
            <span class="popup-tag warning">BOTTLENECK 7</span>
            <h4>Delayed Tribal Livestock & Crop Damage Claims</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Kaprada/Dharampur farmers wait 12-18 months for disaster compensation due to lost paper assessment forms.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> Mobile GIS app enables Talatis to capture geo-tagged RFID ear-tag photos of livestock and inundated fields for immediate Direct Benefit Transfer (DBT) pre-approval.</p>
          </div>

          <div class="m3-card" style="border-left: 4px solid var(--md-sys-color-success);">
            <span class="popup-tag success">BOTTLENECK 8</span>
            <h4>Private Equipment Double-Booking & Price Gouging</h4>
            <p style="font-size:0.85rem;margin:6px 0;"><b>Legacy Bottleneck:</b> Talukas compete for private JCBs and dewatering pumps, causing bidding wars and dispatch delays.</p>
            <p style="font-size:0.85rem;color:var(--md-sys-color-primary)"><b>VDMS Technology Fix:</b> Unified IDRN Resource Grid enforces pre-contracted district rate cards and uses algorithmic distance matrix dispatch to allocate the closest available vehicle.</p>
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  }
}

window.EfficiencyCalculator = EfficiencyCalculator;
