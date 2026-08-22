/**
 * Health Facilities & Medical Preparedness Monitor
 * Hospital bed occupancy, ICU ventilators, liquid oxygen manifolds, and snake antivenom tracking.
 */

class HealthMonitor {
  constructor(containerId = 'health-monitor-container') {
    this.containerId = containerId;
    this.hospitals = [
      { code: "HOSP-VAL-01", name: "GMERS Civil Hospital & Medical College", taluka: "Valsad", beds: 650, icu: 48, o2: "13 kL Liquid O2 + 250 Cyl", asv: 450, amb: 6, contact: "02632-253633", lat: 20.5990, lng: 72.9350 },
      { code: "HOSP-VAL-02", name: "Sub-District Hospital (SDH) Pardi", taluka: "Pardi", beds: 100, icu: 8, o2: "45 Type-D Cylinders", asv: 180, amb: 2, contact: "0260-2373240", lat: 20.5140, lng: 72.9520 },
      { code: "HOSP-VAL-03", name: "Community Health Centre (CHC) Vapi", taluka: "Vapi", beds: 120, icu: 12, o2: "60 Cylinders + O2 Plant", asv: 220, amb: 4, contact: "0260-2462100", lat: 20.3720, lng: 72.9060 },
      { code: "HOSP-VAL-04", name: "Community Health Centre (CHC) Dharampur", taluka: "Dharampur", beds: 80, icu: 6, o2: "35 Cylinders + Solar", asv: 260, amb: 3, contact: "02633-242030", lat: 20.5410, lng: 73.1760 },
      { code: "HOSP-VAL-05", name: "Community Health Centre (CHC) Kaprada", taluka: "Kaprada", beds: 70, icu: 4, o2: "30 Cylinders + 4x4 Fleet", asv: 320, amb: 3, contact: "02633-264250", lat: 20.3450, lng: 73.2160 },
      { code: "HOSP-VAL-06", name: "Community Health Centre (CHC) Umbergaon", taluka: "Umbergaon", beds: 90, icu: 8, o2: "40 Cylinders + Marine Link", asv: 150, amb: 2, contact: "0260-2562230", lat: 20.1990, lng: 72.7540 }
    ];

    this.init();
  }

  init() {
    this.render();
    if (window.i18n) {
      window.i18n.subscribe(() => this.render());
    }
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    let totalBeds = 0;
    let totalICU = 0;
    let totalASV = 0;
    let totalAmb = 0;

    this.hospitals.forEach(h => {
      totalBeds += h.beds;
      totalICU += h.icu;
      totalASV += h.asv;
      totalAmb += h.amb;
    });

    let html = `
      <div class="grid-4" style="margin-bottom:20px;">
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box blue">🏥</div>
          <div class="kpi-info">
            <span class="kpi-title">${t('hosp_beds')}</span>
            <span class="kpi-value">${totalBeds} Beds</span>
            <span class="kpi-trend up">6 Core Hospitals</span>
          </div>
        </div>
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box red">🫁</div>
          <div class="kpi-info">
            <span class="kpi-title">${t('hosp_icu')}</span>
            <span class="kpi-value">${totalICU} Units</span>
            <span class="kpi-trend neutral">With Dual Oxygen Supply</span>
          </div>
        </div>
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box green">🧪</div>
          <div class="kpi-info">
            <span class="kpi-title">${t('hosp_asv')}</span>
            <span class="kpi-value">${totalASV} Vials</span>
            <span class="kpi-trend up">Pre-positioned for Monsoon</span>
          </div>
        </div>
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box amber">🚑</div>
          <div class="kpi-info">
            <span class="kpi-title">${t('hosp_ambulance')}</span>
            <span class="kpi-value">${totalAmb} Fleets</span>
            <span class="kpi-trend up">100% ALS/BLS Ready</span>
          </div>
        </div>
      </div>

      <div class="grid-3">
    `;

    this.hospitals.forEach(h => {
      html += `
        <div class="m3-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <h4 style="font-size:1.05rem">${h.name}</h4>
                <span style="font-size:0.75rem;color:var(--md-sys-color-outline)"><code>${h.code}</code> • ${h.taluka} Taluka</span>
              </div>
              <span class="gauge-status-badge normal">24x7 Trauma</span>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;background:var(--md-sys-color-surface-container-low);padding:10px;border-radius:var(--md-shape-md);gap:8px;margin:12px 0;">
              <div>
                <span style="font-size:0.7rem;color:var(--md-sys-color-outline);display:block;">${t('hosp_beds')}</span>
                <b style="font-size:1.05rem;">${h.beds} Beds</b>
              </div>
              <div>
                <span style="font-size:0.7rem;color:var(--md-sys-color-outline);display:block;">${t('hosp_icu')}</span>
                <b style="font-size:1.05rem;color:var(--md-sys-color-error)">${h.icu} ICU</b>
              </div>
              <div>
                <span style="font-size:0.7rem;color:var(--md-sys-color-outline);display:block;">${t('hosp_asv')}</span>
                <b style="font-size:1.05rem;color:var(--md-sys-color-success)">${h.asv} Vials</b>
              </div>
              <div>
                <span style="font-size:0.7rem;color:var(--md-sys-color-outline);display:block;">${t('hosp_ambulance')}</span>
                <b style="font-size:1.05rem;">${h.amb} Units</b>
              </div>
            </div>

            <div style="font-size:0.75rem;color:var(--md-sys-color-outline);">
              <b>${t('hosp_oxygen')}:</b> ${h.o2}
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:8px;">
            <a href="tel:${h.contact}" class="m3-btn-small primary" style="flex:1;text-align:center;text-decoration:none;display:inline-block;padding:6px;">
              📞 Call Desk (${h.contact})
            </a>
            <button class="m3-btn-small" onclick="window.vdmsMap.focusLocation(${h.lat}, ${h.lng}, 14)">
              📍 Map
            </button>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }
}

window.HealthMonitor = HealthMonitor;
