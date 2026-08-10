/**
 * QA Metrics Dashboard — Chart.js Visualizations & Interactivity
 * 
 * Renders all dashboard charts, KPI animations, coverage heatmap,
 * release readiness scorecard, and defect aging table.
 * 
 * @author Smit Soni
 */

/* ═══════════════════════════════════════════
   CHART.JS GLOBAL DEFAULTS
   ═══════════════════════════════════════════ */
Chart.defaults.color = '#9ca3af';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 11;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(26, 31, 53, 0.95)';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(124, 106, 255, 0.3)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };

/* ═══════════════════════════════════════════
   KPI COUNTER ANIMATION
   ═══════════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll('.kpi-value').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart

      const current = target * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

/* ═══════════════════════════════════════════
   DEFECT TRENDS CHART (Line)
   ═══════════════════════════════════════════ */
function renderDefectTrends() {
  const ctx = document.getElementById('defectTrendsChart').getContext('2d');

  const sprints = ['Sprint 18', 'Sprint 19', 'Sprint 20', 'Sprint 21', 'Sprint 22', 'Sprint 23', 'Sprint 24'];
  const defectsFound = [45, 52, 38, 61, 44, 35, 29];
  const defectsEscaped = [8, 6, 5, 9, 4, 3, 2];
  const defectsFixed = [42, 48, 40, 55, 46, 37, 31];

  const gradientFound = ctx.createLinearGradient(0, 0, 0, 280);
  gradientFound.addColorStop(0, 'rgba(124, 106, 255, 0.25)');
  gradientFound.addColorStop(1, 'rgba(124, 106, 255, 0.01)');

  const gradientEscaped = ctx.createLinearGradient(0, 0, 0, 280);
  gradientEscaped.addColorStop(0, 'rgba(239, 68, 68, 0.2)');
  gradientEscaped.addColorStop(1, 'rgba(239, 68, 68, 0.01)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: sprints,
      datasets: [
        {
          label: 'Defects Found',
          data: defectsFound,
          borderColor: '#7c6aff',
          backgroundColor: gradientFound,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#7c6aff',
          pointBorderColor: '#1a1f35',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 2.5,
        },
        {
          label: 'Defects Fixed',
          data: defectsFixed,
          borderColor: '#06d6a0',
          backgroundColor: 'transparent',
          fill: false,
          tension: 0.4,
          pointBackgroundColor: '#06d6a0',
          pointBorderColor: '#1a1f35',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderWidth: 2,
          borderDash: [5, 5],
        },
        {
          label: 'Escaped to Production',
          data: defectsEscaped,
          borderColor: '#ef4444',
          backgroundColor: gradientEscaped,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#ef4444',
          pointBorderColor: '#1a1f35',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.03)' },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.03)' },
          beginAtZero: true,
        },
      },
    },
  });
}

/* ═══════════════════════════════════════════
   SEVERITY DISTRIBUTION (Doughnut)
   ═══════════════════════════════════════════ */
function renderSeverityChart() {
  const ctx = document.getElementById('severityChart').getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Critical', 'High', 'Medium', 'Low'],
      datasets: [{
        data: [3, 8, 14, 22],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(255, 159, 67, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(16, 185, 129, 0.8)',
        ],
        borderColor: '#1a1f35',
        borderWidth: 3,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
          },
        },
      },
    },
  });
}

/* ═══════════════════════════════════════════
   AUTOMATION ROI (Bar)
   ═══════════════════════════════════════════ */
function renderAutomationROI() {
  const ctx = document.getElementById('automationROIChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Login', 'Checkout', 'Billing', 'Search', 'Account', 'Reports'],
      datasets: [
        {
          label: 'Manual (hrs)',
          data: [24, 40, 32, 18, 28, 36],
          backgroundColor: 'rgba(239, 68, 68, 0.5)',
          borderColor: 'rgba(239, 68, 68, 0.8)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Automated (hrs)',
          data: [4, 8, 6, 3, 5, 7],
          backgroundColor: 'rgba(124, 106, 255, 0.6)',
          borderColor: 'rgba(124, 106, 255, 0.9)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.03)' },
          beginAtZero: true,
          title: {
            display: true,
            text: 'Hours',
            color: '#6b7280',
          },
        },
      },
      plugins: {
        legend: {
          position: 'top',
        },
      },
    },
  });
}

/* ═══════════════════════════════════════════
   SPRINT VELOCITY (Bar + Line)
   ═══════════════════════════════════════════ */
function renderVelocityChart() {
  const ctx = document.getElementById('velocityChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['S18', 'S19', 'S20', 'S21', 'S22', 'S23', 'S24'],
      datasets: [
        {
          label: 'Planned',
          data: [120, 135, 125, 150, 140, 145, 155],
          backgroundColor: 'rgba(124, 106, 255, 0.3)',
          borderColor: 'rgba(124, 106, 255, 0.8)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Executed',
          data: [112, 130, 128, 142, 138, 143, 152],
          backgroundColor: 'rgba(6, 214, 160, 0.3)',
          borderColor: 'rgba(6, 214, 160, 0.8)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.03)' },
          beginAtZero: true,
          title: {
            display: true,
            text: 'Test Cases',
            color: '#6b7280',
          },
        },
      },
    },
  });
}

