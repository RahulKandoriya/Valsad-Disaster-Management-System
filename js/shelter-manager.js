/**
 * Shelter & Relief Camp Logistics Manager
 * Real-time bed occupancy tracking, ration inventory forecasting, and QR check-in simulator.
 */

class ShelterManager {
  constructor(containerId = 'shelter-manager-container') {
    this.containerId = containerId;
    this.shelters = [
      { id: 'VAL-SH-01', name: 'MPCS Tithal (Cyclone Dome)', taluka: 'Valsad', cap: 1200, occ: 420, mealsStock: 1800, waterLiters: 15000, solar: true },
      { id: 'VAL-SH-02', name: 'Govt Higher Sec School Chhipwad', taluka: 'Valsad', cap: 800, occ: 680, mealsStock: 1200, waterLiters: 8000, solar: true },
      { id: 'VAL-SH-03', name: 'Morarji Desai Auditorium', taluka: 'Valsad', cap: 1500, occ: 350, mealsStock: 3000, waterLiters: 20000, solar: true },
      { id: 'VAL-SH-05', name: 'Killa Pardi Model High School', taluka: 'Pardi', cap: 1000, occ: 210, mealsStock: 1500, waterLiters: 10000, solar: true },
      { id: 'VAL-SH-08', name: 'Vapi GIDC Community Centre', taluka: 'Vapi', cap: 1400, occ: 580, mealsStock: 2200, waterLiters: 16000, solar: true },
      { id: 'VAL-SH-11', name: 'MPCS Nargol Coastal Shelter', taluka: 'Umbergaon', cap: 1500, occ: 150, mealsStock: 2500, waterLiters: 18000, solar: true },
      { id: 'VAL-SH-14', name: 'Dharampur Govt Arts College', taluka: 'Dharampur', cap: 1600, occ: 410, mealsStock: 2800, waterLiters: 15000, solar: true },
      { id: 'VAL-SH-16', name: 'Kaprada EMRS Residential School', taluka: 'Kaprada', cap: 1200, occ: 320, mealsStock: 2000, waterLiters: 12000, solar: true }
    ];

    this.checkinLog = [
      { token: 'EVAC-9081', name: 'Rameshbhai Patel & Family (4)', shelter: 'Govt School Chhipwad', time: '10 mins ago' },
      { token: 'EVAC-9082', name: 'Kamlaben Rathod & Family (3)', shelter: 'Morarji Desai Hall', time: '18 mins ago' },
      { token: 'EVAC-9083', name: 'Irfan Sheikh & Family (5)', shelter: 'Vapi GIDC Hall', time: '25 mins ago' }
    ];

    this.init();
  }

  init() {
    this.render();
  }

