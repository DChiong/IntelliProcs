/**
 * IntelliProc Dashboard Interactions & Table Data Engine
 * Dynamic table rendering, filtering, search, pagination & modal demo
 * Loaded with the Official FY 2026 Annual Procurement Plan (APP) Dataset
 */

// Official APP FY 2026 Dataset (26 Project Items, Total Estimated Budget: ₱12,192,824.04)
const appData = [
  {
    id: 1,
    code: "APP-2026-001",
    projectTitle: "Fuel, Oil and Lubricants Expenses",
    item: "Fuel, oil and lubricants expense",
    category: "General Requirements",
    office: "Administrative Services Section",
    procurementMode: "Direct Acquisition",
    fundSource: "COB",
    budget: 910800.00,
    requested: 195000.00,
    remaining: 715800.00,
    status: "Partially Requested",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "Renewal of regular and recurring services"
  },
  {
    id: 2,
    code: "APP-2026-002",
    projectTitle: "IT Supplies",
    item: "PRINTER CONSUMABLES IV: Brother LC-539XL Black",
    category: "IT Supplies",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 2472.00,
    requested: 0.00,
    remaining: 2472.00,
    status: "Available",
    timeline: "01/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 3,
    code: "APP-2026-003",
    projectTitle: "IT Supplies",
    item: "PRINTER CONSUMABLES IV: Brother LC-539XL Cyan",
    category: "IT Supplies",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 2472.00,
    requested: 0.00,
    remaining: 2472.00,
    status: "Available",
    timeline: "01/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 4,
    code: "APP-2026-004",
    projectTitle: "IT Supplies",
    item: "PRINTER CONSUMABLES IV: Brother LC-539XL Magenta",
    category: "IT Supplies",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 2472.00,
    requested: 0.00,
    remaining: 2472.00,
    status: "Available",
    timeline: "01/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 5,
    code: "APP-2026-005",
    projectTitle: "IT Supplies",
    item: "PRINTER CONSUMABLES IV: Brother LC-539XL Yellow",
    category: "IT Supplies",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 2472.00,
    requested: 0.00,
    remaining: 2472.00,
    status: "Available",
    timeline: "01/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 6,
    code: "APP-2026-006",
    projectTitle: "IT Supplies",
    item: "PRINTER CONSUMABLES IV: HP 119A Black",
    category: "IT Supplies",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 37370.00,
    requested: 37370.00,
    remaining: 0.00,
    status: "Fully Utilized",
    timeline: "01/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 7,
    code: "APP-2026-007",
    projectTitle: "Janitorial Services",
    item: "Regional Office IX Janitorial Services",
    category: "Janitorial Services",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 3511247.04,
    requested: 0.00,
    remaining: 3511247.04,
    status: "Available",
    timeline: "03/2026 - 04/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "Renewal of regular and recurring services"
  },
  {
    id: 8,
    code: "APP-2026-008",
    projectTitle: "Office Equipment",
    item: "AIR CON (CAPEX) IV: Floor Mounted Type, 3.0 HP Inverter Type split package unit, 220 V, 1 Phase with installation",
    category: "Office Equipment",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 450000.00,
    requested: 235000.00,
    remaining: 215000.00,
    status: "Partially Requested",
    timeline: "03/2026 - 12/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 9,
    code: "APP-2026-009",
    projectTitle: "Office Equipment",
    item: "AIR CON (CAPEX) IV: Floor Mounted Type, 4.0 HP/3.0 TR Inverter Type split package unit, 220 V, 1 Phase with installation",
    category: "Office Equipment",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 150000.00,
    requested: 0.00,
    remaining: 150000.00,
    status: "Available",
    timeline: "03/2026 - 12/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 10,
    code: "APP-2026-010",
    projectTitle: "Postage and Courier Services",
    item: "Postage and courier services",
    category: "Postage & Courier",
    office: "Administrative Services Section",
    procurementMode: "Agency-to-Agency",
    fundSource: "COB",
    budget: 1100000.00,
    requested: 0.00,
    remaining: 1100000.00,
    status: "Available",
    timeline: "01/2026 - 01/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 11,
    code: "APP-2026-011",
    projectTitle: "Semi-Expendable Furniture and Fixtures",
    item: "BOOKSHELF IV: High-pressured laminates in light gray finish with edging, adjustable shelves, glass door with steel handles (1200mm L x 300mm W x 1900mm H)",
    category: "Furniture & Fixtures",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 30000.00,
    requested: 0.00,
    remaining: 30000.00,
    status: "Available",
    timeline: "03/2026 - 04/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 12,
    code: "APP-2026-012",
    projectTitle: "Semi-Expendable Medical Equipment Expenses",
    item: "NEBULIZER IV: Air Tube (PVC, 100cm), Medication cup capacity 7mL, Intermittent 20min ON/40min OFF",
    category: "Medical Equipment",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 1650.00,
    requested: 0.00,
    remaining: 1650.00,
    status: "Available",
    timeline: "03/2026 - 04/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 13,
    code: "APP-2026-013",
    projectTitle: "Semi-Expendable Other Machinery and Equipment",
    item: "TOOLS, MECHANICAL(MOOE) IV: Pressure Washer, 1.5 HP belt-driven, weight 9kg, with standard accessories",
    category: "Machinery & Equipment",
    office: "Administrative Services Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 8925.00,
    requested: 0.00,
    remaining: 8925.00,
    status: "Available",
    timeline: "03/2026 - 03/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 14,
    code: "APP-2026-014",
    projectTitle: "Water Expenses",
    item: "Water utility expense",
    category: "Utilities",
    office: "Administrative Services Section",
    procurementMode: "Agency-to-Agency",
    fundSource: "COB",
    budget: 160860.00,
    requested: 0.00,
    remaining: 160860.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 15,
    code: "APP-2026-015",
    projectTitle: "Marketing & Promotional Expenses",
    item: "HO and NCR: Marketing Events: Meals - Whole day / Collection and Employers' Forum 3rd Qtr",
    category: "Marketing & Promotion",
    office: "Collection Section",
    procurementMode: "Lease of Real Property and Venue",
    fundSource: "COB",
    budget: 600000.00,
    requested: 0.00,
    remaining: 600000.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 16,
    code: "APP-2026-016",
    projectTitle: "Accountable Forms Expenses",
    item: "CHECKS IV: Continuous Form Checks",
    category: "Accountable Forms",
    office: "Fund Management Section",
    procurementMode: "Agency-to-Agency",
    fundSource: "COB",
    budget: 30000.00,
    requested: 0.00,
    remaining: 30000.00,
    status: "Available",
    timeline: "03/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 17,
    code: "APP-2026-017",
    projectTitle: "Information and Communication Technology Equipment",
    item: "DESKTOP COMPUTER IV: Desktop Computer, Basic (with UPS, 1kVA)",
    category: "ICT Equipment",
    office: "ITM Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 1052142.00,
    requested: 0.00,
    remaining: 1052142.00,
    status: "Available",
    timeline: "04/2026 - 05/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 18,
    code: "APP-2026-018",
    projectTitle: "Information and Communication Technology Equipment",
    item: "PORTABLE COMPUTING DEVICE IV: Laptop, Mid Range",
    category: "ICT Equipment",
    office: "ITM Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 1162470.00,
    requested: 285000.00,
    remaining: 877470.00,
    status: "Partially Requested",
    timeline: "04/2026 - 05/2026",
    criteria: "MEARB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 19,
    code: "APP-2026-019",
    projectTitle: "Semi-Expendable IT Equipment",
    item: "PRINTER(MOOE) IV: All-in-one (Print, Scan & Copy) Mobile",
    category: "ICT Equipment",
    office: "ITM Section",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 617220.00,
    requested: 0.00,
    remaining: 617220.00,
    status: "Available",
    timeline: "04/2026 - 05/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 20,
    code: "APP-2026-020",
    projectTitle: "Marketing & Promotional Expenses",
    item: "Area 4: Giveaways/Promotional: Umbrella Members",
    category: "Marketing & Promotion",
    office: "Public Affairs Unit",
    procurementMode: "Public Bidding",
    fundSource: "COB",
    budget: 1019520.00,
    requested: 0.00,
    remaining: 1019520.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 21,
    code: "APP-2026-021",
    projectTitle: "Marketing & Promotional Expenses",
    item: "Area 4: Giveaways/Promotional: Tote / Katsa Bag Members",
    category: "Marketing & Promotion",
    office: "Public Affairs Unit",
    procurementMode: "Small Value Procurement",
    fundSource: "COB",
    budget: 580000.00,
    requested: 0.00,
    remaining: 580000.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 22,
    code: "APP-2026-022",
    projectTitle: "Postage and Courier Services",
    item: "Mailing to employers Registered",
    category: "Postage & Courier",
    office: "Service Office - Zamboanga del Norte",
    procurementMode: "Agency-to-Agency",
    fundSource: "COB",
    budget: 6194.00,
    requested: 0.00,
    remaining: 6194.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 23,
    code: "APP-2026-023",
    projectTitle: "Fuel, Oil and Lubricants Expenses",
    item: "Fuel, oil and lubricants (Zamboanga del Norte)",
    category: "General Requirements",
    office: "Service Office - Zamboanga del Norte",
    procurementMode: "Direct Acquisition",
    fundSource: "COB",
    budget: 195000.00,
    requested: 0.00,
    remaining: 195000.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 24,
    code: "APP-2026-024",
    projectTitle: "Fuel, Oil and Lubricants Expenses",
    item: "Fuel, oil and lubricants (Zamboanga City)",
    category: "General Requirements",
    office: "Service Office - Zamboanga City",
    procurementMode: "Direct Acquisition",
    fundSource: "COB",
    budget: 179400.00,
    requested: 0.00,
    remaining: 179400.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "Renewal of regular and recurring services"
  },
  {
    id: 25,
    code: "APP-2026-025",
    projectTitle: "Registration of Motor Vehicle",
    item: "Motor Vehicle Registration: VAN Z1N265",
    category: "Vehicle Maintenance",
    office: "Service Office - Zamboanga City",
    procurementMode: "Agency-to-Agency",
    fundSource: "COB",
    budget: 8078.00,
    requested: 0.00,
    remaining: 8078.00,
    status: "Available",
    timeline: "09/2026 - 09/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 26,
    code: "APP-2026-026",
    projectTitle: "Fuel, Oil and Lubricants Expenses",
    item: "Fuel, Oil and Lubricants Expenses (Zamboanga del Sur)",
    category: "General Requirements",
    office: "Service Office - Zamboanga del Sur",
    procurementMode: "Direct Acquisition",
    fundSource: "COB",
    budget: 301080.00,
    requested: 0.00,
    remaining: 301080.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  },
  {
    id: 27,
    code: "APP-2026-027",
    projectTitle: "Fuel, Oil and Lubricants Expenses",
    item: "Fuel, oil and lubricants (Zamboanga Sibugay)",
    category: "General Requirements",
    office: "Service Office - Zamboanga Sibugay",
    procurementMode: "Direct Acquisition",
    fundSource: "COB",
    budget: 70980.00,
    requested: 0.00,
    remaining: 70980.00,
    status: "Available",
    timeline: "01/2026 - 12/2026",
    criteria: "LCRB",
    epa: "NO",
    remarks: "LCA/LCCA"
  }
];

