/**
 * Interactive Bridges & Submersible Causeways Monitor
 * Visual deck clearance meters, live water level vs bridge height, closure alerts, and diversion routes.
 * Dynamically calibrated with Real-Time River Gauge Telemetry.
 */

class BridgeMonitor {
  constructor(containerId = 'bridge-monitor-container') {
    this.containerId = containerId;
    this.bridges = [
      { id: "auranga-chhipwad-csw", riverId: "auranga-chhipwad", name: "Chhipwad Low-Level Causeway", river: "Auranga", taluka: "Valsad", baseLevel: 6.50, deck: 5.80, danger: 7.80, cutOff: "Chhipwad to Valsad Station cut off", alt: "Via Morarji Desai Overbridge", lat: 20.6030, lng: 72.9290 },
      { id: "auranga-bhairvi-brg", riverId: "auranga-bhairvi", name: "Bhairvi High Bridge", river: "Auranga", taluka: "Dharampur", baseLevel: 8.90, deck: 12.50, danger: 10.20, cutOff: "Dharampur tribal link under watch", alt: "Nanapondha Diversion", lat: 20.5480, lng: 73.1120 },
      { id: "damanganga-vapi-weir", riverId: "damanganga-vapi", name: "Vapi Low Weir Causeway", river: "Damanganga", taluka: "Vapi", baseLevel: 12.10, deck: 9.50, danger: 12.10, cutOff: "Vapi GIDC to Daman coast closed", alt: "Via NH-48 Damanganga Flyover", lat: 20.3750, lng: 72.9080 },
      { id: "damanganga-chala-box", riverId: "damanganga-vapi", name: "Chala Box Culvert Bridge", river: "Damanganga", taluka: "Vapi", baseLevel: 9.50, deck: 8.20, danger: 11.00, cutOff: "Chala & Salvav local transit halted", alt: "Via Gunjan Overbridge", lat: 20.3810, lng: 72.8980 },
      { id: "par-nanapondha-brg", riverId: "par-nanapondha", name: "Nanapondha Bridge", river: "Par", taluka: "Kaprada", baseLevel: 11.40, deck: 13.80, danger: 14.50, cutOff: "24 Kaprada villages connected", alt: "Motapondha Highway", lat: 20.4090, lng: 73.1340 },
      { id: "pardi-railway-under", riverId: "par-nanapondha", name: "Pardi Railway Underpass", river: "Par Creek", taluka: "Pardi", baseLevel: 7.50, deck: 6.20, danger: 9.00, cutOff: "Pardi city center access restricted", alt: "Via Killa Pardi Bypass Flyover", lat: 20.5180, lng: 72.9490 },
      { id: "kolak-morai-weir", riverId: "kolak-morai", name: "Morai GIDC Weir Bridge", river: "Kolak", taluka: "Pardi / Vapi", baseLevel: 5.80, deck: 5.40, danger: 7.20, cutOff: "Industrial traffic between Vapi & Sarigam", alt: "Via NH-48 Main Spine", lat: 20.4420, lng: 72.8940 },
      { id: "varoli-sanjan-brg", riverId: "varoli-sanjan", name: "Sanjan Coastal Bridge", river: "Varoli", taluka: "Umbergaon", baseLevel: 6.20, deck: 7.50, danger: 8.20, cutOff: "Sanjan port and Nargol beach access", alt: "Bhilad-Sarigam Road", lat: 20.1980, lng: 72.7840 },
      { id: "dharampur-hedri-csw", riverId: "auranga-bhairvi", name: "Hedri Pipe Causeway", river: "Auranga Tributary", taluka: "Dharampur", baseLevel: 5.20, deck: 4.20, danger: 6.20, cutOff: "Hedri and 6 tribal hamlets isolated", alt: "Dharampur Rajpath Road", lat: 20.5620, lng: 73.1480 },
      { id: "barumal-foothill-csw", riverId: "auranga-bhairvi", name: "Barumal Foothill Causeway", river: "Swarnarekha", taluka: "Dharampur", baseLevel: 4.20, deck: 3.80, danger: 6.00, cutOff: "Wilson Hills tourist approach blocked", alt: "Bilpudi Ghat Diversion", lat: 20.5210, lng: 73.2350 }
    ];

    this.init();
  }