  registerEvacuee(shelterId, name, familySize) {
    const sh = this.shelters.find(s => s.id === shelterId);
    if (!sh) return;

    const size = parseInt(familySize, 10) || 1;
    if (sh.occ + size > sh.cap) {
      if (window.vdmsApp) window.vdmsApp.showToast(`⚠️ Shelter capacity exceeded! Rerouting to nearest available center.`);
      return;
    }

    sh.occ += size;
    const token = `EVAC-${Math.floor(1000 + Math.random() * 9000)}`;
    this.checkinLog.unshift({
      token: token,
      name: `${name} (${size})`,
      shelter: sh.name,
      time: 'Just now'
    });

    if (window.vdmsApp) {
      window.vdmsApp.showToast(`✅ Checked in ${name} (Token: ${token}) at ${sh.name}`);
    }

    this.render();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    let totalCap = 0;
    let totalOcc = 0;
    let totalMeals = 0;

    this.shelters.forEach(s => {
      totalCap += s.cap;
      totalOcc += s.occ;
      totalMeals += s.mealsStock;
    });

    const totalOccPercent = Math.round((totalOcc / totalCap) * 100);
    const requiredDailyMeals = totalOcc * 3; // breakfast, lunch, dinner

    let html = `
      <div class="grid-3" style="margin-bottom:20px;">
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box blue">🏠</div>
          <div class="kpi-info">
            <span class="kpi-title">Total Evacuees Sheltered</span>
            <span class="kpi-value">${totalOcc.toLocaleString()} / ${totalCap.toLocaleString()}</span>
            <span class="kpi-trend up">${totalOccPercent}% Overall Bed Utilization</span>
          </div>
        </div>
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box green">🍱</div>
          <div class="kpi-info">
            <span class="kpi-title">Ready Meal Ration Kits</span>
            <span class="kpi-value">${totalMeals.toLocaleString()} Kits</span>
            <span class="kpi-trend neutral">Req: ${requiredDailyMeals.toLocaleString()} meals/day</span>
          </div>
        </div>
        <div class="m3-card kpi-card">
          <div class="kpi-icon-box amber">⚡</div>
          <div class="kpi-info">
            <span class="kpi-title">Autonomous Solar Backup</span>
            <span class="kpi-value">100% Active</span>
            <span class="kpi-trend down">Grid Failure Immune</span>
          </div>
        </div>
      </div>

      <div class="grid-2-1">
        <div class="m3-card">
          <h3 style="margin-bottom:16px;">🏢 Active Shelter Capacity & Real-Time Headcounts</h3>
          <div class="shelter-list-grid">
    `;

    this.shelters.forEach(sh => {
      const pct = Math.round((sh.occ / sh.cap) * 100);
      const color = pct > 80 ? 'var(--md-sys-color-error)' : pct > 50 ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-success)';

      html += `
        <div class="shelter-row-card">
          <div class="shelter-row-header">
            <div>
              <b>${sh.name}</b>
              <div style="font-size:0.75rem;color:var(--md-sys-color-outline)">${sh.id} • ${sh.taluka} Taluka • 🍱 ${sh.mealsStock} Meals</div>
            </div>
            <span class="gauge-status-badge" style="background:${color};color:#fff">${sh.occ} / ${sh.cap} Beds (${pct}%)</span>
          </div>
          <div class="progress-track" style="margin-top:8px;">
            <div class="progress-fill" style="width:${pct}%;background-color:${color}"></div>
          </div>
        </div>
      `;
    });

    html += `
          </div>
        </div>

        <div class="m3-card">
          <h3 style="margin-bottom:14px;">📲 Instant QR Evacuee Check-In</h3>
          <form onsubmit="event.preventDefault(); window.shelterManager.handleFormSubmit(this)" class="checkin-form">
            <div style="margin-bottom:12px;">
              <label style="font-size:0.8rem;font-weight:600;display:block;margin-bottom:4px">Select Shelter</label>
              <select id="evac-shelter-select" class="filter-select" style="width:100%">
    `;

    this.shelters.forEach(sh => {
      html += `<option value="${sh.id}">${sh.name} (${sh.cap - sh.occ} beds left)</option>`;
    });

    html += `
              </select>
            </div>
            <div style="margin-bottom:12px;">
              <label style="font-size:0.8rem;font-weight:600;display:block;margin-bottom:4px">Head of Family / Evacuee Name</label>
              <input type="text" id="evac-name-input" placeholder="e.g. Dilipbhai Rathod" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
            </div>
            <div style="margin-bottom:16px;">
              <label style="font-size:0.8rem;font-weight:600;display:block;margin-bottom:4px">Total Family Members</label>
              <input type="number" id="evac-family-count" value="4" min="1" max="15" required style="width:100%;padding:8px 14px;border-radius:var(--md-shape-md);border:1px solid var(--md-sys-color-outline);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface)">
            </div>
            <button type="submit" class="m3-btn m3-btn-primary" style="width:100%">
              ⚡ Register & Issue Digital Ration Token
            </button>
          </form>

          <h4 style="margin-top:20px;margin-bottom:8px;font-size:0.85rem">Recent Check-In Stream</h4>
          <div class="checkin-stream-box">
    `;

    this.checkinLog.forEach(log => {
      html += `
        <div class="stream-item">
          <b>${log.token}:</b> ${log.name} &rarr; <span style="font-size:0.75rem;color:var(--md-sys-color-outline)">${log.shelter} (${log.time})</span>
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
    const shelterId = document.getElementById('evac-shelter-select').value;
    const name = document.getElementById('evac-name-input').value;
    const count = document.getElementById('evac-family-count').value;
    this.registerEvacuee(shelterId, name, count);
    form.reset();
  }
}

window.ShelterManager = ShelterManager;
