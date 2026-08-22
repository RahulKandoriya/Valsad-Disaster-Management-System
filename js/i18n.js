/**
 * Comprehensive Multilingual (i18n) Engine for VDMS
 * Primary / Priority Default Language: ગુજરાતી (Gujarati)
 * Seamlessly switchable across Gujarati, Hindi, and English.
 */

class I18nEngine {
  constructor() {
    this.currentLang = localStorage.getItem('vdms-lang') || 'gu'; // Priority Default: Gujarati
    this.subscribers = [];
    this.dictionary = {
      gu: {
        // App Shell & Top Bar
        app_title: "વલસાડ આપત્તિ વ્યવસ્થાપન પ્રણાલી",
        app_subtitle: "જિલ્લા આપાતકાલીન સંચાલન કેન્દ્ર (DEOC) | જીએસડીએમએ અને એનડીએમએ",
        pwa_badge: "VDMS PWA",
        install_app: "📲 એપ ઇન્સ્ટોલ કરો",
        toggle_theme: "થીમ બદલો",
        warning_stage_ticker: "ચેતવણી તબક્કો: મધુબન ડેમ વિસર્જન 1,12,500 ક્યુસેક | ઔરંગા નદી 8.85 મીટર (ભયજનક: 7.80 મીટર)",
        critical_stage_ticker: "કટોકટી તબક્કો: મધુબન ડેમ વિસર્જન > 1.40 લાખ ક્યુસેક | નીચાણવાળા વિસ્તારોમાં તાત્કાલિક સ્થળાંતર ચાલુ",
        normal_stage_ticker: "સામાન્ય તબક્કો: તમામ નદીઓના જળસ્તર નિયંત્રણમાં છે",

        // Nav Items
        nav_command: "કમાન્ડ સેન્ટર",
        nav_map: "જીઆઈએસ નકશો",
        nav_villages: "જોખમી ગામો",
        nav_bridges: "પુલ અને કોઝવે",
        nav_talukas: "તાલુકા જોખમ",
        nav_volunteers: "આપદા મિત્ર",
        nav_historical: "ઐતિહાસિક આપત્તિ",
        nav_sop: "ડિજિટલ એસઓપી",
        nav_resources: "સાધન સામગ્રી",
        nav_shelters: "આશ્રયસ્થાનો",
        nav_hospitals: "હોસ્પિટલ અને સ્વાસ્થ્ય",
        nav_sitrep: "દૈનિક સિટરિપ",
        nav_efficiency: "1/10 ખર્ચ મોડેલ",
        nav_claims: "નુકસાન સહાય",
        nav_data: "ઓપન ડેટા",
        nav_sos: "ઇમરજન્સી SOS",

        // Command Hub
        command_title: "🏛️ ડીઈઓસી એક્ઝિક્યુટિવ કમાન્ડ હબ",
        command_subtitle: "વાસ્તવિક સમયનું જિલ્લા ટેલિમેટ્રી, મધુબન ડેમ સ્કાડા ટ્રેકિંગ અને પૂરના મોજાનું આગોતરું અનુમાન.",
        btn_open_map: "🗺️ ઇન્ટરેક્ટિવ નકશો જુઓ",
        btn_view_sitrep: "📄 લાઇવ સિટરિપ રિપોર્ટ",
        kpi_rain_title: "24 કલાકમાં મહત્તમ વરસાદ",
        kpi_rain_desc: "કપરાડા (ગુજરાતનું ચેરાપુંજી)",
        kpi_dam_title: "મધુબન ડેમ પાણીનો પ્રવાહ",
        kpi_dam_desc: "10 માંથી 8 રેડિયલ દરવાજા ખુલ્લા (3.2 મીટર)",
        kpi_river_title: "ઔરંગા નદી ગેજ (છીપવાડ)",
        kpi_river_desc: "ચેતવણી સ્તર (7.80 મીટર) કરતાં વધુ",
        kpi_evac_title: "સલામત આશ્રયસ્થાનોમાં નાગરિકો",
        kpi_evac_desc: "8 સક્રિય રાહત કેન્દ્રોમાં",

        // Live River Telemetry
        telemetry_section_title: "📡 લાઇવ નદી બેસિન ટેલિમેટ્રી (અવિરત મોનિટરિંગ)",
        telemetry_section_subtitle: "સ્વચાલિત રડાર અને અલ્ટ્રાસોનિક IoT સેન્સર દ્વારા મિલિમીટર ચોકસાઈ સાથે ડેટા સ્વીકારાય છે.",
        rate_of_rise: "વધવાનો દર",
        view_on_map: "નકશા પર જુઓ 📍",
        sim_controls_title: "⚙️ લાઇવ હાઇડ્રોડાયનેમિક સિમ્યુલેશન અને પૂર મોડેલર",
        sim_controls_subtitle: "મધુબન ડેમના દરવાજા અને વરસાદની તીવ્રતા બદલીને પૂરના મોજાની આગોતરી ચેતવણી સમય ચકાસો.",
        sim_dam_label: "મધુબન ડેમ વિસર્જન સિમ્યુલેશન",
        sim_rain_label: "કપરાડા / ધરમપુર કેચમેન્ટમાં વરસાદની તીવ્રતા",
        wave_eta_title: "⏱️ ડાઉનસ્ટ્રીમ પૂરના મોજાનો આગમન સમય (ETA) અને જોખમી વિસ્તાર",
        dam_to_vapi: "મધુબન ડેમ ➔ વાપી શહેર વિયર",
        bhairvi_to_valsad: "ભૈરવી ગેજ ➔ વલસાડ શહેર (છીપવાડ)",
        threatened_wards: "સંભવિત પ્રભાવિત વિસ્તારો",
        threatened_list: "છીપવાડ, કૈલાશ રોડ, હનુમાન ભાગડા, ચલા, સલવાવ",
        btn_trigger_cap: "CAP ચેતવણી મોકલો",

        // GIS Map
        map_title: "🗺️ વલસાડ જિલ્લાનો વાસ્તવિક જીઆઈએસ નકશો",
        map_subtitle: "6 તાલુકાઓ, નદીઓના પ્રવાહ, મધુબન ડેમ, આશ્રયસ્થાનો, વાપી જીઆઈડીસી અને પૂર પ્રભાવિત વિસ્તારોનું સચોટ નિરૂપણ.",
        map_layer_filters: "જીઆઈએસ સ્તર ફિલ્ટર્સ",
        layer_rivers: "🌊 નદીઓ અને મધુબન ડેમ",
        layer_hotspots: "⚠️ સંવેદનશીલ પૂર હોટસ્પોટ્સ",
        layer_bridges: "🌉 પુલ અને કોઝવે",
        layer_shelters: "🏠 રાહત આશ્રયસ્થાનો",
        layer_hospitals: "🏥 ઇમરજન્સી હોસ્પિટલો",
        layer_chemical: "🏭 કેમિકલ ફેક્ટરીઓ (MAH)",
        layer_plume: "💨 ઝેરી ગેસ લિકેજ સિમ્યુલેટર",
        layer_volunteers: "👤 આપદા મિત્ર સ્વયંસેવકો",
        layer_gauges: "📡 IoT નદી સેન્સર્સ",
        layer_inundation: "🌊 સંભવિત ડૂબ ક્ષેત્ર",
        plume_tool_title: "💨 વાપી જીઆઈડીસી ઔદ્યોગિક ઝેરી ગેસ લિકેજ મોડેલર (ALOHA / Gaussian)",
        plume_tool_sub: "પવનની દિશા અને ઝડપ અનુસાર વાયુ પ્રસરણનો વાસ્તવિક નકશા પર વિસ્તાર જુઓ.",
        plume_chem_label: "રાસાયણિક પદાર્થ",
        plume_wind_dir_label: "પવનની દિશા",
        plume_wind_speed_label: "પવનની ઝડપ",
        btn_run_plume: "💨 ગેસ મોડેલ ચલાવો",

        // Vulnerable Villages
        villages_title: "🏘️ સંવેદનશીલ ગામો અને વોર્ડ ડેટાબેઝ",
        villages_subtitle: "35 થી વધુ અતિ સંવેદનશીલ પૂર અને વાવાઝોડા પ્રભાવિત ગામોની વસ્તી, ઐતિહાસિક પાણીની ઊંડાઈ અને સ્થળાંતર માર્ગો.",
        search_villages_placeholder: "ગામ, તાલુકો અથવા સરપંચનું નામ શોધો...",
        filter_all_talukas: "તમામ તાલુકાઓ",
        taluka_valsad: "વલસાડ",
        taluka_pardi: "પારડી",
        taluka_vapi: "વાપી",
        taluka_umbergaon: "ઉમરગામ",
        taluka_dharampur: "ધરમપુર",
        taluka_kaprada: "કપરાડા",
        col_village: "ગામ / વોર્ડ",
        col_hazard: "મુખ્ય આપત્તિ",
        col_pop: "કુલ વસ્તી",
        col_vulnerable: "બાળકો / વૃદ્ધો",
        col_depth: "ઐતિહાસિક પાણી (ફૂટ)",
        col_shelter: "નજીકનું આશ્રયસ્થાન",
        col_sarpanch: "સરપંચ / તલાટી સંપર્ક",
        col_route: "સ્થળાંતર માર્ગ",

        // Bridges & Causeways
        bridges_title: "🌉 પુલ અને કોઝવે ડૂબ મોનિટરિંગ",
        bridges_subtitle: "15 મુખ્ય પુલ અને કોઝવેના જળસ્તર, ડૂબવાની ચેતવણી અને ટ્રાફિક ડાયવર્ઝન માર્ગો.",
        bridge_deck: "ડેક ઊંચાઈ",
        bridge_water_level: "વર્તમાન જળસ્તર",
        bridge_status_closed: "ડૂબમાં / બંધ",
        bridge_status_caution: "સાવચેતી (પાણી ચાલુ)",
        bridge_status_open: "ચાલુ (સામાન્ય)",
        bridge_diversion: "વૈકલ્પિક માર્ગ",

        // Volunteers
        volunteers_title: "👤 આપદા મિત્ર સ્વયંસેવક નેટવર્ક",
        volunteers_subtitle: "પ્રશિક્ષિત આપદા મિત્ર બટાલિયનની કુશળતા, બ્લડ ગ્રુપ, પીપીઈ કીટ અને 1-ક્લિક મોબિલાઇઝેશન.",

        // Taluka Analytics
        talukas_title: "📊 તાલુકા વાઇઝ જોખમ વિશ્લેષણ અને પ્રોફાઇલ",
        talukas_subtitle: "વલસાડ જિલ્લાના તમામ 6 તાલુકાઓનો પૂર, વાવાઝોડું, કેમિકલ અને ફ્લેશ ફ્લડ જોખમ સ્કોર.",

        // Historical Disasters
        historical_title: "📜 ઐતિહાસિક આપત્તિઓ અને શીખેલા પાઠ",
        historical_subtitle: "ભૂતકાળના 6 ગંભીર આપત્તિ બનાવો અને જૂની પદ્ધતિઓ સામે VDMS ટેકનોલોજીના કાયમી ઉકેલો.",

        // SOPs
        sop_title: "⚡ ડિજિટલ એસઓપી અને નિર્ણય વૃક્ષ",
        sop_subtitle: "જીએસડીએમએ અને એનડીએમએ ની માર્ગદર્શિકા મુજબ સ્વચાલિત પગલાં અને ચેકલિસ્ટ.",
        sop_flood_pill: "🌊 નદી પૂર",
        sop_dam_pill: "💧 મધુબન ડેમ",
        sop_chem_pill: "🏭 વાપી હેઝાર્ડ",
        sop_cyclone_pill: "🌀 વાવાઝોડું અને દરિયાકિનારો",
        sop_execution_progress: "ચેકલિસ્ટ અમલીકરણ પ્રગતિ",
        ai_auto_action: "⚡ AI સ્વચાલિત પગલું",
        human_verify: "માનવ ચકાસણી",

        // IDRN Resources
        idrn_title: "🚤 આઈડીઆરએન સાધન સામગ્રી અને સ્માર્ટ ડિસ્પેચ",
        idrn_subtitle: "6 તાલુકાઓમાં ઉપલબ્ધ બોટ, પંપ, જેસીબી, ઓક્સિજન અને ગેસ સૂટની યાદી સાથે સૌથી નજીકના વાહનનું રુટિંગ.",
        search_idrn_placeholder: "રેસ્ક્યુ બોટ, ડીવોટરિંગ પંપ, જેસીબી, એમ્બ્યુલન્સ શોધો...",
        btn_smart_dispatch: "⚡ સ્માર્ટ ડિસ્પેચ",
        active_dispatches_title: "⚡ સક્રિય ફિલ્ડ ડિસ્પેચ (લાઇવ જીપીએસ ફીડ)",

        // Shelters
        shelters_title: "🏠 આશ્રયસ્થાનો અને રાહત કેમ્પ વ્યવસ્થાપન",
        shelters_subtitle: "વાસ્તવિક સમયમાં બેડ ક્ષમતા, ભોજન સામગ્રી ગણતરી અને ત્વરિત ક્યુઆર કોડ ચેક-ઇન સિમ્યુલેટર.",
        shelter_evac_count: "કુલ સ્થળાંતરિત નાગરિકો",
        shelter_meals_count: "તૈયાર ભોજન પેકેટ સ્ટોક",
        shelter_solar_status: "સ્વાયત્ત સોલાર પાવર બેકઅપ",
        shelter_form_title: "📲 ત્વરિત ક્યુઆર ઇવેક્યુઈ ચેક-ઇન",
        select_shelter_label: "આશ્રયસ્થાન પસંદ કરો",
        evac_name_label: "પરિવારના વડા / નાગરિકનું નામ",
        evac_family_count_label: "કુલ પરિવાર સભ્યો",
        btn_register_evac: "⚡ રજીસ્ટર કરો અને ડિજિટલ રાશન ટોકન આપો",
        recent_checkins_title: "તાજેતરનું ચેક-ઇન સ્ટ્રીમ",

        // Health & Hospitals
        hospitals_title: "🏥 આરોગ્ય સુવિધાઓ અને તબીબી સજ્જતા",
        hospitals_subtitle: "સિવિલ હોસ્પિટલ, સીએચસી અને પીએચસીમાં આઈસીયુ બેડ, ઓક્સિજન, સાપ કરડવાની વિરોધી દવા (ASV) અને એમ્બ્યુલન્સ.",
        hosp_beds: "કુલ બેડ",
        hosp_icu: "આઈસીયુ / વેન્ટિલેટર",
        hosp_oxygen: "ઓક્સિજન ક્ષમતા",
        hosp_asv: "એન્ટી-સ્નેક વિનમ (ASV)",
        hosp_ambulance: "108 એમ્બ્યુલન્સ",

        // SitRep
        sitrep_title: "📄 સ્વચાલિત દૈનિક આપત્તિ અહેવાલ (સિટરિપ)",
        sitrep_subtitle: "લાઇવ ડેટાબેઝમાંથી એક જ ક્લિકમાં જીએસડીએમએ અને એનડીએમએ માન્ય પીડીએફ અને સીએસવી અહેવાલ.",
        btn_download_csv: "📥 સત્તાવાર CSV ડાઉનલોડ કરો",
        btn_print_pdf: "🖨️ પ્રિન્ટ / પીડીએફ સેવ કરો",
        btn_transmit_seoc: "⚡ સ્ટેટ EOC ગાંધીનગર મોકલો",

        // 1/10th ROI Model & Bottlenecks
        efficiency_title: "💡 1/10 ટીમ કદ અને 90% ખર્ચ ઘટાડો મોડેલ",
        efficiency_subtitle: "ગણિત આધારિત પુરાવા, માનવશક્તિ વિતરણ અને 8 જટિલ સમસ્યાઓના આધુનિક ટેકનોલોજી આધારિત ઉકેલો.",
        tab_roi_math: "📊 ગાણિતિક ROI અને સ્ટાફ મોડેલ",
        tab_bottlenecks_8: "⚡ 8 જટિલ સમસ્યાઓ અને ટેકનોલોજી ઉકેલ",
        core_team_metric: "મુખ્ય ટીમનું કદ",
        annual_cost_metric: "વાર્ષિક ઓપરેટિંગ ખર્ચ",
        latency_metric: "સરેરાશ પ્રતિભાવ સમય",

        // Damage Claims
        claims_title: "🌾 પશુપાલન અને પાક નુકસાન ડિજિટલ સહાય પોર્ટલ",
        claims_subtitle: "પૂર અને વાવાઝોડાથી પશુ કે પાક નુકસાનના કિસ્સામાં જીઓ-ટેગ ફોટો અપલોડ અને સીધા બેંક ખાતામાં સહાય (DBT).",
        claim_farmer_name: "ખેડૂત / માલધારીનું નામ",
        claim_aadhaar: "આધાર નંબર / 7-12 ખાતા નંબર",
        claim_loss_type: "નુકસાનનો પ્રકાર",
        claim_loss_cattle: "પશુ મૃત્યુ (ગાય/ભેંસ/બળદ)",
        claim_loss_crop: "ખેતી પાક ધોવાણ (ડાંગર/શેરડી/શાકભાજી)",
        claim_loss_house: "કાચું મકાન / છાપરું નુકસાન",
        btn_submit_claim: "⚡ સહાય અરજી સબમિટ કરો",

        // Open Data
        data_title: "📁 સત્તાવાર ઓપન ડેટાસેટ્સ અને દસ્તાવેજ ખજાનો",
        data_subtitle: "વલસાડ આપત્તિ વ્યવસ્થાપનના તમામ 11 સત્તાવાર સીએસવી ડેટાસેટ્સ બ્રાઉઝરમાં જુઓ અને ડાઉનલોડ કરો.",

        // Citizen SOS
        sos_title: "🚨 ઇમરજન્સી SOS અને આપદા મિત્ર પોર્ટલ",
        sos_subtitle: "24x7 કન્ટ્રોલ રૂમ નંબર, નજીકનું સૌથી ઊંચું આશ્રયસ્થાન અને ઓફલાઇન એસએમએસ મોકલવાનું સાધન.",
        btn_locate_shelter: "📍 સૌથી નજીકનું સલામત આશ્રયસ્થાન શોધો",
        btn_send_offline_sms: "📲 ઓફલાઇન SOS SMS મોકલો",

        // Common Alerting Protocol Modal
        cap_modal_title: "📢 કોમન એલર્ટિંગ પ્રોટોકોલ (CAP) મલ્ટિચેનલ બ્રોડકાસ્ટ",
        cap_modal_desc: "વલસાડ જિલ્લાના નિર્ધારિત જોખમી ક્ષેત્રના તમામ મોબાઇલ ફોન પર તત્કાલ આપાતકાલીન મેસેજ મોકલો.",
        cap_target_channels: "લક્ષિત પ્રસારણ માધ્યમો",
        cap_msg_label: "ચેતવણી સંદેશ (Message)",
        btn_cancel: "રદ કરો",
        btn_broadcast_now: "🚀 હમણાં જ પ્રસારિત કરો",

        // Live Realtime Telemetry & Weather
        live_sync_title: "🔴 લાઇવ રિયલટાઇમ ડેટા ફીડ",
        live_sync_connected: "કનેક્ટેડ (Open-Meteo & GloFAS)",
        live_sync_syncing: "લાઇવ ડેટા અપડેટ થઈ રહ્યો છે...",
        live_sync_cached: "ઓફલાઇન કેશ ડેટા",
        live_sync_simulated: "હાઇડ્રોડાયનેમિક સિમ્યુલેશન મોડ",
        btn_sync_now: "🔄 ડેટા રિફ્રેશ કરો",
        btn_switch_live: "🔴 લાઇવ ફીડ",
        btn_switch_sim: "🧪 સિમ્યુલેશન",
        btn_data_sources: "📡 ડેટા સ્ત્રોત વિગત",
        btn_open_radar: "🛰️ લાઇવ રડાર અને અનુમાન",
        live_weather_title: "🌤️ વલસાડ જિલ્લો - વાસ્તવિક હવામાન અને વરસાદ",
        live_radar_title: "🛰️ લાઇવ ડોપ્લર વરસાદ રડાર અને વાદળો",
        cyclone_alert_badge: "🌀 ચક્રવાત / લો પ્રેશર એલર્ટ",
        barometric_pressure: "વાતાવરણીય દબાણ",
        wind_vector: "પવનની ઝડપ અને દિશા",
        live_7day_forecast: "આગામી 7 દિવસનું વરસાદ અનુમાન",
        data_source_modal_title: "📡 રીઅલટાઇમ ડેટા ફીડ્સ અને ટેલિમેટ્રી સ્ત્રોત",
        glofas_discharge: "ગ્લોફાસ નદી પ્રવાહ",
        humidity: "ભેજ",
        feels_like: "અનુભવાતું તાપમાન",
        rain_rate: "વરસાદનો દર",
        view_forecast: "વિગતવાર અનુમાન",
        search_command_placeholder: "શોધો: ગામ, પુલ, હોસ્પિટલ, આશ્રયસ્થાન, એસઓપી... (Cmd+K)",
        search_quick_actions: "ઝડપી પગલાં",
        search_villages_group: "સંવેદનશીલ ગામો",
        search_bridges_group: "પુલ અને કોઝવે",
        search_hospitals_group: "ઇમરજન્સી હોસ્પિટલો",
        search_shelters_group: "રાહત આશ્રયસ્થાનો",
        search_volunteers_group: "આપદા મિત્ર સ્વયંસેવકો",
        search_sops_group: "ડિજિટલ એસઓપી માર્ગદર્શિકા",
        nav_more_services: "વધુ સેવાઓ",
        btn_siren_tool: "🚨 સાયરન અને વોઇસ",
        siren_modal_title: "🚨 ડીઈઓસી ઈમરજન્સી સાયરન અને વોઈસ એનાઉન્સર",
        siren_modal_desc: "વેબ ઓડિયો સિન્થેસાઇઝર દ્વારા 100% ઓફલાઇન આપત્તિ સાયરન અને ગુજરાતી વોઇસ બ્રોડકાસ્ટ.",
        siren_type_evac: "⚠️ હાઈ-લો સ્થળાંતર સાયરન (Evacuation Siren)",
        siren_type_allclear: "✅ ઓલ-ક્લિયર શાંતિ સાયરન (All Clear Chime)",
        siren_type_speech: "📢 ગુજરાતી વોઈસ એનાઉન્સમેન્ટ (Voice Alert)",
        btn_play_sound: "🔊 સાયરન વગાડો",
        btn_stop_sound: "⏹️ સાયરન બંધ કરો",
        pwa_offline_warning: "⚠️ ઓફલાઇન મોડ સક્રિય - કેશ્ડ ડેટાબેઝ અને જીઆઈએસ નકશો કાર્યરત છે.",
        pwa_online_connected: "🟢 ઓનલાઇન કનેક્ટેડ - લાઇવ સ્કાડા અને વેધર ફીડ્સ સક્રિય.",
        ios_install_title: "📲 આઇફોન / આઇપેડ પર VDMS એપ ઇન્સ્ટોલ કરો",
        ios_install_step1: "1. સફારી બ્રાઉઝરના તળિયે 'Share' (શેર) આઇકોન ⎋ પર ટેપ કરો.",
        ios_install_step2: "2. નીચે સ્ક્રોલ કરીને 'Add to Home Screen' (+) પસંદ કરો.",
        ios_install_step3: "3. હોમ સ્ક્રીન પરથી સીધી 100% ઓફલાઇન એપ વાપરો!",
        more_sheet_title: "✨ તમામ આપત્તિ વ્યવસ્થાપન મોડ્યુલ્સ",
        more_sheet_sub: "વલસાડ જિલ્લા આપત્તિ પ્રણાલીના તમામ ઓપરેશનલ સાધનો.",
        marine_coastal_title: "🌊 દરિયાકાંઠો અને માછીમાર સુરક્ષા (Arabian Sea)",
        wave_height: "મોજાની ઊંચાઈ",
        swell_waves: "સ્વેલ મોજા",
        wave_period: "મોજાનો સમયગાળો",
        sea_state: "દરિયાની સ્થિતિ",
        fishermen_advisory: "માછીમારો માટે ચેતવણી",
        fishermen_red_alert: "🚨 દરિયામાં ન જવાની લાલ ચેતવણી (Red Alert)",
        fishermen_caution: "⚠️ સાવચેતીપૂર્વક કામગીરી (Caution)",
        fishermen_safe: "✅ દરિયો શાંત / સામાન્ય (Safe)",
        air_quality_title: "🏭 વાપી જીઆઈડીસી ઔદ્યોગિક હવા ગુણવત્તા & કેમિકલ સેન્સર",
        so2_gas: "સલ્ફર ડાયોક્સાઇડ (SO₂)",
        no2_gas: "નાઇટ્રોજન ડાયોક્સાઇડ (NO₂)",
        co_gas: "કાર્બન મોનોક્સાઇડ (CO)",
        pm25_dust: "પીએમ 2.5 (PM2.5)",
        pm10_dust: "પીએમ 10 (PM10)",
        ozone_gas: "ઓઝોન (O₃)",
        soil_saturation_title: "🌱 કેચમેન્ટ જમીન સંતૃપ્તિ અને રનઓફ ઇન્ડેક્સ",
        soil_moisture: "જમીનમાં ભેજ",
        runoff_coefficient: "સપાટી રનઓફ ગુણાંક",
        seismic_monitor_title: "🌍 ભૂકંપ મોનિટરિંગ (Seismic Watch)",
        seismic_status_normal: "ગ્રીન - દક્ષિણ ગુજરાત ક્ષેત્રમાં કોઈ તાજેતરનો ભૂકંપ નથી",
        high_tide_backflow_alert: "🌊 હાઇ ટાઇડ બેકફ્લો: ઔરંગા અને દમણગંગા મુખ પર ભરતીના પાણીનો વળતો પ્રવાહ",
        btn_close: "બંધ કરો"
      },

      hi: {
        // App Shell & Top Bar
        app_title: "वलसाड आपदा प्रबंधन प्रणाली",
        app_subtitle: "जिला आपातकालीन संचालन केंद्र (DEOC) | GSDMA एवं NDMA",
        pwa_badge: "VDMS PWA",
        install_app: "📲 ऐप इंस्टॉल करें",
        toggle_theme: "थीम बदलें",
        warning_stage_ticker: "चेतावनी चरण: मधुबन बांध डिस्चार्ज 1,12,500 क्यूसेक | औरंगा नदी 8.85 मीटर (चेतावनी: 7.80 मीटर)",
        critical_stage_ticker: "आपातकालीन चरण: मधुबन बांध डिस्चार्ज > 1.40 लाख क्यूसेक | निचले इलाकों में तत्काल निकासी जारी",
        normal_stage_ticker: "सामान्य चरण: सभी नदियों का जलस्तर नियंत्रण में है",

        // Nav Items
        nav_command: "कमांड सेंटर",
        nav_map: "जीआईएस नक्शा",
        nav_villages: "संवेदनशील गांव",
        nav_bridges: "पुल और कॉजवे",
        nav_talukas: "तालुका जोखिम",
        nav_volunteers: "आपदा मित्र",
        nav_historical: "ऐतिहासिक आपदाएं",
        nav_sop: "डिजिटल एसओपी",
        nav_resources: "संसाधन ग्रिड",
        nav_shelters: "राहत आश्रय",
        nav_hospitals: "अस्पताल व स्वास्थ्य",
        nav_sitrep: "दैनिक सिटरिप",
        nav_efficiency: "1/10 लागत मॉडल",
        nav_claims: "नुकसान सहायता",
        nav_data: "ओपन डेटा",
        nav_sos: "आपातकालीन SOS",

        // Command Hub
        command_title: "🏛️ डीईओसी कार्यकारी कमांड हब",
        command_subtitle: "वास्तविक समय का जिला टेलीमेट्री, मधुबन बांध स्काडा ट्रैकिंग और बाढ़ की अग्रिम लहर का पूर्वानुमान।",
        btn_open_map: "🗺️ इंटरैक्टिव नक्शा देखें",
        btn_view_sitrep: "📄 लाइव सिटरिप रिपोर्ट",
        kpi_rain_title: "24 घंटे में अधिकतम वर्षा",
        kpi_rain_desc: "कपराडा (गुजरात का चेरापूंजी)",
        kpi_dam_title: "मधुबन बांध जल प्रवाह",
        kpi_dam_desc: "10 में से 8 रेडियल गेट खुले (3.2 मीटर)",
        kpi_river_title: "औरंगा नदी गेज (छिपवाड़)",
        kpi_river_desc: "चेतावनी स्तर (7.80 मीटर) से अधिक",
        kpi_evac_title: "सुरक्षित आश्रयों में नागरिक",
        kpi_evac_desc: "8 सक्रिय राहत शिविरों में",

        // Live River Telemetry
        telemetry_section_title: "📡 लाइव नदी बेसिन टेलीमेट्री (निरंतर मॉनिटरिंग)",
        telemetry_section_subtitle: "स्वचालित रडार और अल्ट्रासोनिक IoT सेंसर द्वारा मिलीमीटर सटीकता के साथ डेटा प्राप्त होता है।",
        rate_of_rise: "बढ़ने की दर",
        view_on_map: "नक्शे पर देखें 📍",
        sim_controls_title: "⚙️ लाइव हाइड्रोडायनामिक सिमुलेशन और बाढ़ मॉडलर",
        sim_controls_subtitle: "मधुबन बांध के गेट और बारिश की तीव्रता बदलकर बाढ़ की अग्रिम चेतावनी समय की जांच करें।",
        sim_dam_label: "मधुबन बांध डिस्चार्ज सिमुलेशन",
        sim_rain_label: "कपराडा / धरमपुर कैचमेंट में बारिश की तीव्रता",
        wave_eta_title: "⏱️ डाउनस्ट्रीम बाढ़ की लहर का आगमन समय (ETA) और प्रभावित क्षेत्र",
        dam_to_vapi: "मधुबन बांध ➔ वापी शहर वियर",
        bhairvi_to_valsad: "भैरवी गेज ➔ वलसाड शहर (छिपवाड़)",
        threatened_wards: "संभावित प्रभावित क्षेत्र",
        threatened_list: "छिपवाड़, कैलाश रोड, हनुमान भागड़ा, चला, सलवाव",
        btn_trigger_cap: "CAP चेतावनी भेजें",

        // GIS Map
        map_title: "🗺️ वलसाड जिले का वास्तविक जीआईएस नक्शा",
        map_subtitle: "6 तालुकों, नदियों, मधुबन बांध, आश्रयों, वापी जीआईडीसी और बाढ़ क्षेत्रों का सटीक नक्शा।",
        map_layer_filters: "जीआईएस परतें (Filters)",
        layer_rivers: "🌊 नदियां और मधुबन बांध",
        layer_hotspots: "⚠️ संवेदनशील बाढ़ हॉटस्पॉट",
        layer_bridges: "🌉 पुल और कॉजवे",
        layer_shelters: "🏠 राहत आश्रय",
        layer_hospitals: "🏥 आपातकालीन अस्पताल",
        layer_chemical: "🏭 रासायनिक उद्योग (MAH)",
        layer_plume: "💨 जहरीली गैस रिसाव मॉडलर",
        layer_volunteers: "👤 आपदा मित्र स्वयंसेवक",
        layer_gauges: "📡 IoT नदी सेंसर",
        layer_inundation: "🌊 संभावित जलमग्न क्षेत्र",
        plume_tool_title: "💨 वापी जीआईडीसी औद्योगिक गैस रिसाव मॉडलर (ALOHA / Gaussian)",
        plume_tool_sub: "हवा की दिशा और गति के अनुसार जहरीली गैस के फैलाव का वास्तविक नक्शा देखें।",
        plume_chem_label: "रासायनिक पदार्थ",
        plume_wind_dir_label: "हवा की दिशा",
        plume_wind_speed_label: "हवा की गति",
        btn_run_plume: "💨 गैस मॉडल चलाएं",

        // Vulnerable Villages
        villages_title: "🏘️ संवेदनशील गांव और वार्ड डेटाबेस",
        villages_subtitle: "35 से अधिक बाढ़ और चक्रवात प्रभावित गांवों की जनसंख्या, ऐतिहासिक जल भराव और निकासी मार्ग।",
        search_villages_placeholder: "गांव, तालुका या सरपंच का नाम खोजें...",
        filter_all_talukas: "सभी तालुकाएं",
        taluka_valsad: "वलसाड",
        taluka_pardi: "पारडी",
        taluka_vapi: "वापी",
        taluka_umbergaon: "उमरगाम",
        taluka_dharampur: "धरमपुर",
        taluka_kaprada: "कपराडा",
        col_village: "गांव / वार्ड",
        col_hazard: "मुख्य आपदा",
        col_pop: "कुल जनसंख्या",
        col_vulnerable: "बच्चे / वृद्ध",
        col_depth: "ऐतिहासिक गहराई (फीट)",
        col_shelter: "निकटतम आश्रय",
        col_sarpanch: "सरपंच / तलाटी संपर्क",
        col_route: "निकासी मार्ग",

        // Bridges & Causeways
        bridges_title: "🌉 पुल और कॉजवे जल भराव मॉनिटरिंग",
        bridges_subtitle: "15 प्रमुख पुलों के जलस्तर, जलमग्न चेतावनी और ट्रैफिक डायवर्जन रूट।",
        bridge_deck: "डेक ऊंचाई",
        bridge_water_level: "वर्तमान जलस्तर",
        bridge_status_closed: "जलमग्न / बंद",
        bridge_status_caution: "सावधानी (जलस्तर तेज)",
        bridge_status_open: "खुला (सामान्य)",
        bridge_diversion: "वैकल्पिक मार्ग",

        // Volunteers
        volunteers_title: "👤 आपदा मित्र स्वयंसेवक नेटवर्क",
        volunteers_subtitle: "प्रशिक्षित आपदा मित्र टीम की क्षमता, ब्लड ग्रुप, पीपीई किट और त्वरित मोबिलाइजेशन।",

        // Taluka Analytics
        talukas_title: "📊 तालुका जोखिम विश्लेषण और प्रोफ़ाइल",
        talukas_subtitle: "वलसाड जिले के सभी 6 तालुकों का बाढ़, चक्रवात, केमिकल और फ्लैश फ्लड जोखिम स्कोर।",

        // Historical Disasters
        historical_title: "📜 ऐतिहासिक आपदाएं और सीखे गए सबक",
        historical_subtitle: "विगत 6 गंभीर आपदाएं और पुरानी विफलताओं के विरुद्ध VDMS तकनीक के स्थायी समाधान।",

        // SOPs
        sop_title: "⚡ डिजिटल एसओपी और निर्णय वृक्ष",
        sop_subtitle: "GSDMA और NDMA के दिशा-निर्देशों के अनुसार स्वचालित कदम और चेकलिस्ट।",
        sop_flood_pill: "🌊 नदी बाढ़",
        sop_dam_pill: "💧 मधुबन बांध",
        sop_chem_pill: "🏭 वापी रासायनिक खतरा",
        sop_cyclone_pill: "🌀 चक्रवात व तटीय लहरें",
        sop_execution_progress: "चेकलिस्ट निष्पादन प्रगति",
        ai_auto_action: "⚡ AI स्वचालित कार्रवाई",
        human_verify: "मानव सत्यापन",

        // IDRN Resources
        idrn_title: "🚤 IDRN संसाधन और स्मार्ट डिस्पैच",
        idrn_subtitle: "6 तालुकों में उपलब्ध नाव, पंप, जेसीबी, ऑक्सीजन और गैस सूट के साथ निकटतम वाहन का रूटिंग।",
        search_idrn_placeholder: "बचाव नाव, पंप, जेसीबी, एम्बुलेंस खोजें...",
        btn_smart_dispatch: "⚡ स्मार्ट डिस्पैच",
        active_dispatches_title: "⚡ सक्रिय फील्ड डिस्पैच (लाइव जीपीएस फीड)",

        // Shelters
        shelters_title: "🏠 आश्रय और राहत शिविर प्रबंधन",
        shelters_subtitle: "वास्तविक समय में बेड क्षमता, भोजन सामग्री गणना और त्वरित क्यूआर कोड चेक-इन सिमुलेटर।",
        shelter_evac_count: "कुल आश्रित नागरिक",
        shelter_meals_count: "तैयार भोजन पैकेट स्टॉक",
        shelter_solar_status: "सौर ऊर्जा बैकअप",
        shelter_form_title: "📲 त्वरित क्यूआर चेक-इन",
        select_shelter_label: "आश्रय चुनें",
        evac_name_label: "परिवार प्रमुख का नाम",
        evac_family_count_label: "परिवार के कुल सदस्य",
        btn_register_evac: "⚡ पंजीकृत करें और डिजिटल राशन टोकन जारी करें",
        recent_checkins_title: "हाल का चेक-इन स्ट्रीम",

        // Health & Hospitals
        hospitals_title: "🏥 स्वास्थ्य सुविधाएं और चिकित्सा तैयारी",
        hospitals_subtitle: "सिविल अस्पताल, सीएचसी और पीएचसी में आईसीयू बेड, ऑक्सीजन और एंटी-वेनम की स्थिति।",
        hosp_beds: "कुल बेड",
        hosp_icu: "आईसीयू / वेंटिलेटर",
        hosp_oxygen: "ऑक्सीजन क्षमता",
        hosp_asv: "एंटी-स्नेक वेनम (ASV)",
        hosp_ambulance: "108 एम्बुलेंस",

        // SitRep
        sitrep_title: "📄 स्वचालित दैनिक आपदा रिपोर्ट (सिटरिप)",
        sitrep_subtitle: "लाइव डेटाबेस से एक क्लिक में GSDMA और NDMA स्वीकृत पीडीएफ और सीएसवी रिपोर्ट।",
        btn_download_csv: "📥 आधिकारिक CSV डाउनलोड करें",
        btn_print_pdf: "🖨️ प्रिंट / पीडीएफ सेव करें",
        btn_transmit_seoc: "⚡ राज्य EOC गांधीनगर प्रेषित करें",

        // 1/10th ROI Model & Bottlenecks
        efficiency_title: "💡 1/10 टीम आकार और 90% लागत कटौती मॉडल",
        efficiency_subtitle: "गणितीय प्रमाण, जनशक्ति आवंटन और 8 गंभीर समस्याओं के आधुनिक तकनीकी समाधान।",
        tab_roi_math: "📊 गणितीय ROI और स्टाफ मॉडल",
        tab_bottlenecks_8: "⚡ 8 गंभीर समस्याएं और तकनीकी समाधान",
        core_team_metric: "कोर टीम का आकार",
        annual_cost_metric: "वार्षिक संचालन लागत",
        latency_metric: "औसत प्रतिक्रिया समय",

        // Damage Claims
        claims_title: "🌾 पशुधन और फसल नुकसान डिजिटल मुआवजा पोर्टल",
        claims_subtitle: "बाढ़ और चक्रवात से हुए नुकसान की जियो-टैग फोटो अपलोड और सीधे बैंक खाते में सहायता (DBT)।",
        claim_farmer_name: "किसान / पशुपालक का नाम",
        claim_aadhaar: "आधार नंबर / खतौनी खाता संख्या",
        claim_loss_type: "नुकसान का प्रकार",
        claim_loss_cattle: "पशु हानि (गाय/भैंस/बैल)",
        claim_loss_crop: "फसल नुकसान (धान/गन्ना/सब्जियां)",
        claim_loss_house: "कच्चा मकान / छत क्षति",
        btn_submit_claim: "⚡ सहायता आवेदन जमा करें",

        // Open Data
        data_title: "📁 आधिकारिक ओपन डेटासेट और दस्तावेज कोष",
        data_subtitle: "वलसाड आपदा प्रबंधन के सभी 11 आधिकारिक सीएसवी डेटासेट ब्राउज़र में देखें और डाउनलोड करें।",

        // Citizen SOS
        sos_title: "🚨 आपातकालीन SOS और नागरिक सहायता",
        sos_subtitle: "24x7 हेल्पलाइन नंबर, निकटतम ऊंचा सुरक्षित आश्रय और ऑफलाइन एसएमएस भेजने का टूल।",
        btn_locate_shelter: "📍 निकटतम सुरक्षित आश्रय खोजें",
        btn_send_offline_sms: "📲 ऑफलाइन SOS SMS भेजें",

        // Common Alerting Protocol Modal
        cap_modal_title: "📢 कॉमन अलर्टिंग प्रोटोकॉल (CAP) बहु-माध्यम प्रसारण",
        cap_modal_desc: "वलसाड जिले के चिन्हित खतरे वाले क्षेत्र के सभी मोबाइलों पर तत्काल आपात संदेश भेजें।",
        cap_target_channels: "लक्षित प्रसारण माध्यम",
        cap_msg_label: "चेतावनी संदेश (Message)",
        btn_cancel: "रद्द करें",
        btn_broadcast_now: "🚀 अभी प्रसारित करें",

        // Live Realtime Telemetry & Weather
        live_sync_title: "🔴 लाइव रियलटाइम डेटा फीड",
        live_sync_connected: "कनेक्टेड (Open-Meteo & GloFAS)",
        live_sync_syncing: "लाइव डेटा अपडेट हो रहा है...",
        live_sync_cached: "ऑफ़लाइन कैश्ड डेटा",
        live_sync_simulated: "हाइड्रोडायनामिक सिमुलेशन मोड",
        btn_sync_now: "🔄 डेटा रिफ्रेश करें",
        btn_switch_live: "🔴 लाइव फीड",
        btn_switch_sim: "🧪 सिमुलेशन",
        btn_data_sources: "📡 डेटा स्रोत विवरण",
        btn_open_radar: "🛰️ लाइव रडार व पूर्वानुमान",
        live_weather_title: "🌤️ वलसाड जिला - वास्तविक मौसम और वर्षा",
        live_radar_title: "🛰️ लाइव डॉपलर वर्षा रडार और बादल",
        cyclone_alert_badge: "🌀 चक्रवात / कम दबाव अलर्ट",
        barometric_pressure: "वायुमंडलीय दबाव",
        wind_vector: "हवा की गति और दिशा",
        live_7day_forecast: "आगामी 7 दिनों का वर्षा पूर्वानुमान",
        data_source_modal_title: "📡 रियलटाइम डेटा फीड्स और टेलीमेट्री स्रोत",
        glofas_discharge: "ग्लोफास नदी प्रवाह",
        humidity: "आर्द्रता",
        feels_like: "अनुभूत तापमान",
        rain_rate: "वर्षा दर",
        view_forecast: "विस्तृत पूर्वानुमान",
        search_command_placeholder: "खोजें: गांव, पुल, अस्पताल, आश्रय, एसओपी... (Cmd+K)",
        search_quick_actions: "त्वरित कार्य",
        search_villages_group: "संवेदनशील गांव",
        search_bridges_group: "पुल और कॉजवे",
        search_hospitals_group: "आपातकालीन अस्पताल",
        search_shelters_group: "राहत आश्रय स्थल",
        search_volunteers_group: "आपदा मित्र स्वयंसेवक",
        search_sops_group: "डिजिटल एसओपी दिशानिर्देश",
        nav_more_services: "अधिक सेवाएं",
        btn_siren_tool: "🚨 सायरन एवं वॉयस",
        siren_modal_title: "🚨 डीईओसी आपातकालीन सायरन एवं वॉयस उद्घोषक",
        siren_modal_desc: "वेब ऑडियो सिंथेसाइज़र द्वारा 100% ऑफ़लाइन आपदा सायरन और हिंदी वॉइस ब्रॉडकास्ट।",
        siren_type_evac: "⚠️ हाई-लो निकासी सायरन (Evacuation Siren)",
        siren_type_allclear: "✅ ऑल-क्लियर शांति सायरन (All Clear Chime)",
        siren_type_speech: "📢 हिन्दी वॉइस उद्घोषणा (Voice Alert)",
        btn_play_sound: "🔊 सायरन बजाएं",
        btn_stop_sound: "⏹️ सायरन बंद करें",
        pwa_offline_warning: "⚠️ ऑफ़लाइन मोड सक्रिय - कैश्ड डेटाबेस और जीआईएस मैप सक्रिय है।",
        pwa_online_connected: "🟢 ऑनलाइन कनेक्टेड - लाइव स्काडा और मौसम फ़ीड सक्रिय।",
        ios_install_title: "📲 आईफोन / आईपैड पर VDMS ऐप इंस्टॉल करें",
        ios_install_step1: "1. सफारी ब्राउज़र के नीचे 'Share' आइकन ⎋ पर टैप करें।",
        ios_install_step2: "2. नीचे स्क्रॉल करके 'Add to Home Screen' (+) चुनें।",
        ios_install_step3: "3. होम स्क्रीन से सीधे 100% ऑफ़लाइन ऐप का उपयोग करें!",
        more_sheet_title: "✨ सभी आपदा प्रबंधन मॉड्यूल",
        more_sheet_sub: "वलसाड जिला आपदा प्रणाली के सभी परिचालन उपकरण।",
        marine_coastal_title: "🌊 तटीय समुद्र एवं मछुआरा सुरक्षा (Arabian Sea)",
        wave_height: "लहरों की ऊंचाई",
        swell_waves: "स्वेल लहरें",
        wave_period: "लहरों की अवधि",
        sea_state: "समुद्र की स्थिति",
        fishermen_advisory: "मछुआरों के लिए चेतावनी",
        fishermen_red_alert: "🚨 समुद्र में न जाने की लाल चेतावनी (Red Alert)",
        fishermen_caution: "⚠️ सावधानीपूर्वक संचालन (Caution)",
        fishermen_safe: "✅ समुद्र शांत / सामान्य (Safe)",
        air_quality_title: "🏭 वापी जीआईडीसी औद्योगिक वायु गुणवत्ता एवं गैस सेंसर",
        so2_gas: "सल्फर डाइऑक्साइड (SO₂)",
        no2_gas: "नाइट्रोजन डाइऑक्साइड (NO₂)",
        co_gas: "कार्बन मोनोऑक्साइड (CO)",
        pm25_dust: "पीएम 2.5 (PM2.5)",
        pm10_dust: "पीएम 10 (PM10)",
        ozone_gas: "ओजोन (O₃)",
        soil_saturation_title: "🌱 कैचमेंट मृदा संतृप्ति एवं अपवाह सूचकांक",
        soil_moisture: "मिट्टी में नमी",
        runoff_coefficient: "सतही अपवाह गुणांक",
        seismic_monitor_title: "🌍 भूकंप निगरानी (Seismic Watch)",
        seismic_status_normal: "ग्रीन - दक्षिण गुजरात क्षेत्र में कोई हालिया भूकंप नहीं",
        high_tide_backflow_alert: "🌊 हाई टाइड बैकफ्लो: औरंगा व दमनगंगा मुहाने पर ज्वार के पानी का बैकफ्लो",
        btn_close: "बंद करें"
      },

      en: {
        // App Shell & Top Bar
        app_title: "Valsad Disaster Management System",
        app_subtitle: "District Emergency Operations Centre (DEOC) | GSDMA & NDMA",
        pwa_badge: "VDMS PWA",
        install_app: "📲 Install App",
        toggle_theme: "Toggle Theme",
        warning_stage_ticker: "WARNING STAGE: Madhuban Dam Outflow 112,500 Cfs | Auranga River 8.85m (Warning: 7.80m)",
        critical_stage_ticker: "CRITICAL STAGE: Madhuban Dam Outflow > 140,000 Cfs | Immediate Evacuation Underway",
        normal_stage_ticker: "NORMAL STAGE: All River Basins and Dam Discharges within Safe Limits",

        // Nav Items
        nav_command: "Command Hub",
        nav_map: "GIS Map",
        nav_villages: "Vulnerable Villages",
        nav_bridges: "Bridges & Causeways",
        nav_talukas: "Taluka Analytics",
        nav_volunteers: "Aapda Mitra",
        nav_historical: "Disaster Timeline",
        nav_sop: "Digital SOPs",
        nav_resources: "IDRN Grid",
        nav_shelters: "Shelters",
        nav_hospitals: "Hospitals & Health",
        nav_sitrep: "Daily SitRep",
        nav_efficiency: "1/10th ROI",
        nav_claims: "Damage Claims",
        nav_data: "Open Data",
        nav_sos: "Emergency SOS",

        // Command Hub
        command_title: "🏛️ DEOC Executive Command Hub",
        command_subtitle: "Real-time district telemetry, automated Madhuban Dam SCADA tracking, and predictive flood wave projection.",
        btn_open_map: "🗺️ Open Interactive Map",
        btn_view_sitrep: "📄 View Live SitRep",
        kpi_rain_title: "Peak 24h Catchment Rain",
        kpi_rain_desc: "Kaprada (Cherrapunji of Gujarat)",
        kpi_dam_title: "Madhuban Dam Outflow",
        kpi_dam_desc: "8 of 10 Radial Gates Open (3.2m)",
        kpi_river_title: "Auranga Gauge (Chhipwad)",
        kpi_river_desc: "Exceeds Warning Level (7.80m)",
        kpi_evac_title: "Evacuees in Safe Shelters",
        kpi_evac_desc: "Across 8 Active Relief Camps",

        // Live River Telemetry
        telemetry_section_title: "📡 Live River Basin Telemetry (Continuous Ingestion)",
        telemetry_section_subtitle: "Autonomous radar and ultrasonic IoT gauges reporting with millimetric precision.",
        rate_of_rise: "Rate of Rise",
        view_on_map: "View on Map 📍",
        sim_controls_title: "⚙️ Live Hydrodynamic Simulation & Inundation Modeler",
        sim_controls_subtitle: "Adjust Madhuban Dam gate discharges and rainfall intensity to observe flood wave travel times and auto-alerts.",
        sim_dam_label: "Madhuban Dam Discharge Simulation",
        sim_rain_label: "Catchment Rain Intensity (Kaprada / Dharampur)",
        wave_eta_title: "⏱️ Downstream Flood Wave ETA & Hazard Polygon",
        dam_to_vapi: "Madhuban Dam ➔ Vapi City Weir",
        bhairvi_to_valsad: "Bhairvi Gauge ➔ Valsad City (Chhipwad)",
        threatened_wards: "Threatened Low-Lying Wards",
        threatened_list: "Chhipwad, Kailash Rd, Hanuman Bhagda, Chala, Salvav",
        btn_trigger_cap: "Trigger CAP Alert",

        // GIS Map
        map_title: "🗺️ Interactive GIS Map of Valsad District",
        map_subtitle: "Accurate geospatial replication of Valsad district with 6 talukas, river channels, Madhuban Dam, shelters, and flood inundation zones.",
        map_layer_filters: "GIS Layer Filters",
        layer_rivers: "🌊 River Basins & Dam",
        layer_hotspots: "⚠️ Flood Hotspots",
        layer_bridges: "🌉 Bridges & Causeways",
        layer_shelters: "🏠 Evacuation Shelters",
        layer_hospitals: "🏥 Emergency Hospitals",
        layer_chemical: "🏭 MAH Chemical Facilities",
        layer_plume: "💨 Toxic Gas Plume Modeler",
        layer_volunteers: "👤 Aapda Mitra Volunteers",
        layer_gauges: "📡 IoT River Sensors",
        layer_inundation: "🌊 Inundation Footprint",
        plume_tool_title: "💨 Vapi GIDC Toxic Gas Plume Dispersion Modeler (ALOHA / Gaussian)",
        plume_tool_sub: "Simulate real-time toxic gas dispersion envelopes based on live meteorological wind vectors.",
        plume_chem_label: "Chemical Substance",
        plume_wind_dir_label: "Wind Direction",
        plume_wind_speed_label: "Wind Speed",
        btn_run_plume: "💨 Run Plume Modeler",

        // Vulnerable Villages
        villages_title: "🏘️ Vulnerable Villages & Low-Lying Wards Directory",
        villages_subtitle: "Deep database of 35+ high-risk flood & cyclone villages with populations, historical flood depths, and designated evacuation routes.",
        search_villages_placeholder: "Search village, taluka, or Sarpanch name...",
        filter_all_talukas: "All Talukas",
        taluka_valsad: "Valsad",
        taluka_pardi: "Pardi",
        taluka_vapi: "Vapi",
        taluka_umbergaon: "Umbergaon",
        taluka_dharampur: "Dharampur",
        taluka_kaprada: "Kaprada",
        col_village: "Village / Ward",
        col_hazard: "Primary Hazard",
        col_pop: "Total Population",
        col_vulnerable: "Kids / Elderly",
        col_depth: "Historical Depth (ft)",
        col_shelter: "Nearest Safe Shelter",
        col_sarpanch: "Sarpanch / Talati Contact",
        col_route: "Evacuation Route",

        // Bridges & Causeways
        bridges_title: "🌉 Bridges & Submersible Causeways Monitor",
        bridges_subtitle: "Real-time deck clearances, submergence warning levels, and traffic diversion routes for 15 critical crossings.",
        bridge_deck: "Deck Elevation",
        bridge_water_level: "Live Water Level",
        bridge_status_closed: "SUBMERGED / CLOSED",
        bridge_status_caution: "CAUTION (Level Rising)",
        bridge_status_open: "OPEN (Normal)",
        bridge_diversion: "Traffic Diversion",

        // Volunteers
        volunteers_title: "👤 Aapda Mitra Volunteer Network",
        volunteers_subtitle: "Certified Aapda Mitra battalion with specialized skills, blood groups, PPE kits, and 1-click mobilization.",

        // Taluka Analytics
        talukas_title: "📊 Taluka Multi-Hazard Analytics & Risk Profiles",
        talukas_subtitle: "Multi-hazard risk indices (Flood, Cyclone, Chemical, Flash Flood) across all 6 talukas of Valsad District.",

        // Historical Disasters
        historical_title: "📜 Historical Disasters & Lessons Learned Timeline",
        historical_subtitle: "Reviewing 6 benchmark disaster events and comparing legacy failures with VDMS technology fixes.",

        // SOPs
        sop_title: "⚡ Digital SOP & Incident Response Decision Tree",
        sop_subtitle: "Official GSDMA & NDMA statutory guidelines converted into automated, executable action checklists.",
        sop_flood_pill: "🌊 River Flood",
        sop_dam_pill: "💧 Madhuban Dam",
        sop_chem_pill: "🏭 Vapi Chemical Hazmat",
        sop_cyclone_pill: "🌀 Cyclone & Coast",
        sop_execution_progress: "Checklist Execution Progress",
        ai_auto_action: "⚡ AI AUTO-ACTION",
        human_verify: "HUMAN VERIFY",

        // IDRN Resources
        idrn_title: "🚤 IDRN Resource Inventory & Tactical Dispatch",
        idrn_subtitle: "Live equipment registry across 6 talukas with algorithmic closest-resource routing.",
        search_idrn_placeholder: "Search rescue boats, pumps, JCBs, hazmat suits...",
        btn_smart_dispatch: "⚡ Smart Dispatch",
        active_dispatches_title: "⚡ Active Field Dispatches (Simulated GPS Feed)",

        // Shelters
        shelters_title: "🏠 Shelter & Relief Camp Logistics Manager",
        shelters_subtitle: "Live bed capacity tracking, meal inventory countdown, and QR-code check-in simulator.",
        shelter_evac_count: "Total Evacuees Sheltered",
        shelter_meals_count: "Ready Meal Ration Kits",
        shelter_solar_status: "Autonomous Solar Backup",
        shelter_form_title: "📲 Instant QR Evacuee Check-In",
        select_shelter_label: "Select Shelter",
        evac_name_label: "Head of Family / Name",
        evac_family_count_label: "Total Family Members",
        btn_register_evac: "⚡ Register & Issue Digital Ration Token",
        recent_checkins_title: "Recent Check-In Stream",

        // Health & Hospitals
        hospitals_title: "🏥 Health Facilities & Medical Preparedness",
        hospitals_subtitle: "Civil Hospital, CHCs, and PHCs with ICU beds, oxygen manifolds, snake antivenom (ASV), and 108 ambulances.",
        hosp_beds: "Total Beds",
        hosp_icu: "ICU / Ventilator",
        hosp_oxygen: "Oxygen Capacity",
        hosp_asv: "Anti-Snake Venom (ASV)",
        hosp_ambulance: "108 Ambulances",

        // SitRep
        sitrep_title: "📄 Automated Incident SitRep Generator",
        sitrep_subtitle: "Single-click GSDMA/NDMA compliant Situation Report aggregated from live district telemetry.",
        btn_download_csv: "📥 Download Official CSV",
        btn_print_pdf: "🖨️ Print / Save as PDF",
        btn_transmit_seoc: "⚡ Transmit to SEOC Gandhinagar",

        // 1/10th ROI Model & Bottlenecks
        efficiency_title: "💡 1/10th Team Size & 90% Cost Reduction Model",
        efficiency_subtitle: "Mathematical proof, manpower distribution comparison, and interactive technology ROI calculator.",
        tab_roi_math: "📊 Mathematical ROI & Staff Model",
        tab_bottlenecks_8: "⚡ 8 Critical Bottlenecks & Tech Fixes",
        core_team_metric: "Core Team Size",
        annual_cost_metric: "Annual Operating Cost",
        latency_metric: "Avg. Response Latency",

        // Damage Claims
        claims_title: "🌾 Livestock & Crop Damage Pre-Assessment Portal",
        claims_subtitle: "Upload geo-tagged photos for cattle loss or inundated crops for direct DBT compensation pre-approval.",
        claim_farmer_name: "Farmer / Cattle Owner Name",
        claim_aadhaar: "Aadhaar / Land Account Number",
        claim_loss_type: "Loss Category",
        claim_loss_cattle: "Livestock Fatality (Cow/Buffalo/Bullock)",
        claim_loss_crop: "Agricultural Crop Inundation (Paddy/Sugarcane)",
        claim_loss_house: "Kutcha House / Roof Collapse",
        btn_submit_claim: "⚡ Submit Assistance Claim",

        // Open Data
        data_title: "📁 Official Open Datasets & Documentation Vault",
        data_subtitle: "Complete repository of verified CSV datasets, SOP manuals, contact directories, and source references.",

        // Citizen SOS
        sos_title: "🚨 Emergency SOS & Citizen Help Portal",
        sos_subtitle: "24x7 statutory helplines, nearest safe shelter locator, and offline SMS emergency trigger.",
        btn_locate_shelter: "📍 Locate Closest High-Ground Shelter",
        btn_send_offline_sms: "📲 Send Offline SOS SMS",

        // Common Alerting Protocol Modal
        cap_modal_title: "📢 Common Alerting Protocol (CAP) Multichannel Broadcast",
        cap_modal_desc: "Transmit immediate geofenced emergency alerts to all mobile phones within the designated hazard polygon.",
        cap_target_channels: "Target Channels",
        cap_msg_label: "Broadcast Message",
        btn_cancel: "Cancel",
        btn_broadcast_now: "🚀 Broadcast Now",

        // Live Realtime Telemetry & Weather
        live_sync_title: "🔴 Live Realtime Data Feed",
        live_sync_connected: "Connected (Open-Meteo & GloFAS)",
        live_sync_syncing: "Syncing Live Telemetry...",
        live_sync_cached: "Offline Cached Data",
        live_sync_simulated: "Hydrodynamic Simulation Mode",
        btn_sync_now: "🔄 Sync Now",
        btn_switch_live: "🔴 Live Feed",
        btn_switch_sim: "🧪 Simulation",
        btn_data_sources: "📡 Data Sources",
        btn_open_radar: "🛰️ Live Radar & Forecast",
        live_weather_title: "🌤️ Valsad District - Live Weather & Rainfall",
        live_radar_title: "🛰️ Live Doppler Rain Radar & Clouds",
        cyclone_alert_badge: "🌀 Cyclone / Low Pressure Alert",
        barometric_pressure: "Atmospheric Pressure",
        wind_vector: "Wind Speed & Vector",
        live_7day_forecast: "7-Day Precipitation Forecast",
        data_source_modal_title: "📡 Realtime Data Feeds & Telemetry Sources",
        glofas_discharge: "GloFAS River Discharge",
        humidity: "Humidity",
        feels_like: "Feels Like",
        rain_rate: "Rain Rate",
        view_forecast: "Detailed Forecast",
        search_command_placeholder: "Search: Villages, Bridges, Hospitals, Shelters, SOPs... (Cmd+K)",
        search_quick_actions: "Quick Actions",
        search_villages_group: "Vulnerable Villages",
        search_bridges_group: "Bridges & Causeways",
        search_hospitals_group: "Emergency Hospitals",
        search_shelters_group: "Relief Shelters",
        search_volunteers_group: "Aapda Mitra Volunteers",
        search_sops_group: "Digital SOPs",
        nav_more_services: "More Tools",
        btn_siren_tool: "🚨 Siren & Broadcast",
        siren_modal_title: "🚨 DEOC Emergency Siren & Voice Announcer",
        siren_modal_desc: "100% offline disaster siren and synthesized multilingual voice announcements via Web Audio.",
        siren_type_evac: "⚠️ High-Low Evacuation Siren",
        siren_type_allclear: "✅ All Clear Chime",
        siren_type_speech: "📢 Voice Emergency Announcement",
        btn_play_sound: "🔊 Play Siren",
        btn_stop_sound: "⏹️ Stop Siren",
        pwa_offline_warning: "⚠️ Offline Mode Active - Local Database & Vector GIS fully operational.",
        pwa_online_connected: "🟢 Online Connected - Live SCADA and Weather Feeds Active.",
        ios_install_title: "📲 Install VDMS PWA on iOS Safari",
        ios_install_step1: "1. Tap the 'Share' icon ⎋ at the bottom of Safari.",
        ios_install_step2: "2. Scroll down and tap 'Add to Home Screen' (+).",
        ios_install_step3: "3. Launch anytime with 100% offline capabilities!",
        more_sheet_title: "✨ All Disaster Management Modules",
        more_sheet_sub: "Complete operational suite for Valsad District EOC.",
        marine_coastal_title: "🌊 Arabian Sea Coastal & Fishermen Advisory",
        wave_height: "Wave Height",
        swell_waves: "Swell Waves",
        wave_period: "Wave Period",
        sea_state: "Sea State",
        fishermen_advisory: "Fishermen Advisory",
        fishermen_red_alert: "🚨 Red Alert: Do NOT Venturing into Sea",
        fishermen_caution: "⚠️ Caution: High Swell Operational Watch",
        fishermen_safe: "✅ Safe / Calm Coastal Waters",
        air_quality_title: "🏭 Vapi GIDC Industrial Air Quality & Chemical Sensors",
        so2_gas: "Sulphur Dioxide (SO₂)",
        no2_gas: "Nitrogen Dioxide (NO₂)",
        co_gas: "Carbon Monoxide (CO)",
        pm25_dust: "PM 2.5",
        pm10_dust: "PM 10",
        ozone_gas: "Ozone (O₃)",
        soil_saturation_title: "🌱 Catchment Soil Saturation & Runoff Index",
        soil_moisture: "Soil Moisture",
        runoff_coefficient: "Surface Runoff Coefficient",
        seismic_monitor_title: "🌍 Regional Seismic Tremor Watch",
        seismic_status_normal: "Green - No recent seismic events in South Gujarat rift zone",
        high_tide_backflow_alert: "🌊 High Tide Backflow: Tidal surge opposing river outflow at estuaries",
        btn_close: "Close"
      }
    };
  }

  setLanguage(lang) {
    if (!this.dictionary[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('vdms-lang', lang);
    this.applyLanguage();
    this.notifySubscribers();
  }

  t(key) {
    const dict = this.dictionary[this.currentLang] || this.dictionary['gu'];
    return dict[key] || this.dictionary['en'][key] || key;
  }

  applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(elem => {
      const key = elem.getAttribute('data-i18n');
      if (key) {
        elem.textContent = this.t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
      const key = elem.getAttribute('data-i18n-placeholder');
      if (key) {
        elem.setAttribute('placeholder', this.t(key));
      }
    });

    // Update Language Button States
    document.querySelectorAll('.lang-select-btn').forEach(btn => {
      if (btn.dataset.lang === this.currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', this.currentLang);
  }

  subscribe(callback) {
    this.subscribers.push(callback);
  }

  notifySubscribers() {
    this.subscribers.forEach(cb => cb(this.currentLang));
  }
}

window.i18n = new I18nEngine();
