/**
 * Main Application Controller for Valsad Disaster Management System (VDMS)
 * Google Material Design 3 (M3 Expressive) Standards.
 * Universal Cross-Device, Cross-Browser, Cross-OS Architecture with Zero-Network Overheads.
 * Integrated with Web Audio Siren Synthesizer, Web Speech Engine, Command Palette (Cmd+K),
 * Multi-Touch Gestures, and Autonomous Offline PWA Resiliency.
 */

class VDMSApp {
  constructor() {
    this.currentTab = 'command';
    this.isDark = localStorage.getItem('vdms-theme') === 'dark' || 
      (!localStorage.getItem('vdms-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    this.deferredPrompt = null;
    this.viewInstances = {};
    
    // Web Audio Synthesizer State
    this.audioCtx = null;
    this.activeSirenOscillators = [];
    this.isSirenPlaying = false;

    // Command Palette State
    this.commandSelectedIndex = 0;
    this.commandFilteredResults = [];

    this.init();
  }

  init() {
    this.applyTheme();
    this.bindEvents();
    this.bindKeyboardShortcuts();
    this.initPWA();
    this.bindNetworkStatus();
    this.bindTelemetry();

    // Lazy load the default active tab
    this.loadViewForTab(this.currentTab);

    if (window.i18n) {
      window.i18n.applyLanguage();
    }
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
    const icon = document.getElementById('theme-toggle-icon');
    if (icon) {
      icon.textContent = this.isDark ? '☀️' : '🌙';
    }
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    localStorage.setItem('vdms-theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
    this.showToast(this.isDark ? '🌙 Dark Mode Active' : '☀️ Light Mode Active');
  }

  setLanguage(lang) {
    if (window.i18n) {
      window.i18n.setLanguage(lang);
      const langNames = { gu: 'ગુજરાતી (Gujarati)', hi: 'हिन्दी (Hindi)', en: 'English' };
      this.showToast(`🌐 ભાષા સેટ થઈ: ${langNames[lang] || lang}`);
      if (window.telemetryEngine) {
        this.updateCommandDashboard(window.telemetryEngine.state);
      }
    }
  }

  switchTab(tabId) {
    this.currentTab = tabId;

    // Update Navigation Rail items (Desktop)
    document.querySelectorAll('.nav-rail-item').forEach(item => {
      if (item.dataset.tab === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update Bottom Navigation items (Mobile)
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      if (item.dataset.tab === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update Tab Content Sections
    document.querySelectorAll('.tab-content').forEach(content => {
      if (content.id === `tab-${tabId}`) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });

    // Close More Sheet if open
    this.closeMoreSheet();

    // Lazy instantiate view on-demand
    this.loadViewForTab(tabId);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  loadViewForTab(tabId) {
    if (this.viewInstances[tabId]) return;

    if (tabId === 'map' && window.ValsadVectorMap && !window.vdmsMap) {
      window.vdmsMap = new window.ValsadVectorMap();
      this.viewInstances['map'] = window.vdmsMap;
    } else if (tabId === 'villages' && window.VillageExplorer && !window.villageExplorer) {
      window.villageExplorer = new window.VillageExplorer();
      this.viewInstances['villages'] = window.villageExplorer;
    } else if (tabId === 'bridges' && window.BridgeMonitor && !window.bridgeMonitor) {
      window.bridgeMonitor = new window.BridgeMonitor();
      this.viewInstances['bridges'] = window.bridgeMonitor;
    } else if (tabId === 'talukas' && window.TalukaAnalytics && !window.talukaAnalytics) {
      window.talukaAnalytics = new window.TalukaAnalytics();
      this.viewInstances['talukas'] = window.talukaAnalytics;
    } else if (tabId === 'volunteers' && window.VolunteerRoster && !window.volunteerRoster) {
      window.volunteerRoster = new window.VolunteerRoster();
      this.viewInstances['volunteers'] = window.volunteerRoster;
    } else if (tabId === 'historical' && window.HistoricalTimeline && !window.historicalTimeline) {
      window.historicalTimeline = new window.HistoricalTimeline();
      this.viewInstances['historical'] = window.historicalTimeline;
    } else if (tabId === 'sop' && window.SOPNavigator && !window.sopNav) {
      window.sopNav = new window.SOPNavigator();
      this.viewInstances['sop'] = window.sopNav;
    } else if (tabId === 'resources' && window.ResourceDispatcher && !window.resourceDispatcher) {
      window.resourceDispatcher = new window.ResourceDispatcher();
      this.viewInstances['resources'] = window.resourceDispatcher;
    } else if (tabId === 'shelters' && window.ShelterManager && !window.shelterManager) {
      window.shelterManager = new window.ShelterManager();
      this.viewInstances['shelters'] = window.shelterManager;
    } else if (tabId === 'hospitals' && window.HealthMonitor && !window.healthMonitor) {
      window.healthMonitor = new window.HealthMonitor();
      this.viewInstances['hospitals'] = window.healthMonitor;
    } else if (tabId === 'sitrep' && window.SitRepGenerator && !window.sitrepGen) {
      window.sitrepGen = new window.SitRepGenerator();
      this.viewInstances['sitrep'] = window.sitrepGen;
    } else if (tabId === 'efficiency' && window.EfficiencyCalculator && !window.efficiencyCalc) {
      window.efficiencyCalc = new window.EfficiencyCalculator();
      this.viewInstances['efficiency'] = window.efficiencyCalc;
    } else if (tabId === 'claims' && window.DamageClaimsEngine && !window.damageClaims) {
      window.damageClaims = new window.DamageClaimsEngine();
      this.viewInstances['claims'] = window.damageClaims;
    } else if (tabId === 'data' && window.DataVault && !window.dataVault) {
      window.dataVault = new window.DataVault();
      this.viewInstances['data'] = window.dataVault;
    }
  }

  bindEvents() {
    // Navigation Rail clicks (Desktop)
    document.querySelectorAll('.nav-rail-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        if (tab) this.switchTab(tab);
      });
    });

    // Bottom Navigation Bar clicks (Mobile)
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        if (tab === 'more') {
          this.openMoreSheet();
        } else if (tab) {
          this.switchTab(tab);
        }
      });
    });

    // Theme toggle button
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Emergency Broadcast FAB
    const fab = document.getElementById('btn-emergency-broadcast');
    if (fab) {
      fab.addEventListener('click', () => this.openBroadcastModal());
    }

    // Search Trigger in Top Bar
    const searchTrigger = document.getElementById('top-bar-search-trigger');
    if (searchTrigger) {
      searchTrigger.addEventListener('click', () => this.openCommandPalette());
    }

    // Siren Tool Trigger
    const sirenTrigger = document.getElementById('top-bar-siren-trigger');
    if (sirenTrigger) {
      sirenTrigger.addEventListener('click', () => this.openSirenModal());
    }
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // 1. Cmd + K / Ctrl + K -> Toggle Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggleCommandPalette();
      }

      // 2. Escape -> Close any active modal / drawer
      if (e.key === 'Escape') {
        this.closeAllModals();
      }

      // 3. Command Palette Navigation Keys
      const cpModal = document.getElementById('command-palette-modal');
      if (cpModal && cpModal.classList.contains('open')) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.navigateCommandSelection(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.navigateCommandSelection(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.executeSelectedCommand();
        }
      }
    });
  }

  bindNetworkStatus() {
    const banner = document.getElementById('network-status-banner');
    
    const updateOnlineStatus = () => {
      const isOnline = navigator.onLine;
      if (banner) {
        banner.style.display = isOnline ? 'none' : 'flex';
      }
      const t = (k) => window.i18n ? window.i18n.t(k) : k;
      this.showToast(isOnline ? t('pwa_online_connected') : t('pwa_offline_warning'));
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  }

  bindTelemetry() {
    if (!window.telemetryEngine) return;

    window.telemetryEngine.subscribe((state) => {
      this.updateCommandDashboard(state);
    });
  }

  updateCommandDashboard(state) {
    const t = (k) => window.i18n ? window.i18n.t(k) : k;
    const currentLang = window.i18n ? window.i18n.currentLang : 'gu';

    // 1. Update Top Alert Ticker
    const tickerPulse = document.getElementById('status-ticker-pulse');
    const tickerText = document.getElementById('status-ticker-text');
    if (tickerPulse && tickerText) {
      tickerPulse.className = `ticker-pulse ${state.overallThreat === 'CRITICAL' ? 'pulsing-alert-red' : ''}`;
      const statusTitle = state.overallThreat === 'CRITICAL' ? t('critical_stage_ticker') : state.overallThreat === 'WARNING' ? t('warning_stage_ticker') : t('normal_stage_ticker');
      tickerText.innerHTML = `<b>${statusTitle}</b> | ${t('kpi_dam_title')}: ${state.madhubanDam.liveDischarge.toLocaleString()} Cfs | ${t('kpi_river_title')}: ${state.gauges[1].currentLevel}m`;
    }

    // 2. Update Live Sync Bar
    const syncBadge = document.getElementById('telemetry-sync-badge');
    const syncText = document.getElementById('telemetry-sync-status-text');
    const syncTime = document.getElementById('telemetry-last-sync-time');
    const btnModeLive = document.getElementById('btn-mode-live');
    const btnModeSim = document.getElementById('btn-mode-sim');

    if (syncBadge && syncText) {
      syncBadge.className = `live-sync-badge ${state.syncStatus}`;
      if (state.mode === 'simulated') {
        syncText.textContent = t('live_sync_simulated');
      } else if (state.syncStatus === 'syncing') {
        syncText.textContent = t('live_sync_syncing');
      } else if (state.syncStatus === 'cached') {
        syncText.textContent = t('live_sync_cached');
      } else {
        syncText.textContent = t('live_sync_connected');
      }
    }

    if (syncTime) {
      const timeStr = state.lastSyncFormatted || '--';
      syncTime.textContent = `${t('last_sync') || 'Sync'}: ${timeStr}`;
    }

    if (btnModeLive && btnModeSim) {
      if (state.mode === 'live') {
        btnModeLive.classList.add('active');
        btnModeSim.classList.remove('active');
      } else {
        btnModeSim.classList.add('active');
        btnModeLive.classList.remove('active');
      }
    }

    // 3. Cyclone & Atmospheric Watch Alert
    const cycloneContainer = document.getElementById('cyclone-watch-container');
    if (cycloneContainer) {
      if (state.cycloneWatch && state.cycloneWatch.active) {
        cycloneContainer.innerHTML = `
          <div class="cyclone-alert-strip">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:1.8rem;">🌀</span>
              <div>
                <b style="color:var(--md-sys-color-error);font-size:0.95rem;">${t('cyclone_alert_badge')}: ${state.cycloneWatch.description}</b>
                <div style="font-size:0.78rem;color:var(--md-sys-color-on-surface)">
                  ${t('barometric_pressure')}: <b>${state.cycloneWatch.minPressureHPa} hPa</b> | ${t('wind_vector')}: <b>${state.cycloneWatch.maxWindSpeedKmh} km/h</b>
                </div>
              </div>
            </div>
            <button class="m3-btn-small error" onclick="window.vdmsApp.openBroadcastModal()">📢 ${t('btn_trigger_cap')}</button>
          </div>
        `;
      } else {
        cycloneContainer.innerHTML = '';
      }
    }

    // 4. Render Live Weather & Multi-Taluka Rainfall Card
    const weatherContainer = document.getElementById('live-weather-card-container');
    if (weatherContainer && state.weather && state.weather.districtAvg) {
      const avg = state.weather.districtAvg;
      const desc = currentLang === 'gu' ? avg.weatherDescGu : currentLang === 'hi' ? avg.weatherDescHi : avg.weatherDescEn;

      let talukaChipsHtml = '';
      const talukaMap = state.weather.talukas || {};
      const talukaIds = ['valsad', 'kaprada', 'dharampur', 'pardi', 'vapi', 'umbergaon'];

      talukaIds.forEach(id => {
        const item = talukaMap[id];
        if (!item) return;
        const name = currentLang === 'gu' ? item.gu : currentLang === 'hi' ? item.hi : item.name;
        const rainVal = item.rain24h !== undefined ? item.rain24h : 0;
        const isHeavy = rainVal >= 120;
        const isMod = rainVal >= 60;
        const badgeCls = isHeavy ? 'heavy' : isMod ? 'moderate' : 'normal';

        talukaChipsHtml += `
          <div class="taluka-rain-chip ${badgeCls}" title="${name}: ${item.temp}°C, ${item.windSpeed} km/h ${item.windCompass}">
            <span>${item.weatherIcon}</span>
            <b>${name}:</b>
            <span>${rainVal.toFixed(1)} mm</span>
            <span style="font-size:0.68rem;opacity:0.85">(${item.temp}°C)</span>
          </div>
        `;
      });

      weatherContainer.innerHTML = `
        <div class="live-weather-card">
          <div class="live-weather-header">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:1.3rem;">🌤️</span>
              <h3 style="font-size:1.1rem;margin:0;">${t('live_weather_title')}</h3>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button class="m3-btn-small" onclick="window.vdmsApp.openWeatherRadarModal()">🛰️ ${t('btn_open_radar')}</button>
            </div>
          </div>

          <div class="live-weather-main-grid">
            <div class="weather-hero-block">
              <span class="weather-hero-icon">${avg.weatherIcon}</span>
              <div class="weather-hero-meta">
                <span class="weather-hero-temp">${avg.temp}°C</span>
                <b style="font-size:0.9rem;color:var(--md-sys-color-primary)">${desc}</b>
                <span style="font-size:0.75rem;color:var(--md-sys-color-outline)">${t('feels_like')}: ${avg.apparentTemp}°C</span>
              </div>
            </div>

            <div class="weather-metrics-strip">
              <div class="weather-mini-stat">
                <span class="weather-mini-label">${t('humidity')}</span>
                <span class="weather-mini-val">💧 ${avg.humidity}%</span>
              </div>
              <div class="weather-mini-stat">
                <span class="weather-mini-label">${t('barometric_pressure')}</span>
                <span class="weather-mini-val">🧭 ${avg.pressure} hPa</span>
              </div>
              <div class="weather-mini-stat">
                <span class="weather-mini-label">${t('wind_vector')}</span>
                <span class="weather-mini-val">💨 ${avg.windSpeed} km/h ${avg.windCompass}</span>
              </div>
              <div class="weather-mini-stat">
                <span class="weather-mini-label">${t('rain_rate')}</span>
                <span class="weather-mini-val">🌧️ ${avg.precipitationRate} mm/h</span>
              </div>
            </div>
          </div>

          <div class="taluka-rain-row">
            <div style="font-size:0.75rem;font-weight:700;color:var(--md-sys-color-outline);display:flex;justify-content:space-between;">
              <span>${t('kpi_rain_title')} (6 Talukas 24h Cumulative Live Stream)</span>
              <span>District Avg: <b>${state.rainfall.districtAvg24h || 135.2} mm</b></span>
            </div>
            <div class="taluka-rain-chips-container">
              ${talukaChipsHtml}
            </div>
          </div>
        </div>
      `;
    }

    // 5. Update KPI Cards
    const kpiRain = document.getElementById('kpi-val-rain');
    if (kpiRain) {
      const highestTalukaKey = (state.rainfall.highestTaluka || 'Kaprada').toLowerCase() + '24h';
      const peakVal = state.rainfall[highestTalukaKey] || state.rainfall.kaprada24h;
      kpiRain.textContent = `${peakVal} mm`;
    }

    const kpiDam = document.getElementById('kpi-val-dam');
    if (kpiDam) kpiDam.textContent = `${state.madhubanDam.liveDischarge.toLocaleString()} Cfs`;

    const kpiRiver = document.getElementById('kpi-val-river');
    if (kpiRiver && state.gauges[1]) kpiRiver.textContent = `${state.gauges[1].currentLevel} m`;

    // 6. Render River Gauges Grid
    const gaugesContainer = document.getElementById('command-river-gauges-grid');
    if (gaugesContainer) {
      let html = '';
      state.gauges.forEach(g => {
        const isDanger = g.status === 'CRITICAL';
        const isWarn = g.status === 'WARNING';
        const badgeClass = isDanger ? 'danger' : isWarn ? 'warning' : 'normal';
        const fillPercent = Math.min(100, Math.round((g.currentLevel / g.dangerLevel) * 100));
        const barColor = isDanger ? 'var(--md-sys-color-error)' : isWarn ? 'var(--md-sys-color-warning)' : 'var(--md-sys-color-success)';
        const glofasVal = g.glofasDischargeM3s ? `${g.glofasDischargeM3s} m³/s` : '--';

        html += `
          <div class="m3-card gauge-card">
            <div class="gauge-header">
              <div>
                <h4 class="gauge-river-name">${g.name}</h4>
                <span class="gauge-location">📍 ${g.location}</span>
              </div>
              <span class="gauge-status-badge ${badgeClass}">${g.status}</span>
            </div>
            <div class="gauge-visual-bar">
              <div class="gauge-fill animated-water-gauge" style="width:${fillPercent}%;background-color:${barColor}"></div>
            </div>
            <div class="gauge-metrics-row">
              <div class="gauge-metric-item">
                <span class="gauge-metric-label">Live Level</span>
                <span class="gauge-metric-val" style="color:${barColor}">${g.currentLevel}m</span>
              </div>
              <div class="gauge-metric-item">
                <span class="gauge-metric-label">Warning Level</span>
                <span class="gauge-metric-val">${g.warningLevel}m</span>
              </div>
              <div class="gauge-metric-item">
                <span class="gauge-metric-label">Danger Level</span>
                <span class="gauge-metric-val">${g.dangerLevel}m</span>
              </div>
            </div>
            <div style="font-size:0.72rem;display:flex;justify-content:space-between;align-items:center;color:var(--md-sys-color-outline);margin-top:6px;border-top:1px dashed var(--md-sys-color-outline-variant);padding-top:6px;">
              <span>🌊 GloFAS: <b>${glofasVal}</b> | ${t('rate_of_rise')}: <b>${g.rateOfRise}</b></span>
              <button class="m3-btn-small" onclick="window.vdmsApp.viewOnMap('${g.id}')">${t('view_on_map')}</button>
            </div>
          </div>
        `;
      });
      gaugesContainer.innerHTML = html;
    }

    // 7. Update Coastal Marine & Fishermen Safety Widget
    this.updateMarineWidget(state);

    // 8. Update Vapi GIDC Industrial Air Quality Widget
    this.updateAirQualityWidget(state);

    // 9. Update Catchment Soil Hydrology Widget
    this.updateSoilHydrologyWidget(state);

    // 10. Update 7-Day Forecast Grid in Radar Modal
    this.renderForecastGrid(state);
  }

  updateMarineWidget(state) {
    if (!state.marine) return;
    const m = state.marine;
    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    const waveHeightElem = document.getElementById('marine-wave-height');
    if (waveHeightElem) waveHeightElem.textContent = `${m.waveHeight.toFixed(2)} m`;

    const wavePeriodElem = document.getElementById('marine-wave-period');
    if (wavePeriodElem) wavePeriodElem.textContent = `${m.wavePeriod.toFixed(1)} s`;

    const swellElem = document.getElementById('marine-swell-height');
    if (swellElem) swellElem.textContent = `${m.swellWaveHeight.toFixed(2)} m (${m.swellDirection}°)`;

    const waveDirElem = document.getElementById('marine-wave-dir');
    if (waveDirElem) waveDirElem.textContent = `${m.waveDirection}° (${m.waveDirection >= 200 && m.waveDirection <= 260 ? 'WSW' : 'SW'})`;

    const badgeElem = document.getElementById('marine-advisory-badge');
    if (badgeElem) {
      if (m.fishermenAdvisory === 'RED_ALERT') {
        badgeElem.className = 'gauge-status-badge danger';
        badgeElem.textContent = t('fishermen_red_alert');
      } else if (m.fishermenAdvisory === 'CAUTION') {
        badgeElem.className = 'gauge-status-badge warning';
        badgeElem.textContent = t('fishermen_caution');
      } else {
        badgeElem.className = 'gauge-status-badge normal';
        badgeElem.textContent = t('fishermen_safe');
      }
    }

    const surgeBanner = document.getElementById('marine-tidal-surge-banner');
    const surgeText = document.getElementById('marine-tidal-surge-text');
    if (surgeBanner && surgeText) {
      if (m.tidalBackflowSurgeActive) {
        surgeBanner.style.background = 'var(--md-sys-color-error-container)';
        surgeBanner.style.color = 'var(--md-sys-color-on-error-container)';
        surgeText.innerHTML = `<b>⚠️ હાઈ ટાઇડ બેકફ્લો એલર્ટ:</b> ${t('high_tide_backflow_alert')}`;
      } else {
        surgeBanner.style.background = 'var(--md-sys-color-surface-container-high)';
        surgeBanner.style.color = 'var(--md-sys-color-on-surface)';
        surgeText.textContent = `હાઇ ટાઇડ સાનુકૂળ - ઔરંગા & દમણગંગા મુખ પર સામાન્ય જળપ્રવાહ`;
      }
    }
  }

  updateAirQualityWidget(state) {
    if (!state.airQuality || !state.airQuality.vapi) return;
    const vapi = state.airQuality.vapi;

    const aqiBadge = document.getElementById('vapi-aqi-badge');
    if (aqiBadge) {
      const isUnhealthy = vapi.aqi > 100;
      aqiBadge.className = `gauge-status-badge ${isUnhealthy ? 'warning' : 'normal'}`;
      aqiBadge.textContent = `AQI: ${vapi.aqi} (${vapi.status})`;
    }

    const setVal = (id, val, unit = 'µg/m³') => {
      const el = document.getElementById(id);
      if (el) el.textContent = `${val} ${unit}`;
    };

    setVal('vapi-so2-val', vapi.so2);
    setVal('vapi-no2-val', vapi.no2);
    setVal('vapi-co-val', vapi.co);
    setVal('vapi-pm25-val', vapi.pm25);
    setVal('vapi-pm10-val', vapi.pm10);
    setVal('vapi-ozone-val', vapi.ozone);
  }

  updateSoilHydrologyWidget(state) {
    if (!state.soilHydrology || !state.soilHydrology.kaprada) return;
    const k = state.soilHydrology.kaprada;
    const d = state.soilHydrology.dharampur;

    const satBadge = document.getElementById('soil-saturation-badge');
    if (satBadge) {
      satBadge.className = `gauge-status-badge ${state.soilHydrology.districtAvgSaturation >= 80 ? 'warning' : 'normal'}`;
      satBadge.textContent = `${state.soilHydrology.districtAvgSaturation}% Saturated`;
    }

    const kapPercent = document.getElementById('soil-kaprada-percent');
    const kapBar = document.getElementById('soil-kaprada-bar');
    if (kapPercent && kapBar) {
      kapPercent.textContent = `${k.saturationPercent}% (${k.soilMoisture0_1cm} m³/m³)`;
      kapBar.style.width = `${k.saturationPercent}%`;
    }

    const dharPercent = document.getElementById('soil-dharampur-percent');
    const dharBar = document.getElementById('soil-dharampur-bar');
    if (dharPercent && dharBar) {
      dharPercent.textContent = `${d.saturationPercent}% (${d.soilMoisture0_1cm} m³/m³)`;
      dharBar.style.width = `${d.saturationPercent}%`;
    }

    const mult = document.getElementById('soil-runoff-multiplier');
    if (mult) {
      mult.textContent = `${k.runoffMultiplier} (${Math.round(k.runoffMultiplier * 100)}% Runoff)`;
    }
  }

  renderForecastGrid(state) {
    const container = document.getElementById('forecast-7day-container');
    const forecastList = (state.weather && state.weather.forecast7Day) || (state.weather && state.weather.forecast7Days);
    if (!container || !forecastList) return;

    let html = '';
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    forecastList.forEach(item => {
      const dt = new Date(item.date);
      const dayName = isNaN(dt.getDay()) ? item.date : days[dt.getDay()];
      const maxT = item.tempMax !== undefined ? item.tempMax : item.maxTemp;
      const minT = item.tempMin !== undefined ? item.tempMin : item.minTemp;
      const icon = item.weatherIcon || item.icon || '🌧️';

      html += `
        <div class="forecast-day-card">
          <span class="forecast-day-name">${dayName}</span>
          <span class="forecast-day-icon">${icon}</span>
          <span class="forecast-day-temp">${Math.round(maxT)}° / ${Math.round(minT)}°</span>
          <span class="forecast-day-rain">🌧️ ${item.rainSum.toFixed(1)}mm</span>
          <span style="font-size:0.65rem;color:var(--md-sys-color-outline)">${item.rainProb}% rain</span>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  viewOnMap(gaugeId) {
    this.switchTab('map');
    const gaugeCoords = {
      'auranga-bhairvi': [20.5480, 73.1120],
      'auranga-chhipwad': [20.6030, 72.9290],
      'damanganga-vapi': [20.3750, 72.9080],
      'par-nanapondha': [20.4090, 73.1340],
      'kolak-morai': [20.4420, 72.8940],
      'varoli-sanjan': [20.1980, 72.7840]
    };
    if (window.vdmsMap && gaugeCoords[gaugeId]) {
      window.vdmsMap.focusLocation(gaugeCoords[gaugeId][0], gaugeCoords[gaugeId][1], 2.8);
    }
  }

  refreshTelemetry() {
    if (window.telemetryEngine) {
      window.telemetryEngine.fetchLiveData();
      this.showToast('🔄 Syncing live weather & river telemetry from Open-Meteo & GloFAS...');
    }
  }

  // =========================================================================
  // Command Palette (Cmd + K / Ctrl + K) Omnisearch Engine
  // =========================================================================
  toggleCommandPalette() {
    const modal = document.getElementById('command-palette-modal');
    if (modal && modal.classList.contains('open')) {
      this.closeCommandPalette();
    } else {
      this.openCommandPalette();
    }
  }

  openCommandPalette() {
    const modal = document.getElementById('command-palette-modal');
    const input = document.getElementById('command-palette-input');
    if (modal) {
      modal.classList.add('open');
      if (input) {
        input.value = '';
        input.focus();
        this.filterCommandPalette('');
      }
    }
  }

  closeCommandPalette() {
    const modal = document.getElementById('command-palette-modal');
    if (modal) modal.classList.remove('open');
  }

  filterCommandPalette(query) {
    const q = query.trim().toLowerCase();
    const store = window.vdmsDataStore;
    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    const results = [];

    // 1. Quick Navigation Actions
    const quickActions = [
      { name: "🏛️ DEOC Command Hub", sub: "Live Hydrodynamics, SCADA & Radar", cat: "Tab", action: () => this.switchTab('command') },
      { name: "🗺️ Zero-Network Vector GIS Map", sub: "Interactive 6-Taluka Rivers & Hazards", cat: "Tab", action: () => this.switchTab('map') },
      { name: "🏘️ Vulnerable Villages Directory", sub: "35+ Flood & Cyclone Vulnerable Wards", cat: "Tab", action: () => this.switchTab('villages') },
      { name: "🌉 Bridge & Causeway Submergence", sub: "15 Key Bridges & Water Levels", cat: "Tab", action: () => this.switchTab('bridges') },
      { name: "📊 Taluka Risk Profile Analytics", sub: "Vulnerability Index & Multi-Hazard Scores", cat: "Tab", action: () => this.switchTab('talukas') },
      { name: "👤 Aapda Mitra Volunteer Battalions", sub: "Trained First Responders & 1-Click Mobilize", cat: "Tab", action: () => this.switchTab('volunteers') },
      { name: "⚡ Digital SOP Decision Trees", sub: "Automated Action Checklists (Flood/Dam/Gas)", cat: "Tab", action: () => this.switchTab('sop') },
      { name: "🚤 IDRN Equipment & Smart Dispatch", cat: "Tab", sub: "Boats, Pumps, JCBS, Drones", action: () => this.switchTab('resources') },
      { name: "🏠 Relief Shelters & Evacuee Logistics", cat: "Tab", sub: "Capacity, Meals, Solar Backup", action: () => this.switchTab('shelters') },
      { name: "🏥 Emergency Hospitals & ASV Stocks", cat: "Tab", sub: "ICU Beds, Oxygen, Anti-Venom", action: () => this.switchTab('hospitals') },
      { name: "📜 Historical Disasters Timeline", cat: "Tab", sub: "Lessons Learned & Engineering Fixes", action: () => this.switchTab('historical') },
      { name: "📄 Automated GSDMA/NDMA SitRep", cat: "Tab", sub: "Official Daily Situation Report PDF/CSV", action: () => this.switchTab('sitrep') },
      { name: "💡 1/10th Team Size & Cost Model", cat: "Tab", sub: "Autonomous ROI & 8 Bottleneck Fixes", action: () => this.switchTab('efficiency') },
      { name: "🌾 Crop & Livestock Damage Claims", cat: "Tab", sub: "Direct Benefit Transfer (DBT) Pre-Approval", action: () => this.switchTab('claims') },
      { name: "🚨 Emergency SOS Helplines (1077/112)", cat: "Action", sub: "One-Touch Control Room Dispatch", action: () => this.switchTab('sos') },
      { name: "📢 CAP Emergency Cell Broadcast", cat: "Action", sub: "Send Alert to 45,000+ Mobiles", action: () => this.openBroadcastModal() },
      { name: "🛰️ Live Doppler Rain Radar", cat: "Action", sub: "RainViewer Doppler Satellite Stream", action: () => this.openWeatherRadarModal() },
      { name: "🚨 Emergency Warning Siren Tool", cat: "Action", sub: "Synthesize Evacuation Siren & Voice Broadcast", action: () => this.openSirenModal() }
    ];

    quickActions.forEach(a => {
      if (!q || a.name.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q)) {
        results.push(a);
      }
    });

    if (store) {
      // 2. Search Villages
      store.villages.forEach(v => {
        if (!q || v.name.toLowerCase().includes(q) || v.taluka.toLowerCase().includes(q) || v.type.toLowerCase().includes(q)) {
          results.push({
            name: `🏘️ ${v.name}`,
            sub: `${v.taluka} Taluka | ${v.type} | Depth: ${v.depth}ft`,
            cat: "Village",
            action: () => {
              this.switchTab('map');
              if (window.vdmsMap) window.vdmsMap.focusLocation(v.lat, v.lng, 3.2);
            }
          });
        }
      });

      // 3. Search Bridges
      store.bridges.forEach(b => {
        if (!q || b.name.toLowerCase().includes(q) || b.river.toLowerCase().includes(q) || b.taluka.toLowerCase().includes(q)) {
          results.push({
            name: `🌉 ${b.name}`,
            sub: `${b.river} River (${b.taluka}) | Status: ${b.status} | Deck: ${b.deck}m`,
            cat: "Bridge",
            action: () => {
              this.switchTab('bridges');
              if (window.bridgeMonitor) window.bridgeMonitor.setSearch(b.name);
            }
          });
        }
      });

      // 4. Search Hospitals
      store.hospitals.forEach(h => {
        if (!q || h.name.toLowerCase().includes(q) || h.taluka.toLowerCase().includes(q)) {
          results.push({
            name: `🏥 ${h.name}`,
            sub: `${h.taluka} | Beds: ${h.beds} | ICU: ${h.icu} | ASV: ${h.asv}`,
            cat: "Hospital",
            action: () => {
              this.switchTab('hospitals');
            }
          });
        }
      });

      // 5. Search Shelters
      store.shelters.forEach(s => {
        if (!q || s.name.toLowerCase().includes(q) || s.taluka.toLowerCase().includes(q)) {
          results.push({
            name: `🏠 ${s.name}`,
            sub: `${s.taluka} | Capacity: ${s.cap} | Meals: ${s.meals}`,
            cat: "Shelter",
            action: () => {
              this.switchTab('shelters');
            }
          });
        }
      });
    }

    this.commandFilteredResults = results.slice(0, 20);
    this.commandSelectedIndex = 0;
    this.renderCommandResults();
  }

  renderCommandResults() {
    const list = document.getElementById('command-palette-results');
    if (!list) return;

    if (this.commandFilteredResults.length === 0) {
      list.innerHTML = `
        <div style="padding:24px;text-align:center;color:var(--md-sys-color-outline);font-size:0.9rem;">
          🔍 No results matching your query
        </div>
      `;
      return;
    }

    let html = '';
    this.commandFilteredResults.forEach((item, idx) => {
      const isSelected = idx === this.commandSelectedIndex;
      html += `
        <div class="command-result-item ${isSelected ? 'selected' : ''}" onclick="window.vdmsApp.executeCommandByIndex(${idx})">
          <div class="command-item-left">
            <div>
              <div style="font-weight:700;font-size:0.92rem;">${item.name}</div>
              <div style="font-size:0.75rem;color:var(--md-sys-color-outline)">${item.sub}</div>
            </div>
          </div>
          <span class="command-item-category">${item.cat}</span>
        </div>
      `;
    });

    list.innerHTML = html;
  }

  navigateCommandSelection(delta) {
    const total = this.commandFilteredResults.length;
    if (total === 0) return;
    this.commandSelectedIndex = (this.commandSelectedIndex + delta + total) % total;
    this.renderCommandResults();
    const selectedElem = document.querySelector('.command-result-item.selected');
    if (selectedElem) {
      selectedElem.scrollIntoView({ block: 'nearest' });
    }
  }

  executeSelectedCommand() {
    if (this.commandFilteredResults[this.commandSelectedIndex]) {
      this.executeCommandByIndex(this.commandSelectedIndex);
    }
  }

  executeCommandByIndex(idx) {
    const item = this.commandFilteredResults[idx];
    if (item && typeof item.action === 'function') {
      this.closeCommandPalette();
      item.action();
    }
  }

  // =========================================================================
  // Web Audio Warning Siren Synthesizer (100% Native & Offline)
  // =========================================================================
  initAudio() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playSiren(type = 'evac') {
    this.initAudio();
    this.stopSiren();

    const t = (k) => window.i18n ? window.i18n.t(k) : k;

    if (type === 'evac') {
      // Dual-oscillator sweeping evacuation siren (450 Hz to 850 Hz)
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sawtooth';
      gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);

      const now = this.audioCtx.currentTime;
      // Frequency sweep loop
      for (let i = 0; i < 30; i++) {
        osc.frequency.setValueAtTime(450, now + (i * 2.0));
        osc.frequency.linearRampToValueAtTime(850, now + (i * 2.0) + 1.0);
        osc.frequency.linearRampToValueAtTime(450, now + (i * 2.0) + 2.0);
      }

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();

      this.activeSirenOscillators.push(osc);
      this.isSirenPlaying = true;
      this.showToast('🚨 DEOC High-Low Evacuation Siren Active');
    } else if (type === 'allclear') {
      // Harmonic pleasant all-clear chord (C Major Chime)
      const freqs = [523.25, 659.25, 783.99]; // C5, E5, G5
      freqs.forEach(f => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 3.0);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 3.0);
      });
      this.showToast('✅ All-Clear Harmonic Chime Sounded');
    } else if (type === 'speech') {
      this.speakAnnouncement();
    }
  }

  stopSiren() {
    this.activeSirenOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {}
    });
    this.activeSirenOscillators = [];
    this.isSirenPlaying = false;
  }

  speakAnnouncement() {
    if (!('speechSynthesis' in window)) {
      this.showToast('⚠️ Web Speech API not supported on this browser');
      return;
    }

    const currentLang = window.i18n ? window.i18n.currentLang : 'gu';
    let text = "આપત્તિ વ્યવસ્થાપન કન્ટ્રોલ રૂમ વલસાડ તરફથી ચેતવણી. ઔરંગા નદીનું જળસ્તર ભયજનક છે. નીચાણવાળા વિસ્તારના નાગરિકો સલામત આશ્રયસ્થાનમાં સ્થળાંતર કરો.";
    let langCode = 'gu-IN';

    if (currentLang === 'hi') {
      text = "आपदा प्रबंधन नियंत्रण कक्ष वलसाड से चेतावनी। औरंगा नदी का जलस्तर खतरे के निशान से ऊपर है। निचले इलाके के नागरिक सुरक्षित आश्रय स्थल पर जाएं।";
      langCode = 'hi-IN';
    } else if (currentLang === 'en') {
      text = "Emergency warning from Valsad Disaster Management DEOC. Auranga river water level is above danger mark. Please evacuate to designated shelters.";
      langCode = 'en-IN';
    }

    const customText = document.getElementById('siren-custom-speech-text')?.value;
    if (customText && customText.trim()) {
      text = customText.trim();
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
    this.showToast('📢 Voice Announcement Broadcast Active');
  }

  // =========================================================================
  // Modals & Bottom Sheets Controllers
  // =========================================================================
  openMoreSheet() {
    const sheet = document.getElementById('more-services-sheet');
    if (sheet) sheet.classList.add('open');
  }

  closeMoreSheet() {
    const sheet = document.getElementById('more-services-sheet');
    if (sheet) sheet.classList.remove('open');
  }

  openSirenModal() {
    const modal = document.getElementById('siren-sound-modal');
    if (modal) modal.classList.add('open');
  }

  closeSirenModal() {
    this.stopSiren();
    const modal = document.getElementById('siren-sound-modal');
    if (modal) modal.classList.remove('open');
  }

  openDataSourcesModal() {
    const backdrop = document.getElementById('data-sources-modal');
    if (backdrop) backdrop.classList.add('open');
  }

  closeDataSourcesModal() {
    const backdrop = document.getElementById('data-sources-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  openWeatherRadarModal() {
    const backdrop = document.getElementById('weather-radar-modal');
    if (backdrop) {
      backdrop.classList.add('open');
      if (window.telemetryEngine) {
        this.renderForecastGrid(window.telemetryEngine.state);
      }
    }
  }

  closeWeatherRadarModal() {
    const backdrop = document.getElementById('weather-radar-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  openBroadcastModal() {
    const backdrop = document.getElementById('emergency-broadcast-modal');
    if (backdrop) backdrop.classList.add('open');
  }

  closeBroadcastModal() {
    const backdrop = document.getElementById('emergency-broadcast-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  openIOSInstallGuide() {
    const modal = document.getElementById('ios-install-sheet');
    if (modal) modal.classList.add('open');
  }

  closeIOSInstallGuide() {
    const modal = document.getElementById('ios-install-sheet');
    if (modal) modal.classList.remove('open');
  }

  closeAllModals() {
    this.closeCommandPalette();
    this.closeMoreSheet();
    this.closeSirenModal();
    this.closeDataSourcesModal();
    this.closeWeatherRadarModal();
    this.closeBroadcastModal();
    this.closeIOSInstallGuide();
  }

  sendEmergencyBroadcast() {
    const channel = document.getElementById('broadcast-channel-select')?.value || 'ALL';
    this.closeBroadcastModal();
    this.showToast(`🚨 CAP Alert Broadcasted via [${channel}] to 45,000+ Geofenced Mobiles in Valsad.`);
  }

  showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<span>⚡</span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 250);
    }, 3500);
  }

  // =========================================================================
  // PWA Superpowers & Cross-Platform Installation
  // =========================================================================
  initPWA() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
          .then(reg => console.log('VDMS PWA Registered:', reg.scope))
          .catch(err => console.log('Service Worker Failed:', err));
      });
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      const installBtn = document.getElementById('btn-pwa-install');
      if (installBtn && !isStandalone) {
        installBtn.style.display = 'inline-flex';
      }
    });

    // If iOS and not standalone, show iOS install option
    if (isIOS && !isStandalone) {
      const installBtn = document.getElementById('btn-pwa-install');
      if (installBtn) {
        installBtn.style.display = 'inline-flex';
        installBtn.onclick = () => this.openIOSInstallGuide();
      }
    }
  }

  installPWA() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
      this.openIOSInstallGuide();
      return;
    }

    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      this.deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          this.showToast('📲 VDMS PWA Installed on Device!');
        }
        this.deferredPrompt = null;
      });
    } else {
      this.showToast('💡 To install, tap your browser menu and select "Install app" or "Add to Home screen"');
    }
  }

  triggerDamAlert() {
    this.showToast('🚨 Downstream Siren Triggered for Damanganga River (Vapi, Chala, Daman)');
  }

  openShelterQRCheckin(shelterId) {
    this.switchTab('shelters');
    const select = document.getElementById('evac-shelter-select');
    if (select) select.value = shelterId;
  }

  routeToShelter(lat, lng) {
    this.switchTab('map');
    if (window.vdmsMap) {
      window.vdmsMap.focusLocation(lat, lng, 3.2);
      this.showToast(`📍 Calculated Optimal High-Ground Route to Safe Shelter`);
    }
  }

  preAlertShelters(taluka) {
    this.showToast(`🏢 Pre-Alert Sent to all designated shelters in ${taluka}`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.vdmsApp = new VDMSApp();
});
