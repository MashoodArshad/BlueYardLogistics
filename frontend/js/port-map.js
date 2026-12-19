/* =========================================================================
   BLUE YARD LOGISTICS — National Logistics Digital Twin Engine
   MapLibre GL Satellite + Pakistan Motorways + Real-Time Fleet Tracking
   ========================================================================= */

const API = "http://localhost:5196/api";

// Default Camera: Pakistan National Logistics Spine View
const NATIONAL_CENTER = [70.2, 29.2];
const PORT_CENTER = [67.15, 24.81];

const MAP_STYLES = {
    satellite: {
        version: 8,
        sources: {
            'sat': {
                type: 'raster',
                tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
                tileSize: 256
            },
            'lbl': {
                type: 'raster',
                tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
                tileSize: 256
            }
        },
        layers: [
            { id: 'sat-layer', type: 'raster', source: 'sat' },
            { id: 'lbl-layer', type: 'raster', source: 'lbl', paint: { 'raster-opacity': 0.65 } }
        ]
    },
    dark: {
        version: 8,
        sources: {
            'dark': {
                type: 'raster',
                tiles: ['https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
                tileSize: 256
            }
        },
        layers: [{ id: 'dark-layer', type: 'raster', source: 'dark' }]
    },
    streets: {
        version: 8,
        sources: {
            'osm': {
                type: 'raster',
                tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                tileSize: 256
            }
        },
        layers: [{ id: 'osm-layer', type: 'raster', source: 'osm' }]
    }
};

/* =========================================================================
   REAL PAKISTAN GPS NODES & LOGISTICS INFRASTRUCTURE
   Includes Karachi Port Qasim/KPT local nodes + Nationwide Regional Hubs
   ========================================================================= */
const LOC = {
    // Karachi Maritime Corridors & Port Terminals
    "Port":      { lng: 66.9750, lat: 24.8340, name: "Karachi Port Trust (KPT)", type: "port" },
    "PortQasim": { lng: 67.3333, lat: 24.7833, name: "Port Muhammad Bin Qasim (PQA)", type: "port" },
    "berth1":    { lng: 66.9730, lat: 24.8330, name: "Deep Sea Berth 01", type: "berth" },
    "berth2":    { lng: 66.9740, lat: 24.8355, name: "Container Terminal Berth 02", type: "berth" },
    "T-A":       { lng: 66.9790, lat: 24.8310, name: "Terminal Alpha (Bulk Logistics)", type: "terminal" },
    "T-B":       { lng: 66.9800, lat: 24.8345, name: "Terminal Bravo (Reefer Staging)", type: "terminal" },
    "T-C":       { lng: 66.9810, lat: 24.8375, name: "Terminal Charlie (Hazmat & Tank)", type: "terminal" },
    "yard":      { lng: 66.9850, lat: 24.8340, name: "Central Port Holding Yard", type: "yard" },
    "tower":     { lng: 66.9800, lat: 24.8360, name: "Port Command & VTS Tower", type: "tower" },
    "gate":      { lng: 66.9880, lat: 24.8355, name: "National Highway Exit Gate", type: "gate" },

    // Local Junctions & Highway Interchanges (M-9 Gateway)
    "J1":        { lng: 66.9820, lat: 24.8310, name: "Junction 1 (Port Link Road)" },
    "J2":        { lng: 66.9820, lat: 24.8380, name: "Junction 2 (Northern Bypass Exit)" },
    "J3":        { lng: 66.9900, lat: 24.8350, name: "Junction 3 (M-9 Motorway Toll Plaza)" },
    "J-HYD":     { lng: 68.3680, lat: 25.3960, name: "M-9 Hyderabad Interchange" },
    "J-SUK":     { lng: 68.8570, lat: 27.7052, name: "M-5 Sukkur Motorway Junction" },
    "J-MUX":     { lng: 71.4753, lat: 30.1575, name: "M-5/M-4 Multan Interchange" },
    "J-FSD":     { lng: 73.0791, lat: 31.4504, name: "M-4 Faisalabad Industrial Interchange" },
    "J-LHE":     { lng: 74.3587, lat: 31.5204, name: "M-2/M-3 Lahore Gateway Node" },
    "J-ISB":     { lng: 73.0479, lat: 33.6844, name: "M-2/M-1 Islamabad Capital Interchange" },

    // Nationwide Warehouse Network (Connected to Database)
    "W1":        { lng: 67.3380, lat: 24.7880, id: "WH-KHI-01", name: "Port Qasim Logistics Hub (Karachi)", city: "Karachi", type: "Mega Hub" },
    "W2":        { lng: 68.3750, lat: 25.4050, id: "WH-HYD-02", name: "Hyderabad Distribution Node (M-9)", city: "Hyderabad", type: "Distribution Node" },
    "W3":        { lng: 68.8650, lat: 27.7120, id: "WH-SUK-03", name: "Sukkur Gateway Terminal (M-5)", city: "Sukkur", type: "Transit Gateway" },
    "WH-KHI-01": { lng: 67.3380, lat: 24.7880, id: "WH-KHI-01", name: "Port Qasim Logistics Hub (Karachi)", city: "Karachi", type: "Mega Hub" },
    "WH-HYD-02": { lng: 68.3750, lat: 25.4050, id: "WH-HYD-02", name: "Hyderabad Distribution Node (M-9)", city: "Hyderabad", type: "Distribution Node" },
    "WH-SUK-03": { lng: 68.8650, lat: 27.7120, id: "WH-SUK-03", name: "Sukkur Gateway Terminal (M-5)", city: "Sukkur", type: "Transit Gateway" },
    "WH-MUX-04": { lng: 71.4900, lat: 30.1700, id: "WH-MUX-04", name: "Multan Agro & Bulk Hub (M-5/M-4)", city: "Multan", type: "Regional Hub" },
    "WH-FSD-05": { lng: 73.0900, lat: 31.4600, id: "WH-FSD-05", name: "Faisalabad Textile & Cargo Terminal", city: "Faisalabad", type: "Industrial Depot" },
    "WH-LHE-06": { lng: 74.3700, lat: 31.5350, id: "WH-LHE-06", name: "Lahore Dry Port Regional Gateway", city: "Lahore", type: "Mega Hub" },
    "WH-ISB-07": { lng: 73.0600, lat: 33.7000, id: "WH-ISB-07", name: "Islamabad Capital Logistics Hub", city: "Islamabad", type: "Strategic Terminal" },
    "WH-UET-08": { lng: 66.9750, lat: 30.1798, id: "WH-UET-08", name: "Quetta Trans-Border Dry Port", city: "Quetta", type: "Cross-Border Terminal" },
    "WH-PEW-09": { lng: 71.5249, lat: 34.0151, id: "WH-PEW-09", name: "Peshawar Northern Gateway Hub (M-1)", city: "Peshawar", type: "Northern Gateway" }
};

// Real Pakistan Motorways & National Highway Spine
const MOTORWAY_CORRIDORS = [
    // Local Port Qasim / KPT Links
    { name: "Port Link Road", nodes: ["Port", "J1"] },
    { name: "Northern Bypass", nodes: ["Port", "J2"] },
    { name: "Karachi Port Corridor", nodes: ["J1", "J2"] },
    { name: "Port Qasim Access", nodes: ["J1", "W1"] },
    { name: "M-9 Karachi-Hyderabad Motorway", nodes: ["J2", "J3", "J-HYD", "W2"] },
    
    // National North-South Motorway Spine (M-5, M-4, M-2, M-1)
    { name: "M-5 Multan-Sukkur Motorway", nodes: ["W2", "J-SUK", "W3", "J-MUX", "WH-MUX-04"] },
    { name: "M-4 Multan-Faisalabad Motorway", nodes: ["WH-MUX-04", "J-FSD", "WH-FSD-05"] },
    { name: "M-3/M-2 Faisalabad-Lahore Link", nodes: ["WH-FSD-05", "J-LHE", "WH-LHE-06"] },
    { name: "M-2 Lahore-Islamabad Motorway", nodes: ["WH-LHE-06", "J-ISB", "WH-ISB-07"] },
    { name: "M-1 Islamabad-Peshawar Motorway", nodes: ["WH-ISB-07", "WH-PEW-09"] },
    { name: "N-25 National Highway (Karachi-Quetta Corridor)", nodes: ["J2", "WH-UET-08"] }
];

let map, markers = [], routeSources = [], vehicleAnimations = [];
let allContainers = [], allVehicles = [], allWarehouses = [], allVessels = [];

document.addEventListener("DOMContentLoaded", () => {
    initMap();
    initHUDTime();
});

function initMap() {
    updateLoadBar(25, "Initializing Satellite MapLibre Engine...");

    map = new maplibregl.Map({
        container: 'port-map',
        style: MAP_STYLES.satellite,
        center: NATIONAL_CENTER,
        zoom: 5.8,
        pitch: 45,
        bearing: -8,
        antialias: true,
        attributionControl: false
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
    map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');

    map.on('load', () => {
        updateLoadBar(50, "Drawing National Motorways & Port Infrastructure...");
        drawInfrastructure();
        loadAllData();
    });
}

/* =========================================================================
   INFRASTRUCTURE & MOTORWAY RENDERING
   ========================================================================= */
function drawInfrastructure() {
    // 1. Port Qasim & KPT Maritime Zones
    addPolygon('port-zone-kpt', [
        [66.960, 24.815], [66.995, 24.815], [66.995, 24.848], [66.960, 24.848], [66.960, 24.815]
    ], '#0284C7', 0.12);

    addPolygon('port-zone-pqa', [
        [67.310, 24.760], [67.360, 24.760], [67.360, 24.810], [67.310, 24.810], [67.310, 24.760]
    ], '#06B6D4', 0.12);

    // 2. Draw Motorway & National Highway Backbone Corridors
    MOTORWAY_CORRIDORS.forEach((corridor, i) => {
        const coords = corridor.nodes.map(n => LOC[n]).filter(Boolean).map(l => [l.lng, l.lat]);
        if (coords.length < 2) return;

        const srcId = `corridor-${i}`;
        map.addSource(srcId, {
            type: 'geojson',
            data: { type: 'Feature', geometry: { type: 'LineString', coordinates: coords } }
        });

        // Motorway Base Highway Track
        map.addLayer({
            id: srcId + '-base',
            type: 'line',
            source: srcId,
            paint: { 'line-color': '#061325', 'line-width': 6, 'line-opacity': 0.7 }
        });

        // High-Contrast Luminous Corridor Line
        map.addLayer({
            id: srcId + '-line',
            type: 'line',
            source: srcId,
            paint: { 'line-color': '#0284C7', 'line-width': 2.5, 'line-opacity': 0.65, 'line-dasharray': [4, 2] }
        });

        routeSources.push(srcId);
    });

    // 3. Draw Luminous Node Beacons for all Junctions
    Object.entries(LOC).forEach(([key, coord]) => {
        if (["berth1", "berth2", "yard", "tower", "gate"].includes(key)) return;
        const srcId = `node-${key}`;
        map.addSource(srcId, {
            type: 'geojson',
            data: { type: 'Feature', geometry: { type: 'Point', coordinates: [coord.lng, coord.lat] } }
        });

        const isWh = key.startsWith('W') || key.startsWith('WH');
        const isPort = key.startsWith('Port');

        map.addLayer({
            id: srcId + '-circle',
            type: 'circle',
            source: srcId,
            paint: {
                'circle-radius': isWh ? 7 : isPort ? 8 : 4.5,
                'circle-color': isWh ? '#F59E0B' : isPort ? '#06B6D4' : '#64748B',
                'circle-stroke-width': 2,
                'circle-stroke-color': '#FFFFFF',
                'circle-opacity': 0.85
            }
        });
    });

    updateLoadBar(75, "Connecting Real-Time Database Telemetry...");
}

function addPolygon(id, coords, color, opacity) {
    if (map.getSource(id)) return;
    map.addSource(id, {
        type: 'geojson',
        data: { type: 'Feature', geometry: { type: 'Polygon', coordinates: [coords] } }
    });
    map.addLayer({ id: id + '-fill', type: 'fill', source: id, paint: { 'fill-color': color, 'fill-opacity': opacity } });
    map.addLayer({ id: id + '-line', type: 'line', source: id, paint: { 'line-color': color, 'line-width': 1.5, 'line-opacity': 0.5, 'line-dasharray': [4, 2] } });
}

/* =========================================================================
   DYNAMIC DATA INGESTION (Backend /api/...)
   ========================================================================= */
async function loadAllData() {
    try {
        const [vRes, cRes, vhRes, wRes] = await Promise.all([
            fetch(`${API}/vessels`).catch(() => null),
            fetch(`${API}/containers`).catch(() => null),
            fetch(`${API}/vehicles`).catch(() => null),
            fetch(`${API}/warehouses`).catch(() => null)
        ]);

        if (vRes && vRes.ok) allVessels = await vRes.json();
        if (cRes && cRes.ok) allContainers = await cRes.json();
        if (vhRes && vhRes.ok) allVehicles = await vhRes.json();
        if (wRes && wRes.ok) allWarehouses = await wRes.json();
    } catch (e) {
        console.warn("BYL: API offline, loading fallback fleet state.", e);
    }

    // Default Fallbacks if DB is empty
    if (!allWarehouses.length) {
        allWarehouses = [
            { warehouseID: 'WH-KHI-01', name: 'Port Qasim Logistics Hub', city: 'Karachi', type: 'Mega Hub', capacity: 2500, currentLoad: 1840 },
            { warehouseID: 'WH-HYD-02', name: 'Hyderabad Distribution Node', city: 'Hyderabad', type: 'Distribution', capacity: 1200, currentLoad: 820 },
            { warehouseID: 'WH-SUK-03', name: 'Sukkur Gateway Terminal', city: 'Sukkur', type: 'Transit', capacity: 1000, currentLoad: 450 },
            { warehouseID: 'WH-MUX-04', name: 'Multan Agro & Bulk Hub', city: 'Multan', type: 'Regional Hub', capacity: 1600, currentLoad: 1120 },
            { warehouseID: 'WH-FSD-05', name: 'Faisalabad Textile Terminal', city: 'Faisalabad', type: 'Industrial', capacity: 1400, currentLoad: 980 },
            { warehouseID: 'WH-LHE-06', name: 'Lahore Dry Port Gateway', city: 'Lahore', type: 'Mega Hub', capacity: 3000, currentLoad: 2450 },
            { warehouseID: 'WH-ISB-07', name: 'Islamabad Capital Terminal', city: 'Islamabad', type: 'Strategic', capacity: 1500, currentLoad: 890 },
            { warehouseID: 'WH-UET-08', name: 'Quetta Trans-Border Hub', city: 'Quetta', type: 'Cross-Border', capacity: 900, currentLoad: 310 },
            { warehouseID: 'WH-PEW-09', name: 'Peshawar Northern Gateway', city: 'Peshawar', type: 'Northern', capacity: 1100, currentLoad: 620 }
        ];
    }

    if (!allVessels.length) {
        allVessels = [
            { vesselID: 'VSL-INDUS-01', name: 'MV Indus Star', origin: 'Jebel Ali (UAE)', status: 'Berthing', eta: 'Docked' },
            { vesselID: 'VSL-ARABIAN-02', name: 'CMA CGM Arabian Sea', origin: 'Singapore Hub', status: 'Discharging', eta: 'Docked' }
        ];
    }

    if (!allVehicles.length) {
        allVehicles = [
            { vehicleID: 'V1', type: 'Heavy Prime Hauler', capacityKg: 40000, status: 'In Transit', driver: 'Capt. Tariq Mehmood' },
            { vehicleID: 'V2', type: 'Multi-Axle Super Carrier', capacityKg: 45000, status: 'In Transit', driver: 'Rashid Khan' },
            { vehicleID: 'V3', type: 'Cold Chain Reefer Unit', capacityKg: 28000, status: 'In Transit', driver: 'Naveed Akhtar' },
            { vehicleID: 'V4', type: 'Medium Express Cargo', capacityKg: 18000, status: 'In Transit', driver: 'Farhan Ali' },
            { vehicleID: 'V5', type: 'Heavy Container Flatbed', capacityKg: 35000, status: 'Available', driver: 'Bilal Ahmed' },
            { vehicleID: 'V6', type: 'EV Distribution Carrier', capacityKg: 12000, status: 'Dispatched', driver: 'Hamza Malik' }
        ];
    }

    placeAllMarkers();
    drawActiveDispatchedRoutes();
    startLiveFleetTracking();
    updateCorridorStatusStrip();
    updateLoadBar(100, "Online");
}

/* =========================================================================
   MARKERS PLACEMENT (Vessels, Terminals, Warehouses, Tower)
   ========================================================================= */
function placeAllMarkers() {
    markers.forEach(m => m.remove());
    markers = [];

    // 1. Maritime Vessels
    allVessels.forEach((v, i) => {
        const loc = LOC[`berth${i + 1}`] || LOC.berth1;
        addMarker(loc, 'vessels', v.vesselID, 'ship', '#0284C7', () => {
            const vc = allContainers.filter(c => c.vesselID === v.vesselID);
            showPanel('vessel', { ...v, containers: vc });
            flyTo(loc, 15);
        });
    });

    // 2. Port Terminals
    ['T-A', 'T-B', 'T-C'].forEach(id => {
        const loc = LOC[id];
        addMarker(loc, 'terminals', id, 'building-2', '#8B5CF6', () => {
            const tc = allContainers.filter(c => c.assignedTerminalID === id);
            showPanel('terminal', { id, name: loc.name, containers: tc });
            flyTo(loc, 15);
        });
    });

    // 3. Nationwide Warehouses (Karachi to Peshawar)
    allWarehouses.forEach(w => {
        const loc = LOC[w.warehouseID] || LOC["WH-" + w.warehouseID] || LOC[w.warehouseID.replace('WH-', '')];
        if (!loc) return;

        addMarker(loc, 'warehouses', w.warehouseID, 'warehouse', '#F59E0B', () => {
            const wc = allContainers.filter(c => (c.assignedWarehouseID === w.warehouseID || c.destinationCity === w.city));
            showPanel('warehouse', { ...w, containers: wc, coordinates: loc });
            flyTo(loc, 11);
        });
    });

    // 4. Port Control Tower
    addMarker(LOC.tower, 'terminals', 'VTS-TOWER', 'radio-tower', '#EF4444', () => {
        showPanel('tower', {
            vessels: allVessels.length,
            containers: allContainers.length,
            activeFleet: allVehicles.filter(v => v.status !== 'Available').length
        });
        flyTo(LOC.tower, 15);
    });

    lucide.createIcons();
}

function addMarker(loc, category, label, icon, color, onClick) {
    const el = document.createElement('div');
    el.className = 'custom-marker';
    el.dataset.category = category;

    const size = 32;
    el.innerHTML = `
        <div style="width:${size}px;height:${size}px;background:linear-gradient(135deg,${color},${lightenColor(color)});border:2px solid #FFFFFF;border-radius:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.5);">
            <i data-lucide="${icon}" style="color:white;width:15px;height:15px;"></i>
        </div>
        <div class="marker-label">${label}</div>
    `;

    const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([loc.lng, loc.lat])
        .addTo(map);

    el.addEventListener('click', (e) => {
        e.stopPropagation();
        onClick();
    });

    markers.push(marker);
    return marker;
}

function lightenColor(hex) {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${Math.min(r + 40, 255)},${Math.min(g + 40, 255)},${Math.min(b + 40, 255)})`;
}

/* =========================================================================
   ACTIVE DISPATCHED ROUTE VISUALIZATION (GLOWING MOTORWAYS)
   ========================================================================= */
function drawActiveDispatchedRoutes() {
    const routedContainers = allContainers.filter(c => c.optimalRoute && c.optimalRoute.includes('➔'));

    routedContainers.forEach((c, i) => {
        const pathNodes = c.optimalRoute.split('➔').map(n => n.trim());
        const coords = pathNodes.map(n => LOC[n]).filter(Boolean).map(l => [l.lng, l.lat]);

        if (coords.length < 2) return;

        const srcId = `active-dispatch-${i}`;
        if (map.getSource(srcId)) return;

        map.addSource(srcId, {
            type: 'geojson',
            data: { type: 'Feature', geometry: { type: 'LineString', coordinates: coords } }
        });

        // Vibrant Neon Green Outer Glow
        map.addLayer({
            id: srcId + '-glow',
            type: 'line',
            source: srcId,
            paint: { 'line-color': '#10B981', 'line-width': 8, 'line-opacity': 0.25, 'line-blur': 4 }
        });

        // Main Route Ribbon
        map.addLayer({
            id: srcId + '-main',
            type: 'line',
            source: srcId,
            paint: { 'line-color': '#10B981', 'line-width': 3.5, 'line-opacity': 0.9 }
        });

        // Animated Transit Dashes
        map.addLayer({
            id: srcId + '-dash',
            type: 'line',
            source: srcId,
            paint: { 'line-color': '#FFFFFF', 'line-width': 2, 'line-dasharray': [2, 4], 'line-opacity': 0.75 }
        });

        routeSources.push(srcId);
    });
}

/* =========================================================================
   REAL-TIME FLEET TELEMETRY & MOVEMENT ANIMATION (V1–V6)
   ========================================================================= */
function startLiveFleetTracking() {
    allVehicles.forEach((v, vIndex) => {
        const assigned = allContainers.find(c => c.assignedVehicleID === v.vehicleID);
        
        // Build coordinate path from container route or default motorway segment
        let coords = [];
        if (assigned && assigned.optimalRoute) {
            coords = assigned.optimalRoute.split('➔').map(n => n.trim()).map(n => LOC[n]).filter(Boolean);
        }

        // If unassigned or route too short, assign a default national motorway patrol corridor
        if (coords.length < 2) {
            const defaultCorridors = [
                [LOC.Port, LOC.J1, LOC.W1],
                [LOC.Port, LOC.J2, LOC["WH-HYD-02"] || LOC.W2],
                [LOC.J3, LOC["WH-HYD-02"] || LOC.W2, LOC["WH-SUK-03"] || LOC.W3],
                [LOC["WH-SUK-03"] || LOC.W3, LOC["WH-MUX-04"]],
                [LOC["WH-MUX-04"], LOC["WH-FSD-05"], LOC["WH-LHE-06"]],
                [LOC["WH-LHE-06"], LOC["WH-ISB-07"], LOC["WH-PEW-09"]]
            ];
            coords = defaultCorridors[vIndex % defaultCorridors.length].filter(Boolean);
        }

        if (coords.length < 2) return;

        // Create Custom Vehicle Hardware Marker
        const el = document.createElement('div');
        el.className = 'custom-marker vehicle-marker-wrapper';
        el.dataset.category = 'vehicles';
        el.innerHTML = `
            <div class="vehicle-live-badge">${v.vehicleID} • ${assigned ? assigned.containerID : 'IN TRANSIT'}</div>
            <div style="width:34px;height:34px;background:linear-gradient(135deg,#10B981,#059669);border:2px solid #FFFFFF;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px rgba(16,185,129,0.7);">
                <i data-lucide="truck" style="color:white;width:16px;height:16px;"></i>
            </div>
        `;

        const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
            .setLngLat([coords[0].lng, coords[0].lat])
            .addTo(map);

        el.addEventListener('click', (e) => {
            e.stopPropagation();
            showPanel('vehicle', { ...v, container: assigned, pathCoords: coords });
            flyTo(marker.getLngLat(), 11);
        });

        markers.push(marker);

        // Animate vehicle smoothly back and forth along its highway corridor
        const speedDuration = 18000 + (vIndex * 3500);
        animateVehicleAlongPath(marker, coords, speedDuration);
    });

    lucide.createIcons();
}

function animateVehicleAlongPath(marker, coords, duration) {
    const fullPath = [];
    const stepsPerSegment = 80;

    // Interpolate points
    for (let i = 0; i < coords.length - 1; i++) {
        for (let s = 0; s <= stepsPerSegment; s++) {
            const t = s / stepsPerSegment;
            fullPath.push({
                lng: coords[i].lng + (coords[i + 1].lng - coords[i].lng) * t,
                lat: coords[i].lat + (coords[i + 1].lat - coords[i].lat) * t
            });
        }
    }

    // Ping-pong reverse path for continuous round trip
    const returnPath = [...fullPath].reverse();
    const completeCycle = [...fullPath, ...returnPath];

    let idx = 0;
    const interval = duration / completeCycle.length;

    function step() {
        if (idx >= completeCycle.length) idx = 0;
        marker.setLngLat([completeCycle[idx].lng, completeCycle[idx].lat]);
        idx++;
        setTimeout(step, interval);
    }
    step();
}

/* =========================================================================
   STATUS STRIP & METRICS
   ========================================================================= */
function updateCorridorStatusStrip() {
    const activeVehicles = allVehicles.filter(v => v.status !== 'Available').length || allVehicles.length;
    const hubsCount = allWarehouses.length || 9;
    
    let totalWeightKg = 0;
    allContainers.forEach(c => {
        totalWeightKg += (Number(c.weightKg) || 24000);
    });

    const activeTransitsEl = document.getElementById('stat-active-transits');
    const networkHubsEl = document.getElementById('stat-network-hubs');
    const transitWeightEl = document.getElementById('stat-transit-weight');

    if (activeTransitsEl) activeTransitsEl.textContent = `${activeVehicles} Trucks Live`;
    if (networkHubsEl) networkHubsEl.textContent = `${hubsCount} National Hubs`;
    if (transitWeightEl) transitWeightEl.textContent = `${Math.round(totalWeightKg / 1000)} MT Active`;
}

/* =========================================================================
   TACTICAL TELEMETRY INSPECTOR PANEL
   ========================================================================= */
function showPanel(type, data) {
    const panel = document.getElementById("map-info-panel");
    const tag = document.getElementById("info-tag");
    const title = document.getElementById("info-title");
    const body = document.getElementById("info-body");

    panel.classList.add("visible");

    if (type === 'vessel') {
        tag.textContent = "MARITIME VESSEL DOSSIER";
        title.textContent = data.name || data.vesselID;
        body.innerHTML = `
            <div class="info-section">Vessel Specifications</div>
            <div class="info-row"><span class="info-label">Vessel Call Sign</span><span class="info-value">${data.vesselID}</span></div>
            <div class="info-row"><span class="info-label">Port of Origin</span><span class="info-value">${data.origin || 'International Hub'}</span></div>
            <div class="info-row"><span class="info-label">Berth Status</span><span class="info-value" style="color:#34D399;">${data.status || 'Berthing'}</span></div>
            <div class="info-row"><span class="info-label">Manifest Load</span><span class="info-value">${data.containers ? data.containers.length : 0} Containers</span></div>
            <div class="info-section">Discharged Cargo Manifest</div>
            <div class="info-chips">
                ${data.containers && data.containers.length ? data.containers.map(c => `<div class="info-chip">${c.containerID} • ${c.cargoType || 'Standard'} (${c.weightKg || '24,000'} kg)</div>`).join('') : '<span style="font-size:0.75rem;color:var(--text-dim);">No pending manifest.</span>'}
            </div>
        `;
    } else if (type === 'warehouse') {
        tag.textContent = "REGIONAL WAREHOUSE HUB";
        title.textContent = data.name || data.warehouseID;
        body.innerHTML = `
            <div class="info-section">Hub Specifications</div>
            <div class="info-row"><span class="info-label">Facility ID</span><span class="info-value">${data.warehouseID}</span></div>
            <div class="info-row"><span class="info-label">Regional Location</span><span class="info-value">${data.city || 'Pakistan Corridor'}</span></div>
            <div class="info-row"><span class="info-label">Hub Classification</span><span class="info-value">${data.type || 'Mega Hub'}</span></div>
            <div class="info-row"><span class="info-label">Current Load</span><span class="info-value">${data.currentLoad || 0} / ${data.capacity || 2000} TEU</span></div>
            <div class="info-section">Assigned Inbound / Outbound Cargo</div>
            <div class="info-chips">
                ${data.containers && data.containers.length ? data.containers.map(c => `<div class="info-chip">${c.containerID} • ${c.cargoType || 'Cargo'}</div>`).join('') : '<span style="font-size:0.75rem;color:var(--text-dim);">Standard regional holding capacity active.</span>'}
            </div>
        `;
    } else if (type === 'vehicle') {
        tag.textContent = "FLEET TELEMETRY UNIT";
        title.textContent = `Carrier Unit ${data.vehicleID}`;
        body.innerHTML = `
            <div class="info-section">Powertrain & Hardware</div>
            <div class="info-row"><span class="info-label">Unit Identification</span><span class="info-value">${data.vehicleID}</span></div>
            <div class="info-row"><span class="info-label">Carrier Class</span><span class="info-value">${data.type || 'Heavy Commercial Hauler'}</span></div>
            <div class="info-row"><span class="info-label">Max Gross Payload</span><span class="info-value">${(data.capacityKg || 40000).toLocaleString()} kg</span></div>
            <div class="info-row"><span class="info-label">Operational Status</span><span class="info-value" style="color:#34D399;">${data.status || 'In Transit'}</span></div>
            <div class="info-section">Assigned Live Mission</div>
            ${data.container ? `
                <div class="info-row"><span class="info-label">Assigned Container</span><span class="info-value" style="color:#22D3EE;">${data.container.containerID}</span></div>
                <div class="info-row"><span class="info-label">Cargo Manifest</span><span class="info-value">${data.container.cargoType || 'Standard'}</span></div>
                <div class="info-row"><span class="info-label">Dijkstra Transit Route</span><span class="info-value" style="font-size:0.72rem;">${data.container.optimalRoute || 'Port ➔ M-9 Corridor'}</span></div>
                <div class="info-row"><span class="info-label">Corridor Distance</span><span class="info-value">${data.container.totalRouteDistanceKm || '145'} km</span></div>
            ` : `
                <div class="info-row"><span class="info-label">Mission Assignment</span><span class="info-value" style="color:#F59E0B;">Scheduled Motorway Patrol</span></div>
            `}
        `;
    } else if (type === 'terminal') {
        tag.textContent = "PORT TERMINAL NODE";
        title.textContent = data.name || data.id;
        body.innerHTML = `
            <div class="info-section">Terminal Operations</div>
            <div class="info-row"><span class="info-label">Terminal ID</span><span class="info-value">${data.id}</span></div>
            <div class="info-row"><span class="info-label">Handling Capacity</span><span class="info-value">High Throughput</span></div>
            <div class="info-row"><span class="info-label">Active Manifests</span><span class="info-value">${data.containers ? data.containers.length : 0} Containers</span></div>
        `;
    } else if (type === 'tower') {
        tag.textContent = "PORT COMMAND & VTS";
        title.textContent = "Vessel Traffic Service (VTS)";
        body.innerHTML = `
            <div class="info-section">Master Port Telemetry</div>
            <div class="info-row"><span class="info-label">Vessels in Channel</span><span class="info-value">${data.vessels}</span></div>
            <div class="info-row"><span class="info-label">Total Containers Tracked</span><span class="info-value">${data.containers}</span></div>
            <div class="info-row"><span class="info-label">Live Motorway Dispatches</span><span class="info-value">${data.activeFleet}</span></div>
            <div class="info-row"><span class="info-label">Radar Telemetry</span><span class="info-value" style="color:#10B981;">Online (100% Signal)</span></div>
        `;
    }
}

function closeInfoPanel() {
    document.getElementById("map-info-panel").classList.remove("visible");
}

/* =========================================================================
   CAMERA PRESETS & VIEWPORT NAVIGATION
   ========================================================================= */
function flyToPreset(preset) {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`btn-cam-${preset}`);
    if (btn) btn.classList.add('active');

    if (preset === 'national') {
        map.flyTo({ center: NATIONAL_CENTER, zoom: 5.8, pitch: 45, bearing: -8, duration: 1800, essential: true });
    } else if (preset === 'port') {
        map.flyTo({ center: PORT_CENTER, zoom: 12.0, pitch: 55, bearing: -15, duration: 1800, essential: true });
    } else if (preset === 'central') {
        map.flyTo({ center: [73.0, 31.0], zoom: 7.2, pitch: 50, bearing: 0, duration: 1800, essential: true });
    } else if (preset === 'north') {
        map.flyTo({ center: [72.5, 33.8], zoom: 7.5, pitch: 50, bearing: 10, duration: 1800, essential: true });
    }
}

function flyTo(loc, zoom) {
    const coords = loc.lng !== undefined ? [loc.lng, loc.lat] : [loc[0], loc[1]];
    map.flyTo({ center: coords, zoom: zoom || 12, pitch: 55, duration: 1500, essential: true });
}

/* =========================================================================
   MAP STYLE & LAYER TOGGLES
   ========================================================================= */
function switchMapStyle(style) {
    map.setStyle(MAP_STYLES[style]);
    document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`btn-${style}`).classList.add('active');

    map.once('style.load', () => {
        drawInfrastructure();
        loadAllData();
    });
}

function toggleMapLayer(layerCategory, isVisible) {
    markers.forEach(m => {
        const el = m.getElement();
        if (el.dataset.category === layerCategory) {
            el.style.display = isVisible ? '' : 'none';
        }
    });

    if (layerCategory === 'motorways') {
        routeSources.forEach(srcId => {
            const layers = [srcId + '-base', srcId + '-line', srcId + '-glow', srcId + '-main', srcId + '-dash'];
            layers.forEach(layerId => {
                if (map.getLayer(layerId)) {
                    map.setLayoutProperty(layerId, 'visibility', isVisible ? 'visible' : 'none');
                }
            });
        });
    }
}

function toggleLayers() {
    const body = document.getElementById('layers-body');
    const arrow = document.getElementById('layers-toggle-arrow');
    body.classList.toggle('collapsed');
    arrow.style.transform = body.classList.contains('collapsed') ? 'rotate(-90deg)' : 'rotate(0deg)';
}

/* =========================================================================
   SEARCH HUD (Search Vessels, Containers, Cities, Vehicles)
   ========================================================================= */
function handleMapSearch(query) {
    if (!query || query.trim() === '') return;
    const q = query.toLowerCase().trim();

    // Check Warehouses / Cities
    const matchedWh = allWarehouses.find(w => w.warehouseID.toLowerCase().includes(q) || (w.city && w.city.toLowerCase().includes(q)) || w.name.toLowerCase().includes(q));
    if (matchedWh) {
        const loc = LOC[matchedWh.warehouseID] || LOC["WH-" + matchedWh.warehouseID] || LOC[matchedWh.warehouseID.replace('WH-', '')];
        if (loc) {
            flyTo(loc, 11);
            showPanel('warehouse', matchedWh);
            return;
        }
    }

    // Check Vessels
    const matchedVessel = allVessels.find(v => v.vesselID.toLowerCase().includes(q) || v.name.toLowerCase().includes(q));
    if (matchedVessel) {
        flyTo(LOC.berth1, 15);
        showPanel('vessel', matchedVessel);
        return;
    }

    // Check Vehicles
    const matchedVehicle = allVehicles.find(v => v.vehicleID.toLowerCase().includes(q));
    if (matchedVehicle) {
        showPanel('vehicle', matchedVehicle);
        return;
    }

    // Check Containers
    const matchedContainer = allContainers.find(c => c.containerID.toLowerCase().includes(q));
    if (matchedContainer && matchedContainer.optimalRoute) {
        const pathNodes = matchedContainer.optimalRoute.split('➔').map(n => n.trim());
        const firstNode = LOC[pathNodes[0]];
        if (firstNode) {
            flyTo(firstNode, 11);
        }
    }
}

/* =========================================================================
   HUD UTILITIES
   ========================================================================= */
function updateLoadBar(val, statusText) {
    const bar = document.getElementById('load-fill');
    const text = document.getElementById('load-status-text');
    if (bar) bar.style.width = val + '%';
    if (text && statusText) text.textContent = statusText;

    if (val >= 100) {
        setTimeout(() => {
            const loader = document.getElementById('map-loading');
            if (loader) loader.classList.add('hidden');
        }, 700);
    }
}

function initHUDTime() {
    setInterval(() => {
        const d = new Date();
        const el = document.getElementById('map-time');
        if (el) el.textContent = d.toISOString().replace('T', ' ').slice(11, 19) + ' UTC';
    }, 1000);
}