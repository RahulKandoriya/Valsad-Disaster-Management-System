/**
 * Interactive Taluka Multi-Hazard Vulnerability & Analytics Explorer
 * Deep multi-hazard risk score comparison across all 6 talukas of Valsad District.
 * Integrated with Live 24h Rainfall & Dynamic Catchment Threat Indicators.
 */

class TalukaAnalytics {
  constructor(containerId = 'taluka-analytics-container') {
    this.containerId = containerId;
    this.talukas = [
      { id: "valsad", name: "Valsad", pop: 382000, floodRisk: 9.2, cycloneRisk: 8.8, chemRisk: 4.5, flashFloodRisk: 6.0, hotspots: "Chhipwad, Kailash Rd, Hanuman Bhagda, Kashmira Nagar, Tithal", rivers: "Auranga, Vanki", shelters: 6, boats: 8, lead: "Mamlatdar Valsad (02632-243224)" },
      { id: "pardi", name: "Pardi", pop: 254000, floodRisk: 8.4, cycloneRisk: 6.5, chemRisk: 6.8, flashFloodRisk: 5.5, hotspots: "Killa Pardi, Sukhesh, Udvada, Rohina, Morai", rivers: "Par, Kolak", shelters: 4, boats: 4, lead: "Mamlatdar Pardi (0260-2373244)" },
      { id: "vapi", name: "Vapi", pop: 485000, floodRisk: 8.9, cycloneRisk: 5.2, chemRisk: 9.8, flashFloodRisk: 7.2, hotspots: "Chala, Dungra, Salvav, Chanod, GIDC Phases 1-4", rivers: "Damanganga, Kolak", shelters: 5, boats: 6, lead: "Mamlatdar Vapi (0260-2461144)" },
      { id: "umbergaon", name: "Umbergaon", pop: 298000, floodRisk: 7.5, cycloneRisk: 9.5, chemRisk: 7.4, flashFloodRisk: 4.8, hotspots: "Nargol, Sanjan, Dehri, Maroli, Sarigam GIDC", rivers: "Varoli, Damanganga Creek", shelters: 5, boats: 4, lead: "Mamlatdar Umbergaon (0260-2562144)" },
      { id: "dharampur", name: "Dharampur", pop: 215000, floodRisk: 9.0, cycloneRisk: 3.5, chemRisk: 1.2, flashFloodRisk: 9.6, hotspots: "Bhairvi Gorge, Barumal, Bilpudi, Hedri, Wilson Hills", rivers: "Auranga, Swarnarekha", shelters: 3, boats: 3, lead: "Mamlatdar Dharampur (02633-242044)" },
      { id: "kaprada", name: "Kaprada", pop: 242000, floodRisk: 9.8, cycloneRisk: 3.0, chemRisk: 1.0, flashFloodRisk: 9.9, hotspots: "Madhuban Dam Rim, Sutharpada, Dixit, Nanapondha, Lavkar", rivers: "Damanganga, Par, Kolak Headwaters", shelters: 3, boats: 4, lead: "Mamlatdar Kaprada (02633-264244)" }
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

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const tel = window.telemetryEngine ? window.telemetryEngine.state : null;
    const rainfallMap = tel ? tel.rainfall : {};
    const weatherMap = tel && tel.weather ? tel.weather.talukas : {};

    let html = `
      <div class="grid-3">
    `;

    this.talukas.forEach(t => {
      const rainKey = `${t.id}24h`;
      const liveRain = rainfallMap[rainKey] !== undefined ? rainfallMap[rainKey] : 0;
      const weatherInfo = weatherMap[t.id] || null;

      const dynamicFloodRisk = Math.min(10, parseFloat((t.floodRisk + (liveRain > 120 ? 0.8 : liveRain > 60 ? 0.3 : -0.5)).toFixed(1)));
      const maxRisk = Math.max(dynamicFloodRisk, t.cycloneRisk, t.chemRisk, t.flashFloodRisk);
      const overallColor = maxRisk >= 9.0 ? 'var(--md-sys-color-error)' : maxRisk >= 7.0 ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-primary)';

      html += `
        <div class="m3-card" style="border-top: 4px solid ${overallColor};display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <h4 style="font-size:1.15rem">${t.name} Taluka</h4>
                <span style="font-size:0.75rem;color:var(--md-sys-color-outline)">Pop: ${t.pop.toLocaleString()} • Rivers: ${t.rivers}</span>
              </div>
              <span class="gauge-status-badge" style="background:${overallColor};color:#fff">${maxRisk}/10 Risk</span>
            </div>

            <!-- Live Weather & Rain Status Strip -->
            <div style="background:var(--md-sys-color-surface-container-high);padding:8px 12px;border-radius:var(--md-shape-md);margin-top:8px;display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;">
              <span>${weatherInfo ? `${weatherInfo.weatherIcon} ${weatherInfo.temp}°C` : '🌧️ Live Stream'}</span>
              <span>24h Rain: <b style="color:${liveRain >= 120 ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-primary)'}">${liveRain.toFixed(1)} mm</b></span>
            </div>

            <div style="margin:12px 0;display:flex;flex-direction:column;gap:6px;">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;">
                  <span>🌊 River Flood Risk</span>
                  <b>${dynamicFloodRisk}/10</b>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill" style="width:${dynamicFloodRisk * 10}%;background-color:var(--md-sys-color-primary)"></div>
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;">
                  <span>🌀 Coastal Cyclone Risk</span>
                  <b>${t.cycloneRisk}/10</b>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill" style="width:${t.cycloneRisk * 10}%;background-color:var(--md-sys-color-tertiary)"></div>
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;">
                  <span>🏭 Chemical Hazmat Risk</span>
                  <b>${t.chemRisk}/10</b>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill" style="width:${t.chemRisk * 10}%;background-color:var(--md-sys-color-error)"></div>
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;">
                  <span>⚡ Flash Flood / Runoff</span>
                  <b>${t.flashFloodRisk}/10</b>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill" style="width:${t.flashFloodRisk * 10}%;background-color:var(--md-sys-color-warning)"></div>
                </div>
              </div>
            </div>

            <div style="font-size:0.75rem;margin-bottom:6px;">
              <b>Low-Lying Hotspots:</b> ${t.hotspots}
            </div>
            <div style="font-size:0.75rem;color:var(--md-sys-color-outline);">
              <b>Pre-Positioned Assets:</b> ${t.shelters} Safe Shelters • ${t.boats} Rescue Boats
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:6px;">
            <button class="m3-btn-small primary" style="flex:1" onclick="window.vdmsApp.showToast('🚨 Pre-Alert Broadcast Sent to ${t.name} Control Desk')">
              📢 Pre-Alert Taluka
            </button>
            <button class="m3-btn-small" onclick="window.villageExplorer.setTaluka('${t.name}'); window.vdmsApp.switchTab('villages')">
              🏘️ View Villages
            </button>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }
}

window.TalukaAnalytics = TalukaAnalytics;