let filteredData = [...appData];
let currentPage = 1;
const rowsPerPage = 7;

// Render Summary Metrics
function renderMetrics() {
  const totalLines = appData.length;
  const totalBudget = appData.reduce((acc, curr) => acc + curr.budget, 0);
  const totalRequested = appData.reduce((acc, curr) => acc + curr.requested, 0);
  const totalRemaining = totalBudget - totalRequested;

  const appLinesEl = document.getElementById('metricAppLines');
  const budgetEl = document.getElementById('metricTotalBudget');
  const requestedEl = document.getElementById('metricRequested');
  const remainingEl = document.getElementById('metricRemaining');

  if (appLinesEl) appLinesEl.textContent = totalLines.toLocaleString();
  if (budgetEl) budgetEl.textContent = formatCurrency(totalBudget);
  if (requestedEl) requestedEl.textContent = formatCurrency(totalRequested);
  if (remainingEl) remainingEl.textContent = formatCurrency(totalRemaining);
}

// Render Badge by Status
function getStatusBadge(status) {
  switch (status) {
    case 'Available':
      return `<span class="badge badge-success"><span class="status-dot"></span> Available</span>`;
    case 'Partially Requested':
      return `<span class="badge badge-warning"><span class="status-dot"></span> Partially Requested</span>`;
    case 'Fully Utilized':
      return `<span class="badge badge-neutral"><span class="status-dot"></span> Fully Utilized</span>`;
    default:
      return `<span class="badge badge-neutral">${status}</span>`;
  }
}