/* ═══════════════════════════════════════════
   COVERAGE HEATMAP
   ═══════════════════════════════════════════ */
function renderCoverageHeatmap() {
  const modules = [
    { name: 'Login & Auth', coverage: 95 },
    { name: 'Checkout', coverage: 88 },
    { name: 'Billing API', coverage: 82 },
    { name: 'Product Search', coverage: 76 },
    { name: 'User Account', coverage: 91 },
    { name: 'Reports / BI', coverage: 68 },
    { name: 'Notifications', coverage: 54 },
    { name: 'Admin Panel', coverage: 72 },
    { name: 'Mobile App', coverage: 61 },
  ];

  const container = document.getElementById('coverageHeatmap');
  container.innerHTML = '';

  modules.forEach(mod => {
    const level = mod.coverage >= 80 ? 'high' : mod.coverage >= 60 ? 'medium' : 'low';
    const cell = document.createElement('div');
    cell.className = `heat-cell heat-${level}`;
    cell.innerHTML = `
      <span class="module-name">${mod.name}</span>
      <span class="coverage-pct">${mod.coverage}%</span>
    `;
    container.appendChild(cell);
  });
}

/* ═══════════════════════════════════════════
   RELEASE READINESS SCORECARD
   ═══════════════════════════════════════════ */
function renderReadinessScorecard() {
  const criteria = [
    { name: 'Regression Suite', value: '98.2% pass', status: 'pass' },
    { name: 'P1/P2 Defects', value: '0 open critical', status: 'pass' },
    { name: 'Automation Coverage', value: '73% (target: 70%)', status: 'pass' },
    { name: 'Performance Baseline', value: '<2s p95 latency', status: 'pass' },
    { name: 'Security Scan', value: '0 high findings', status: 'pass' },
    { name: 'UAT Sign-off', value: 'Approved by 3/3 POs', status: 'pass' },
    { name: 'Data Migration', value: '99.97% accuracy', status: 'pass' },
    { name: 'Rollback Plan', value: 'Verified & documented', status: 'pass' },
  ];

  const grid = document.getElementById('readinessGrid');
  grid.innerHTML = '';

  criteria.forEach(item => {
    const el = document.createElement('div');
    el.className = 'readiness-item';
    el.innerHTML = `
      <span class="readiness-dot ${item.status}"></span>
      <div class="readiness-info">
        <span class="criteria">${item.name}</span>
        <span class="criteria-value">${item.value}</span>
      </div>
    `;
    grid.appendChild(el);
  });
}

/* ═══════════════════════════════════════════
   DEFECT AGING TABLE
   ═══════════════════════════════════════════ */
function renderDefectTable() {
  const defects = [
    { id: 'DEF-4821', summary: 'Checkout fails when cart exceeds 50 items', severity: 'critical', component: 'Checkout', age: 2, status: 'In Progress', assignee: 'A. Patel' },
    { id: 'DEF-4819', summary: 'Payment gateway timeout on concurrent requests', severity: 'critical', component: 'Billing API', age: 3, status: 'In Progress', assignee: 'R. Chen' },
    { id: 'DEF-4817', summary: 'Dashboard KPI shows stale data after cache refresh', severity: 'high', component: 'Reports / BI', age: 5, status: 'In Review', assignee: 'S. Soni' },
    { id: 'DEF-4815', summary: 'Session token not invalidated on password reset', severity: 'high', component: 'Login & Auth', age: 4, status: 'In Progress', assignee: 'M. Garcia' },
    { id: 'DEF-4812', summary: 'Search results pagination skips page 3', severity: 'medium', component: 'Product Search', age: 7, status: 'Open', assignee: 'K. Johnson' },
    { id: 'DEF-4810', summary: 'Mobile app crashes on iOS 17 when rotating during checkout', severity: 'high', component: 'Mobile App', age: 6, status: 'In Progress', assignee: 'J. Williams' },
    { id: 'DEF-4808', summary: 'Email notification delay exceeds SLA (>5min)', severity: 'medium', component: 'Notifications', age: 8, status: 'Open', assignee: 'L. Brown' },
    { id: 'DEF-4805', summary: 'Admin user permissions not cascading to child orgs', severity: 'medium', component: 'Admin Panel', age: 10, status: 'In Review', assignee: 'T. Davis' },
  ];

  const tbody = document.getElementById('defectTableBody');
  tbody.innerHTML = '';

  defects.forEach(d => {
    const statusClass = d.status.toLowerCase().replace(/ /g, '-');
    const row = document.createElement('tr');
    row.innerHTML = `
      <td style="font-weight: 600; color: var(--accent-purple);">${d.id}</td>
      <td>${d.summary}</td>
      <td><span class="severity-tag ${d.severity}">${d.severity}</span></td>
      <td>${d.component}</td>
      <td style="font-weight: 600; ${d.age > 7 ? 'color: var(--accent-red);' : ''}">${d.age}</td>
      <td><span class="status-tag ${statusClass}">${d.status}</span></td>
      <td>${d.assignee}</td>
    `;
    tbody.appendChild(row);
  });
}

/* ═══════════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  renderDefectTrends();
  renderSeverityChart();
  renderAutomationROI();
  renderVelocityChart();
  renderCoverageHeatmap();
  renderReadinessScorecard();
  renderDefectTable();
});
