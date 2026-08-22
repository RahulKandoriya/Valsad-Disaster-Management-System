/**
 * Interactive Aapda Mitra Volunteer Network Explorer
 * Filter by specialized skills (Water Rescue, First Aid, Hazmat, HAM Radio, Drones), blood group, and 1-click mobilization.
 */

class VolunteerRoster {
  constructor(containerId = 'volunteer-roster-container') {
    this.containerId = containerId;
    this.searchQuery = '';
    this.selectedSkill = 'all';
    this.volunteers = [
      { id: "AM-VAL-001", name: "Jigneshbhai Patel", taluka: "Valsad", phone: "9825112001", blood: "O+", skill: "Water Rescue & FRP Boat Coxswain", kit: "Lifejacket, Throw Bag, Helmet, Flashlight", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-002", name: "Rameshbhai Gavit", taluka: "Dharampur", phone: "9825112002", blood: "B+", skill: "First Aid, CPR & Triage", kit: "First Aid Trauma Kit, Stretcher, O2 Can", status: "DEPLOYED (Chhipwad)" },
      { id: "AM-VAL-003", name: "Sunilbhai Varli", taluka: "Kaprada", phone: "9825112003", blood: "A+", skill: "Mountain & Landslide Rescue", kit: "Climbing Ropes, Harness, Carabiners", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-004", name: "Hareshbhai Bhandari", taluka: "Umbergaon", phone: "9825112004", blood: "AB+", skill: "Coastal Marine & Surf Rescue", kit: "Wetsuit, Life Ring, Torpedo Buoy", status: "READY (10 Mins ETA)" },
      { id: "AM-VAL-005", name: "Manoj Deshmukh", taluka: "Vapi", phone: "9825112005", blood: "O-", skill: "Level-B Hazmat & SCBA Operator", kit: "Level-B Suit, SCBA, Gas Detector", status: "STANDBY (Vapi GIDC)" },
      { id: "AM-VAL-006", name: "Dharmeshbhai Koli", taluka: "Valsad", phone: "9825112006", blood: "B-", skill: "Tree Cutting & Debris Removal", kit: "Chainsaw, Axe, Safety Goggles", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-007", name: "Pravinbhai Patel", taluka: "Pardi", phone: "9825112007", blood: "O+", skill: "Inflatable Rubber Boat Operator", kit: "IRB, OBM 40HP, Inflatable Vests", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-008", name: "Vikrambhai Rathod", taluka: "Dharampur", phone: "9825112008", blood: "A-", skill: "Amateur HAM Radio (Callsign: VU2VLS)", kit: "VHF/UHF Dual Band Handheld, Battery Pack", status: "ACTIVE (Relay Desk)" },
      { id: "AM-VAL-009", name: "Ketanbhai Shah", taluka: "Vapi", phone: "9825112009", blood: "B+", skill: "Relief Camp Logistics & QR Lead", kit: "Tablet, Solar Bank, Thermal Printer", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-010", name: "Sureshbhai Bhoya", taluka: "Kaprada", phone: "9825112010", blood: "AB-", skill: "High-Altitude Tribal Evacuation", kit: "Trekking Gear, Megaphone, VHF Radio", status: "READY (10 Mins ETA)" },
      { id: "AM-VAL-011", name: "Ashokbhai Halpati", taluka: "Valsad", phone: "9825112011", blood: "O+", skill: "Submersible Dewatering Pump Op", kit: "50HP Pump Toolkit, Suction Hose", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-012", name: "Nareshbhai Machhi", taluka: "Umbergaon", phone: "9825112012", blood: "A+", skill: "Fishermen Sea Evacuation Liaison", kit: "VHF Marine Radio, Lifejacket", status: "READY (5 Mins ETA)" },
      { id: "AM-VAL-013", name: "Chetanbhai Patel", taluka: "Pardi", phone: "9825112013", blood: "B+", skill: "Search & Rescue Canine Handler", kit: "SAR Dog Gear, Leash, First Aid", status: "READY (15 Mins ETA)" },
      { id: "AM-VAL-014", name: "Dipakbhai Chaudhari", taluka: "Dharampur", phone: "9825112014", blood: "O+", skill: "Thermal Drone Pilot (Surveillance)", kit: "DJI Matrice 30T, 6 Batteries, Screen", status: "AIRBORNE (Auranga Basin)" },
      { id: "AM-VAL-015", name: "Kishorbhai Mahla", taluka: "Kaprada", phone: "9825112015", blood: "A+", skill: "Community Early Warning Siren Lead", kit: "Siren Controls, Loudhailer", status: "ACTIVE (Catchment Hub)" }
    ];
    this.init();
  }

  init() {
    this.render();
    if (window.i18n) {
      window.i18n.subscribe(() => this.render());
    }
  }

  setSkillFilter(skill) {
    this.selectedSkill = skill;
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

    const filtered = this.volunteers.filter(v => {
      const matchSkill = this.selectedSkill === 'all' || v.skill.toLowerCase().includes(this.selectedSkill.toLowerCase());
      const matchQuery = !this.searchQuery ||
        v.name.toLowerCase().includes(this.searchQuery) ||
        v.taluka.toLowerCase().includes(this.searchQuery) ||
        v.skill.toLowerCase().includes(this.searchQuery) ||
        v.blood.toLowerCase().includes(this.searchQuery);
      return matchSkill && matchQuery;
    });

    let html = `
      <div class="search-filter-bar">
        <div class="search-input-box">
          <span class="search-input-icon">🔍</span>
          <input type="text" placeholder="Search volunteer name, skill, blood group, taluka..." oninput="window.volunteerRoster.setSearch(this.value)" value="${this.searchQuery}">
        </div>
        <select class="filter-select" onchange="window.volunteerRoster.setSkillFilter(this.value)">
          <option value="all">All Disaster Skills</option>
          <option value="Rescue">Water & Boat Rescue</option>
          <option value="First Aid">First Aid & CPR</option>
          <option value="Hazmat">Level-B Hazmat & Gas</option>
          <option value="Radio">HAM Radio (VU2VLS)</option>
          <option value="Drone">Thermal Drone Pilot</option>
          <option value="Debris">Chainsaw & Debris</option>
        </select>
      </div>

      <div class="grid-3">
    `;

    filtered.forEach(v => {
      const isDeployed = v.status.includes('DEPLOYED') || v.status.includes('AIRBORNE') || v.status.includes('ACTIVE');
      const badgeClass = isDeployed ? 'warning' : 'success';

      html += `
        <div class="m3-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <h4 style="font-size:1.05rem">${v.name}</h4>
                <span style="font-size:0.75rem;color:var(--md-sys-color-outline)"><code>${v.id}</code> • ${v.taluka} Taluka</span>
              </div>
              <span class="brand-badge" style="background:var(--md-sys-color-error-container);color:var(--md-sys-color-on-error-container)">🩸 ${v.blood}</span>
            </div>

            <div style="background:var(--md-sys-color-surface-container-low);padding:8px 12px;border-radius:var(--md-shape-sm);margin:8px 0;">
              <span style="font-size:0.75rem;font-weight:700;color:var(--md-sys-color-primary);display:block;">⚡ ${v.skill}</span>
              <span style="font-size:0.7rem;color:var(--md-sys-color-outline);display:block;margin-top:2px;">🧰 ${v.kit}</span>
            </div>

            <div style="font-size:0.75rem;display:flex;justify-content:space-between;align-items:center;">
              <span class="popup-tag ${badgeClass}">${v.status}</span>
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:4px;">
            <a href="tel:${v.phone}" class="m3-btn-small primary" style="flex:1;text-align:center;text-decoration:none;display:inline-block;padding:6px;">
              📞 Call (${v.phone})
            </a>
            <button class="m3-btn-small" onclick="window.vdmsApp.showToast('🚨 Alert Dispatch Dispatched to ${v.name}')">
              ⚡ Mobilize
            </button>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }
}

window.VolunteerRoster = VolunteerRoster;
