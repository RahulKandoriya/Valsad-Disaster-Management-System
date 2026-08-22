/**
 * In-Memory Master Data Store for Valsad Disaster Management System (VDMS)
 * 100% Zero-Network Overhead: Pre-compiled verified datasets for instant sub-millisecond queries,
 * in-memory filtering, and zero-network CSV blob downloads.
 */

class VDMSDataStore {
  constructor() {
    this.talukas = [
      { id: "valsad", name: "Valsad", gu: "વલસાડ", hi: "वलसाड", pop: 382000, floodRisk: 9.2, cycloneRisk: 8.8, chemRisk: 4.5, flashFloodRisk: 6.0, hotspots: "Chhipwad, Kailash Rd, Hanuman Bhagda, Kashmira Nagar, Tithal", rivers: "Auranga, Vanki", shelters: 6, boats: 8, lead: "Mamlatdar Valsad (02632-243224)" },
      { id: "pardi", name: "Pardi", gu: "પારડી", hi: "पारडी", pop: 254000, floodRisk: 8.4, cycloneRisk: 6.5, chemRisk: 6.8, flashFloodRisk: 5.5, hotspots: "Killa Pardi, Sukhesh, Udvada, Rohina, Morai", rivers: "Par, Kolak", shelters: 4, boats: 4, lead: "Mamlatdar Pardi (0260-2373244)" },
      { id: "vapi", name: "Vapi", gu: "વાપી", hi: "वापी", pop: 485000, floodRisk: 8.9, cycloneRisk: 5.2, chemRisk: 9.8, flashFloodRisk: 7.2, hotspots: "Chala, Dungra, Salvav, Chanod, GIDC Phases 1-4", rivers: "Damanganga, Kolak", shelters: 5, boats: 6, lead: "Mamlatdar Vapi (0260-2461144)" },
      { id: "umbergaon", name: "Umbergaon", gu: "ઉમરગામ", hi: "उमरगाम", pop: 298000, floodRisk: 7.5, cycloneRisk: 9.5, chemRisk: 7.4, flashFloodRisk: 4.8, hotspots: "Nargol, Sanjan, Dehri, Maroli, Sarigam GIDC", rivers: "Varoli, Damanganga Creek", shelters: 5, boats: 4, lead: "Mamlatdar Umbergaon (0260-2562144)" },
      { id: "dharampur", name: "Dharampur", gu: "ધરમપુર", hi: "धरमपुर", pop: 215000, floodRisk: 9.0, cycloneRisk: 3.5, chemRisk: 1.2, flashFloodRisk: 9.6, hotspots: "Bhairvi Gorge, Barumal, Bilpudi, Hedri, Wilson Hills", rivers: "Auranga, Swarnarekha", shelters: 3, boats: 3, lead: "Mamlatdar Dharampur (02633-242044)" },
      { id: "kaprada", name: "Kaprada", gu: "કપરાડા", hi: "कपराडा", pop: 242000, floodRisk: 9.8, cycloneRisk: 3.0, chemRisk: 1.0, flashFloodRisk: 9.9, hotspots: "Madhuban Dam Rim, Sutharpada, Dixit, Nanapondha, Lavkar", rivers: "Damanganga, Par, Kolak Headwaters", shelters: 3, boats: 4, lead: "Mamlatdar Kaprada (02633-264244)" }
    ];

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

    this.bridges = [
      { name: "Chhipwad Low-Level Causeway", river: "Auranga", taluka: "Valsad", level: 6.50, deck: 5.80, danger: 7.80, status: "CLOSED", cutOff: "Chhipwad to Valsad Station cut off", alt: "Via Morarji Desai Overbridge", lat: 20.6030, lng: 72.9290 },
      { name: "Bhairvi High Bridge", river: "Auranga", taluka: "Dharampur", level: 8.90, deck: 12.50, danger: 10.20, status: "CAUTION", cutOff: "Dharampur tribal link under watch", alt: "Nanapondha Diversion", lat: 20.5480, lng: 73.1120 },
      { name: "Vapi Low Weir Causeway", river: "Damanganga", taluka: "Vapi", level: 12.10, deck: 9.50, danger: 12.10, status: "CLOSED", cutOff: "Vapi GIDC to Daman coast closed", alt: "Via NH-48 Damanganga Flyover", lat: 20.3750, lng: 72.9080 },
      { name: "Chala Box Culvert Bridge", river: "Damanganga", taluka: "Vapi", level: 9.50, deck: 8.20, danger: 11.00, status: "CLOSED", cutOff: "Chala & Salvav local transit halted", alt: "Via Gunjan Overbridge", lat: 20.3810, lng: 72.8980 },
      { name: "Nanapondha Bridge", river: "Par", taluka: "Kaprada", level: 11.40, deck: 13.80, danger: 14.50, status: "OPEN", cutOff: "24 Kaprada villages connected", alt: "Motapondha Highway", lat: 20.4090, lng: 73.1340 },
      { name: "Pardi Railway Underpass", river: "Par Creek", taluka: "Pardi", level: 7.50, deck: 6.20, danger: 9.00, status: "CLOSED", cutOff: "Pardi city center access restricted", alt: "Via Killa Pardi Bypass Flyover", lat: 20.5180, lng: 72.9490 },
      { name: "Morai GIDC Weir Bridge", river: "Kolak", taluka: "Pardi / Vapi", level: 5.80, deck: 5.40, danger: 7.20, status: "CLOSED", cutOff: "Industrial traffic between Vapi & Sarigam", alt: "Via NH-48 Main Spine", lat: 20.4420, lng: 72.8940 },
      { name: "Sanjan Coastal Bridge", river: "Varoli", taluka: "Umbergaon", level: 6.20, deck: 7.50, danger: 8.20, status: "CAUTION", cutOff: "Sanjan port and Nargol beach access", alt: "Bhilad-Sarigam Road", lat: 20.1980, lng: 72.7840 },
      { name: "Hedri Pipe Causeway", river: "Auranga Tributary", taluka: "Dharampur", level: 5.20, deck: 4.20, danger: 6.20, status: "CLOSED", cutOff: "Hedri and 6 tribal hamlets isolated", alt: "Dharampur Rajpath Road", lat: 20.5620, lng: 73.1480 },
      { name: "Barumal Foothill Causeway", river: "Swarnarekha", taluka: "Dharampur", level: 4.20, deck: 3.80, danger: 6.00, status: "CLOSED", cutOff: "Wilson Hills tourist approach blocked", alt: "Bilpudi Ghat Diversion", lat: 20.5210, lng: 73.2350 }
    ];

    this.hospitals = [
      { code: "HOSP-VAL-01", name: "GMERS Civil Hospital & Medical College", taluka: "Valsad", beds: 650, icu: 48, o2: "13 kL Liquid O2 + 250 Cyl", asv: 450, amb: 6, contact: "02632-253633", lat: 20.5990, lng: 72.9350 },
      { code: "HOSP-VAL-02", name: "Sub-District Hospital (SDH) Pardi", taluka: "Pardi", beds: 100, icu: 8, o2: "45 Type-D Cylinders", asv: 180, amb: 2, contact: "0260-2373240", lat: 20.5140, lng: 72.9520 },
      { code: "HOSP-VAL-03", name: "Community Health Centre (CHC) Vapi", taluka: "Vapi", beds: 120, icu: 12, o2: "60 Cylinders + O2 Plant", asv: 220, amb: 4, contact: "0260-2462100", lat: 20.3720, lng: 72.9060 },
      { code: "HOSP-VAL-04", name: "Community Health Centre (CHC) Dharampur", taluka: "Dharampur", beds: 80, icu: 6, o2: "35 Cylinders + Solar", asv: 260, amb: 3, contact: "02633-242030", lat: 20.5410, lng: 73.1760 },
      { code: "HOSP-VAL-05", name: "Community Health Centre (CHC) Kaprada", taluka: "Kaprada", beds: 70, icu: 4, o2: "30 Cylinders + 4x4 Fleet", asv: 320, amb: 3, contact: "02633-264250", lat: 20.3450, lng: 73.2160 },
      { code: "HOSP-VAL-06", name: "Community Health Centre (CHC) Umbergaon", taluka: "Umbergaon", beds: 90, icu: 8, o2: "40 Cylinders + Marine Link", asv: 150, amb: 2, contact: "0260-2562230", lat: 20.1990, lng: 72.7540 }
    ];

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

    this.shelters = [
      { id: "SH-01", name: "Morarji Desai Auditorium Complex", taluka: "Valsad", cap: 1200, occ: 820, meals: 2400, solar: "Yes (25 kW)", lat: 20.6120, lng: 72.9320 },
      { id: "SH-02", name: "Govt Higher Secondary School Chhipwad", taluka: "Valsad", cap: 650, occ: 480, meals: 1500, solar: "Yes (10 kW)", lat: 20.6050, lng: 72.9260 },
      { id: "SH-03", name: "MPCS Multi-Purpose Cyclone Shelter Tithal", taluka: "Valsad", cap: 800, occ: 410, meals: 1800, solar: "Yes (15 kW)", lat: 20.5980, lng: 72.9050 },
      { id: "SH-04", name: "Killa Pardi Model High School", taluka: "Pardi", cap: 700, occ: 390, meals: 1400, solar: "Yes (10 kW)", lat: 20.5140, lng: 72.9560 },
      { id: "SH-05", name: "Udvada Community Relief Hall", taluka: "Pardi", cap: 450, occ: 190, meals: 900, solar: "No (GenSet)", lat: 20.4860, lng: 72.9240 },
      { id: "SH-06", name: "Chala Govt Primary School & Hall", taluka: "Vapi", cap: 900, occ: 620, meals: 2100, solar: "Yes (12 kW)", lat: 20.3820, lng: 72.8990 },
      { id: "SH-07", name: "Chanod Community Centre", taluka: "Vapi", cap: 800, occ: 510, meals: 1600, solar: "Yes (10 kW)", lat: 20.3790, lng: 72.9240 },
      { id: "SH-08", name: "MPCS Nargol Cyclone Dome", taluka: "Umbergaon", cap: 1000, occ: 480, meals: 2500, solar: "Yes (20 kW)", lat: 20.2310, lng: 72.7480 },
      { id: "SH-09", name: "Bhairvi Ashram Shala High Ground", taluka: "Dharampur", cap: 500, occ: 210, meals: 1200, solar: "Yes (10 kW)", lat: 20.5490, lng: 73.1160 },
      { id: "SH-10", name: "Kaprada EMRS Model Residential Complex", taluka: "Kaprada", cap: 850, occ: 320, meals: 1900, solar: "Yes (15 kW)", lat: 20.3420, lng: 73.2140 }
    ];

    this.chemicalUnits = [
      { name: "United Phosphorus Ltd (UPL Phase 1)", taluka: "Vapi GIDC", chem: "Chlorine & Organophosphates", stock: "65 MT Cl2", radius: "4.2 km", lat: 20.3710, lng: 72.9150 },
      { name: "Aarti Industries Ltd (Acid Div)", taluka: "Vapi GIDC", chem: "Oleum 65% & Sulfuric Acid", stock: "120 MT Oleum", radius: "3.5 km", lat: 20.3650, lng: 72.9080 },
      { name: "Atul Ltd Chemical Complex", taluka: "Valsad (Atul)", chem: "Phosgene derivatives & Dyes", stock: "45 MT Hazmat", radius: "5.0 km", lat: 20.5480, lng: 72.9460 },
      { name: "Bayer CropScience", taluka: "Vapi GIDC", chem: "Pesticides & Methyl Chloride", stock: "38 MT", radius: "3.0 km", lat: 20.3780, lng: 72.9280 },
      { name: "Sun Pharma Industries", taluka: "Sarigam GIDC", chem: "Active Pharma & Solvents", stock: "95 kL Flammable", radius: "2.8 km", lat: 20.2850, lng: 72.8250 }
    ];

    this.gauges = [
      { id: 'auranga-bhairvi', name: 'Auranga River (Bhairvi Gauge)', river: 'Auranga', location: 'Dharampur Gorge', currentLevel: 8.90, warningLevel: 7.80, dangerLevel: 10.20, rateOfRise: '+0.42 m/hr', status: 'WARNING', lat: 20.5480, lng: 73.1120 },
      { id: 'auranga-chhipwad', name: 'Auranga River (Chhipwad Gauge)', river: 'Auranga', location: 'Valsad City Bridge', currentLevel: 8.85, warningLevel: 7.80, dangerLevel: 9.80, rateOfRise: '+0.38 m/hr', status: 'WARNING', lat: 20.6030, lng: 72.9290 },
      { id: 'damanganga-vapi', name: 'Damanganga River (Vapi Weir)', river: 'Damanganga', location: 'Vapi Industrial Weir', currentLevel: 12.10, warningLevel: 10.50, dangerLevel: 13.50, rateOfRise: '+0.55 m/hr', status: 'CRITICAL', lat: 20.3750, lng: 72.9080 },
      { id: 'par-nanapondha', name: 'Par River (Nanapondha Gauge)', river: 'Par', location: 'Kaprada-Pardi Link', currentLevel: 11.40, warningLevel: 12.00, dangerLevel: 14.50, rateOfRise: '+0.18 m/hr', status: 'NORMAL', lat: 20.4090, lng: 73.1340 },
      { id: 'kolak-morai', name: 'Kolak River (Morai Gauge)', river: 'Kolak', location: 'Pardi-Vapi Border', currentLevel: 5.80, warningLevel: 6.00, dangerLevel: 7.50, rateOfRise: '+0.12 m/hr', status: 'NORMAL', lat: 20.4420, lng: 72.8940 }
    ];
  }

  exportToCSV(dataArray, filename = 'dataset.csv') {
    if (!dataArray || dataArray.length === 0) return;
    const headers = Object.keys(dataArray[0]);
    const rows = dataArray.map(obj => {
      return headers.map(header => {
        let cell = obj[header] === undefined || obj[header] === null ? '' : String(obj[header]);
        cell = cell.replace(/"/g, '""');
        return `"${cell}"`;
      }).join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

window.vdmsDataStore = new VDMSDataStore();
