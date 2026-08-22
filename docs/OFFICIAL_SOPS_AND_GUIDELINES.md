# Official Standard Operating Procedures (SOPs) & Guidelines
## Valsad District Disaster Management Authority (DDMA)
### Compliant with GSDMA, NDMA, CWC, IMD, and DISH Gujarat Protocols

---

## 1. Statutory & Regulatory Framework

The operational procedures documented herein derive authority and compliance from:
1. **The Disaster Management Act, 2005 (Act No. 53 of 2005)** — Mandating District Disaster Management Plans (DDMP) under Section 31.
2. **Gujarat State Disaster Management Act, 2003 (Gujarat Act No. 20 of 2003)** — Establishing GSDMA and District EOC structures.
3. **National Disaster Management Authority (NDMA) Incident Response System (IRS) Guidelines**.
4. **Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989** — Governing Off-Site Emergency Plans for Vapi & Sarigam GIDC chemical units.
5. **Central Water Commission (CWC) Dam Safety & Flood Forecasting Operating Procedures (2024)**.

---

## 2. Hazard-Specific Standard Operating Procedures

### 2.1 Riverine & Flash Flood SOP (Auranga, Damanganga, Par & Kolak Basins)

```mermaid
stateDiagram-v2
    [*] --> Phase1_Watch: Catchment Rain > 50mm / Gauge at 70%
    Phase1_Watch --> Phase2_Warning: Gauge exceeds Warning Level / Discharge > 75k cusecs
    Phase2_Warning --> Phase3_Evacuation: Gauge exceeds Danger Level / Discharge > 1.25 Lakh cusecs
    Phase3_Evacuation --> Phase4_Relief: River recedes below Warning Level
    Phase4_Relief --> [*]: Sanitation, Water Disinfection, Compensation Survey Complete
```

#### Phase 1: Watch & Alert Stage (Trigger: Catchment Rain > 50 mm/3hr OR Gauge > 70% of Warning)
- **Responsible Desk**: Irrigation Flood Control Cell & DEOC Watch Officer.
- **Mandatory Actions**:
  1. Automated telemetry polling frequency increases from 15-minute intervals to continuous 1-minute intervals.
  2. Automated WhatsApp / SMS dispatch to Taluka Mamlatdars (Valsad, Dharampur, Kaprada, Pardi, Vapi).
  3. Pre-activation of Quick Response Teams (QRT) and Aapda Mitra local volunteer leads.
  4. Inspection of drainage gates and dewatering pumps in low-lying wards of Valsad City and Vapi.

#### Phase 2: Warning Stage (Trigger: Gauge exceeds Warning Level OR Madhuban Discharge > 75,000 cusecs)
- **Responsible Desk**: District Collector / Incident Commander & DEOC.
- **Mandatory Actions**:
  1. Automated Common Alerting Protocol (CAP) broadcast sent to all active cell towers within the 2 km buffer zone of the river channel.
  2. Siren activation at Valsad Chhipwad causeway and Vapi Damanganga weir.
  3. SDRF & NDRF pre-positioning orders issued: 1 team to Valsad City, 1 team to Vapi/Kaprada.
  4. Designate primary evacuation shelters (VAL-SH-01 through VAL-SH-08) and notify nodal officers.
  5. Close all low-level causeways and bridges to vehicular traffic via Police barricading.

#### Phase 3: Evacuation & Search/Rescue Stage (Trigger: Gauge exceeds Danger Level OR Madhuban Discharge > 1.25 Lakh cusecs)
- **Responsible Desk**: Incident Commander, NDRF, SDRF, Fire Services & Mamlatdars.
- **Mandatory Actions**:
  1. Mandatory evacuation of all households in critical low-lying zones (Chhipwad, Kailash Road, Hanuman Bhagda, Chala, Salvav).
  2. Motorized FRP and Inflatable rescue boats deployed for waterborne rescue.
  3. Evacuee registration via QR-code system at designated shelters.
  4. Coast Guard Air Station Daman placed on 15-minute airborne rescue standby for marooned rooftops.
  5. Electricity distribution grid (DGVCL) selectively isolated in submerged transformers to prevent electrocution.

