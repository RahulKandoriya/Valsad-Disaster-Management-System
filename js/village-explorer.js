/**
 * Interactive Vulnerable Villages & Wards Explorer
 * Deep searchable directory with taluka filters, flood depth meters, population breakdown, and 1-click contacts.
 */

class VillageExplorer {
  constructor(containerId = 'village-explorer-container') {
    this.containerId = containerId;
    this.searchQuery = '';
    this.selectedTaluka = 'all';
    this.villages = [
      { name: "Chhipwad (Ward 1-4)", taluka: "Valsad", type: "Auranga River Inundation", pop: 14500, vuln: 3200, cattle: 450, depth: 9.5, shelter: "Govt Higher Sec School Chhipwad", contact: "9825111002", route: "Station Rd to Halar Ridge", lat: 20.6030, lng: 72.9290 },
      { name: "Kailash Road Lowlands", taluka: "Valsad", type: "Auranga River Flood", pop: 8200, vuln: 1800, cattle: 210, depth: 8.0, shelter: "Morarji Desai Auditorium", contact: "9825111003", route: "Kailash Rd to Dharampur Bypass", lat: 20.6080, lng: 72.9350 },
      { name: "Hanuman Bhagda", taluka: "Valsad", type: "Creek Surge & River Backflow", pop: 6800, vuln: 1400, cattle: 680, depth: 7.2, shelter: "Hanuman Bhagda PHC Post", contact: "9825111018", route: "Bhagda link to NH-48", lat: 20.6150, lng: 72.9180 },
      { name: "Kashmira Nagar", taluka: "Valsad", type: "Drainage Backflow", pop: 5400, vuln: 1100, cattle: 120, depth: 6.5, shelter: "Morarji Desai Auditorium", contact: "9825111003", route: "Tithal Rd to Circuit House Ridge", lat: 20.6110, lng: 72.9220 },
      { name: "Tithal Coastal Belt", taluka: "Valsad", type: "Severe Coastal Surge & Cyclone", pop: 4200, vuln: 950, cattle: 520, depth: 5.5, shelter: "MPCS Tithal Dome", contact: "9825111001", route: "Tithal Beach to Swami Narayan Ridge", lat: 20.5980, lng: 72.9050 },
      { name: "Kosamba", taluka: "Valsad", type: "Riverine & Coastal Creek", pop: 5600, vuln: 1200, cattle: 740, depth: 5.0, shelter: "Kosamba Primary School", contact: "9825111004", route: "Kosamba-Segvi Rd to SH-67", lat: 20.5820, lng: 72.9510 },
      { name: "Killa Pardi Lowlands", taluka: "Pardi", type: "Par River Inundation", pop: 12500, vuln: 2800, cattle: 650, depth: 7.5, shelter: "Killa Pardi Model High School", contact: "9825111005", route: "Fort Road to Station Ridge", lat: 20.5120, lng: 72.9550 },
      { name: "Sukhesh", taluka: "Pardi", type: "Par River Flash Flood", pop: 4600, vuln: 980, cattle: 820, depth: 6.8, shelter: "Sukhesh High School Post", contact: "9825111005", route: "Sukhesh-Pardi Link Road", lat: 20.4950, lng: 72.9820 },
      { name: "Udvada Heritage Coast", taluka: "Pardi", type: "Coastal Surge & Kolak Backflow", pop: 3800, vuln: 1100, cattle: 320, depth: 5.2, shelter: "Udvada Community Hall", contact: "9825111006", route: "Udvada Fire Temple Rd to NH-48", lat: 20.4850, lng: 72.9230 },
      { name: "Chala Village", taluka: "Vapi", type: "Damanganga Dam Release (>1L Cfs)", pop: 18500, vuln: 4200, cattle: 850, depth: 9.0, shelter: "Chala Govt Primary School", contact: "9825111009", route: "Chala Main Rd to Gunjan Flyover", lat: 20.3810, lng: 72.8980 },
      { name: "Chanod Industrial Ward", taluka: "Vapi", type: "Damanganga Creek & Chemical", pop: 16200, vuln: 3400, cattle: 290, depth: 5.5, shelter: "Chanod Community Hall", contact: "9825111008", route: "GIDC 3rd Phase Ring Road", lat: 20.3780, lng: 72.9250 },
      { name: "Dungra Low Area", taluka: "Vapi", type: "Damanganga Weir Backflow", pop: 14000, vuln: 2900, cattle: 410, depth: 6.2, shelter: "Dungra Model School", contact: "9825111008", route: "Dungra-Salvav Highway", lat: 20.3650, lng: 72.9380 },
      { name: "Salvav", taluka: "Vapi", type: "Damanganga & Chemical Plume", pop: 11500, vuln: 2400, cattle: 380, depth: 5.8, shelter: "Salvav Secondary School", contact: "9825111010", route: "NH-48 Salvav Flyover", lat: 20.3920, lng: 72.9340 },
      { name: "Nargol Coastal Beach", taluka: "Umbergaon", type: "Cyclone Surge (5m) & High Tide", pop: 6800, vuln: 1600, cattle: 820, depth: 6.5, shelter: "MPCS Nargol Cyclone Dome", contact: "9825111011", route: "Nargol-Sarigam Road to NH-48", lat: 20.2310, lng: 72.7480 },
      { name: "Sanjan Port Lowlands", taluka: "Umbergaon", type: "Varoli River Basin Flood", pop: 8500, vuln: 1950, cattle: 910, depth: 7.0, shelter: "Sanjan Parsi High School", contact: "9825111012", route: "Sanjan Railway Bridge to GIDC", lat: 20.1980, lng: 72.7840 },
      { name: "Sarigam Industrial Belt", taluka: "Umbergaon", type: "Chemical Gas & Flash Flood", pop: 14500, vuln: 2800, cattle: 120, depth: 4.5, shelter: "Sarigam GIDC Welfare Hall", contact: "9825111013", route: "Sarigam-Bhilad State Highway", lat: 20.2850, lng: 72.8250 },
      { name: "Bhairvi Gorge", taluka: "Dharampur", type: "Auranga Upstream Cloudburst", pop: 3900, vuln: 850, cattle: 1100, depth: 11.2, shelter: "Bhairvi Ashram Shala", contact: "9825111015", route: "Dharampur-Valsad SH-184", lat: 20.5490, lng: 73.1160 },
      { name: "Wilson Hills Ghat Pass", taluka: "Dharampur", type: "Landslide & Road Collapse", pop: 2100, vuln: 450, cattle: 720, depth: 4.0, shelter: "Dharampur Arts College", contact: "9825111014", route: "Wilson Hills Ghat Diversion", lat: 20.5050, lng: 73.2380 },
      { name: "Madhuban Dam Catchment Rim", taluka: "Kaprada", type: "Dam Inflow Inundation", pop: 5800, vuln: 1350, cattle: 1850, depth: 8.5, shelter: "Kaprada EMRS Residential School", contact: "9825111016", route: "Kaprada-Dixit Arterial Road", lat: 20.2850, lng: 73.1850 },
      { name: "Sutharpada", taluka: "Kaprada", type: "Mountain Runoff Flood", pop: 4200, vuln: 920, cattle: 1400, depth: 7.0, shelter: "Sutharpada High School", contact: "9825111017", route: "Sutharpada-Kaprada Link Road", lat: 20.3120, lng: 73.2840 }
    ];

    this.init();
  }

