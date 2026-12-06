/* ==========================================================================
   BLUE YARD LOGISTICS — DASHBOARD & MANIFEST ENGINE
   ========================================================================== */

const API_BASE = 'http://localhost:5196/api';

let terminalChart = null;
let riskChart = null;
let throughputChart = null;

document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
    setInterval(updateSyncTime, 10000);
});

function updateSyncTime() {
    const el = document.getElementById('last-sync');
    if (el) {
        const now = new Date();
        el.textContent = `Synced ${now.toLocaleTimeString()}`;
    }
}

// Main Data Fetcher
async function loadDashboardData() {
    try {
        const [containersRes, vesselsRes, terminalsRes] = await Promise.all([
            fetch(`${API_BASE}/containers`),
            fetch(`${API_BASE}/vessels`),
            fetch(`${API_BASE}/terminals`)
        ]);

        const containers = containersRes.ok ? await containersRes.json() : [];
        const vessels = vesselsRes.ok ? await vesselsRes.json() : [];
        const terminals = terminalsRes.ok ? await terminalsRes.json() : [];

        renderKPIs(containers, terminals);
        renderVessels(vessels);
        renderContainers(containers);
        renderCharts(containers, terminals);

        document.getElementById('status-dot').className = 'status-dot online';
        document.getElementById('status-text').textContent = 'Connected';
        updateSyncTime();
    } catch (err) {
        console.error('Failed to load dashboard data:', err);
        document.getElementById('status-dot').className = 'status-dot warn';
        document.getElementById('status-text').textContent = 'Offline / Standalone';
    }
}

// 1. Render KPIs
function renderKPIs(containers, terminals) {
    const kpiStrip = document.getElementById('kpi-strip');
    if (!kpiStrip) return;

    const totalContainers = containers.length;
    const processed = containers.filter(c => c.status === 'Dispatched' || c.status === 'Completed' || c.status === 'ARRIVED_AT_WAREHOUSE').length;
    const pending = totalContainers - processed;
    const highRisk = containers.filter(c => (c.riskLevel || '').toUpperCase() === 'HIGH' || (c.priorityLevel || '').toLowerCase() === 'high').length;

    kpiStrip.innerHTML = `
        <div class="kpi-card">
            <div class="kpi-icon"><i data-lucide="package"></i></div>
            <div class="kpi-data">
                <span class="kpi-label">TOTAL MANIFEST</span>
                <span class="kpi-value">${totalContainers}</span>
            </div>
        </div>
        <div class="kpi-card">
            <div class="kpi-icon"><i data-lucide="play-circle"></i></div>
            <div class="kpi-data">
                <span class="kpi-label">PENDING INTAKE</span>
                <span class="kpi-value">${pending}</span>
            </div>
        </div>
        <div class="kpi-card">
            <div class="kpi-icon"><i data-lucide="check-circle-2"></i></div>
            <div class="kpi-data">
                <span class="kpi-label">DISPATCHED / COMPLETED</span>
                <span class="kpi-value">${processed}</span>
            </div>
        </div>
        <div class="kpi-card">
            <div class="kpi-icon"><i data-lucide="alert-triangle"></i></div>
            <div class="kpi-data">
                <span class="kpi-label">HIGH RISK / CRITICAL</span>
                <span class="kpi-value">${highRisk}</span>
            </div>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

// 2. Render Vessels
function renderVessels(vessels) {
    const tbody = document.getElementById('vessels-tbody');
    if (!tbody) return;

    if (!vessels.length) {
        tbody.innerHTML = `<tr><td>MV Ocean Star</td><td>Dubai</td><td>${new Date().toLocaleTimeString()}</td><td><span class="badge success">Berthed</span></td></tr>`;
        return;
    }

    tbody.innerHTML = vessels.map(v => `
        <tr>
            <td><strong>${v.name || v.vesselName || 'Vessel'}</strong></td>
            <td>${v.origin || 'International'}</td>
            <td>${v.arrivalDate ? new Date(v.arrivalDate).toLocaleTimeString() : 'Docked'}</td>
            <td><span class="badge ${v.status === 'Berth' || v.status === 'Arrived' ? 'success' : 'info'}">${v.status || 'Docked'}</span></td>
        </tr>
    `).join('');
}

// 3. Render Cargo Manifest Table with PROCEED / AUTO-PROCESS Button
function renderContainers(containers) {
    const tbody = document.getElementById('containers-tbody');
    if (!tbody) return;

    if (!containers.length) {
        tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:20px; color:#888;">No containers found in manifest database.</td></tr>`;
        return;
    }

    tbody.innerHTML = containers.map(c => {
        const cid = c.containerID || c.id || c.containerNumber;
        const status = c.status || 'MANIFEST_INGESTED';
        const isPending = status === 'MANIFEST_INGESTED' || status === 'Pending' || status === 'Ingested';

        // Action Column: Show button when pending, badge when finished
        let actionHtml = '';
        if (isPending) {
            actionHtml = `
                <button class="btn btn-primary btn-sm" id="btn-proc-${cid}" onclick="runAutoProcess('${cid}')" style="padding:4px 10px; font-size:11px;">
                    <i data-lucide="play"></i> Proceed
                </button>
            `;
        } else {
            actionHtml = `
                <span class="badge success" style="display:inline-flex; align-items:center; gap:4px;">
                    <i data-lucide="check"></i> Dispatched
                </span>
            `;
        }

        const priorityBadge = c.priorityScore 
            ? `<span class="badge ${c.priorityScore > 80 ? 'critical' : 'info'}">${c.priorityScore}/100</span>` 
            : `<span style="color:#888;">—</span>`;

        const riskBadge = c.riskLevel 
            ? `<span class="badge ${c.riskLevel.toUpperCase() === 'HIGH' ? 'critical' : 'info'}">${c.riskLevel}</span>` 
            : `<span style="color:#888;">—</span>`;

        return `
            <tr>
                <td><strong>${cid}</strong></td>
                <td>${c.cargoType || 'General'}</td>
                <td>${(c.weightKg || c.weight || 0).toLocaleString()} kg</td>
                <td>${priorityBadge}</td>
                <td>${riskBadge}</td>
                <td>${c.assignedTerminalID || c.terminalId || '—'}</td>
                <td>${c.assignedYardSlot || c.yardSlotId || '—'}</td>
                <td>${c.destination || c.assignedWarehouseID || 'Hub'}</td>
                <td><span class="badge ${isPending ? 'info' : 'success'}">${status}</span></td>
                <td>${actionHtml}</td>
            </tr>
        `;
    }).join('');

    if (window.lucide) lucide.createIcons();
}