#### Phase 4: Post-Flood Relief, Sanitation & Recovery
- **Responsible Desk**: Chief District Health Officer (CDHO), Nagarpalika & Revenue Department.
- **Mandatory Actions**:
  1. Water pipeline chlorination and sample testing across all flood-affected wards.
  2. Distribution of chlorine tablets and ORS packets; surveillance for leptospirosis, cholera, and malaria.
  3. Carcass disposal and lime powder dusting in public thoroughfares.
  4. Joint loss & damage assessment teams (Talati + Gram Sevak + Engineer) commence compensation surveys.

---

### 2.2 Madhuban Dam Controlled Discharge Protocol

1. **Catchment Monitoring**: Telemetry at Kaprada (Gujarat), Peint & Trimbak (Maharashtra) monitors inflow rates.
2. **Rule Curve Adherence**:
   - Up to July 31: Reservoir level maintained at max 76.50 m.
   - Up to August 31: Reservoir level maintained at max 78.00 m.
   - Full Reservoir Level (FRL): **79.86 m**.
3. **Mandatory 3-Hour Advance Notice**:
   - Dam authorities must notify Valsad DEOC, Daman Administration, and downstream municipalities at least 3 hours before opening spillway radial gates exceeding 50,000 cusecs.
   - All gate operations logged digitally with automated SCADA webhook transmission.

---

### 2.3 Cyclone & Coastal Surge SOP (Arabian Sea Coastline)

1. **Pre-Cyclone Watch (72 hrs prior)**:
   - IMD Cyclone tracking bulletin received.
   - Total ban on marine fishing; recall all registered trawlers via Coast Guard & Fisheries VHF channel 16.
2. **Cyclone Alert (48 hrs prior)**:
   - Port Warning Signal No. 3 hoisted at Valsad (Bhagirathi port) and Umbergaon.
   - Multipurpose Cyclone Shelters (MPCS Tithal, MPCS Nargol) unlocked, cleaned, and solar power backups tested.
3. **Cyclone Warning (24 hrs prior)**:
   - Evacuation of kutcha/thatched huts within 1 km of high tide line along Tithal, Nargol, Dehri, and Maroli beaches.
   - Tree cutting squads (Forest + Fire + JCB) pre-positioned on NH-48 and state highways.
4. **Landfall & Post-Landfall**:
   - Complete curfew on coastal roads.
   - Rapid restoration of power transmission corridors, hospitals, and water pumping stations within 6 hours.

---

### 2.4 Major Accident Hazard (MAH) Chemical Industrial SOP (Vapi & Sarigam GIDC)

1. **On-Site to Off-Site Escalation**:
   - If an industrial fire, explosion, or toxic gas leak cannot be contained within the factory boundary within 15 minutes, the Factory Manager triggers the **Off-Site Emergency Plan**.
   - Immediate notification to Vapi GIDC Fire Station (0260-2430333) and DEOC Valsad (02632-243238 / 1077).
2. **Automated Plume Dispersion Modeling**:
   - Real-time wind speed and direction data from the GPCB Vapi meteorological station are fed into the dispersion model.
   - Generates downwind threat ellipse (Toxic Inhalation Hazard - TIH zone).
3. **Targeted Evacuation & Shelter**:
   - Upwind / crosswind evacuation orders broadcast to downwind industrial plots and residential colonies (Chanod, Dungra, Salvav).
   - Deployment of chemical foam tenders, SCBA teams, and Level-A hazmat suits from the Mutual Aid Response Group (MARG).
   - Civil Hospital Valsad and Vapi First Aid Posts prepped with specific antidotes, oxygen manifolds, and burn units.

---

*Compiled by the Valsad District Disaster Management Authority (DDMA) & GSDMA Operations Cell.*
