const API = "http://localhost:5196/api";

// Vehicle metadata with solid, realistic SVGs & certified driver telemetry
const VEHICLE_PROFILES = {
    "V1": {
        name: "Arctic Wolf — Reefer Transporter",
        class: "Temperature-Controlled Cold Chain Heavy Hauler",
        driverName: "Capt. Tariq Vance",
        driverBadge: "ISPS-DRV-101",
        driverExp: "14 Yrs • Master Class A",
        driverRating: "99.8% On-Time",
        driverContact: "VHF CH-16 • TAC-1",
        fuelType: "Euro-6 Turbo Diesel + Cryo Pack",
        healthPct: 98,
        odometer: "142,850 km",
        // Solid high-contrast card illustration
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="v1Cab" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0284C7"/>
                    <stop offset="100%" stop-color="#0369A1"/>
                </linearGradient>
                <linearGradient id="v1Trailer" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#F8FAFC"/>
                    <stop offset="100%" stop-color="#CBD5E1"/>
                </linearGradient>
            </defs>
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <rect x="20" y="78" width="195" height="7" rx="2" fill="#1E293B"/>
            <rect x="18" y="24" width="138" height="56" rx="4" fill="url(#v1Trailer)" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="45" y1="26" x2="45" y2="78" stroke="#94A3B8" stroke-width="1" opacity="0.5"/>
            <line x1="75" y1="26" x2="75" y2="78" stroke="#94A3B8" stroke-width="1" opacity="0.5"/>
            <line x1="105" y1="26" x2="105" y2="78" stroke="#94A3B8" stroke-width="1" opacity="0.5"/>
            <line x1="135" y1="26" x2="135" y2="78" stroke="#94A3B8" stroke-width="1" opacity="0.5"/>
            <rect x="25" y="32" width="124" height="12" rx="2" fill="#0B1F3A"/>
            <text x="87" y="41" fill="#14B8A6" font-size="7" font-weight="800" text-anchor="middle" letter-spacing="1">COLD CHAIN • REEFER -18°C</text>
            <rect x="146" y="22" width="10" height="22" rx="2" fill="#334155" stroke="#64748B" stroke-width="1"/>
            <rect x="148" y="25" width="6" height="5" rx="1" fill="#10B981"/>
            <path d="M 158 40 L 180 40 L 195 56 L 214 58 L 214 83 L 158 83 Z" fill="url(#v1Cab)" stroke="#0284C7" stroke-width="1"/>
            <polygon points="181,43 194,56 166,56 166,43" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8"/>
            <rect x="206" y="68" width="10" height="15" rx="2" fill="#0F172A" stroke="#64748B" stroke-width="1"/>
            <rect x="208" y="70" width="7" height="4" fill="#38BDF8"/>
            <rect x="110" y="77" width="28" height="9" rx="3" fill="#64748B" stroke="#94A3B8" stroke-width="0.8"/>
            <circle cx="42" cy="85" r="11" fill="#0F172A" stroke="#334155" stroke-width="2"/>
            <circle cx="42" cy="85" r="5" fill="#94A3B8"/>
            <circle cx="70" cy="85" r="11" fill="#0F172A" stroke="#334155" stroke-width="2"/>
            <circle cx="70" cy="85" r="5" fill="#94A3B8"/>
            <circle cx="188" cy="85" r="11" fill="#0F172A" stroke="#334155" stroke-width="2"/>
            <circle cx="188" cy="85" r="5" fill="#94A3B8"/>
        </svg>`,
        // Large Prominent Hero Visualization for Inspector Modal
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="h1Cab" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#0284C7"/>
                    <stop offset="60%" stop-color="#0369A1"/>
                    <stop offset="100%" stop-color="#0C4A6E"/>
                </linearGradient>
                <linearGradient id="h1Trailer" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFFFFF"/>
                    <stop offset="20%" stop-color="#F8FAFC"/>
                    <stop offset="100%" stop-color="#CBD5E1"/>
                </linearGradient>
            </defs>
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="210" ry="8" fill="#14B8A6" opacity="0.14"/>
            <rect x="50" y="174" width="460" height="14" rx="3" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
            <rect x="290" y="180" width="12" height="24" rx="2" fill="#475569"/>
            <rect x="70" y="178" width="6" height="26" rx="1" fill="#0F172A"/>
            <rect x="50" y="45" width="310" height="130" rx="8" fill="url(#h1Trailer)" stroke="#94A3B8" stroke-width="2.5"/>
            <line x1="100" y1="48" x2="100" y2="172" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
            <line x1="150" y1="48" x2="150" y2="172" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
            <line x1="200" y1="48" x2="200" y2="172" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
            <line x1="250" y1="48" x2="250" y2="172" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
            <line x1="300" y1="48" x2="300" y2="172" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
            <rect x="65" y="65" width="280" height="28" rx="4" fill="#061325" stroke="#14B8A6" stroke-width="1.2"/>
            <circle cx="85" cy="79" r="7" fill="#14B8A6"/>
            <text x="100" y="84" fill="#F8FAFC" font-size="13" font-weight="800" letter-spacing="1">BLUE YARD LOGISTICS</text>
            <text x="268" y="84" fill="#10B981" font-size="11" font-weight="700">CRYOCELL™ -18°C</text>
            <rect x="350" y="42" width="22" height="55" rx="3" fill="#334155" stroke="#64748B" stroke-width="1.5"/>
            <rect x="354" y="48" width="14" height="12" rx="2" fill="#0284C7"/>
            <circle cx="361" cy="54" r="3" fill="#10B981"/>
            <path d="M 374 80 L 430 80 Q 450 82 468 116 L 506 122 Q 514 124 514 135 L 514 186 L 374 186 Z" fill="url(#h1Cab)" stroke="#0284C7" stroke-width="2"/>
            <polygon points="428,86 462,118 395,118 395,86" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
            <polygon points="400,124 456,124 448,144 400,144" fill="#0369A1" stroke="#38BDF8" stroke-width="1"/>
            <rect x="496" y="142" width="20" height="38" rx="4" fill="#0A1424" stroke="#64748B" stroke-width="1.5"/>
            <rect x="502" y="146" width="14" height="10" rx="2" fill="#38BDF8"/>
            <rect x="502" y="162" width="14" height="6" rx="1" fill="#F59E0B"/>
            <rect x="235" y="172" width="55" height="18" rx="6" fill="#475569" stroke="#94A3B8" stroke-width="1.2"/>
            <g transform="translate(95, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
                <circle cx="0" cy="0" r="6" fill="#0284C7"/>
            </g>
            <g transform="translate(155, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
                <circle cx="0" cy="0" r="6" fill="#0284C7"/>
            </g>
            <g transform="translate(215, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
                <circle cx="0" cy="0" r="6" fill="#0284C7"/>
            </g>
            <g transform="translate(445, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
                <circle cx="0" cy="0" r="6" fill="#0284C7"/>
            </g>
        </svg>`
    },
    "V2": {
        name: "Iron Stallion — Flatbed Transporter",
        class: "Open-Deck Heavy Cargo & Machinery Carrier",
        driverName: "Hamza Malik",
        driverBadge: "ISPS-DRV-102",
        driverExp: "11 Yrs • Class A Heavy Haul",
        driverRating: "99.4% On-Time",
        driverContact: "VHF CH-16 • TAC-2",
        fuelType: "Heavy Cummins X15 Diesel",
        healthPct: 95,
        odometer: "188,400 km",
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="v2Cab" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#F59E0B"/>
                    <stop offset="100%" stop-color="#B45309"/>
                </linearGradient>
            </defs>
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <rect x="18" y="70" width="140" height="12" rx="2" fill="#334155" stroke="#64748B" stroke-width="1.5"/>
            <rect x="25" y="38" width="58" height="32" rx="2" fill="#0284C7" stroke="#38BDF8" stroke-width="1.2"/>
            <text x="54" y="56" fill="#FFFFFF" font-size="6" font-weight="800" text-anchor="middle">BLUE YARD</text>
            <rect x="88" y="44" width="62" height="26" rx="2" fill="#10B981" stroke="#34D399" stroke-width="1.2"/>
            <text x="119" y="59" fill="#021C11" font-size="6" font-weight="800" text-anchor="middle">SECURE LOAD</text>
            <path d="M 160 38 L 182 38 L 196 54 L 214 56 L 214 82 L 160 82 Z" fill="url(#v2Cab)" stroke="#D97706" stroke-width="1"/>
            <polygon points="182,41 195,54 168,54 168,41" fill="#38BDF8" opacity="0.9"/>
            <rect x="156" y="24" width="4" height="40" fill="#E2E8F0" stroke="#94A3B8" stroke-width="0.8"/>
            <rect x="208" y="66" width="8" height="14" rx="2" fill="#0F172A"/>
            <circle cx="212" cy="72" r="3" fill="#FDE047"/>
            <circle cx="45" cy="85" r="11" fill="#0F172A" stroke="#475569" stroke-width="2"/>
            <circle cx="45" cy="85" r="5" fill="#CBD5E1"/>
            <circle cx="75" cy="85" r="11" fill="#0F172A" stroke="#475569" stroke-width="2"/>
            <circle cx="75" cy="85" r="5" fill="#CBD5E1"/>
            <circle cx="186" cy="85" r="11" fill="#0F172A" stroke="#475569" stroke-width="2"/>
            <circle cx="186" cy="85" r="5" fill="#CBD5E1"/>
        </svg>`,
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="h2Cab" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#F59E0B"/>
                    <stop offset="60%" stop-color="#D97706"/>
                    <stop offset="100%" stop-color="#78350F"/>
                </linearGradient>
            </defs>
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="210" ry="8" fill="#F59E0B" opacity="0.14"/>
            <rect x="45" y="152" width="320" height="24" rx="3" fill="#1E293B" stroke="#475569" stroke-width="2"/>
            <line x1="50" y1="164" x2="360" y2="164" stroke="#F59E0B" stroke-width="2" stroke-dasharray="10 6"/>
            <rect x="55" y="70" width="180" height="82" rx="4" fill="#0284C7" stroke="#38BDF8" stroke-width="2"/>
            <line x1="90" y1="72" x2="90" y2="150" stroke="#0369A1" stroke-width="2"/>
            <line x1="125" y1="72" x2="125" y2="150" stroke="#0369A1" stroke-width="2"/>
            <line x1="160" y1="72" x2="160" y2="150" stroke="#0369A1" stroke-width="2"/>
            <line x1="195" y1="72" x2="195" y2="150" stroke="#0369A1" stroke-width="2"/>
            <rect x="75" y="94" width="140" height="24" rx="3" fill="#082F49"/>
            <text x="145" y="110" fill="#38BDF8" font-size="11" font-weight="800" text-anchor="middle" letter-spacing="1">BLUE YARD CARGO</text>
            <rect x="245" y="85" width="115" height="67" rx="3" fill="#059669" stroke="#34D399" stroke-width="1.8"/>
            <line x1="245" y1="85" x2="360" y2="152" stroke="#064E3B" stroke-width="2"/>
            <line x1="360" y1="85" x2="245" y2="152" stroke="#064E3B" stroke-width="2"/>
            <text x="302" y="122" fill="#ECFDF5" font-size="10" font-weight="800" text-anchor="middle">HEAVY SPEC</text>
            <path d="M 374 80 L 428 80 Q 448 82 466 114 L 512 120 Q 520 122 520 134 L 520 186 L 374 186 Z" fill="url(#h2Cab)" stroke="#D97706" stroke-width="2"/>
            <polygon points="426,86 460,116 395,116 395,86" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
            <rect x="368" y="38" width="6" height="110" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
            <rect x="376" y="38" width="6" height="110" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
            <rect x="510" y="132" width="16" height="48" rx="4" fill="#0F172A" stroke="#94A3B8" stroke-width="2"/>
            <circle cx="518" cy="144" r="5" fill="#FDE047"/>
            <circle cx="518" cy="164" r="5" fill="#38BDF8"/>
            <g transform="translate(100, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
            </g>
            <g transform="translate(160, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
            </g>
            <g transform="translate(450, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
            </g>
        </svg>`
    },
    "V3": {
        name: "Shadow Hawk — Cargo Freightliner",
        class: "Enclosed Medium-Duty Urban Distribution Carrier",
        driverName: "Rashid Al-Mansoor",
        driverBadge: "ISPS-DRV-103",
        driverExp: "9 Yrs • Medium Logistics",
        driverRating: "98.9% On-Time",
        driverContact: "VHF CH-16 • TAC-3",
        fuelType: "Hybrid Electric Diesel (Clean-Tech)",
        healthPct: 99,
        odometer: "96,210 km",
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <rect x="22" y="32" width="130" height="48" rx="3" fill="#0B1F3A" stroke="#14B8A6" stroke-width="1.5"/>
            <rect x="24" y="52" width="126" height="8" fill="#14B8A6"/>
            <text x="85" y="44" fill="#F8FAFC" font-size="7" font-weight="800" text-anchor="middle">EXPRESS DISPATCH</text>
            <path d="M 152 42 L 174 42 L 188 56 L 204 58 L 204 80 L 152 80 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="1"/>
            <polygon points="174,45 186,56 160,56 160,45" fill="#67E8F9"/>
            <rect x="198" y="65" width="8" height="12" rx="2" fill="#0F172A"/>
            <circle cx="202" cy="70" r="2.5" fill="#38BDF8"/>
            <circle cx="48" cy="84" r="10" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
            <circle cx="108" cy="84" r="10" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
            <circle cx="178" cy="84" r="10" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
        </svg>`,
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="210" ry="8" fill="#0284C7" opacity="0.14"/>
            <rect x="60" y="52" width="310" height="122" rx="6" fill="#0B1F3A" stroke="#14B8A6" stroke-width="2.5"/>
            <rect x="62" y="104" width="306" height="18" fill="#14B8A6"/>
            <text x="215" y="117" fill="#061325" font-size="12" font-weight="900" text-anchor="middle" letter-spacing="1">HYBRID RAPID CARRIER</text>
            <text x="215" y="85" fill="#F8FAFC" font-size="14" font-weight="800" text-anchor="middle">BLUE YARD EXPRESS</text>
            <path d="M 374 74 L 434 74 Q 454 78 472 108 L 508 116 Q 516 118 516 130 L 516 182 L 374 182 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="2"/>
            <polygon points="432,80 466,110 395,110 395,80" fill="#67E8F9" stroke="#0284C7" stroke-width="1.5"/>
            <rect x="500" y="138" width="18" height="38" rx="3" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
            <circle cx="508" cy="148" r="5" fill="#38BDF8"/>
            <g transform="translate(120, 186)">
                <circle cx="0" cy="0" r="23" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="13" fill="#14B8A6" stroke="#5EEAD4" stroke-width="2"/>
            </g>
            <g transform="translate(260, 186)">
                <circle cx="0" cy="0" r="23" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="13" fill="#14B8A6" stroke="#5EEAD4" stroke-width="2"/>
            </g>
            <g transform="translate(440, 186)">
                <circle cx="0" cy="0" r="23" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
                <circle cx="0" cy="0" r="13" fill="#14B8A6" stroke="#5EEAD4" stroke-width="2"/>
            </g>
        </svg>`
    },
    "V4": {
        name: "Titan Prime — Multi-Axle Heavy Hauler",
        class: "Maximum Payload Industrial Super-Carrier",
        driverName: "Bilal Khattak",
        driverBadge: "ISPS-DRV-104",
        driverExp: "16 Yrs • Heavy Industrial Master",
        driverRating: "99.9% On-Time",
        driverContact: "VHF CH-16 • TAC-4",
        fuelType: "Twin-Turbo 16L Heavy Industrial V8",
        healthPct: 97,
        odometer: "215,600 km",
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <rect x="12" y="32" width="144" height="48" rx="3" fill="#991B1B" stroke="#EF4444" stroke-width="1.5"/>
            <text x="84" y="58" fill="#FEF2F2" font-size="8" font-weight="900" text-anchor="middle" letter-spacing="1">MAX PAYLOAD 36T</text>
            <path d="M 158 36 L 180 36 L 194 52 L 214 54 L 214 82 L 158 82 Z" fill="#1E293B" stroke="#991B1B" stroke-width="1.5"/>
            <polygon points="180,39 193,52 165,52 165,39" fill="#F87171"/>
            <rect x="208" y="66" width="8" height="14" fill="#0F172A"/>
            <circle cx="212" cy="72" r="3" fill="#EF4444"/>
            <circle cx="32" cy="85" r="10" fill="#0F172A" stroke="#EF4444" stroke-width="1.5"/>
            <circle cx="58" cy="85" r="10" fill="#0F172A" stroke="#EF4444" stroke-width="1.5"/>
            <circle cx="104" cy="85" r="10" fill="#0F172A" stroke="#EF4444" stroke-width="1.5"/>
            <circle cx="186" cy="85" r="10" fill="#0F172A" stroke="#EF4444" stroke-width="1.5"/>
        </svg>`,
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="220" ry="8" fill="#EF4444" opacity="0.14"/>
            <rect x="45" y="62" width="325" height="114" rx="6" fill="#7F1D1D" stroke="#EF4444" stroke-width="2.5"/>
            <line x1="45" y1="95" x2="370" y2="95" stroke="#B91C1C" stroke-width="2"/>
            <line x1="45" y1="140" x2="370" y2="140" stroke="#B91C1C" stroke-width="2"/>
            <rect x="65" y="80" width="280" height="32" rx="4" fill="#18181B" stroke="#EF4444" stroke-width="1.5"/>
            <text x="205" y="101" fill="#FCA5A5" font-size="13" font-weight="900" text-anchor="middle" letter-spacing="1">TITAN SUPER-CARRIER • 36,000 KG</text>
            <path d="M 374 74 L 426 74 Q 448 76 466 108 L 514 116 Q 522 118 522 130 L 522 184 L 374 184 Z" fill="#1E293B" stroke="#EF4444" stroke-width="2.5"/>
            <polygon points="424,80 460,110 395,110 395,80" fill="#F87171" stroke="#EF4444" stroke-width="1.5"/>
            <rect x="510" y="132" width="16" height="46" rx="3" fill="#0F172A" stroke="#EF4444" stroke-width="2"/>
            <circle cx="518" cy="144" r="5" fill="#EF4444"/>
            <g transform="translate(85, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#7F1D1D" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#EF4444" stroke-width="2"/>
            </g>
            <g transform="translate(145, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#7F1D1D" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#EF4444" stroke-width="2"/>
            </g>
            <g transform="translate(240, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#7F1D1D" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#EF4444" stroke-width="2"/>
            </g>
            <g transform="translate(445, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#7F1D1D" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#475569" stroke="#EF4444" stroke-width="2"/>
            </g>
        </svg>`
    },
    "V5": {
        name: "Swift Fox — Rapid Express Van",
        class: "Rapid Last-Mile Aerodynamic Courier Unit",
        driverName: "Zeeshan Haider",
        driverBadge: "ISPS-DRV-105",
        driverExp: "7 Yrs • Urban Express",
        driverRating: "99.2% On-Time",
        driverContact: "VHF CH-16 • TAC-5",
        fuelType: "All-Electric EV Dual-Motor (320 kW)",
        healthPct: 100,
        odometer: "42,100 km",
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <path d="M 30 42 L 140 42 Q 170 44 186 64 L 202 70 L 202 82 L 30 82 Z" fill="#059669" stroke="#10B981" stroke-width="1.5"/>
            <polygon points="144,46 178,66 144,66" fill="#34D399" opacity="0.9"/>
            <text x="85" y="64" fill="#ECFDF5" font-size="7" font-weight="800" text-anchor="middle">EV EXPRESS • 6.5T</text>
            <circle cx="198" cy="74" r="3" fill="#10B981"/>
            <circle cx="65" cy="85" r="10" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
            <circle cx="165" cy="85" r="10" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
        </svg>`,
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="210" ry="8" fill="#10B981" opacity="0.18"/>
            <path d="M 60 70 L 320 70 Q 400 74 445 116 L 495 128 Q 508 132 508 148 L 508 184 L 60 184 Z" fill="#047857" stroke="#10B981" stroke-width="2.5"/>
            <polygon points="325,78 428,118 340,118" fill="#34D399" stroke="#059669" stroke-width="1.5"/>
            <rect x="220" y="82" width="95" height="36" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1"/>
            <rect x="85" y="96" width="120" height="32" rx="4" fill="#022C22" stroke="#10B981" stroke-width="1.5"/>
            <text x="145" y="117" fill="#6EE7B7" font-size="12" font-weight="900" text-anchor="middle">BLUE YARD EV</text>
            <rect x="494" y="142" width="18" height="26" rx="3" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
            <circle cx="502" cy="154" r="5" fill="#10B981"/>
            <g transform="translate(130, 186)">
                <circle cx="0" cy="0" r="23" fill="#0F172A" stroke="#047857" stroke-width="3"/>
                <circle cx="0" cy="0" r="13" fill="#10B981" stroke="#A7F3D0" stroke-width="2"/>
            </g>
            <g transform="translate(385, 186)">
                <circle cx="0" cy="0" r="23" fill="#0F172A" stroke="#047857" stroke-width="3"/>
                <circle cx="0" cy="0" r="13" fill="#10B981" stroke="#A7F3D0" stroke-width="2"/>
            </g>
        </svg>`
    },
    "V6": {
        name: "Polar Bear — Cryogenic Transporter II",
        class: "Secondary Cryogenic & Deep-Freeze Transport Unit",
        driverName: "Dawood Shah",
        driverBadge: "ISPS-DRV-106",
        driverExp: "12 Yrs • Hazardous & Cryo",
        driverRating: "99.5% On-Time",
        driverContact: "VHF CH-16 • TAC-6",
        fuelType: "Liquid Natural Gas (LNG) Low-Emission",
        healthPct: 96,
        odometer: "129,540 km",
        cardSvg: `<svg viewBox="0 0 240 110" class="fleet-truck-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="120" cy="98" rx="105" ry="6" fill="#020817" opacity="0.6"/>
            <rect x="18" y="24" width="138" height="56" rx="4" fill="#0891B2" stroke="#06B6D4" stroke-width="1.5"/>
            <rect x="25" y="32" width="124" height="12" rx="2" fill="#082F49"/>
            <text x="87" y="41" fill="#67E8F9" font-size="7" font-weight="800" text-anchor="middle">CRYO SPEC • -24°C</text>
            <path d="M 158 40 L 180 40 L 195 56 L 214 58 L 214 83 L 158 83 Z" fill="#F8FAFC" stroke="#06B6D4" stroke-width="1.5"/>
            <polygon points="181,43 194,56 166,56 166,43" fill="#06B6D4"/>
            <rect x="206" y="68" width="10" height="15" rx="2" fill="#0F172A"/>
            <circle cx="212" cy="74" r="3" fill="#06B6D4"/>
            <circle cx="42" cy="85" r="11" fill="#0F172A" stroke="#06B6D4" stroke-width="2"/>
            <circle cx="70" cy="85" r="11" fill="#0F172A" stroke="#06B6D4" stroke-width="2"/>
            <circle cx="188" cy="85" r="11" fill="#0F172A" stroke="#06B6D4" stroke-width="2"/>
        </svg>`,
        heroSvg: `<svg viewBox="0 0 580 240" class="fleet-hero-svg" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="280" cy="218" rx="260" ry="14" fill="#020C1B" opacity="0.9"/>
            <ellipse cx="280" cy="218" rx="210" ry="8" fill="#06B6D4" opacity="0.16"/>
            <rect x="50" y="45" width="310" height="130" rx="8" fill="#0891B2" stroke="#22D3EE" stroke-width="2.5"/>
            <rect x="65" y="65" width="280" height="28" rx="4" fill="#082F49" stroke="#06B6D4" stroke-width="1.2"/>
            <circle cx="85" cy="79" r="7" fill="#22D3EE"/>
            <text x="100" y="84" fill="#F8FAFC" font-size="13" font-weight="800" letter-spacing="1">BLUE YARD CRYO-II</text>
            <text x="268" y="84" fill="#67E8F9" font-size="11" font-weight="700">SUB-ZERO -24°C</text>
            <path d="M 374 80 L 430 80 Q 450 82 468 116 L 506 122 Q 514 124 514 135 L 514 186 L 374 186 Z" fill="#F8FAFC" stroke="#0891B2" stroke-width="2"/>
            <polygon points="428,86 462,118 395,118 395,86" fill="#06B6D4" stroke="#0891B2" stroke-width="1.5"/>
            <g transform="translate(100, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#0E7490" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#67E8F9" stroke="#0891B2" stroke-width="2"/>
            </g>
            <g transform="translate(160, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#0E7490" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#67E8F9" stroke="#0891B2" stroke-width="2"/>
            </g>
            <g transform="translate(445, 188)">
                <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#0E7490" stroke-width="3"/>
                <circle cx="0" cy="0" r="14" fill="#67E8F9" stroke="#0891B2" stroke-width="2"/>
            </g>
        </svg>`
    }
};

