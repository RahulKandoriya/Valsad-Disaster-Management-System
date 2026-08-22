/**
 * Ultra-Fast, Zero-Network Vector SVG GIS Map Engine for Valsad District
 * 100% Offline, Zero-Tile Dependencies, Hardware-Accelerated 60FPS Pan & Zoom.
 * Integrated with Live Meteorological Observations, Rain Rates, and Wind Vectors.
 */

class ValsadVectorMap {
  constructor(containerId = 'valsad-interactive-map') {
    this.containerId = containerId;
    this.bounds = { minLat: 20.10, maxLat: 20.72, minLng: 72.68, maxLng: 73.38 };
    this.viewBox = { width: 900, height: 750 };
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;

    this.layers = {
      rivers: true,
      hotspots: true,
      bridges: true,
      shelters: true,
      hospitals: true,
      chemical: true,
      chemicalPlume: true,
      volunteers: true,
      gauges: true,
      weather: true,
      wind: true,
      inundationZone: true
    };

    this.activePlume = {
      active: true,
      unitName: 'United Phosphorus Ltd (UPL Phase 1)',
      chemical: 'Chlorine Gas (Cl2)',
      windDir: 'SW',
      windSpeed: 18,
      lat: 20.3710,
      lng: 72.9150
    };

    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
    if (window.i18n) {
      window.i18n.subscribe(() => this.updateLabels());
    }
    if (window.telemetryEngine) {
      window.telemetryEngine.subscribe((state) => {
        this.updateLiveTelemetryLayers(state);
      });
    }
  }

  project(lat, lng) {
    const x = ((lng - this.bounds.minLng) / (this.bounds.maxLng - this.bounds.minLng)) * this.viewBox.width;
    const y = ((this.bounds.maxLat - lat) / (this.bounds.maxLat - this.bounds.minLat)) * this.viewBox.height;
    return { x, y };
  }

  toggleLayer(layerKey, isVisible) {
    this.layers[layerKey] = isVisible;
    const g = document.getElementById(`layer-grp-${layerKey}`);
    if (g) {
      g.style.display = isVisible ? 'block' : 'none';
    }
  }

  focusLocation(lat, lng, zoomLevel = 2.5) {
    const pt = this.project(lat, lng);
    this.zoom = zoomLevel;
    this.panX = (this.viewBox.width / 2) - (pt.x * this.zoom);
    this.panY = (this.viewBox.height / 2) - (pt.y * this.zoom);
    this.applyTransform();
  }

  resetView() {
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.applyTransform();
  }

  zoomIn() {
    this.zoom = Math.min(8, this.zoom * 1.3);
    this.applyTransform();
  }

  zoomOut() {
    this.zoom = Math.max(1, this.zoom / 1.3);
    if (this.zoom === 1) {
      this.panX = 0;
      this.panY = 0;
    }
    this.applyTransform();
  }