  init() {
    this.render();
    if (window.i18n) {
      window.i18n.subscribe(() => this.render());
    }
    if (window.telemetryEngine) {
      window.telemetryEngine.subscribe(() => this.render());
    }
  }

  getLiveLevelForBridge(b) {
    if (!window.telemetryEngine) return b.baseLevel;
    const gauges = window.telemetryEngine.state.gauges || [];
    const match = gauges.find(g => g.id === b.riverId);
    if (!match) return b.baseLevel;

    // Adjust bridge level proportional to live gauge
    if (b.id === 'auranga-chhipwad-csw') return match.currentLevel;
    if (b.id === 'auranga-bhairvi-brg') return match.currentLevel;
    if (b.id === 'damanganga-vapi-weir') return match.currentLevel;
    if (b.id === 'par-nanapondha-brg') return match.currentLevel;
    if (b.id === 'kolak-morai-weir') return match.currentLevel;
    if (b.id === 'varoli-sanjan-brg') return match.currentLevel;

    const diff = match.currentLevel - match.warningLevel;
    return parseFloat(Math.max(2.0, b.baseLevel + (diff * 0.5)).toFixed(2));
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    let html = `
      <div class="grid-2">
    `;

    this.bridges.forEach(b => {
      const liveLevel = this.getLiveLevelForBridge(b);
      const isSubmerged = liveLevel >= b.deck;
      const isCaution = !isSubmerged && liveLevel >= (b.deck - 0.8);
      const statusClass = isSubmerged ? 'danger' : isCaution ? 'warning' : 'normal';
      const statusText = isSubmerged ? t('bridge_status_closed') : isCaution ? t('bridge_status_caution') : t('bridge_status_open');
      const clearanceMeters = (b.deck - liveLevel).toFixed(2);

      html += `
        <div class="m3-card" style="border-left: 5px solid ${isSubmerged ? 'var(--md-sys-color-error)' : isCaution ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-success)'};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <h4 style="font-size:1.1rem">${b.name}</h4>
              <span style="font-size:0.75rem;color:var(--md-sys-color-outline)">🌊 ${b.river} River • ${b.taluka} Taluka</span>
            </div>
            <span class="gauge-status-badge ${statusClass}">${statusText}</span>
          </div>

          <!-- Elevation Visual Meter -->
          <div style="background:var(--md-sys-color-surface-container-low);padding:10px 14px;border-radius:var(--md-shape-md);margin:12px 0;">
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;">
              <span>${t('bridge_water_level')}: <b style="color:${isSubmerged ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-primary)'}">${liveLevel}m</b></span>
              <span>${t('bridge_deck')}: <b>${b.deck}m</b></span>
            </div>
            <div class="progress-track" style="height:10px;">
              <div class="progress-fill" style="width:${Math.min(100, Math.round((liveLevel / b.deck) * 100))}%;background-color:${isSubmerged ? 'var(--md-sys-color-error)' : isCaution ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-primary)'}"></div>
            </div>
            <div style="font-size:0.75rem;color:var(--md-sys-color-outline);margin-top:6px;display:flex;justify-content:space-between;">
              <span>${isSubmerged ? `⚠️ <b>Submerged by ${(liveLevel - b.deck).toFixed(2)}m</b>` : `Clearance: <b>+${clearanceMeters}m</b>`}</span>
              <span>Danger Closure: <b>${b.danger}m</b></span>
            </div>
          </div>

          <div style="font-size:0.8rem;margin-bottom:6px;">
            <b>Impact:</b> ${b.cutOff}
          </div>
          <div style="font-size:0.78rem;color:var(--md-sys-color-primary);margin-bottom:10px;">
            <b>${t('bridge_diversion')}:</b> ${b.alt}
          </div>

          <div style="display:flex;gap:8px;">
            <button class="m3-btn-small primary" onclick="window.vdmsMap.focusLocation(${b.lat}, ${b.lng}, 14)">
              📍 View Crossing on Map
            </button>
            <button class="m3-btn-small" onclick="window.vdmsApp.showToast('🚨 Traffic Advisory Broadcasted for ${b.name}')">
              📢 Broadcast Diversion
            </button>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }
}

window.BridgeMonitor = BridgeMonitor;