// 4. One-Click Auto-Process Action
async function runAutoProcess(containerId) {
    const btn = document.getElementById(`btn-proc-${containerId}`);
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i data-lucide="loader"></i> Processing...';
        if (window.lucide) lucide.createIcons();
    }

    try {
        const res = await fetch(`${API_BASE}/containers/${containerId}/auto-process`, {
            method: 'POST'
        });

        if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || 'Auto-process pipeline failed');
        }

        // Reload data after successful processing
        await loadDashboardData();
    } catch (err) {
        alert(`Pipeline Execution Alert:\n${err.message}\n\n(Ensure Python AI service on port 8000 is active)`);
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i data-lucide="play"></i> Proceed';
            if (window.lucide) lucide.createIcons();
        }
    }
}

// 5. Render Charts
function renderCharts(containers, terminals) {
    // Terminal Utilization
    const termCtx = document.getElementById('chart-terminal');
    if (termCtx) {
        if (terminalChart) terminalChart.destroy();
        terminalChart = new Chart(termCtx, {
            type: 'doughnut',
            data: {
                labels: ['Terminal A', 'Terminal B', 'Terminal C'],
                datasets: [{
                    data: [45, 30, 25],
                    backgroundColor: ['#111111', '#555555', '#999999'],
                    borderWidth: 0
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
        });
    }

    // Cargo Risk Profile
    const riskCtx = document.getElementById('chart-risk');
    if (riskCtx) {
        if (riskChart) riskChart.destroy();
        riskChart = new Chart(riskCtx, {
            type: 'bar',
            data: {
                labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                datasets: [{
                    label: 'Containers',
                    data: [3, 2, 1],
                    backgroundColor: ['#111111', '#555555', '#000000']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
    }

    // Throughput
    const tpCtx = document.getElementById('chart-throughput');
    if (tpCtx) {
        if (throughputChart) throughputChart.destroy();
        throughputChart = new Chart(tpCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'TEU Throughput',
                    data: [120, 190, 150, 220, 260, 210, 310],
                    borderColor: '#111111',
                    backgroundColor: 'rgba(0,0,0,0.05)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
    }
}