// Render Table Rows
function renderTable() {
  const tableBody = document.getElementById('appTableBody');
  const emptyState = document.getElementById('tableEmptyState');
  if (!tableBody) return;

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const pageRows = filteredData.slice(startIndex, endIndex);

  if (filteredData.length === 0) {
    tableBody.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    renderPaginationInfo(0, 0, 0);
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  tableBody.innerHTML = pageRows.map(item => {
    const isZeroRemaining = item.remaining <= 0;
    return `
      <tr>
        <td>
          <span class="code-pill">${item.code}</span>
        </td>
        <td>
          <div class="item-name">${item.item}</div>
          <div class="item-category">${item.category} • ${item.office}</div>
        </td>
        <td>
          <span style="font-size: 0.82rem; color: #475569; font-weight: 500;">${item.procurementMode}</span>
          <div style="font-size: 0.72rem; color: #94A3B8;">${item.fundSource} • ${item.criteria}</div>
        </td>
        <td class="amount-cell text-deep">
          ${formatCurrency(item.budget)}
        </td>
        <td class="amount-cell" style="color: #64748B;">
          ${formatCurrency(item.requested)}
        </td>
        <td class="amount-cell">
          ${isZeroRemaining
        ? `<span class="budget-alert">₱0.00 (Exhausted)</span>`
        : `<span style="color: var(--color-brand-green); font-weight: 700;">${formatCurrency(item.remaining)}</span>`
      }
        </td>
        <td>
          ${getStatusBadge(item.status)}
        </td>
        <td style="text-align: right;">
          <a href="pages/procurement-request.html?app_id=${item.id}" class="btn btn-sm ${isZeroRemaining ? 'btn-secondary' : 'btn-accent'}" ${isZeroRemaining ? 'style="opacity: 0.6; pointer-events: none;"' : ''}>
            ${isZeroRemaining ? 'Exhausted' : 'Create PR'}
          </a>
        </td>
      </tr>
    `;
  }).join('');

  renderPaginationInfo(startIndex + 1, Math.min(endIndex, filteredData.length), filteredData.length);
  renderPaginationButtons();
}

// Pagination Controls
function renderPaginationInfo(start, end, total) {
  const infoEl = document.getElementById('paginationInfo');
  if (infoEl) {
    infoEl.textContent = `Showing ${start} to ${end} of ${total} APP lines`;
  }
}

function renderPaginationButtons() {
  const controlsEl = document.getElementById('paginationControls');
  if (!controlsEl) return;

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  let buttonsHtml = '';

  // Prev Button
  buttonsHtml += `
    <button class="page-btn" id="prevPageBtn" ${currentPage === 1 ? 'disabled' : ''} title="Previous Page">
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>
  `;

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    buttonsHtml += `
      <button class="page-btn ${currentPage === i ? 'active' : ''}" data-page="${i}">${i}</button>
    `;
  }

  // Next Button
  buttonsHtml += `
    <button class="page-btn" id="nextPageBtn" ${currentPage === totalPages ? 'disabled' : ''} title="Next Page">
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </button>
  `;

  controlsEl.innerHTML = buttonsHtml;

  // Add click handlers
  controlsEl.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPage = parseInt(btn.getAttribute('data-page'));
      renderTable();
    });
  });

  document.getElementById('prevPageBtn')?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
    }
  });

  document.getElementById('nextPageBtn')?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderTable();
    }
  });
}