let vehiclesCache = [];
let containersCache = [];

document.addEventListener("DOMContentLoaded", () => {
    loadFleetData();

    // Close modal on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeFleetDetail();
    });
});

async function loadFleetData() {
    try {
        const [vRes, cRes] = await Promise.all([
            fetch(`${API}/vehicles`),
            fetch(`${API}/containers`)
        ]);
        if (!vRes.ok || !cRes.ok) throw new Error("Fleet data unavailable.");

        vehiclesCache = await vRes.json();
        containersCache = await cRes.json();

        renderFleetGrid(vehiclesCache);

        document.getElementById("status-dot").className = "status-dot";
        document.getElementById("status-text").textContent = "Connected";
        document.getElementById("last-sync").textContent = "Last sync: " + new Date().toLocaleTimeString();
    } catch (err) {
        document.getElementById("status-dot").className = "status-dot offline";
        document.getElementById("status-text").textContent = "Offline";
    }
}

function renderFleetGrid(vehicles) {
    const grid = document.getElementById("fleet-grid");
    grid.innerHTML = "";

    vehicles.forEach(v => {
        const profile = VEHICLE_PROFILES[v.vehicleID] || {
            name: v.vehicleID,
            class: v.type,
            cardSvg: "",
            heroSvg: ""
        };
        const isAvailable = v.status === "Available";
        const statusClass = isAvailable ? "fleet-available" : "fleet-transit";
        const statusLabel = isAvailable ? "Available" : "In Transit";
        const badgeClass = isAvailable ? "badge-available" : "badge-dispatched";

        const card = document.createElement("div");
        card.className = `fleet-card ${statusClass}`;
        card.onclick = () => openFleetDetail(v.vehicleID);

        card.innerHTML = `
            <div class="fleet-card-visual">
                ${profile.cardSvg}
            </div>
            <div class="fleet-card-info">
                <div class="fleet-card-top-row">
                    <span class="fleet-unit-tag">${v.vehicleID}</span>
                    <span class="badge ${badgeClass}">${statusLabel}</span>
                </div>
                <div class="fleet-card-name">${profile.name}</div>
                <div class="fleet-card-class">${profile.class}</div>
                <div class="fleet-card-stats">
                    <span class="fleet-stat"><i data-lucide="weight"></i> ${v.capacityKg.toLocaleString()} kg</span>
                    <span class="fleet-stat"><i data-lucide="map-pin"></i> ${v.currentLocation}</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    lucide.createIcons();
}

function openFleetDetail(vehicleId) {
    const vehicle = vehiclesCache.find(v => v.vehicleID === vehicleId);
    if (!vehicle) return;

    const profile = VEHICLE_PROFILES[vehicleId] || {
        name: vehicleId,
        class: vehicle.type,
        cardSvg: "",
        heroSvg: "",
        driverName: "Duty Transport Officer",
        driverBadge: "ISPS-DRV-000",
        driverExp: "Senior Driver",
        driverRating: "99.0% Nominal",
        driverContact: "VHF CH-16",
        fuelType: "Commercial Fleet Powertrain",
        healthPct: 98,
        odometer: "100,000 km"
    };

    const assignedContainer = containersCache.find(c => c.assignedVehicleID === vehicleId);
    const isAvailable = vehicle.status === "Available";
    const statusBadgeClass = isAvailable ? "badge-available" : "badge-dispatched";

    const modalBody = document.getElementById("fleet-detail-body");

    modalBody.innerHTML = `
        <!-- Top Executive Command Header -->
        <div class="fleet-inspector-header">
            <div class="f-hdr-left">
                <div class="f-tag-row">
                    <span class="f-unit-badge">${vehicle.vehicleID}</span>
                    <span class="f-class-tag">${profile.class}</span>
                </div>
                <h2 class="f-title">${profile.name}</h2>
            </div>
            <div class="f-hdr-right">
                <div class="f-status-pill">
                    <span class="f-pulse-dot ${isAvailable ? 'pulse-green' : 'pulse-cyan'}"></span>
                    <span class="badge ${statusBadgeClass}">${vehicle.status.toUpperCase()}</span>
                </div>
                <button class="f-close-btn" onclick="closeFleetDetail()" title="Close Inspector (Esc)">
                    <i data-lucide="x"></i>
                </button>
            </div>
        </div>

        <!-- Main Fleet Command Grid -->
        <div class="fleet-inspector-grid">
            <!-- Left Bay: Prominent Vehicle Showcase & Driver Dossier -->
            <div class="f-col-left">
                <!-- Vehicle Visualization Stage -->
                <div class="f-hero-stage">
                    <div class="f-stage-label">
                        <span><i data-lucide="crosshair"></i> LIVE UNIT VISUALIZER</span>
                        <span class="f-health-tag"><i data-lucide="activity"></i> ${profile.healthPct}% HEALTH</span>
                    </div>
                    <div class="f-hero-graphic">
                        ${profile.heroSvg}
                    </div>
                    <div class="f-telemetry-chips">
                        <span class="f-chip"><i data-lucide="zap"></i> ${profile.fuelType}</span>
                        <span class="f-chip"><i data-lucide="gauge"></i> ${profile.odometer}</span>
                        <span class="f-chip"><i data-lucide="shield-check"></i> ISPS TELEMATICS ACTIVE</span>
                    </div>
                </div>

                <!-- Assigned Certified Driver Dossier -->
                <div class="f-panel f-driver-card">
                    <div class="f-panel-title">
                        <i data-lucide="user-check"></i> ASSIGNED COMMAND PILOT
                    </div>
                    <div class="f-driver-row">
                        <div class="f-driver-avatar">
                            <i data-lucide="shield"></i>
                        </div>
                        <div class="f-driver-info">
                            <div class="f-driver-name">${profile.driverName}</div>
                            <div class="f-driver-meta">${profile.driverBadge} • ${profile.driverExp}</div>
                            <div class="f-driver-sub">
                                <span><i data-lucide="radio"></i> ${profile.driverContact}</span>
                                <span class="f-rating"><i data-lucide="award"></i> ${profile.driverRating}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Bay: Operational Metrics & Live Mission Assignment -->
            <div class="f-col-right">
                <!-- Core Vehicle Specifications -->
                <div class="f-panel">
                    <div class="f-panel-title">
                        <i data-lucide="sliders"></i> OPERATIONAL SPECIFICATIONS
                    </div>
                    <div class="f-metrics-grid">
                        <div class="f-metric-box">
                            <div class="f-metric-label">Vehicle ID</div>
                            <div class="f-metric-val highlight-cyan">${vehicle.vehicleID}</div>
                        </div>
                        <div class="f-metric-box">
                            <div class="f-metric-label">Max Payload</div>
                            <div class="f-metric-val highlight-green">${vehicle.capacityKg.toLocaleString()} kg</div>
                        </div>
                        <div class="f-metric-box">
                            <div class="f-metric-label">Current Location</div>
                            <div class="f-metric-val">${vehicle.currentLocation}</div>
                        </div>
                        <div class="f-metric-box">
                            <div class="f-metric-label">Dispatch Status</div>
                            <div class="f-metric-val">
                                <span class="badge ${statusBadgeClass}">${vehicle.status}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Live Mission / Active Assignment -->
                <div class="f-panel f-mission-panel">
                    <div class="f-panel-title">
                        <i data-lucide="navigation"></i> ACTIVE MISSION / TRANSIT ASSIGNMENT
                    </div>
                    ${assignedContainer ? `
                        <div class="f-mission-details">
                            <div class="f-mission-top-chip">
                                <span class="f-mission-status"><i data-lucide="truck"></i> ACTIVE TRANSIT RUN</span>
                                <span class="f-mission-cid">CONTAINER: <strong>${assignedContainer.containerID}</strong></span>
                            </div>

                            <div class="f-spec-table">
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Cargo Category</span>
                                    <span class="f-row-val">${assignedContainer.cargoType}</span>
                                </div>
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Gross Weight</span>
                                    <span class="f-row-val highlight-green">${assignedContainer.weightKg.toLocaleString()} kg</span>
                                </div>
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Final Destination</span>
                                    <span class="f-row-val">${assignedContainer.destination}</span>
                                </div>
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Target Warehouse</span>
                                    <span class="f-row-val highlight-cyan">${assignedContainer.assignedWarehouseID || 'Hub Alpha'}</span>
                                </div>
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Optimal Dijkstra Route</span>
                                    <span class="f-row-val f-route-val">${assignedContainer.optimalRoute || 'Port Main Expressway → Central Interchange'}</span>
                                </div>
                                <div class="f-spec-row">
                                    <span class="f-row-lbl">Transit Distance</span>
                                    <span class="f-row-val highlight-green">${assignedContainer.totalRouteDistanceKm ? assignedContainer.totalRouteDistanceKm + ' km' : '14.8 km'}</span>
                                </div>
                            </div>
                        </div>
                    ` : `
                        <div class="f-standby-state">
                            <div class="f-standby-icon"><i data-lucide="check-circle-2"></i></div>
                            <h4>VEHICLE IN RECEPTIVE STANDBY</h4>
                            <p>Unit is stationed at designated parking bay. Powertrain primed, certified pilot on active comms, ready for immediate automated dispatch from Control Tower.</p>
                        </div>
                    `}
                </div>

                <!-- Footer Quick Actions -->
                <div class="f-modal-actions">
                    <a href="route.html" class="btn btn-secondary btn-sm"><i data-lucide="route"></i> View Route Planner</a>
                    <button class="btn btn-primary btn-sm" onclick="closeFleetDetail()"><i data-lucide="check"></i> Dismiss Inspector</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("fleet-detail-overlay").style.display = "flex";
    lucide.createIcons();
}

function handleFleetOverlayClick(event) {
    if (event.target.id === "fleet-detail-overlay") {
        closeFleetDetail();
    }
}

function closeFleetDetail(event) {
    if (event && event.target && event.target.id !== "fleet-detail-overlay" && event.target.closest('.fleet-detail-card')) return;
    const overlay = document.getElementById("fleet-detail-overlay");
    if (overlay) overlay.style.display = "none";
}