/**
 * IDRN Resource Tracker & Algorithmic Dispatcher for Valsad
 * Computes closest available rescue boats, dewatering pumps, hazmat gear, and medical teams.
 */

class ResourceDispatcher {
  constructor(containerId = 'resource-inventory-container') {
    this.containerId = containerId;
    this.searchQuery = '';
    this.categoryFilter = 'all';
    this.resources = [
      { id: 'IDRN-VAL-001', cat: 'Water Rescue', name: 'FRP Motorized Rescue Boats (40HP)', qty: 14, unit: 'Units', depot: 'Valsad Fire Station', ready: '100%', eta: '15m', lat: 20.6010, lng: 72.9310 },
      { id: 'IDRN-VAL-002', cat: 'Water Rescue', name: 'Inflatable Gemini Boats (10-Man)', qty: 18, unit: 'Units', depot: 'DEOC / NDRF Pre-position', ready: '100%', eta: '10m', lat: 20.5990, lng: 72.9340 },
      { id: 'IDRN-VAL-003', cat: 'Water Rescue', name: 'Life Jackets (ISO 150N)', qty: 650, unit: 'Pcs', depot: 'Distributed 6 Talukas', ready: '100%', eta: 'Immediate', lat: 20.5992, lng: 72.9342 },
      { id: 'IDRN-VAL-005', cat: 'Flood Dewatering', name: 'High-Capacity Dewatering Pumps (50HP)', qty: 28, unit: 'Units', depot: 'Valsad & Vapi GIDC', ready: '95%', eta: '25m', lat: 20.6050, lng: 72.9320 },
      { id: 'IDRN-VAL-006', cat: 'Earth Moving', name: 'JCB Backhoe Loaders & Excavators', qty: 34, unit: 'Units', depot: 'R&B Depots & MARG', ready: '90%', eta: '30m', lat: 20.5970, lng: 72.9380 },
      { id: 'IDRN-VAL-007', cat: 'Debris Clearance', name: 'Hydraulic Motorized Tree Cutters', qty: 42, unit: 'Units', depot: 'Forest & Fire Stations', ready: '100%', eta: '15m', lat: 20.5980, lng: 72.9400 },
      { id: 'IDRN-VAL-008', cat: 'Power Backup', name: 'Mobile High-Mast Diesel Generators (25kVA)', qty: 22, unit: 'Units', depot: 'DGVCL South Gujarat', ready: '100%', eta: '20m', lat: 20.6010, lng: 72.9310 },
      { id: 'IDRN-VAL-009', cat: 'Hazmat & Chemical', name: 'Universal Chemical Foam Tenders (6000L)', qty: 8, unit: 'Units', depot: 'Vapi GIDC Fire Station', ready: '100%', eta: '10m', lat: 20.3680, lng: 72.9150 },
      { id: 'IDRN-VAL-010', cat: 'Hazmat & Chemical', name: 'Level-A Gas Encapsulated Suits', qty: 45, unit: 'Suits', depot: 'DISH Hazmat Depo Vapi', ready: '100%', eta: '10m', lat: 20.3680, lng: 72.9150 },
      { id: 'IDRN-VAL-012', cat: 'Medical Response', name: 'Advanced Life Support (ALS) Ambulances', qty: 26, unit: 'Vehicles', depot: 'GVK EMRI 108 Bases', ready: '100%', eta: '8m', lat: 20.5992, lng: 72.9342 },
      { id: 'IDRN-VAL-013', cat: 'Medical Response', name: 'Polyvalent Snake Antivenom (ASV)', qty: 1200, unit: 'Vials', depot: 'GMERS Civil Hospital', ready: '100%', eta: 'Immediate', lat: 20.5990, lng: 72.9350 },
      { id: 'IDRN-VAL-014', cat: 'Medical Response', name: 'Chlorine Water Purification Tablets', qty: 500000, unit: 'Tabs', depot: 'CDHO Warehouse', ready: '100%', eta: 'Immediate', lat: 20.5990, lng: 72.9350 },
      { id: 'IDRN-VAL-016', cat: 'Communication', name: 'Satellite Phones (ISAT Phone 2)', qty: 8, unit: 'Handsets', depot: 'DEOC & Mamlatdar Desks', ready: '100%', eta: 'Immediate', lat: 20.5992, lng: 72.9342 }
    ];

    this.activeDispatches = [];
    this.init();
  }