// Filter and Search logic
function applyFilters() {
  const searchInput = document.getElementById('searchAppInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const statusFilter = document.getElementById('statusFilter');

  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const categoryVal = categoryFilter ? categoryFilter.value : '';
  const statusVal = statusFilter ? statusFilter.value : '';

  filteredData = appData.filter(item => {
    const matchSearch =
      item.code.toLowerCase().includes(searchTerm) ||
      item.item.toLowerCase().includes(searchTerm) ||
      item.office.toLowerCase().includes(searchTerm) ||
      item.procurementMode.toLowerCase().includes(searchTerm);

    const matchCategory = !categoryVal || item.category === categoryVal;
    const matchStatus = !statusVal || item.status === statusVal;

    return matchSearch && matchCategory && matchStatus;
  });

  currentPage = 1;
  renderTable();
}

// Sync APP requested/remaining dynamically with active workflowStore records
function syncAppUtilizationFromWorkflow() {
  if (typeof window === 'undefined' || !window.workflowStore || !window.workflowStore.getRecords) return;
  const activeRecords = window.workflowStore.getRecords().filter(r => !r.disapproved);
  appData.forEach(item => {
    if (item._baseRequested === undefined) item._baseRequested = item.requested || 0;
    const addedReq = activeRecords
      .filter(r => r.appItemId === item.id || (r.appCode && r.appCode === item.code))
      .reduce((sum, r) => sum + (parseFloat(r.abc) || 0), 0);
    item.requested = Math.min(item.budget, item._baseRequested + addedReq);
    item.remaining = Math.max(0, item.budget - item.requested);
    item.status = item.remaining <= 0 ? 'Fully Utilized' : (item.requested > 0 ? 'Partially Requested' : 'Available');
  });
}

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
  syncAppUtilizationFromWorkflow();
  renderMetrics();
  renderTable();

  // Search input with debounce
  const searchInput = document.getElementById('searchAppInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  }

  // Dropdown filters
  document.getElementById('categoryFilter')?.addEventListener('change', applyFilters);
  document.getElementById('statusFilter')?.addEventListener('change', applyFilters);
});
