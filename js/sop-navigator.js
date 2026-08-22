/**
 * Interactive Standard Operating Procedures (SOP) Navigator
 * Guided Decision Trees for Floods, Cyclones, Dam Releases, Chemical Hazards, and Epidemics.
 */

class SOPNavigator {
  constructor(containerId = 'sop-decision-tree-container') {
    this.containerId = containerId;
    this.activeHazard = 'flood';
    this.activePhase = 'phase2';
    this.completedTasks = new Set();
    this.init();
  }

  init() {
    this.render();
  }

  setHazard(hazardType) {
    this.activeHazard = hazardType;
    this.render();
  }

  toggleTask(taskId) {
    if (this.completedTasks.has(taskId)) {
      this.completedTasks.delete(taskId);
    } else {
      this.completedTasks.add(taskId);
      if (window.vdmsApp) {
        window.vdmsApp.showToast(`✅ SOP Task Completed: ${taskId}`);
      }
    }
    this.render();
  }

  getHazardData() {
    const data = {
      flood: {
        title: "🌊 Riverine & Flash Flood Response Protocol",
        riverSystems: "Auranga, Damanganga, Par, Kolak",
        phases: [
          {
            id: "phase1",
            name: "Phase 1: Watch & Alert Stage",
            criteria: "Catchment precipitation > 50mm/3hr OR Gauge > 70% Warning Level",
            tasks: [
              { id: "FL-101", title: "Automated Telemetry Polling (1-min interval) activated", auto: true },
              { id: "FL-102", title: "Automated SMS sent to Mamlatdars of Valsad, Dharampur, Kaprada & Pardi", auto: true },
              { id: "FL-103", title: "Pre-alert 350 Aapda Mitra volunteer leads via WhatsApp broadcast", auto: false },
              { id: "FL-104", title: "Inspect Chhipwad and Kailash Road floodgates and dewatering pump readiness", auto: false }
            ]
          },
          {
            id: "phase2",
            name: "Phase 2: Warning Stage (Active)",
            criteria: "Gauge exceeds Warning Level OR Madhuban Dam release > 75,000 cusecs",
            tasks: [
              { id: "FL-201", title: "Broadcast Common Alerting Protocol (CAP) geofenced SMS to 45,000 residents", auto: true },
              { id: "FL-202", title: "Trigger electronic siren at Valsad Chhipwad & Vapi Damanganga Weir", auto: true },
              { id: "FL-203", title: "Issue pre-positioning deployment order to NDRF 6th Bn (2 boat teams)", auto: false },
              { id: "FL-204", title: "Open Primary Evacuation Shelters (VAL-SH-01, SH-02, SH-03, SH-08)", auto: false },
              { id: "FL-205", title: "Police barricading of low-level causeways on Auranga and Damanganga", auto: false }
            ]
          },
          {
            id: "phase3",
            name: "Phase 3: Evacuation & Water Rescue",
            criteria: "Gauge exceeds Danger Level OR Madhuban Dam release > 1.25 Lakh cusecs",
            tasks: [
              { id: "FL-301", title: "Mandatory evacuation order for Chhipwad, Kailash Rd, Hanuman Bhagda & Chala", auto: true },
              { id: "FL-302", title: "Deploy 14 FRP & 18 Inflatable motorized rescue boats to low-lying wards", auto: false },
              { id: "FL-303", title: "Coordinate with Coast Guard Air Station Daman for helicopter rooftop standby", auto: false },
              { id: "FL-304", title: "Isolate submerged DGVCL electricity feeders to prevent electrocution", auto: true },
              { id: "FL-305", title: "Initiate QR-based digital headcount sync at all active relief camps", auto: true }
            ]
          },
          {
            id: "phase4",
            name: "Phase 4: Post-Flood Sanitation & Recovery",
            criteria: "Flood waters recede below Warning Level across all 4 river basins",
            tasks: [
              { id: "FL-401", title: "Superchlorination of municipal water supply pipelines and borewells", auto: false },
              { id: "FL-402", title: "Distribute 500,000 Chlorine tablets and ORS packets in inundated wards", auto: false },
              { id: "FL-403", title: "Deploy 34 JCBs and Nagarpalika sanitation teams for carcass & debris clearance", auto: false },
              { id: "FL-404", title: "Launch joint Revenue-Talati digital loss survey via mobile GIS app", auto: true }
            ]
          }
        ]
      },
      dam: {
        title: "💧 Madhuban Dam Controlled Water Release Protocol",
        riverSystems: "Damanganga River (Kaprada -> Vapi -> Daman -> Sea)",
        phases: [
          {
            id: "dam1",
            name: "Stage 1: Catchment Inflow Ingestion (> 50,000 cusecs)",
            criteria: "Reservoir level > 76.5m with heavy precipitation in Peint/Trimbak/Kaprada",
            tasks: [
              { id: "DM-101", title: "SCADA webhook handshake verified between Madhuban Dam & DEOC", auto: true },
              { id: "DM-102", title: "Automated hydrodynamic transit model calculates 2.5 hr wave velocity to Vapi", auto: true },
              { id: "DM-103", title: "Pre-inform Daman Administration and Vapi Notified Area Authority", auto: true }
            ]
          },
          {
            id: "dam2",
            name: "Stage 2: 3-Hour Advance Gate Notification (> 1,00,000 cusecs)",
            criteria: "Reservoir approaching 78.50m (FRL 79.86m) | 8 Radial Gates opening",
            tasks: [
              { id: "DM-201", title: "Issue mandatory 3-hour statutory flood release broadcast to downstream villages", auto: true },
              { id: "DM-202", title: "Activate riverbank audio sirens across 14 downstream gram panchayats", auto: true },
              { id: "DM-203", title: "Pre-deploy water rescue squads to Chala, Dungra, and Lavacha causeways", auto: false }
            ]
          }
        ]
      },
      chemical: {
        title: "🏭 Major Accident Hazard (MAH) Chemical & Toxic Gas Leak SOP",
        riverSystems: "Vapi GIDC Industrial Belts (Phases 1-4) & Sarigam GIDC",
        phases: [
          {
            id: "chm1",
            name: "Stage 1: Plant Boundary Breach Alert (Toxic Inhalation Hazard)",
            criteria: "GPCB / Plant gas sensors detect > TLV-TWA for Chlorine, NH3, or Oleum",
            tasks: [
              { id: "CH-101", title: "Automated GPCB meteorological wind-vector plume dispersion simulation run", auto: true },
              { id: "CH-102", title: "Notify Vapi GIDC Hazmat Fire Station and MARG Mutual Aid Network", auto: true },
              { id: "CH-103", title: "Deploy 8 Universal Foam Tenders and 45 Level-A Gas Suits", auto: false },
              { id: "CH-104", title: "Geofenced crosswind evacuation advisory sent to downwind industrial plots", auto: true },
              { id: "CH-105", title: "Prep GMERS Civil Hospital burn unit, oxygen manifolds and specific antidotes", auto: false }
            ]
          }
        ]
      },
      cyclone: {
        title: "🌀 Arabian Sea Cyclone & Coastal Storm Surge Protocol",
        riverSystems: "63 km Coastal Line (Valsad, Tithal, Nargol, Umbergaon, Sanjan)",
        phases: [
          {
            id: "cyc1",
            name: "Stage 1: Pre-Cyclone Watch (72h prior to Landfall)",
            criteria: "IMD Cyclone Bulletin projects tropical system trajectory towards South Gujarat Coast",
            tasks: [
              { id: "CY-101", title: "Enforce complete ban on marine fishing; recall trawlers via Coast Guard NavIC", auto: true },
              { id: "CY-102", title: "Hoist Port Warning Signal No. 3 at Valsad and Umbergaon ports", auto: false },
              { id: "CY-103", title: "Unlock and test solar battery backups at 20 Multipurpose Cyclone Shelters", auto: false },
              { id: "CY-104", title: "Pre-position tree-clearing squads (JCBs + Chain Saws) along NH-48", auto: false }
            ]
          }
        ]
      }
    };

    return data[this.activeHazard] || data.flood;
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const data = this.getHazardData();
    let totalTasks = 0;
    let completedCount = 0;

    data.phases.forEach(p => {
      totalTasks += p.tasks.length;
      p.tasks.forEach(t => {
        if (this.completedTasks.has(t.id)) completedCount++;
      });
    });

    const percent = Math.round((completedCount / totalTasks) * 100);

    let html = `
      <div class="sop-header-bar">
        <div class="sop-hazard-pills">
          <button class="m3-chip ${this.activeHazard === 'flood' ? 'active' : ''}" onclick="window.sopNav.setHazard('flood')">🌊 River Flood</button>
          <button class="m3-chip ${this.activeHazard === 'dam' ? 'active' : ''}" onclick="window.sopNav.setHazard('dam')">💧 Madhuban Dam</button>
          <button class="m3-chip ${this.activeHazard === 'chemical' ? 'active' : ''}" onclick="window.sopNav.setHazard('chemical')">🏭 Vapi Hazmat</button>
          <button class="m3-chip ${this.activeHazard === 'cyclone' ? 'active' : ''}" onclick="window.sopNav.setHazard('cyclone')">🌀 Cyclone & Coast</button>
        </div>
        <div class="sop-progress-box">
          <span class="sop-prog-text">Checklist Execution: <b>${completedCount} / ${totalTasks}</b> (${percent}%)</span>
          <div class="progress-track" style="height:6px;width:140px"><div class="progress-fill" style="width:${percent}%"></div></div>
        </div>
      </div>

      <div class="sop-phase-container">
    `;

    data.phases.forEach((phase, pIndex) => {
      html += `
        <div class="decision-step-card ${phase.id === this.activePhase ? 'active-phase' : ''}">
          <div class="step-header">
            <span class="step-num-badge">STAGE ${pIndex + 1}</span>
            <h4 class="step-title">${phase.name}</h4>
          </div>
          <div class="sop-criteria-tag"><b>Trigger Criteria:</b> ${phase.criteria}</div>
          <ul class="step-task-list">
      `;

      phase.tasks.forEach(task => {
        const isDone = this.completedTasks.has(task.id);
        html += `
          <li class="step-task-item ${isDone ? 'done' : ''}">
            <input type="checkbox" id="${task.id}" ${isDone ? 'checked' : ''} onchange="window.sopNav.toggleTask('${task.id}')">
            <label for="${task.id}">
              <span class="task-code">${task.id}</span>
              ${task.title}
              ${task.auto ? '<span class="auto-badge">⚡ AI AUTO-ACTION</span>' : '<span class="manual-badge">HUMAN VERIFY</span>'}
            </label>
          </li>
        `;
      });

      html += `
          </ul>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }
}

window.SOPNavigator = SOPNavigator;
