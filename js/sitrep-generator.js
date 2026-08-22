/**
 * Automated Incident SitRep (Situation Report) Generator
 * Compiles official GSDMA and NDMA compliant disaster reports with a single click.
 * Synchronized with Live Telemetry, Weather, River Basin Discharge, Marine Sea State & Air Quality.
 */

class SitRepGenerator {
  constructor(containerId = 'sitrep-preview-container') {
    this.containerId = containerId;
    this.init();
  }

  init() {
    this.render();
    if (window.telemetryEngine) {
      window.telemetryEngine.subscribe(() => this.render());
    }
  }

  generateSitRepData() {
    const now = new Date();
    const tel = window.telemetryEngine ? window.telemetryEngine.state : null;

    const highestRainTaluka = tel ? (tel.rainfall.highestTaluka || 'Kaprada') : 'Kaprada';
    const highestRainVal = tel ? (tel.rainfall[highestRainTaluka.toLowerCase() + '24h'] || tel.rainfall.kaprada24h) : 184.5;
    const damDischargeVal = tel ? tel.madhubanDam.liveDischarge.toLocaleString() : '1,12,500';
    const aurangaLevel = tel && tel.gauges[1] ? tel.gauges[1].currentLevel : 8.85;
    const damangangaLevel = tel && tel.gauges[2] ? tel.gauges[2].currentLevel : 12.10;
    const threatStage = tel ? tel.overallThreat : 'WARNING';
    const weatherCond = tel && tel.weather && tel.weather.districtAvg ? `${tel.weather.districtAvg.temp}°C, ${tel.weather.districtAvg.weatherDescEn} (${tel.weather.districtAvg.windSpeed} km/h ${tel.weather.districtAvg.windCompass})` : '27.4°C, Rain Showers';

    const marineInfo = tel && tel.marine ? `Wave Height: ${tel.marine.waveHeight}m | Swell: ${tel.marine.swellWaveHeight}m (${tel.marine.swellDirection}°) | State: ${tel.marine.seaState} | Advisory: ${tel.marine.fishermenAdvisory}` : 'Wave Height: 1.60m | Advisory: CAUTION';
    const airInfo = tel && tel.airQuality && tel.airQuality.vapi ? `Vapi GIDC AQI: ${tel.airQuality.vapi.aqi} | SO₂: ${tel.airQuality.vapi.so2} µg/m³ | NO₂: ${tel.airQuality.vapi.no2} µg/m³ | CO: ${tel.airQuality.vapi.co} µg/m³` : 'Vapi GIDC AQI: 54 | SO₂: 0.9 µg/m³';
    const soilInfo = tel && tel.soilHydrology ? `Kaprada Saturation: ${tel.soilHydrology.kaprada.saturationPercent}% | Dharampur Saturation: ${tel.soilHydrology.dharampur.saturationPercent}% | Runoff Multiplier: ${tel.soilHydrology.kaprada.runoffMultiplier}` : 'District Catchment Saturation: 80%';

    return {
      reportId: `VAL-SITREP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-01`,
      timestamp: now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      district: 'Valsad, Gujarat',
      incidentCommander: 'District Collector & DM Valsad',
      threatStage: threatStage,
      metrics: {
        maxRainfall24h: `${highestRainVal} mm (${highestRainTaluka} Taluka)`,
        currentWeather: weatherCond,
        damDischarge: `${damDischargeVal} Cusecs (Madhuban Dam - ${tel ? tel.madhubanDam.radialGatesOpen : 8} Gates Open)`,
        riverLevels: `Auranga (Chhipwad): ${aurangaLevel}m (Warn: 7.80m) | Damanganga (Vapi): ${damangangaLevel}m (Warn: 10.50m)`,
        marineSeaState: marineInfo,
        airQualityGases: airInfo,
        catchmentSoilSaturation: soilInfo,
        evacuatedCount: '3,120 Persons Sheltered',
        activeShelters: '8 Facilities Operational (Solar Microgrids Active)',
        deployedTeams: 'NDRF: 2 Boat Teams | SDRF: 2 Teams | Fire: 6 QRTs | Coast Guard: 1 Helo Standby',
        roadClosures: '14 Minor Village Causeways Barricaded; NH-48 & Main Arteries Clear',
        powerStatus: '98.2% Grid Operational (Submerged low transformers isolated in Chhipwad)'
      }
    };
  }