  toggleFullscreen() {
    const mapContainer = document.querySelector('.map-canvas-container');
    if (!mapContainer) return;
    if (!document.fullscreenElement) {
      if (mapContainer.requestFullscreen) {
        mapContainer.requestFullscreen();
      } else if (mapContainer.webkitRequestFullscreen) {
        mapContainer.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  applyTransform() {
    const mapG = document.getElementById('vector-map-viewport');
    if (mapG) {
      mapG.setAttribute('transform', `translate(${this.panX}, ${this.panY}) scale(${this.zoom})`);
    }
  }

  triggerPlumeSimulation(unitName) {
    const chemSelect = document.getElementById('plume-chemical-select');
    const windDir = document.getElementById('plume-wind-dir');
    const windSpeed = document.getElementById('plume-wind-speed');

    // Default to live telemetry wind if available
    let activeDir = windDir ? windDir.value : 'SW';
    let activeSpeed = windSpeed ? parseInt(windSpeed.value, 10) : 18;

    if (window.telemetryEngine && window.telemetryEngine.state.weather && window.telemetryEngine.state.weather.talukas) {
      const vapiWeather = window.telemetryEngine.state.weather.talukas['vapi'];
      if (vapiWeather && (!windDir || windDir.value === 'SW')) {
        activeDir = vapiWeather.windCompass || 'SW';
        activeSpeed = Math.round(vapiWeather.windSpeed) || 18;
      }
    }

    this.activePlume = {
      active: true,
      unitName: unitName || 'United Phosphorus Ltd (UPL Phase 1)',
      chemical: chemSelect ? chemSelect.value : 'Chlorine Gas (Cl2)',
      windDir: activeDir,
      windSpeed: activeSpeed,
      lat: 20.3710,
      lng: 72.9150
    };

    this.renderPlumeLayer();
    if (window.vdmsApp) {
      window.vdmsApp.showToast(`💨 Vector Plume Simulation Active: ${this.activePlume.chemical} downwind towards ${this.activePlume.windDir} (${this.activePlume.windSpeed} km/h)`);
    }
  }

  renderPlumeLayer() {
    const grp = document.getElementById('layer-grp-chemicalPlume');
    if (!grp) return;

    if (!this.layers.chemicalPlume || !this.activePlume.active) {
      grp.innerHTML = '';
      return;
    }

    const p = this.project(this.activePlume.lat, this.activePlume.lng);
    const speed = this.activePlume.windSpeed;
    const length = 60 + (speed * 3.5);
    const spread = 25 + (speed * 0.8);

    let angleDeg = 45; // default blowing NE from SW wind
    if (this.activePlume.windDir === 'SW') angleDeg = 45;
    if (this.activePlume.windDir === 'W' || this.activePlume.windDir === 'WSW' || this.activePlume.windDir === 'WNW') angleDeg = 0;
    if (this.activePlume.windDir === 'NW') angleDeg = 315;
    if (this.activePlume.windDir === 'S' || this.activePlume.windDir === 'SSW' || this.activePlume.windDir === 'SSE') angleDeg = 90;
    if (this.activePlume.windDir === 'N') angleDeg = 270;

    const angleRad = (angleDeg * Math.PI) / 180;
    const endX = p.x + length * Math.cos(angleRad);
    const endY = p.y - length * Math.sin(angleRad);

    const leftX = endX - spread * Math.sin(angleRad);
    const leftY = endY - spread * Math.cos(angleRad);
    const rightX = endX + spread * Math.sin(angleRad);
    const rightY = endY + spread * Math.cos(angleRad);

    grp.innerHTML = `
      <polygon points="${p.x},${p.y} ${leftX},${leftY} ${rightX},${rightY}" fill="rgba(255, 87, 34, 0.45)" stroke="#ff5722" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="${p.x}" cy="${p.y}" r="8" fill="#d32f2f" stroke="#fff" stroke-width="2"/>
      <text x="${endX}" y="${endY - 6}" font-size="9" font-weight="700" fill="#d32f2f" text-anchor="middle">
        ⚠️ Toxic Gas Hazard Footprint (${this.activePlume.chemical} - ${speed} km/h ${this.activePlume.windDir})
      </text>
    `;
  }

  updateLiveTelemetryLayers(state) {
    if (!state) return;

    // 1. Update Live Weather Badges on Talukas
    const weatherGrp = document.getElementById('layer-grp-weather');
    if (weatherGrp && state.weather && state.weather.talukas) {
      let html = '';
      const talukaCoords = {
        'valsad': { lat: 20.6030, lng: 72.9290, name: 'Valsad' },
        'pardi': { lat: 20.5140, lng: 72.9520, name: 'Pardi' },
        'vapi': { lat: 20.3720, lng: 72.9060, name: 'Vapi' },
        'umbergaon': { lat: 20.1990, lng: 72.7540, name: 'Umbergaon' },
        'dharampur': { lat: 20.5410, lng: 73.1760, name: 'Dharampur' },
        'kaprada': { lat: 20.3420, lng: 73.2140, name: 'Kaprada' }
      };

      Object.keys(talukaCoords).forEach(id => {
        const item = state.weather.talukas[id];
        const coord = talukaCoords[id];
        if (!item || !coord) return;

        const p = this.project(coord.lat, coord.lng);
        const rain = item.rain24h !== undefined ? item.rain24h.toFixed(1) : '0.0';
        const isHeavy = item.rain24h >= 120;
        const bgColor = isHeavy ? '#d32f2f' : '#005ac1';

        html += `
          <g transform="translate(${p.x - 36}, ${p.y + 12})" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${coord.name} Weather', 'LIVE REALTIME OBSERVATION', 'Temp: ${item.temp}°C | Rain 24h: ${rain} mm | Wind: ${item.windSpeed} km/h ${item.windCompass} | Pressure: ${item.pressure} hPa', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.openWeatherRadarModal()\\'>Forecast</button>', event.clientX, event.clientY)">
            <rect x="0" y="0" width="76" height="22" rx="11" fill="var(--md-sys-color-surface-container-high)" stroke="${bgColor}" stroke-width="1.5" filter="url(#glowEffect)"/>
            <text x="8" y="15" font-size="11">${item.weatherIcon || '🌧️'}</text>
            <text x="24" y="14" font-size="9" font-weight="700" fill="var(--md-sys-color-on-surface)">${item.temp}°C</text>
            <text x="50" y="14" font-size="8" font-weight="600" fill="${bgColor}">${rain}mm</text>
          </g>
        `;
      });
      weatherGrp.innerHTML = html;
      weatherGrp.style.display = this.layers.weather ? 'block' : 'none';
    }

    // 2. Update Live Wind Vector Compass on Map
    const windGrp = document.getElementById('layer-grp-wind');
    if (windGrp && state.weather && state.weather.districtAvg) {
      const avg = state.weather.districtAvg;
      const windAngle = avg.windDirection || 230;
      const windSpeed = avg.windSpeed || 16;
      const compass = avg.windCompass || 'SW';

      windGrp.innerHTML = `
        <g transform="translate(810, 80)">
          <circle cx="0" cy="0" r="32" fill="var(--md-sys-color-surface-container-high)" stroke="var(--md-sys-color-outline-variant)" stroke-width="1.5" opacity="0.95"/>
          <text x="0" y="-18" font-size="8" font-weight="800" fill="var(--md-sys-color-outline)" text-anchor="middle">N</text>
          <g transform="rotate(${windAngle})">
            <line x1="0" y1="16" x2="0" y2="-16" stroke="var(--md-sys-color-primary)" stroke-width="3" stroke-linecap="round"/>
            <polygon points="0,-22 -6,-10 6,-10" fill="var(--md-sys-color-primary)"/>
          </g>
          <text x="0" y="8" font-size="8" font-weight="800" fill="var(--md-sys-color-on-surface)" text-anchor="middle">${windSpeed} km/h</text>
          <text x="0" y="18" font-size="7" font-weight="700" fill="var(--md-sys-color-primary)" text-anchor="middle">${compass}</text>
        </g>
      `;
      windGrp.style.display = this.layers.wind ? 'block' : 'none';
    }

    // 3. Update Marine Coastal Wave State (Arabian Sea Coast)
    const marineGrp = document.getElementById('layer-grp-marine');
    if (marineGrp && state.marine) {
      const m = state.marine;
      const tithalPt = this.project(20.5980, 72.8650);
      const nargolPt = this.project(20.2250, 72.7420);
      const isRedAlert = m.fishermenAdvisory === 'RED_ALERT';
      const badgeColor = isRedAlert ? '#d32f2f' : m.fishermenAdvisory === 'CAUTION' ? '#f57c00' : '#0288d1';

      marineGrp.innerHTML = `
        <!-- Tithal Coast Marine Buoy -->
        <g transform="translate(${tithalPt.x}, ${tithalPt.y})" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('Tithal Coast (અરબી સમુદ્ર)', 'MARINE BUOY TELEMETRY', 'Wave: ${m.waveHeight}m | Swell: ${m.swellWaveHeight}m (${m.swellDirection}°) | Period: ${m.wavePeriod}s | State: ${m.seaState} (${m.fishermenAdvisory})', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.switchTab(\\'command\\')\\'>Coastal Details</button>', event.clientX, event.clientY)">
          <circle cx="0" cy="0" r="14" fill="${badgeColor}" stroke="#ffffff" stroke-width="2" opacity="0.85" filter="url(#glowEffect)"/>
          <text x="0" y="4" font-size="11" text-anchor="middle">🌊</text>
          <text x="0" y="24" font-size="8" font-weight="800" fill="var(--md-sys-color-primary)" text-anchor="middle">Wave ${m.waveHeight}m</text>
        </g>

        <!-- Nargol Coast Marine Buoy -->
        <g transform="translate(${nargolPt.x}, ${nargolPt.y})" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('Nargol Coast (નરગોલ બંદર)', 'MARINE BUOY TELEMETRY', 'Wave: ${m.waveHeight}m | Sea State: ${m.seaState} | Advisory: ${m.fishermenAdvisory}', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.switchTab(\\'command\\')\\'>View Marine Tab</button>', event.clientX, event.clientY)">
          <circle cx="0" cy="0" r="12" fill="${badgeColor}" stroke="#ffffff" stroke-width="1.5" opacity="0.85"/>
          <text x="0" y="4" font-size="10" text-anchor="middle">⚓</text>
          <text x="0" y="22" font-size="8" font-weight="700" fill="var(--md-sys-color-primary)" text-anchor="middle">Swell ${m.swellWaveHeight}m</text>
        </g>
      `;
      marineGrp.style.display = this.layers.rivers ? 'block' : 'none';
    }

    // 4. Update Vapi GIDC Air Quality & Toxic Gas Telemetry Layer
    const airGrp = document.getElementById('layer-grp-airQuality');
    if (airGrp && state.airQuality && state.airQuality.vapi) {
      const v = state.airQuality.vapi;
      const vapiGidcPt = this.project(20.3712, 72.9048);
      const isUnhealthy = v.aqi > 100;
      const aqiColor = isUnhealthy ? '#f57c00' : '#2e7d32';

      airGrp.innerHTML = `
        <g transform="translate(${vapiGidcPt.x + 18}, ${vapiGidcPt.y - 14})" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('Vapi GIDC Air Quality', 'CPCB AIR TELEMETRY', 'AQI: ${v.aqi} | SO₂: ${v.so2} µg/m³ | NO₂: ${v.no2} µg/m³ | CO: ${v.co} µg/m³', '<button class=\\'m3-btn-small error\\' onclick=\\'window.vdmsMap.triggerPlumeSimulation(\\'United Phosphorus Ltd (UPL Phase 1)\\')\\'>Run Plume Sim</button>', event.clientX, event.clientY)">
          <rect x="0" y="0" width="70" height="20" rx="10" fill="var(--md-sys-color-surface-container-high)" stroke="${aqiColor}" stroke-width="1.5"/>
          <text x="6" y="14" font-size="10">🏭</text>
          <text x="22" y="14" font-size="8" font-weight="800" fill="var(--md-sys-color-on-surface)">AQI ${v.aqi}</text>
          <text x="50" y="14" font-size="7" font-weight="700" fill="${aqiColor}">SO₂ ${v.so2}</text>
        </g>
      `;
      airGrp.style.display = this.layers.chemical ? 'block' : 'none';
    }

    // 5. Update Plume if active
    if (this.activePlume.active) {
      this.renderPlumeLayer();
    }
  }

  showPopup(title, category, subtitle, actionsHtml, x, y) {
    const popup = document.getElementById('vector-map-popup');
    if (!popup) return;

    popup.innerHTML = `
      <div style="background:var(--md-sys-color-surface-container-highest);padding:12px 14px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.5);border:1px solid var(--md-sys-color-outline-variant);min-width:220px;max-width:280px;font-family:sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:0.65rem;font-weight:800;text-transform:uppercase;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);padding:2px 6px;border-radius:4px;">${category}</span>
          <span style="cursor:pointer;font-weight:bold;font-size:14px;color:var(--md-sys-color-outline)" onclick="document.getElementById('vector-map-popup').style.display='none'">✕</span>
        </div>
        <h4 style="margin:4px 0;font-size:0.95rem;color:var(--md-sys-color-on-surface)">${title}</h4>
        <p style="margin:2px 0 8px;font-size:0.75rem;color:var(--md-sys-color-outline)">${subtitle}</p>
        <div style="display:flex;gap:6px;">${actionsHtml}</div>
      </div>
    `;

    popup.style.left = `${Math.min(window.innerWidth - 300, Math.max(20, x + 15))}px`;
    popup.style.top = `${Math.min(window.innerHeight - 200, Math.max(80, y - 40))}px`;
    popup.style.display = 'block';
  }

  bindEvents() {
    const svg = document.getElementById('vector-map-svg');
    if (!svg) return;

    svg.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.startX = e.clientX - this.panX;
      this.startY = e.clientY - this.panY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.startX;
      this.panY = e.clientY - this.startY;
      this.applyTransform();
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    svg.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.deltaY < 0) {
        this.zoomIn();
      } else {
        this.zoomOut();
      }
    }, { passive: false });

    // Multi-touch pinch-to-zoom and pan support for mobile devices
    let touchStartX = 0;
    let touchStartY = 0;
    let initialPinchDistance = 0;
    let initialZoom = 1;

    svg.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        touchStartX = e.touches[0].clientX - this.panX;
        touchStartY = e.touches[0].clientY - this.panY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        initialPinchDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialZoom = this.zoom;
      }
    }, { passive: true });

    svg.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1 && this.isDragging) {
        this.panX = e.touches[0].clientX - touchStartX;
        this.panY = e.touches[0].clientY - touchStartY;
        this.applyTransform();
      } else if (e.touches.length === 2 && initialPinchDistance > 0) {
        const currentDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = currentDistance / initialPinchDistance;
        this.zoom = Math.min(8, Math.max(1, initialZoom * factor));
        this.applyTransform();
      }
    }, { passive: true });

    svg.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) {
        this.isDragging = false;
        initialPinchDistance = 0;
      }
    });
  }

  updateLabels() {
    const titleElem = document.getElementById('map-heading-text');
    if (titleElem && window.i18n) {
      titleElem.textContent = window.i18n.t('map_title');
    }
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const data = window.vdmsDataStore;

    // Projected Key River Coordinates
    const damangangaPts = [
      this.project(20.2520, 73.1550), // Madhuban Dam
      this.project(20.2950, 73.0850),
      this.project(20.3450, 72.9850),
      this.project(20.3750, 72.9080), // Vapi Weir
      this.project(20.3850, 72.8550),
      this.project(20.4150, 72.8250)  // Daman Sea
    ];

    const aurangaPts = [
      this.project(20.5480, 73.1850), // Dharampur
      this.project(20.5480, 73.1120), // Bhairvi
      this.project(20.5850, 72.9950),
      this.project(20.6030, 72.9290), // Chhipwad Valsad
      this.project(20.6250, 72.8850)  // Sea
    ];

    const parPts = [
      this.project(20.3850, 73.2250), // Kaprada
      this.project(20.4090, 73.1340), // Nanapondha
      this.project(20.4850, 73.0250),
      this.project(20.5180, 72.9490), // Pardi
      this.project(20.5350, 72.8750)  // Sea
    ];

    const kolakPts = [
      this.project(20.4650, 73.0550),
      this.project(20.4420, 72.8940), // Morai
      this.project(20.4850, 72.8550)  // Udvada Sea
    ];

    const formatPolyline = (pts) => pts.map(p => `${p.x},${p.y}`).join(' ');

    let html = `
      <div style="position:relative;width:100%;height:100%;background:var(--md-sys-color-surface-container-lowest);overflow:hidden;border-radius:var(--md-shape-lg);">
        
        <!-- Interactive Vector Map Canvas -->
        <svg id="vector-map-svg" viewBox="0 0 ${this.viewBox.width} ${this.viewBox.height}" style="width:100%;height:100%;cursor:grab;" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0288d1" />
              <stop offset="100%" stop-color="#00bcd4" />
            </linearGradient>
            <radialGradient id="inundationGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(33, 150, 243, 0.45)" />
              <stop offset="100%" stop-color="rgba(33, 150, 243, 0.05)" />
            </radialGradient>
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <g id="vector-map-viewport">
            <!-- Arabian Sea Background (West) -->
            <path d="M 0,0 L 180,0 Q 210,350 160,750 L 0,750 Z" fill="rgba(3, 169, 244, 0.15)" stroke="rgba(3, 169, 244, 0.3)" stroke-width="2"/>
            <text x="70" y="380" fill="rgba(3, 169, 244, 0.4)" font-size="14" font-weight="700" transform="rotate(-90 70,380)">ARABIAN SEA (63 KM COASTLINE)</text>

            <!-- District Geographic Outline -->
            <path d="M 180,20 Q 550,10 880,120 L 860,680 Q 520,740 160,730 Z" fill="var(--md-sys-color-surface-container-low)" stroke="var(--md-sys-color-outline-variant)" stroke-width="2" stroke-dasharray="6 3"/>

            <!-- 6 Taluka Regions -->
            <g id="layer-grp-talukas">
              <!-- Valsad Taluka -->
              <text x="320" y="160" font-size="14" font-weight="800" fill="var(--md-sys-color-primary)" opacity="0.7">VALSAD (વલસાડ)</text>
              <!-- Pardi Taluka -->
              <text x="360" y="320" font-size="14" font-weight="800" fill="var(--md-sys-color-primary)" opacity="0.7">PARDI (પારડી)</text>
              <!-- Vapi Taluka -->
              <text x="330" y="470" font-size="14" font-weight="800" fill="var(--md-sys-color-primary)" opacity="0.7">VAPI (વાપી)</text>
              <!-- Umbergaon Taluka -->
              <text x="280" y="620" font-size="14" font-weight="800" fill="var(--md-sys-color-primary)" opacity="0.7">UMBERGAON (ઉમરગામ)</text>
              <!-- Dharampur Taluka -->
              <text x="640" y="240" font-size="14" font-weight="800" fill="var(--md-sys-color-tertiary)" opacity="0.7">DHARAMPUR (ધરમપુર)</text>
              <!-- Kaprada Taluka -->
              <text x="660" y="520" font-size="14" font-weight="800" fill="var(--md-sys-color-tertiary)" opacity="0.7">KAPRADA (કપરાડા)</text>
            </g>

            <!-- Layer: River Basins & Dam -->
            <g id="layer-grp-rivers">
              <!-- Damanganga -->
              <polyline points="${formatPolyline(damangangaPts)}" fill="none" stroke="url(#riverGrad)" stroke-width="6" stroke-linecap="round"/>
              <text x="${damangangaPts[2].x}" y="${damangangaPts[2].y - 8}" font-size="10" font-weight="700" fill="#0288d1">Damanganga River (દમણગંગા)</text>

              <!-- Auranga -->
              <polyline points="${formatPolyline(aurangaPts)}" fill="none" stroke="url(#riverGrad)" stroke-width="5" stroke-linecap="round"/>
              <text x="${aurangaPts[2].x}" y="${aurangaPts[2].y - 8}" font-size="10" font-weight="700" fill="#0288d1">Auranga River (ઔરંગા)</text>

              <!-- Par -->
              <polyline points="${formatPolyline(parPts)}" fill="none" stroke="url(#riverGrad)" stroke-width="4.5" stroke-linecap="round"/>
              <text x="${parPts[2].x}" y="${parPts[2].y - 8}" font-size="10" font-weight="700" fill="#0288d1">Par River (પાર)</text>

              <!-- Kolak -->
              <polyline points="${formatPolyline(kolakPts)}" fill="none" stroke="url(#riverGrad)" stroke-width="4" stroke-linecap="round"/>
              <text x="${kolakPts[1].x}" y="${kolakPts[1].y - 8}" font-size="10" font-weight="700" fill="#0288d1">Kolak River (કોલક)</text>

              <!-- Madhuban Dam Reservoir -->
              <polygon points="${damangangaPts[0].x - 30},${damangangaPts[0].y - 20} ${damangangaPts[0].x + 40},${damangangaPts[0].y - 15} ${damangangaPts[0].x + 20},${damangangaPts[0].y + 30} ${damangangaPts[0].x - 20},${damangangaPts[0].y + 20}" fill="#0288d1" opacity="0.85" filter="url(#glowEffect)"/>
              <circle cx="${damangangaPts[0].x}" cy="${damangangaPts[0].y}" r="10" fill="#d32f2f" stroke="#ffffff" stroke-width="2" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('Madhuban Dam (મધુબન ડેમ)', 'CRITICAL INFRASTRUCTURE', 'Live Outflow: 1,12,500 Cfs | FRL: 79.86m (Live Storage: 478M m³)', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.switchTab(\\'command\\')\\'>Telemetry</button>', event.clientX, event.clientY)"/>
              <text x="${damangangaPts[0].x + 16}" y="${damangangaPts[0].y + 4}" font-size="11" font-weight="800" fill="#d32f2f">MADHUBAN DAM (મધુબન ડેમ)</text>
            </g>

            <!-- Layer: Inundation Footprints -->
            <g id="layer-grp-inundationZone">
              <!-- Auranga Chhipwad Inundation Zone -->
              <ellipse cx="${aurangaPts[3].x}" cy="${aurangaPts[3].y}" rx="45" ry="30" fill="url(#inundationGrad)"/>
              <!-- Damanganga Vapi/Chala Inundation Zone -->
              <ellipse cx="${damangangaPts[3].x}" cy="${damangangaPts[3].y}" rx="55" ry="35" fill="url(#inundationGrad)"/>
            </g>

            <!-- Layer: Chemical Plume Dispersion Simulator -->
            <g id="layer-grp-chemicalPlume"></g>

            <!-- Layer: Live Real-Time Weather Badges -->
            <g id="layer-grp-weather"></g>

            <!-- Layer: Live Wind Vector Compass -->
            <g id="layer-grp-wind"></g>

            <!-- Layer: Live Marine Coastal Wave Buoys -->
            <g id="layer-grp-marine"></g>

            <!-- Layer: Live Vapi Air Quality Sensor Badges -->
            <g id="layer-grp-airQuality"></g>

            <!-- Layer: Flood Hotspots (Villages) -->
            <g id="layer-grp-hotspots">
    `;

    data.villages.forEach(v => {
      const p = this.project(v.lat, v.lng);
      const isHighDepth = v.depth >= 8.0;
      const color = isHighDepth ? '#d32f2f' : '#f57c00';

      html += `
        <circle cx="${p.x}" cy="${p.y}" r="6" fill="${color}" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${v.name}', 'VULNERABLE VILLAGE', 'Taluka: ${v.taluka} | Pop: ${v.pop.toLocaleString()} | Flood: ${v.depth} ft', '<a href=\\'tel:${v.contact}\\' class=\\'m3-btn-small primary\\'>Call Sarpanch</a>', event.clientX, event.clientY)"/>
        <text x="${p.x + 8}" y="${p.y + 3}" font-size="8" font-weight="600" fill="var(--md-sys-color-on-surface)">${v.name.split(' ')[0]}</text>
      `;
    });

    html += `
            </g>

            <!-- Layer: Critical Bridges & Causeways -->
            <g id="layer-grp-bridges">
    `;

    data.bridges.forEach(b => {
      const p = this.project(b.lat, b.lng);
      const isClosed = b.status === 'CLOSED';
      const color = isClosed ? '#d32f2f' : '#388e3c';

      html += `
        <rect x="${p.x - 6}" y="${p.y - 6}" width="12" height="12" rx="2" fill="${color}" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${b.name}', 'BRIDGE / CAUSEWAY', 'River: ${b.river} | Water: ${b.level}m vs Deck: ${b.deck}m (${b.status})', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.switchTab(\\'bridges\\')\\'>Diversion Plan</button>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>

            <!-- Layer: Safe Shelters -->
            <g id="layer-grp-shelters">
    `;

    data.shelters.forEach(s => {
      const p = this.project(s.lat, s.lng);
      html += `
        <polygon points="${p.x},${p.y - 7} ${p.x + 6},${p.y + 4} ${p.x - 6},${p.y + 4}" fill="#00897b" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${s.name}', 'SAFE SHELTER', 'Capacity: ${s.cap} | Occupancy: ${s.occ} | Meals: ${s.meals}', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.openShelterQRCheckin(\\'${s.id}\\')\\'>QR Check-In</button>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>

            <!-- Layer: Hospitals -->
            <g id="layer-grp-hospitals">
    `;

    data.hospitals.forEach(h => {
      const p = this.project(h.lat, h.lng);
      html += `
        <rect x="${p.x - 5}" y="${p.y - 5}" width="10" height="10" rx="5" fill="#e53935" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${h.name}', 'EMERGENCY HOSPITAL', 'Beds: ${h.beds} | ICU: ${h.icu} | ASV Antivenom: ${h.asv}', '<a href=\\'tel:${h.contact}\\' class=\\'m3-btn-small primary\\'>Call Desk</a>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>

            <!-- Layer: MAH Chemical Units -->
            <g id="layer-grp-chemical">
    `;

    data.chemicalUnits.forEach(c => {
      const p = this.project(c.lat, c.lng);
      html += `
        <polygon points="${p.x},${p.y - 7} ${p.x + 7},${p.y} ${p.x},${p.y + 7} ${p.x - 7},${p.y}" fill="#ff8f00" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${c.name}', 'MAH CHEMICAL FACILITY', 'Chemical: ${c.chem} | Threat Radius: ${c.radius}', '<button class=\\'m3-btn-small error\\' onclick=\\'window.vdmsMap.triggerPlumeSimulation(\\'${c.name}\\')\\'>Simulate Plume</button>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>

            <!-- Layer: IoT Gauges -->
            <g id="layer-grp-gauges">
    `;

    data.gauges.forEach(g => {
      const p = this.project(g.lat, g.lng);
      html += `
        <circle cx="${p.x}" cy="${p.y}" r="8" fill="#7b1fa2" stroke="#ffffff" stroke-width="2" filter="url(#glowEffect)" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${g.name}', 'IoT RADAR GAUGE', 'Live Level: ${g.currentLevel}m | Warning: ${g.warningLevel}m | Rate: ${g.rateOfRise}', '<button class=\\'m3-btn-small primary\\' onclick=\\'window.vdmsApp.switchTab(\\'command\\')\\'>Live Gauge</button>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>

            <!-- Layer: Aapda Mitra Volunteers -->
            <g id="layer-grp-volunteers">
    `;

    data.volunteers.slice(0, 8).forEach(v => {
      const talukaMap = { 'Valsad': [20.60, 72.93], 'Pardi': [20.51, 72.95], 'Vapi': [20.37, 72.91], 'Umbergaon': [20.21, 72.76], 'Dharampur': [20.54, 73.17], 'Kaprada': [20.34, 73.21] };
      const coord = talukaMap[v.taluka] || [20.60, 72.93];
      const offsetLat = coord[0] + (Math.random() * 0.04 - 0.02);
      const offsetLng = coord[1] + (Math.random() * 0.04 - 0.02);
      const p = this.project(offsetLat, offsetLng);

      html += `
        <circle cx="${p.x}" cy="${p.y}" r="4" fill="#00acc1" stroke="#ffffff" stroke-width="1" style="cursor:pointer;" onclick="window.vdmsMap.showPopup('${v.name}', 'AAPDA MITRA VOLUNTEER', 'Skill: ${v.skill} | Blood: ${v.blood}', '<a href=\\'tel:${v.phone}\\' class=\\'m3-btn-small primary\\'>Call Volunteer</a>', event.clientX, event.clientY)"/>
      `;
    });

    html += `
            </g>
          </g>
        </svg>

        <!-- Dynamic Floating Popup Dialog -->
        <div id="vector-map-popup" style="display:none;position:fixed;z-index:9999;"></div>

        <!-- Zero-Latency Vector Map Controls -->
        <div style="position:absolute;top:16px;right:16px;display:flex;flex-direction:column;gap:6px;z-index:100;">
          <button class="m3-icon-btn" onclick="window.vdmsMap.zoomIn()" title="Zoom In" style="background:var(--md-sys-color-surface-container-high);box-shadow:0 2px 8px rgba(0,0,0,0.3);">➕</button>
          <button class="m3-icon-btn" onclick="window.vdmsMap.zoomOut()" title="Zoom Out" style="background:var(--md-sys-color-surface-container-high);box-shadow:0 2px 8px rgba(0,0,0,0.3);">➖</button>
          <button class="m3-icon-btn" onclick="window.vdmsMap.resetView()" title="Reset District View" style="background:var(--md-sys-color-surface-container-high);box-shadow:0 2px 8px rgba(0,0,0,0.3);">🎯</button>
          <button class="m3-icon-btn" onclick="window.vdmsMap.toggleFullscreen()" title="Toggle Fullscreen" style="background:var(--md-sys-color-surface-container-high);box-shadow:0 2px 8px rgba(0,0,0,0.3);">⛶</button>
        </div>

        <!-- Compass & Scale Legend -->
        <div style="position:absolute;bottom:16px;left:16px;background:var(--md-sys-color-surface-container-highest);padding:6px 12px;border-radius:var(--md-shape-full);font-size:0.75rem;font-weight:700;display:flex;align-items:center;gap:8px;border:1px solid var(--md-sys-color-outline-variant);">
          <span>🧭 North</span>
          <span>•</span>
          <span>Scale: 1:50,000 (Valsad District 3,034 km²)</span>
          <span>•</span>
          <span style="color:var(--md-sys-color-success)">⚡ 60FPS Hardware Vector</span>
        </div>
      </div>
    `;

    container.innerHTML = html;
    this.renderPlumeLayer();

    if (window.telemetryEngine) {
      this.updateLiveTelemetryLayers(window.telemetryEngine.state);
    }
  }
}

window.ValsadVectorMap = ValsadVectorMap;
window.ValsadMapVisualizer = ValsadVectorMap;