  init() {
    this.render();
    if (window.i18n) {
      window.i18n.subscribe(() => this.render());
    }
  }

  setTaluka(taluka) {
    this.selectedTaluka = taluka;
    this.render();
  }

  setSearch(query) {
    this.searchQuery = query.toLowerCase();
    this.render();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    const filtered = this.villages.filter(v => {
      const matchTaluka = this.selectedTaluka === 'all' || v.taluka.toLowerCase() === this.selectedTaluka.toLowerCase();
      const matchQuery = !this.searchQuery ||
        v.name.toLowerCase().includes(this.searchQuery) ||
        v.taluka.toLowerCase().includes(this.searchQuery) ||
        v.type.toLowerCase().includes(this.searchQuery);
      return matchTaluka && matchQuery;
    });

    let html = `
      <div class="search-filter-bar">
        <div class="search-input-box">
          <span class="search-input-icon">🔍</span>
          <input type="text" placeholder="${t('search_villages_placeholder')}" oninput="window.villageExplorer.setSearch(this.value)" value="${this.searchQuery}">
        </div>
        <select class="filter-select" onchange="window.villageExplorer.setTaluka(this.value)">
          <option value="all" ${this.selectedTaluka === 'all' ? 'selected' : ''}>${t('filter_all_talukas')}</option>
          <option value="Valsad" ${this.selectedTaluka === 'Valsad' ? 'selected' : ''}>${t('taluka_valsad')}</option>
          <option value="Pardi" ${this.selectedTaluka === 'Pardi' ? 'selected' : ''}>${t('taluka_pardi')}</option>
          <option value="Vapi" ${this.selectedTaluka === 'Vapi' ? 'selected' : ''}>${t('taluka_vapi')}</option>
          <option value="Umbergaon" ${this.selectedTaluka === 'Umbergaon' ? 'selected' : ''}>${t('taluka_umbergaon')}</option>
          <option value="Dharampur" ${this.selectedTaluka === 'Dharampur' ? 'selected' : ''}>${t('taluka_dharampur')}</option>
          <option value="Kaprada" ${this.selectedTaluka === 'Kaprada' ? 'selected' : ''}>${t('taluka_kaprada')}</option>
        </select>
      </div>

      <div class="grid-3">
    `;

    filtered.forEach(v => {
      const depthColor = v.depth >= 8.0 ? 'var(--md-sys-color-error)' : v.depth >= 6.0 ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-primary)';

      html += `
        <div class="m3-card village-card" style="border-top: 4px solid ${depthColor};display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <h4 style="font-size:1.05rem;">${v.name}</h4>
                <span style="font-size:0.75rem;color:var(--md-sys-color-outline)">📍 ${v.taluka} Taluka</span>
              </div>
              <span class="gauge-status-badge" style="background:${depthColor};color:#fff">${v.depth} ft Flood</span>
            </div>

            <p style="font-size:0.8rem;color:var(--md-sys-color-on-surface-variant);margin:6px 0;">
              <b>${t('col_hazard')}:</b> ${v.type}
            </p>

            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;background:var(--md-sys-color-surface-container-low);padding:8px;border-radius:var(--md-shape-sm);text-align:center;gap:4px;margin:8px 0;">
              <div>
                <div style="font-size:0.65rem;color:var(--md-sys-color-outline)">${t('col_pop')}</div>
                <div style="font-size:0.85rem;font-weight:700">${v.pop.toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size:0.65rem;color:var(--md-sys-color-outline)">${t('col_vulnerable')}</div>
                <div style="font-size:0.85rem;font-weight:700;color:var(--md-sys-color-error)">${v.vuln.toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size:0.65rem;color:var(--md-sys-color-outline)">Livestock</div>
                <div style="font-size:0.85rem;font-weight:700">${v.cattle}</div>
              </div>
            </div>

            <div style="font-size:0.75rem;margin-bottom:4px;">
              <b>${t('col_shelter')}:</b> ${v.shelter}
            </div>
            <div style="font-size:0.725rem;color:var(--md-sys-color-outline)">
              <b>${t('col_route')}:</b> ${v.route}
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:8px;">
            <a href="tel:${v.contact}" class="m3-btn-small primary" style="flex:1;text-align:center;text-decoration:none;display:inline-block;padding:6px;">
              📞 Call Sarpanch (${v.contact})
            </a>
            <button class="m3-btn-small" onclick="window.vdmsMap.focusLocation(${v.lat}, ${v.lng}, 14)">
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

window.VillageExplorer = VillageExplorer;