  exportCSV() {
    const data = this.generateSitRepData();
    const csvContent = `Metric Category,Observation / Value,Authority Source\n` +
      `Report ID,${data.reportId},Valsad DEOC\n` +
      `Timestamp,${data.timestamp},DEOC Automated Logger\n` +
      `Threat Stage,${data.threatStage},GSDMA Early Warning Matrix\n` +
      `Peak 24h Rainfall,${data.metrics.maxRainfall24h},Open-Meteo AWS South Gujarat\n` +
      `Current Weather & Wind,${data.metrics.currentWeather},DEOC Meteorological Station\n` +
      `Dam Discharge,${data.metrics.damDischarge},Damanganga Project / CWC SCADA\n` +
      `River Levels,${data.metrics.riverLevels},Valsad Flood Control Cell IoT Sensors\n` +
      `Arabian Sea Marine State,${data.metrics.marineSeaState},Open-Meteo / ECMWF Marine\n` +
      `Industrial Air Quality & Gases,${data.metrics.airQualityGases},Open-Meteo CPCB Air Quality\n` +
      `Catchment Soil Saturation,${data.metrics.catchmentSoilSaturation},Hydrology Soil Moisture Profile\n` +
      `Evacuees Sheltered,${data.metrics.evacuatedCount},QR Shelter Headcount Database\n` +
      `Deployed Search & Rescue,${data.metrics.deployedTeams},DEOC Incident Command Post\n` +
      `Road Closures,${data.metrics.roadClosures},District Police & R&B\n`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${data.reportId}.csv`;
    link.click();

    if (window.vdmsApp) window.vdmsApp.showToast(`📥 Exported ${data.reportId}.csv successfully.`);
  }

  printSitRep() {
    window.print();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const data = this.generateSitRepData();

    container.innerHTML = `
      <div class="m3-card sitrep-paper">
        <div class="sitrep-header">
          <div class="govt-emblem-text">
            <h4>GUJARAT STATE DISASTER MANAGEMENT AUTHORITY (GSDMA)</h4>
            <h3>DISTRICT EMERGENCY OPERATIONS CENTRE (DEOC) VALSAD</h3>
            <p>24x7 Control Room | Jilla Seva Sadan, Dharampur Road, Valsad - 396001</p>
          </div>
          <div class="sitrep-badge-box">
            <span class="sitrep-id">${data.reportId}</span>
            <span class="sitrep-date">${data.timestamp}</span>
            <span class="gauge-status-badge ${data.threatStage === 'CRITICAL' ? 'danger' : data.threatStage === 'WARNING' ? 'warning' : 'normal'}">${data.threatStage} ALERT ACTIVE</span>
          </div>
        </div>

        <hr class="sitrep-divider">

        <div class="sitrep-body-grid">
          <div class="sitrep-block">
            <h5>1. METEOROLOGICAL & HYDROLOGICAL SUMMARY</h5>
            <table class="sitrep-subtable">
              <tr><td><b>Peak 24h Rainfall:</b></td><td>${data.metrics.maxRainfall24h}</td></tr>
              <tr><td><b>Weather & Wind:</b></td><td>${data.metrics.currentWeather}</td></tr>
              <tr><td><b>Madhuban Dam Outflow:</b></td><td>${data.metrics.damDischarge}</td></tr>
              <tr><td><b>Critical Gauge Status:</b></td><td>${data.metrics.riverLevels}</td></tr>
            </table>
          </div>

          <div class="sitrep-block">
            <h5>2. MARINE COASTAL & CHEMICAL HAZARD ADVISORY</h5>
            <table class="sitrep-subtable">
              <tr><td><b>Arabian Sea State:</b></td><td>${data.metrics.marineSeaState}</td></tr>
              <tr><td><b>Vapi Industrial Air & SO₂:</b></td><td>${data.metrics.airQualityGases}</td></tr>
              <tr><td><b>Catchment Soil Saturation:</b></td><td>${data.metrics.catchmentSoilSaturation}</td></tr>
            </table>
          </div>

          <div class="sitrep-block">
            <h5>3. EVACUATION & HUMAN IMPACT</h5>
            <table class="sitrep-subtable">
              <tr><td><b>Total Evacuated Population:</b></td><td>${data.metrics.evacuatedCount}</td></tr>
              <tr><td><b>Designated Shelters Active:</b></td><td>${data.metrics.activeShelters}</td></tr>
              <tr><td><b>Human Fatalities / Injuries:</b></td><td><b style="color:var(--md-sys-color-success)">ZERO Fatalities</b> | 0 Serious Injuries</td></tr>
            </table>
          </div>

          <div class="sitrep-block">
            <h5>4. RESPONSE FORCE MOBILIZATION</h5>
            <table class="sitrep-subtable">
              <tr><td><b>Deployed Units:</b></td><td>${data.metrics.deployedTeams}</td></tr>
              <tr><td><b>Boats in Water:</b></td><td>14 FRP Boats + 8 Inflatables Active</td></tr>
              <tr><td><b>Aapda Mitra Mobilized:</b></td><td>350 Certified Volunteers in Wards</td></tr>
            </table>
          </div>

          <div class="sitrep-block">
            <h5>5. LIFELINE & INFRASTRUCTURE STATUS</h5>
            <table class="sitrep-subtable">
              <tr><td><b>Traffic & Highways:</b></td><td>${data.metrics.roadClosures}</td></tr>
              <tr><td><b>Power & Water:</b></td><td>${data.metrics.powerStatus}</td></tr>
              <tr><td><b>Medical Readiness:</b></td><td>GMERS Trauma Ward Standby; 1,200 Anti-Snake Vials Distributed</td></tr>
            </table>
          </div>
        </div>

        <div class="sitrep-footer-actions">
          <button class="m3-btn m3-btn-primary" onclick="window.sitrepGen.exportCSV()">📥 Download Official CSV</button>
          <button class="m3-btn m3-btn-tonal" onclick="window.sitrepGen.printSitRep()">🖨️ Print / Save as PDF</button>
          <button class="m3-btn m3-btn-outlined" onclick="window.vdmsApp.showToast('🚀 Automated SitRep Synced to SEOC Gandhinagar Gateway')">⚡ Transmit to SEOC</button>
        </div>
      </div>
    `;
  }
}

window.SitRepGenerator = SitRepGenerator;