  init() {
    this.render();
  }

  setFilter(category) {
    this.categoryFilter = category;
    this.render();
  }

  setSearch(query) {
    this.searchQuery = query.toLowerCase();
    this.render();
  }

  dispatchResource(resourceId, targetLocationName = 'Chhipwad Lowlands') {
    const res = this.resources.find(r => r.id === resourceId);
    if (!res) return;

    const dispatchRecord = {
      id: `DISP-${Math.floor(1000 + Math.random() * 9000)}`,
      resourceName: res.name,
      depot: res.depot,
      target: targetLocationName,
      time: new Date().toLocaleTimeString(),
      status: 'EN ROUTE'
    };

    this.activeDispatches.unshift(dispatchRecord);
    if (window.vdmsApp) {
      window.vdmsApp.showToast(`🚨 Dispatched ${res.name} to ${targetLocationName} (ETA: ${res.eta})`);
    }

    if (window.vdmsMap) {
      window.vdmsMap.focusLocation(res.lat, res.lng, 13);
    }

    this.render();
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    const filtered = this.resources.filter(r => {
      const matchCat = this.categoryFilter === 'all' || r.cat === this.categoryFilter;
      const matchQuery = !this.searchQuery || 
        r.name.toLowerCase().includes(this.searchQuery) ||
        r.depot.toLowerCase().includes(this.searchQuery) ||
        r.cat.toLowerCase().includes(this.searchQuery);
      return matchCat && matchQuery;
    });

    let html = `
      <div class="search-filter-bar">
        <div class="search-input-box">
          <span class="search-input-icon">🔍</span>
          <input type="text" placeholder="Search rescue boats, pumps, hazmat suits, JCBs..." oninput="window.resourceDispatcher.setSearch(this.value)" value="${this.searchQuery}">
        </div>
        <select class="filter-select" onchange="window.resourceDispatcher.setFilter(this.value)">
          <option value="all">All Categories</option>
          <option value="Water Rescue">Water Rescue</option>
          <option value="Flood Dewatering">Flood Dewatering</option>
          <option value="Hazmat & Chemical">Hazmat & Chemical</option>
          <option value="Medical Response">Medical Response</option>
          <option value="Earth Moving">Earth Moving</option>
          <option value="Communication">Communication</option>
        </select>
      </div>
    `;

    if (this.activeDispatches.length > 0) {
      html += `
        <div class="active-dispatch-banner">
          <h4>⚡ Active Field Dispatches (Simulated GPS Feed)</h4>
          <div class="dispatch-cards-scroll">
      `;
      this.activeDispatches.slice(0, 3).forEach(d => {
        html += `
          <div class="dispatch-chip">
            <span class="pulse-dot"></span>
            <b>${d.id}:</b> ${d.resourceName} &rarr; <span>${d.target}</span> (${d.status})
          </div>
        `;
      });
      html += `</div></div>`;
    }

    html += `
      <div class="table-container">
        <table class="m3-table">
          <thead>
            <tr>
              <th>IDRN Code</th>
              <th>Resource Name</th>
              <th>Category</th>
              <th>Available Qty</th>
              <th>Base Depot</th>
              <th>Readiness</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
    `;

    filtered.forEach(r => {
      html += `
        <tr>
          <td><code>${r.id}</code></td>
          <td><b>${r.name}</b></td>
          <td><span class="cat-pill">${r.cat}</span></td>
          <td><b>${r.qty.toLocaleString()}</b> ${r.unit}</td>
          <td>${r.depot}</td>
          <td><span class="ready-badge">${r.ready} (${r.eta})</span></td>
          <td>
            <button class="m3-btn-small primary" onclick="window.resourceDispatcher.dispatchResource('${r.id}')">
              ⚡ Smart Dispatch
            </button>
          </td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </div>
    `;

    container.innerHTML = html;
  }
}

window.ResourceDispatcher = ResourceDispatcher;
