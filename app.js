(() => {
  "use strict";

  const STORAGE_KEY = "emi-tracker-loans";

  /** @typedef {{
   *  installmentNo: number,
   *  dueDate: string,
   *  emi: number,
   *  principalComponent: number,
   *  interestComponent: number,
   *  balance: number,
   *  paid: boolean
   * }} ScheduleItem */

  /** @typedef {{
   *  id: string,
   *  lender: string,
   *  principal: number,
   *  annualRate: number,
   *  tenureMonths: number,
   *  deductionDay: number,
   *  startDate: string,
   *  emiAmount: number,
   *  schedule: ScheduleItem[]
   * }} Loan */

  const els = {
    viewDashboard: document.getElementById("view-dashboard"),
    viewSchedule: document.getElementById("view-schedule"),
    viewLoans: document.getElementById("view-loans"),
    viewForm: document.getElementById("view-form"),
    viewDetail: document.getElementById("view-detail"),
    btnBack: document.getElementById("btn-back"),
    btnInstall: document.getElementById("btn-install"),
    topbarSub: document.getElementById("topbar-sub"),
    dockHome: document.getElementById("dock-home"),
    dockSchedule: document.getElementById("dock-schedule"),
    dockAdd: document.getElementById("dock-add"),
    dockLoans: document.getElementById("dock-loans"),
    dockBackup: document.getElementById("dock-backup"),
    loanFilters: document.getElementById("loan-filters"),
    backupSheet: document.getElementById("backup-sheet"),
    btnCloseSheet: document.getElementById("btn-close-sheet"),
    installSheet: document.getElementById("install-sheet"),
    btnCloseInstall: document.getElementById("btn-close-install"),
    sumTotal: document.getElementById("sum-total"),
    sumInterest: document.getElementById("sum-interest"),
    sumPending: document.getElementById("sum-pending"),
    sumPendingSub: document.getElementById("sum-pending-sub"),
    sumPaid: document.getElementById("sum-paid"),
    sumAmountBar: document.getElementById("sum-amount-bar"),
    sumInterestPending: document.getElementById("sum-interest-pending"),
    sumInterestPaid: document.getElementById("sum-interest-paid"),
    sumInterestBar: document.getElementById("sum-interest-bar"),
    sumLoans: document.getElementById("sum-loans"),
    sumNext: document.getElementById("sum-next"),
    paidChart: document.getElementById("paid-chart"),
    chartReadout: document.getElementById("chart-readout"),
    splitChart: document.getElementById("split-chart"),
    upcomingChart: document.getElementById("upcoming-chart"),
    upcomingChartReadout: document.getElementById("upcoming-chart-readout"),
    lenderChart: document.getElementById("lender-chart"),
    monthlyDeductions: document.getElementById("monthly-deductions"),
    btnToggleMonths: document.getElementById("btn-toggle-months"),
    homeMonthlyDeductions: document.getElementById("home-monthly-deductions"),
    btnOpenSchedule: document.getElementById("btn-open-schedule"),
    loanList: document.getElementById("loan-list"),
    emptyLoans: document.getElementById("empty-loans"),
    btnAdd: document.getElementById("btn-add"),
    btnExport: document.getElementById("btn-export"),
    btnImport: document.getElementById("btn-import"),
    btnShareSync: document.getElementById("btn-share-sync"),
    btnShowQr: document.getElementById("btn-show-qr"),
    btnScanQr: document.getElementById("btn-scan-qr"),
    qrBox: document.getElementById("qr-box"),
    qrCanvas: document.getElementById("qr-canvas"),
    qrScanBox: document.getElementById("qr-scan-box"),
    qrVideo: document.getElementById("qr-video"),
    importFile: document.getElementById("import-file"),
    dataStatus: document.getElementById("data-status"),
    formTitle: document.getElementById("form-title"),
    loanForm: document.getElementById("loan-form"),
    loanId: document.getElementById("loan-id"),
    lender: document.getElementById("lender"),
    principal: document.getElementById("principal"),
    annualRate: document.getElementById("annualRate"),
    tenureMonths: document.getElementById("tenureMonths"),
    deductionDay: document.getElementById("deductionDay"),
    startDate: document.getElementById("startDate"),
    emiPreviewValue: document.getElementById("emi-preview-value"),
    emiPreviewNote: document.getElementById("emi-preview-note"),
    formError: document.getElementById("form-error"),
    btnCancelForm: document.getElementById("btn-cancel-form"),
    detailLender: document.getElementById("detail-lender"),
    detailMeta: document.getElementById("detail-meta"),
    detailTotal: document.getElementById("detail-total"),
    detailInterest: document.getElementById("detail-interest"),
    detailEmi: document.getElementById("detail-emi"),
    detailPending: document.getElementById("detail-pending"),
    detailPendingSub: document.getElementById("detail-pending-sub"),
    detailPaid: document.getElementById("detail-paid"),
    detailAmountBar: document.getElementById("detail-amount-bar"),
    detailInterestPending: document.getElementById("detail-interest-pending"),
    detailInterestPaid: document.getElementById("detail-interest-paid"),
    detailInterestBar: document.getElementById("detail-interest-bar"),
    detailTenure: document.getElementById("detail-tenure"),
    detailNext: document.getElementById("detail-next"),
    duesList: document.getElementById("dues-list"),
    btnEditLoan: document.getElementById("btn-edit-loan"),
    btnDeleteLoan: document.getElementById("btn-delete-loan"),
  };

  /** @type {Loan[]} */
  let loans = [];
  /** @type {string | null} */
  let activeLoanId = null;
  /** @type {"dashboard" | "schedule" | "loans" | "form" | "detail"} */
  let currentView = "dashboard";
  let showAllUpcomingMonths = true;
  /** @type {"all" | "active" | "paid"} */
  let loanFilter = "all";

  // —— Money / date helpers ——

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
  }

  function formatINRExact(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }

  /** @param {string} raw */
  function parseAmountInput(raw) {
    const cleaned = String(raw || "").replace(/,/g, "").trim();
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  /** @param {string} raw */
  function formatIndianInput(raw) {
    const cleaned = String(raw || "").replace(/[^0-9.]/g, "");
    if (!cleaned) return "";
    const firstDot = cleaned.indexOf(".");
    let intPart = firstDot === -1 ? cleaned : cleaned.slice(0, firstDot);
    let decPart =
      firstDot === -1
        ? null
        : cleaned.slice(firstDot + 1).replace(/\./g, "").slice(0, 2);

    // Strip leading zeros except when value is "0"
    intPart = intPart.replace(/^0+(?=\d)/, "");
    const formattedInt = intPart
      ? Number(intPart).toLocaleString("en-IN")
      : decPart !== null
        ? "0"
        : "";

    return decPart !== null ? `${formattedInt}.${decPart}` : formattedInt;
  }

  function formatDate(iso) {
    const d = parseISODate(iso);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(d);
  }

  function parseISODate(iso) {
    const [y, m, day] = iso.split("-").map(Number);
    return new Date(y, m - 1, day);
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function todayISO() {
    return toISODate(new Date());
  }

  function uid() {
    return `loan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  // —— EMI math (auto-calculated reducing balance) ——

  /**
   * @param {number} principal
   * @param {number} annualRate percent
   * @param {number} tenureMonths
   */
  function calculateEmi(principal, annualRate, tenureMonths) {
    if (!principal || !tenureMonths || principal <= 0 || tenureMonths <= 0) return 0;
    if (!annualRate || annualRate <= 0) return round2(principal / tenureMonths);
    const r = annualRate / 12 / 100;
    const factor = Math.pow(1 + r, tenureMonths);
    return round2((principal * r * factor) / (factor - 1));
  }

  /**
   * @param {string} startDateISO
   * @param {number} deductionDay
   * @param {number} monthOffset
   */
  function dueDateForInstallment(startDateISO, deductionDay, monthOffset) {
    const start = parseISODate(startDateISO);
    const day = Math.min(Math.max(1, deductionDay), 28);
    const year = start.getFullYear();
    const month = start.getMonth() + monthOffset;
    return toISODate(new Date(year, month, day));
  }

  /**
   * @param {number} principal
   * @param {number} annualRate
   * @param {number} tenureMonths
   * @param {number} deductionDay
   * @param {string} startDateISO
   * @param {ScheduleItem[] | null} previousSchedule
   */
  function buildSchedule(
    principal,
    annualRate,
    tenureMonths,
    deductionDay,
    startDateISO,
    previousSchedule = null
  ) {
    const emi = calculateEmi(principal, annualRate, tenureMonths);
    const r = annualRate > 0 ? annualRate / 12 / 100 : 0;
    /** @type {Map<number, boolean>} */
    const paidMap = new Map();
    if (previousSchedule) {
      for (const item of previousSchedule) {
        paidMap.set(item.installmentNo, Boolean(item.paid));
      }
    }

    /** @type {ScheduleItem[]} */
    const schedule = [];
    let balance = round2(principal);

    for (let i = 1; i <= tenureMonths; i++) {
      const interestComponent = round2(balance * r);
      let principalComponent = round2(emi - interestComponent);
      let payment = emi;

      if (i === tenureMonths || principalComponent > balance) {
        principalComponent = round2(balance);
        payment = round2(principalComponent + interestComponent);
      }

      balance = round2(Math.max(0, balance - principalComponent));

      schedule.push({
        installmentNo: i,
        dueDate: dueDateForInstallment(startDateISO, deductionDay, i - 1),
        emi: payment,
        principalComponent,
        interestComponent,
        balance,
        paid: paidMap.get(i) === true,
      });
    }

    return { emiAmount: emi, schedule };
  }

  // —— Derived loan stats ——

  /** @param {Loan} loan */
  function getTotalAmount(loan) {
    return round2(loan.schedule.reduce((sum, s) => sum + s.emi, 0));
  }

  /** @param {Loan} loan */
  function getTotalInterest(loan) {
    return round2(
      loan.schedule.reduce((sum, s) => sum + (s.interestComponent || 0), 0)
    );
  }

  /** @param {Loan} loan */
  function getPendingAmount(loan) {
    return round2(
      loan.schedule.filter((s) => !s.paid).reduce((sum, s) => sum + s.emi, 0)
    );
  }

  /** @param {Loan} loan */
  function getPaidAmount(loan) {
    return round2(
      loan.schedule.filter((s) => s.paid).reduce((sum, s) => sum + s.emi, 0)
    );
  }

  /** @param {Loan} loan */
  function getPendingInterest(loan) {
    return round2(
      loan.schedule
        .filter((s) => !s.paid)
        .reduce((sum, s) => sum + (s.interestComponent || 0), 0)
    );
  }

  /** @param {Loan} loan */
  function getPaidInterest(loan) {
    return round2(
      loan.schedule
        .filter((s) => s.paid)
        .reduce((sum, s) => sum + (s.interestComponent || 0), 0)
    );
  }

  /** @param {Loan} loan */
  function getPendingTenure(loan) {
    return loan.schedule.filter((s) => !s.paid).length;
  }

  /** @param {Loan} loan */
  function getNextDue(loan) {
    const unpaid = loan.schedule.filter((s) => !s.paid);
    if (!unpaid.length) return null;
    return unpaid.slice().sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  }

  /** @param {Loan} loan */
  function getPaidCount(loan) {
    return loan.schedule.filter((s) => s.paid).length;
  }

  /** @param {Loan} loan */
  function isLoanActive(loan) {
    return getPendingTenure(loan) > 0;
  }

  /** @param {string} ym "YYYY-MM" */
  function formatMonthLabel(ym, shortOnly = false) {
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(y, m - 1, 1);
    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      ...(shortOnly ? {} : { year: "numeric" }),
    }).format(d);
  }

  /** @param {Loan[]} list */
  function getMonthlyUpcoming(list) {
    /** @type {Map<string, { ym: string, total: number, items: { lender: string, emi: number, dueDate: string }[] }>} */
    const map = new Map();
    for (const loan of list) {
      for (const item of loan.schedule) {
        if (item.paid) continue;
        const ym = item.dueDate.slice(0, 7);
        let group = map.get(ym);
        if (!group) {
          group = { ym, total: 0, items: [] };
          map.set(ym, group);
        }
        group.total = round2(group.total + item.emi);
        group.items.push({
          lender: loan.lender,
          emi: item.emi,
          dueDate: item.dueDate,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.ym.localeCompare(b.ym));
  }

  /** @param {Loan[]} list */
  function getMonthlyPaidSeries(list) {
    /** @type {Map<string, number>} */
    const totals = new Map();
    for (const loan of list) {
      for (const item of loan.schedule) {
        if (!item.paid) continue;
        const ym = item.dueDate.slice(0, 7);
        totals.set(ym, round2((totals.get(ym) || 0) + item.emi));
      }
    }
    const keys = Array.from(totals.keys()).sort();
    if (!keys.length) return [];

    // Continuous timeline from first paid month to latest paid entry
    const [sy, sm] = keys[0].split("-").map(Number);
    const [ey, em] = keys[keys.length - 1].split("-").map(Number);
    /** @type {{ ym: string, label: string, shortLabel: string, amount: number }[]} */
    const series = [];
    let y = sy;
    let m = sm;
    while (y < ey || (y === ey && m <= em)) {
      const ym = `${y}-${String(m).padStart(2, "0")}`;
      series.push({
        ym,
        label: formatMonthLabel(ym, false),
        shortLabel: formatMonthLabel(ym, true),
        amount: totals.get(ym) || 0,
      });
      m++;
      if (m > 12) {
        m = 1;
        y++;
      }
    }
    return series;
  }

  function renderPaidChart() {
    const series = getMonthlyPaidSeries(loans);
    if (!els.paidChart || !els.chartReadout) return;

    if (!series.length) {
      els.chartReadout.textContent = "—";
      els.paidChart.innerHTML = `<p class="chart-empty">Mark EMIs paid to see your monthly neon trend.</p>`;
      return;
    }

    const W = 360;
    const H = 158;
    const padL = 44;
    const padR = 14;
    const padT = 16;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxVal = Math.max(...series.map((d) => d.amount), 1);
    const stepX = series.length > 1 ? plotW / (series.length - 1) : 0;

    const points = series.map((d, i) => {
      const x = series.length > 1 ? padL + i * stepX : padL + plotW / 2;
      const y = padT + plotH - (d.amount / maxVal) * plotH;
      return { ...d, x: round2(x), y: round2(y) };
    });

    // Smooth cubic bezier path
    let linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cx = round2((prev.x + curr.x) / 2);
      linePath += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
    }

    const baseY = padT + plotH;
    const areaPath =
      points.length > 1
        ? `${linePath} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`
        : "";

    const midY = round2(padT + plotH / 2);
    const labelStride = series.length > 7 ? Math.ceil(series.length / 6) : 1;

    const xLabels = points
      .map((p, i) => {
        const show = i === 0 || i === points.length - 1 || i % labelStride === 0;
        if (!show) return "";
        return `<text x="${p.x}" y="${H - 6}" text-anchor="middle" fill="#8a958e" font-size="10" font-weight="600">${p.shortLabel}</text>`;
      })
      .join("");

    const dots = points
      .map(
        (p, i) => `
        <g class="chart-point" data-idx="${i}">
          <circle cx="${p.x}" cy="${p.y}" r="12" fill="transparent" class="chart-dot" />
          <circle cx="${p.x}" cy="${p.y}" r="${i === points.length - 1 ? 5 : 3.5}" fill="#C2F92C" stroke="#0B0E0C" stroke-width="2" class="chart-dot-visible" />
        </g>`
      )
      .join("");

    els.paidChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="EMI paid per month line chart">
        <defs>
          <linearGradient id="neonArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C2F92C" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#C2F92C" stop-opacity="0" />
          </linearGradient>
          <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />
        <line x1="${padL}" y1="${midY}" x2="${W - padR}" y2="${midY}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" />
        <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="rgba(255,255,255,0.12)" />
        <text x="${padL - 6}" y="${padT + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatINR(maxVal)}</text>
        <text x="${padL - 6}" y="${midY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatINR(maxVal / 2)}</text>
        <text x="${padL - 6}" y="${baseY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">₹0</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#neonArea)" />` : ""}
        <path d="${linePath}" fill="none" stroke="#C2F92C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#neonLineGlow)" />
        ${xLabels}
        ${dots}
      </svg>
    `;

    const selectPoint = (idx) => {
      const p = points[idx];
      if (!p) return;
      els.chartReadout.textContent = `${p.label} · ${formatINR(p.amount)}`;
      els.paidChart.querySelectorAll(".chart-dot-visible").forEach((el, i) => {
        el.setAttribute("r", i === idx ? "5.5" : "3.5");
      });
    };

    selectPoint(points.length - 1);

    els.paidChart.querySelectorAll(".chart-point").forEach((g) => {
      const idx = Number(g.getAttribute("data-idx"));
      g.addEventListener("click", () => selectPoint(idx));
      g.addEventListener("mouseenter", () => selectPoint(idx));
    });
  }

  function buildMonthsHtml(list) {
    return list
      .map((m) => {
        const countText = `${m.items.length} ${m.items.length === 1 ? "EMI" : "EMIs"}`;
        const sortedItems = m.items
          .slice()
          .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
        const itemsHtml = sortedItems
          .map(
            (it) => `
            <li class="month-item">
              <div class="month-item-left">
                <span class="month-item-lender">${escapeHtml(it.lender)}</span>
                <span class="month-item-date">${formatDate(it.dueDate)}</span>
              </div>
              <strong class="month-item-amt">${formatINR(it.emi)}</strong>
            </li>`
          )
          .join("");
        return `
          <div class="month-row">
            <div class="month-row-top">
              <div class="month-label-wrap">
                <span class="month-label">${formatMonthLabel(m.ym, false)}</span>
                <span class="month-count">${countText}</span>
              </div>
              <strong class="month-total">${formatINR(m.total)}</strong>
            </div>
            <ul class="month-items">${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");
  }

  function renderMonthlyDeductions() {
    const months = getMonthlyUpcoming(loans);

    if (els.homeMonthlyDeductions) {
      if (!months.length) {
        if (els.btnOpenSchedule) els.btnOpenSchedule.hidden = true;
        els.homeMonthlyDeductions.innerHTML = `<p class="month-empty">All dues cleared.</p>`;
      } else {
        if (els.btnOpenSchedule) {
          els.btnOpenSchedule.hidden = months.length <= 1;
          els.btnOpenSchedule.textContent = `See all (${months.length})`;
        }
        els.homeMonthlyDeductions.innerHTML = buildMonthsHtml(months.slice(0, 1));
      }
    }

    if (!els.monthlyDeductions) return;
    if (!months.length) {
      if (els.btnToggleMonths) els.btnToggleMonths.hidden = true;
      els.monthlyDeductions.innerHTML = `<p class="month-empty">All dues cleared.</p>`;
      return;
    }

    if (els.btnToggleMonths) {
      els.btnToggleMonths.hidden = months.length <= 1;
      els.btnToggleMonths.textContent = showAllUpcomingMonths
        ? "Show less"
        : `See all (${months.length})`;
    }

    const visibleMonths = showAllUpcomingMonths ? months : months.slice(0, 1);
    els.monthlyDeductions.innerHTML = buildMonthsHtml(visibleMonths);
  }

  // —— Storage ——

  function loadLoans() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((l) => {
        if (l && !Array.isArray(l.schedule) && Array.isArray(l.schedule?.schedule)) {
          return { ...l, schedule: l.schedule.schedule };
        }
        return l;
      });
    } catch {
      return [];
    }
  }

  function saveLoans() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loans));
  }

  /** @param {string} id */
  function findLoan(id) {
    return loans.find((l) => l.id === id) || null;
  }

  // —— Views ——

  /** @param {"dashboard" | "schedule" | "loans" | "form" | "detail"} view */
  function showView(view) {
    currentView = view;
    els.viewDashboard.hidden = view !== "dashboard";
    if (els.viewSchedule) els.viewSchedule.hidden = view !== "schedule";
    if (els.viewLoans) els.viewLoans.hidden = view !== "loans";
    els.viewForm.hidden = view !== "form";
    els.viewDetail.hidden = view !== "detail";
    if (els.btnBack) els.btnBack.hidden = view === "dashboard" || view === "schedule" || view === "loans";
    els.dockHome?.classList.toggle("is-active", view === "dashboard");
    els.dockSchedule?.classList.toggle("is-active", view === "schedule");
    els.dockLoans?.classList.toggle("is-active", view === "loans" || view === "detail");

    if (view === "dashboard") {
      if (els.topbarSub) els.topbarSub.textContent = "All your dues, one place";
      renderDashboard();
    } else if (view === "schedule") {
      if (els.topbarSub) els.topbarSub.textContent = "Upcoming schedule";
      renderMonthlyDeductions();
    } else if (view === "loans") {
      if (els.topbarSub) els.topbarSub.textContent = "Your EMIs";
      renderLoansList();
    } else if (view === "form") {
      if (els.topbarSub) els.topbarSub.textContent = els.loanId.value ? "Edit loan" : "New loan";
    } else {
      if (els.topbarSub) els.topbarSub.textContent = "Dues & payments";
    }

    window.scrollTo(0, 0);
  }

  function renderDashboard() {
    const active = loans.filter(isLoanActive);
    const totalAmount = loans.reduce((sum, l) => sum + getTotalAmount(l), 0);
    const totalInterest = loans.reduce((sum, l) => sum + getTotalInterest(l), 0);
    const pendingTotal = loans.reduce((sum, l) => sum + getPendingAmount(l), 0);
    const paidTotal = loans.reduce((sum, l) => sum + getPaidAmount(l), 0);
    const pendingInterest = loans.reduce((sum, l) => sum + getPendingInterest(l), 0);
    const paidInterest = loans.reduce((sum, l) => sum + getPaidInterest(l), 0);
    const amountPct = totalAmount > 0 ? Math.min(100, Math.round((paidTotal / totalAmount) * 100)) : 0;
    const interestPct = totalInterest > 0 ? Math.min(100, Math.round((paidInterest / totalInterest) * 100)) : 0;

    els.sumTotal.textContent = formatINR(totalAmount);
    els.sumInterest.textContent = formatINR(totalInterest);
    els.sumPending.textContent = formatINR(pendingTotal);
    els.sumPendingSub.textContent = formatINR(pendingTotal);
    els.sumPaid.textContent = formatINR(paidTotal);
    els.sumAmountBar.style.width = `${amountPct}%`;
    els.sumInterestPending.textContent = formatINR(pendingInterest);
    els.sumInterestPaid.textContent = formatINR(paidInterest);
    els.sumInterestBar.style.width = `${interestPct}%`;
    els.sumLoans.textContent = `${active.length} active`;

    /** @type {{ lender: string, dueDate: string, emi: number }[]} */
    const nextItems = [];
    for (const loan of loans) {
      const next = getNextDue(loan);
      if (next) {
        nextItems.push({
          lender: loan.lender,
          dueDate: next.dueDate,
          emi: next.emi,
        });
      }
    }
    nextItems.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    if (nextItems.length) {
      const n = nextItems[0];
      els.sumNext.textContent = `${formatDate(n.dueDate)} · ${n.lender} · ${formatINR(n.emi)}`;
    } else {
      els.sumNext.textContent = "No upcoming dues";
    }

    renderPaidChart();
    renderMonthlyDeductions();
    renderSplitChart();
    renderUpcomingBarChart();
    renderLenderBreakdown();
    renderLoansList();
  }

  function renderSplitChart() {
    if (!els.splitChart) return;
    const totalPrincipal = loans.reduce((sum, l) => sum + Number(l.principal || 0), 0);
    const totalInterest = loans.reduce((sum, l) => sum + getTotalInterest(l), 0);
    const grandTotal = totalPrincipal + totalInterest;

    if (grandTotal <= 0) {
      els.splitChart.innerHTML = `<p class="chart-empty">Add an EMI to see principal vs interest split.</p>`;
      return;
    }

    const principalPct = Math.round((totalPrincipal / grandTotal) * 100);
    const interestPct = 100 - principalPct;
    const r = 46;
    const c = 2 * Math.PI * r;
    const interestDash = (interestPct / 100) * c;
    const principalDash = c - interestDash;

    els.splitChart.innerHTML = `
      <div class="donut-wrap">
        <svg viewBox="0 0 120 120" class="donut-svg" role="img" aria-label="Principal ${principalPct}% and Interest ${interestPct}%">
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(11,14,12,0.08)" stroke-width="16" />
          <circle
            cx="60"
            cy="60"
            r="${r}"
            fill="none"
            stroke="#0B0E0C"
            stroke-width="16"
            stroke-dasharray="${principalDash} ${c}"
            transform="rotate(-90 60 60)"
          />
          <circle
            cx="60"
            cy="60"
            r="${r}"
            fill="none"
            stroke="#C2F92C"
            stroke-width="16"
            stroke-dasharray="${interestDash} ${c}"
            stroke-dashoffset="${-principalDash}"
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div class="donut-center">
          <strong>${interestPct}%</strong>
          <span>Interest</span>
        </div>
      </div>
      <div class="split-legend">
        <div class="split-legend-item">
          <span class="split-dot split-dot-dark"></span>
          <div>
            <span class="split-name">Principal (${principalPct}%)</span>
            <strong>${formatINR(totalPrincipal)}</strong>
          </div>
        </div>
        <div class="split-legend-item">
          <span class="split-dot split-dot-lime"></span>
          <div>
            <span class="split-name">Total interest (${interestPct}%)</span>
            <strong>${formatINR(totalInterest)}</strong>
          </div>
        </div>
      </div>
    `;
  }

  function renderUpcomingBarChart() {
    if (!els.upcomingChart) return;
    const months = getMonthlyUpcoming(loans).slice(0, 6);
    if (!months.length) {
      if (els.upcomingChartReadout) els.upcomingChartReadout.textContent = "—";
      els.upcomingChart.innerHTML = `<p class="chart-empty">No upcoming deductions scheduled.</p>`;
      return;
    }

    const W = 340;
    const H = 152;
    const padL = 44;
    const padR = 12;
    const padT = 14;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(...months.map((m) => m.total), 1);
    const baseY = padT + plotH;
    const midY = round2(padT + plotH / 2);

    const slotW = plotW / months.length;
    const barW = Math.min(34, Math.max(18, slotW * 0.56));

    const bars = months
      .map((m, i) => {
        const h = Math.max(6, round2((m.total / maxVal) * plotH));
        const x = round2(padL + i * slotW + (slotW - barW) / 2);
        const y = round2(baseY - h);
        const cx = round2(x + barW / 2);
        const shortLabel = formatMonthLabel(m.ym, true);
        const fill = i === 0 ? "#C2F92C" : "#2A302C";
        return `
          <g class="bar-point" data-idx="${i}">
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="8" fill="${fill}" class="bar-rect" />
            <text x="${cx}" y="${H - 6}" text-anchor="middle" fill="#8e9792" font-size="10" font-weight="600">${shortLabel}</text>
          </g>
        `;
      })
      .join("");

    els.upcomingChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Upcoming 6-month EMI outflow bar chart">
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />
        <line x1="${padL}" y1="${midY}" x2="${W - padR}" y2="${midY}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" />
        <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="rgba(255,255,255,0.12)" />
        <text x="${padL - 6}" y="${padT + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatINR(maxVal)}</text>
        <text x="${padL - 6}" y="${midY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatINR(maxVal / 2)}</text>
        <text x="${padL - 6}" y="${baseY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">₹0</text>
        ${bars}
      </svg>
    `;

    const selectBar = (idx) => {
      const m = months[idx];
      if (!m) return;
      if (els.upcomingChartReadout) {
        els.upcomingChartReadout.textContent = `${formatMonthLabel(m.ym, false)} · ${formatINR(m.total)}`;
      }
      els.upcomingChart.querySelectorAll(".bar-rect").forEach((rect, i) => {
        rect.setAttribute("fill", i === idx ? "#C2F92C" : "#2A302C");
      });
    };

    selectBar(0);

    els.upcomingChart.querySelectorAll(".bar-point").forEach((g) => {
      const idx = Number(g.getAttribute("data-idx"));
      g.addEventListener("click", () => selectBar(idx));
      g.addEventListener("mouseenter", () => selectBar(idx));
    });
  }

  function renderLenderBreakdown() {
    if (!els.lenderChart) return;
    const rows = loans
      .map((l) => ({ id: l.id, lender: l.lender, pending: getPendingAmount(l) }))
      .filter((r) => r.pending > 0)
      .sort((a, b) => b.pending - a.pending);

    const totalPending = rows.reduce((sum, r) => sum + r.pending, 0);
    if (!rows.length || totalPending <= 0) {
      els.lenderChart.innerHTML = `<p class="chart-empty">No pending balances across lenders.</p>`;
      return;
    }

    els.lenderChart.innerHTML = rows
      .map((r, i) => {
        const pct = Math.max(1, Math.round((r.pending / totalPending) * 100));
        return `
          <div class="lender-bar-row">
            <div class="lender-bar-head">
              <span class="lender-bar-name">${escapeHtml(r.lender)}</span>
              <span class="lender-bar-val ${i === 0 ? "is-top" : ""}">${formatINR(r.pending)} · ${pct}%</span>
            </div>
            <div class="lender-bar-track">
              <div class="lender-bar-fill ${i === 0 ? "is-top" : ""}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderLoansList() {
    if (!els.loanList) return;
    els.loanList.innerHTML = "";
    const filtered = loans.filter((l) => {
      if (loanFilter === "active") return isLoanActive(l);
      if (loanFilter === "paid") return !isLoanActive(l);
      return true;
    });
    const sorted = filtered.slice().sort((a, b) => {
      const na = getNextDue(a);
      const nb = getNextDue(b);
      if (!na && !nb) return a.lender.localeCompare(b.lender);
      if (!na) return 1;
      if (!nb) return -1;
      return na.dueDate.localeCompare(nb.dueDate);
    });

    if (els.emptyLoans) {
      els.emptyLoans.hidden = sorted.length > 0;
      if (sorted.length === 0) {
        els.emptyLoans.textContent =
          loans.length === 0
            ? "No EMIs yet. Tap + to add your first loan."
            : `No ${loanFilter} EMIs found.`;
      }
    }

    for (const loan of sorted) {
      const pending = getPendingAmount(loan);
      const paidAmount = getPaidAmount(loan);
      const pendingTenure = getPendingTenure(loan);
      const next = getNextDue(loan);
      const paidCount = getPaidCount(loan);
      const total = loan.tenureMonths;
      const pct = total ? Math.round((paidCount / total) * 100) : 0;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "loan-card";
      btn.dataset.id = loan.id;
      btn.innerHTML = `
        <div class="loan-card-top">
          <h3>${escapeHtml(loan.lender)}</h3>
          <span class="emi-chip">${formatINR(loan.emiAmount)}/mo</span>
        </div>
        <div class="loan-card-stats">
          <div>
            <span>Pending</span>
            <strong>${formatINR(pending)}</strong>
          </div>
          <div>
            <span>Paid</span>
            <strong>${formatINR(paidAmount)}</strong>
          </div>
          <div>
            <span>Left</span>
            <strong>${pendingTenure} / ${total} mo</strong>
          </div>
          <div>
            <span>Next due</span>
            <strong>${next ? formatDate(next.dueDate) : "Done"}</strong>
          </div>
        </div>
        <div class="progress">
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="progress-label">${paidCount} of ${total} paid (${pct}%) · day ${loan.deductionDay}${ordinal(loan.deductionDay)}</div>
        </div>
      `;
      btn.addEventListener("click", () => openDetail(loan.id));
      els.loanList.appendChild(btn);
    }
  }

  /** @param {string} id */
  function openDetail(id) {
    activeLoanId = id;
    const loan = findLoan(id);
    if (!loan) {
      showView("dashboard");
      return;
    }
    renderDetail(loan);
    showView("detail");
  }

  /** @param {Loan} loan */
  function renderDetail(loan) {
    const totalAmount = getTotalAmount(loan);
    const totalInterest = getTotalInterest(loan);
    const pending = getPendingAmount(loan);
    const paidAmount = getPaidAmount(loan);
    const pendingInterest = getPendingInterest(loan);
    const paidInterest = getPaidInterest(loan);
    const pendingTenure = getPendingTenure(loan);
    const next = getNextDue(loan);
    const amountPct = totalAmount > 0 ? Math.min(100, Math.round((paidAmount / totalAmount) * 100)) : 0;
    const interestPct = totalInterest > 0 ? Math.min(100, Math.round((paidInterest / totalInterest) * 100)) : 0;

    els.detailLender.textContent = loan.lender;
    els.detailMeta.textContent = `${formatINRExact(loan.principal)} @ ${loan.annualRate}% · ${loan.tenureMonths} months · day ${loan.deductionDay}`;
    els.detailTotal.textContent = formatINRExact(totalAmount);
    els.detailInterest.textContent = formatINRExact(totalInterest);
    els.detailEmi.textContent = `${formatINRExact(loan.emiAmount)}/mo`;
    els.detailPending.textContent = formatINRExact(pending);
    els.detailPendingSub.textContent = formatINRExact(pending);
    els.detailPaid.textContent = formatINRExact(paidAmount);
    els.detailAmountBar.style.width = `${amountPct}%`;
    els.detailInterestPending.textContent = formatINRExact(pendingInterest);
    els.detailInterestPaid.textContent = formatINRExact(paidInterest);
    els.detailInterestBar.style.width = `${interestPct}%`;
    els.detailTenure.textContent = `${pendingTenure} mo left`;
    els.detailNext.textContent = next ? formatDate(next.dueDate) : "All paid";

    els.duesList.innerHTML = "";
    for (const item of loan.schedule) {
      const row = document.createElement("div");
      row.className = `due-row${item.paid ? " is-paid" : ""}`;
      row.innerHTML = `
        <div class="due-main">
          <h3>#${item.installmentNo} · ${formatDate(item.dueDate)}</h3>
          <p>${formatINRExact(item.emi)} · Int ${formatINRExact(item.interestComponent)} · Prin ${formatINRExact(item.principalComponent)} · Bal ${formatINRExact(item.balance)}${item.paid ? " · Paid" : ""}</p>
        </div>
        <button type="button" class="due-toggle" data-no="${item.installmentNo}">
          ${item.paid ? "Mark unpaid" : "Mark paid"}
        </button>
      `;
      row.querySelector(".due-toggle")?.addEventListener("click", () => {
        togglePaid(loan.id, item.installmentNo);
      });
      els.duesList.appendChild(row);
    }
  }

  /**
   * @param {string} loanId
   * @param {number} installmentNo
   */
  function togglePaid(loanId, installmentNo) {
    const loan = findLoan(loanId);
    if (!loan) return;
    const item = loan.schedule.find((s) => s.installmentNo === installmentNo);
    if (!item) return;
    item.paid = !item.paid;
    saveLoans();
    renderDetail(loan);
  }

  function openAddForm() {
    activeLoanId = null;
    els.formTitle.textContent = "Add EMI";
    els.loanForm.reset();
    els.loanId.value = "";
    els.formError.hidden = true;
    els.startDate.value = todayISO();
    els.deductionDay.value = "5";
    updateEmiPreview();
    showView("form");
  }

  /** @param {string} id */
  function openEditForm(id) {
    const loan = findLoan(id);
    if (!loan) return;
    activeLoanId = id;
    els.formTitle.textContent = "Edit EMI";
    els.loanId.value = loan.id;
    els.lender.value = loan.lender;
    els.principal.value = formatIndianInput(String(loan.principal));
    els.annualRate.value = String(loan.annualRate);
    els.tenureMonths.value = String(loan.tenureMonths);
    els.deductionDay.value = String(loan.deductionDay);
    els.startDate.value = loan.startDate;
    els.formError.hidden = true;
    updateEmiPreview();
    showView("form");
  }

  function updateEmiPreview() {
    const principal = parseAmountInput(els.principal.value);
    const annualRate = Number(els.annualRate.value);
    const tenureMonths = Number(els.tenureMonths.value);
    const deductionDay = Number(els.deductionDay.value) || 1;
    const startDate = els.startDate.value || todayISO();

    if (
      !(principal > 0) ||
      !(tenureMonths >= 1) ||
      els.annualRate.value === "" ||
      !(annualRate >= 0)
    ) {
      els.emiPreviewValue.textContent = "—";
      els.emiPreviewNote.textContent =
        "Enter amount, interest %, and tenure — EMI updates automatically.";
      return;
    }

    const { emiAmount, schedule } = buildSchedule(
      principal,
      annualRate,
      tenureMonths,
      deductionDay,
      startDate
    );
    const totalPayable = round2(schedule.reduce((sum, row) => sum + row.emi, 0));
    els.emiPreviewValue.textContent = formatINRExact(emiAmount);
    els.emiPreviewNote.textContent = `${tenureMonths} dues · total payable ${formatINRExact(totalPayable)} (amount + interest).`;
  }

  function readFormValues() {
    const lender = els.lender.value.trim();
    const principal = parseAmountInput(els.principal.value);
    const annualRate = Number(els.annualRate.value);
    const tenureMonths = Number(els.tenureMonths.value);
    const deductionDay = Number(els.deductionDay.value);
    const startDate = els.startDate.value;

    if (!lender) return { error: "Enter a lender or app name." };
    if (!(principal > 0)) return { error: "Enter a valid total amount." };
    if (els.annualRate.value === "" || !(annualRate >= 0)) {
      return { error: "Enter interest % per year (0 is allowed)." };
    }
    if (!(tenureMonths >= 1) || !Number.isInteger(tenureMonths)) {
      return { error: "Tenure must be a whole number of months." };
    }
    if (!(deductionDay >= 1 && deductionDay <= 28) || !Number.isInteger(deductionDay)) {
      return { error: "Deduction day must be between 1 and 28." };
    }
    if (!startDate) return { error: "Pick the first due date." };

    return {
      lender,
      principal: round2(principal),
      annualRate,
      tenureMonths,
      deductionDay,
      startDate,
    };
  }

  /** @param {SubmitEvent} e */
  function onFormSubmit(e) {
    e.preventDefault();
    const values = readFormValues();
    if ("error" in values && values.error) {
      els.formError.textContent = values.error;
      els.formError.hidden = false;
      return;
    }

    const {
      lender,
      principal,
      annualRate,
      tenureMonths,
      deductionDay,
      startDate,
    } = /** @type {{ lender: string, principal: number, annualRate: number, tenureMonths: number, deductionDay: number, startDate: string }} */ (
      values
    );

    const existingId = els.loanId.value || null;
    const previous = existingId ? findLoan(existingId) : null;
    const { emiAmount, schedule } = buildSchedule(
      principal,
      annualRate,
      tenureMonths,
      deductionDay,
      startDate,
      previous?.schedule ?? null
    );

    /** @type {Loan} */
    const loan = {
      id: previous?.id || uid(),
      lender,
      principal,
      annualRate,
      tenureMonths,
      deductionDay,
      startDate,
      emiAmount,
      schedule,
    };

    if (previous) {
      loans = loans.map((l) => (l.id === previous.id ? loan : l));
    } else {
      loans.push(loan);
    }

    saveLoans();
    openDetail(loan.id);
  }

  function deleteActiveLoan() {
    if (!activeLoanId) return;
    const loan = findLoan(activeLoanId);
    if (!loan) return;
    const ok = window.confirm(`Delete “${loan.lender}” and all its dues?`);
    if (!ok) return;
    loans = loans.filter((l) => l.id !== activeLoanId);
    activeLoanId = null;
    saveLoans();
    showView("dashboard");
  }

  // —— JSON export / import ——

  /**
   * @param {string} message
   * @param {boolean} [isError]
   */
  function setDataStatus(message, isError = false) {
    els.dataStatus.hidden = !message;
    els.dataStatus.textContent = message;
    els.dataStatus.classList.toggle("is-error", Boolean(isError));
  }

  function exportLoansJson() {
    const payload = {
      app: "emi-tracker",
      version: 1,
      exportedAt: new Date().toISOString(),
      loans,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `emi-tracker-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDataStatus(`Exported ${loans.length} loan(s) to JSON.`);
  }

  /**
   * @param {unknown} data
   * @returns {Loan[] | null}
   */
  function parseImportPayload(data) {
    /** @type {unknown} */
    let list = null;
    if (Array.isArray(data)) {
      list = data;
    } else if (data && typeof data === "object" && Array.isArray(/** @type {{ loans?: unknown }} */ (data).loans)) {
      list = /** @type {{ loans: unknown }} */ (data).loans;
    }
    if (!Array.isArray(list)) return null;

    /** @type {Loan[]} */
    const normalized = [];
    for (const item of list) {
      if (!item || typeof item !== "object") return null;
      const loan = /** @type {Partial<Loan>} */ (item);
      if (
        typeof loan.id !== "string" ||
        typeof loan.lender !== "string" ||
        typeof loan.principal !== "number" ||
        !Array.isArray(loan.schedule)
      ) {
        return null;
      }
      normalized.push(/** @type {Loan} */ (loan));
    }
    return normalized;
  }

  /** @param {Event} event */
  function onImportFileChange(event) {
    const input = /** @type {HTMLInputElement} */ (event.target);
    const file = input.files && input.files[0];
    input.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onerror = () => {
      setDataStatus("Could not read that file.", true);
    };
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const imported = parseImportPayload(parsed);
        if (!imported) {
          setDataStatus(
            "Invalid backup. Need a loans array with id, lender, principal, and schedule.",
            true
          );
          return;
        }
        const ok = window.confirm(
          `Replace all current EMIs with this backup (${imported.length} loan(s))?`
        );
        if (!ok) {
          setDataStatus("Import cancelled.");
          return;
        }
        loans = imported;
        activeLoanId = null;
        saveLoans();
        setDataStatus(`Imported ${imported.length} loan(s). Data saved to this browser.`);
        showView("dashboard");
      } catch {
        setDataStatus("Invalid JSON file.", true);
      }
    };
    reader.readAsText(file);
  }

  // —— Utils ——

  /** @param {string} str */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** @param {number} n */
  function ordinal(n) {
    const v = n % 100;
    if (v >= 11 && v <= 13) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  }

  // —— Events ——

  els.btnAdd?.addEventListener("click", openAddForm);
  els.btnCancelForm.addEventListener("click", () => {
    if (activeLoanId && findLoan(activeLoanId)) {
      openDetail(activeLoanId);
    } else {
      showView("dashboard");
    }
  });
  els.btnBack?.addEventListener("click", () => {
    if (currentView === "form" && activeLoanId && findLoan(activeLoanId)) {
      openDetail(activeLoanId);
      return;
    }
    showView("dashboard");
  });
  els.loanForm.addEventListener("submit", onFormSubmit);
  els.btnEditLoan.addEventListener("click", () => {
    if (activeLoanId) openEditForm(activeLoanId);
  });
  els.btnDeleteLoan.addEventListener("click", deleteActiveLoan);
  els.btnToggleMonths?.addEventListener("click", () => {
    showAllUpcomingMonths = !showAllUpcomingMonths;
    renderMonthlyDeductions();
  });
  els.btnOpenSchedule?.addEventListener("click", () => {
    showView("schedule");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.btnExport.addEventListener("click", exportLoansJson);
  els.btnImport.addEventListener("click", () => els.importFile.click());
  els.importFile.addEventListener("change", onImportFileChange);

  // —— Sync Link & QR Transfer ——

  function bytesToBase64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(str) {
    const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
    const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  /** @param {ScheduleItem[]} schedule */
  function encodePaidMask(schedule) {
    let hex = "";
    for (let i = 0; i < schedule.length; i += 4) {
      let nibble = 0;
      for (let b = 0; b < 4; b++) {
        if (schedule[i + b]?.paid) nibble |= 1 << b;
      }
      hex += nibble.toString(16);
    }
    return hex.replace(/0+$/, "");
  }

  /** @param {string} hex @param {number} len */
  function decodePaidMask(hex, len) {
    /** @type {boolean[]} */
    const out = new Array(len).fill(false);
    for (let i = 0; i < hex.length; i++) {
      const nibble = parseInt(hex[i], 16);
      if (Number.isNaN(nibble)) continue;
      for (let b = 0; b < 4; b++) {
        const idx = i * 4 + b;
        if (idx < len && (nibble & (1 << b))) out[idx] = true;
      }
    }
    return out;
  }

  async function encodeSyncPayload(loanList) {
    const tuples = loanList.map((l) => [
      l.lender,
      l.principal,
      l.annualRate,
      l.tenureMonths,
      l.deductionDay,
      l.startDate,
      encodePaidMask(l.schedule),
    ]);
    const raw = new TextEncoder().encode(JSON.stringify(tuples));
    if (typeof CompressionStream === "function") {
      const cs = new CompressionStream("deflate-raw");
      const writer = cs.writable.getWriter();
      writer.write(raw);
      writer.close();
      const buf = await new Response(cs.readable).arrayBuffer();
      return "c." + bytesToBase64Url(new Uint8Array(buf));
    }
    return "p." + bytesToBase64Url(raw);
  }

  async function decodeSyncPayload(token) {
    const mode = token.slice(0, 2);
    const body = token.slice(2);
    // #region agent log
    fetch('http://127.0.0.1:7739/ingest/5eb51689-e4e7-4aa8-abbd-338e5f9242a4',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'adc6a1'},body:JSON.stringify({sessionId:'adc6a1',runId:'run2',hypothesisId:'E',location:'app.js:decodeSyncPayload:entry',message:'decoding token',data:{mode,bodyLen:body.length,hasDecomp:typeof DecompressionStream === 'function'},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const bytes = base64UrlToBytes(body);
    let text;
    if (mode === "c." && typeof DecompressionStream === "function") {
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      text = new TextDecoder().decode(buf);
    } else if (mode === "p.") {
      text = new TextDecoder().decode(bytes);
    } else {
      throw new Error("Unsupported sync format: " + mode);
    }
    const tuples = JSON.parse(text);
    if (!Array.isArray(tuples)) throw new Error("Invalid sync data");
    /** @type {Loan[]} */
    const restored = [];
    for (const t of tuples) {
      if (!Array.isArray(t) || t.length < 6) continue;
      const [lender, principal, annualRate, tenureMonths, deductionDay, startDate, mask = ""] = t;
      const p = Number(principal);
      const r = Number(annualRate);
      const n = Number(tenureMonths);
      const d = Number(deductionDay);
      if (!lender || !Number.isFinite(p) || p <= 0 || !Number.isFinite(n) || n < 1) continue;
      const { emiAmount, schedule } = buildSchedule(p, r, n, d, String(startDate));
      const paidFlags = decodePaidMask(String(mask || ""), schedule.length);
      for (let i = 0; i < schedule.length; i++) {
        schedule[i].paid = Boolean(paidFlags[i]);
      }
      restored.push({
        id: uid(),
        lender: String(lender),
        principal: p,
        annualRate: r,
        tenureMonths: n,
        deductionDay: d,
        startDate: String(startDate),
        emiAmount,
        schedule,
      });
    }
    return restored;
  }

  const PUBLIC_APP_URL = "https://msiddhesh008.github.io/emi-tracker/";

  async function buildSyncUrl() {
    const token = await encodeSyncPayload(loans);
    const isHttps = window.location.protocol === "https:";
    const base = isHttps
      ? `${window.location.origin}${window.location.pathname}`
      : PUBLIC_APP_URL;
    return `${base}#sync=${token}`;
  }

  let cachedSyncUrl = "";

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  async function shareOrCopySyncLink() {
    if (!loans.length) {
      setDataStatus("Add at least one EMI before sharing a sync link.", true);
      return;
    }
    try {
      const url = cachedSyncUrl || (await buildSyncUrl());
      if (navigator.share) {
        try {
          await navigator.share({
            title: "EMI Tracker Sync",
            text: `Import ${loans.length} ${loans.length === 1 ? "EMI" : "EMIs"} into EMI Tracker`,
            url,
          });
          setDataStatus("Sync link shared.");
          return;
        } catch (shareErr) {
          if (shareErr && shareErr.name === "AbortError") return;
          // fall through to clipboard copy
        }
      }
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(url);
          setDataStatus("Sync link copied! Open it on your other device.");
          return;
        } catch {
          // fall through to execCommand copy
        }
      }
      if (fallbackCopyText(url)) {
        setDataStatus("Sync link copied! Open it on your other device.");
        return;
      }
      window.prompt("Copy this Sync Link:", url);
    } catch {
      setDataStatus("Could not share sync link.", true);
    }
  }

  async function toggleQrCode() {
    if (!els.qrBox || !els.qrCanvas) return;
    stopQrScan();
    if (!els.qrBox.hidden) {
      els.qrBox.hidden = true;
      if (els.btnShowQr) els.btnShowQr.textContent = "Show QR";
      return;
    }
    if (!loans.length) {
      setDataStatus("Add at least one EMI before generating a QR code.", true);
      return;
    }
    if (typeof window.qrcode !== "function") {
      setDataStatus("QR generator is offline. Use Share / Copy Sync Link instead.", true);
      return;
    }
    try {
      const url = await buildSyncUrl();
      if (url.length > 2200) {
        setDataStatus("Too many EMIs for a single QR code. Use Share / Copy Sync Link instead.", true);
        return;
      }
      const qr = window.qrcode(0, "L");
      qr.addData(url);
      qr.make();
      els.qrCanvas.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      els.qrBox.hidden = false;
      if (els.btnShowQr) els.btnShowQr.textContent = "Hide QR";
      setDataStatus(`QR ready for ${loans.length} ${loans.length === 1 ? "EMI" : "EMIs"}.`);
    } catch {
      setDataStatus("Could not build QR code. Use Share / Copy Sync Link instead.", true);
    }
  }

  /** @type {MediaStream | null} */
  let qrStream = null;
  let qrRafId = 0;
  let qrScanning = false;

  function stopQrScan() {
    qrScanning = false;
    if (qrRafId) {
      cancelAnimationFrame(qrRafId);
      qrRafId = 0;
    }
    if (qrStream) {
      qrStream.getTracks().forEach((t) => t.stop());
      qrStream = null;
    }
    if (els.qrVideo) {
      els.qrVideo.srcObject = null;
    }
    if (els.qrScanBox) els.qrScanBox.hidden = true;
    if (els.btnScanQr) els.btnScanQr.textContent = "Scan QR";
  }

  async function importFromSyncToken(token, fromScanner = false) {
    const incoming = await decodeSyncPayload(token);
    if (!incoming.length) {
      if (fromScanner) setDataStatus("No valid EMIs found in QR code.", true);
      return false;
    }
    const ok = window.confirm(
      `Import ${incoming.length} ${incoming.length === 1 ? "EMI" : "EMIs"}? This will replace your current EMIs on this device.`
    );
    if (!ok) return false;
    loans = incoming;
    saveLoans(loans);
    if (fromScanner) closeBackupSheet();
    showView("dashboard");
    return true;
  }

  async function toggleQrScan() {
    if (qrScanning) {
      stopQrScan();
      return;
    }
    if (els.qrBox) els.qrBox.hidden = true;
    if (els.btnShowQr) els.btnShowQr.textContent = "Show QR";

    if (!navigator.mediaDevices?.getUserMedia) {
      setDataStatus("Camera access is not available in this browser.", true);
      return;
    }
    if (typeof window.jsQR !== "function") {
      setDataStatus("QR scanner is offline. Open the Sync Link instead.", true);
      return;
    }

    try {
      qrStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      if (!els.qrVideo || !els.qrScanBox) {
        stopQrScan();
        return;
      }
      els.qrVideo.srcObject = qrStream;
      await els.qrVideo.play();
      els.qrScanBox.hidden = false;
      if (els.btnScanQr) els.btnScanQr.textContent = "Stop Scan";
      setDataStatus("Point camera at the EMI Tracker QR code.");

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      qrScanning = true;

      const tick = async () => {
        if (!qrScanning || !els.qrVideo || !ctx) return;
        if (els.qrVideo.readyState === els.qrVideo.HAVE_ENOUGH_DATA) {
          const vw = els.qrVideo.videoWidth;
          const vh = els.qrVideo.videoHeight;
          if (vw > 0 && vh > 0) {
            canvas.width = vw;
            canvas.height = vh;
            ctx.drawImage(els.qrVideo, 0, 0, vw, vh);
            const img = ctx.getImageData(0, 0, vw, vh);
            const code = window.jsQR(img.data, vw, vh, { inversionAttempts: "dontInvert" });
            if (code && code.data) {
              const raw = code.data.trim();
              const hashIdx = raw.indexOf("#sync=");
              const token = hashIdx >= 0 ? raw.slice(hashIdx + "#sync=".length) : raw;
              if (token.startsWith("c.") || token.startsWith("p.")) {
                stopQrScan();
                try {
                  await importFromSyncToken(token, true);
                } catch (err) {
                  // #region agent log
                  fetch('http://127.0.0.1:7739/ingest/5eb51689-e4e7-4aa8-abbd-338e5f9242a4',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'adc6a1'},body:JSON.stringify({sessionId:'adc6a1',runId:'run2',hypothesisId:'F',location:'app.js:toggleQrScan:catch',message:'qr decode failed',data:{errName:err?.name,errMsg:String(err?.message||err),tokenPrefix:token.slice(0,20)},timestamp:Date.now()})}).catch(()=>{});
                  // #endregion
                  setDataStatus(`Could not decode QR (v15): ${err?.name || "Error"} - ${err?.message || err}`, true);
                }
                return;
              }
            }
          }
        }
        qrRafId = requestAnimationFrame(tick);
      };

      qrRafId = requestAnimationFrame(tick);
    } catch {
      stopQrScan();
      setDataStatus("Camera permission denied or unavailable.", true);
    }
  }

  async function checkSyncHash() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#sync=")) return;
    const token = hash.slice("#sync=".length).trim();
    if (!token) return;
    try {
      await importFromSyncToken(token, false);
    } catch {
      window.alert("This sync link is invalid or corrupted.");
    } finally {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  els.btnShareSync?.addEventListener("click", shareOrCopySyncLink);
  els.btnShowQr?.addEventListener("click", toggleQrCode);
  els.btnScanQr?.addEventListener("click", toggleQrScan);
  window.addEventListener("hashchange", checkSyncHash);

  // —— Bottom dock & Backup sheet ——

  function openBackupSheet() {
    els.backupSheet.hidden = false;
    els.dockBackup.classList.add("is-active");
    cachedSyncUrl = "";
    if (loans.length) {
      buildSyncUrl()
        .then((u) => {
          cachedSyncUrl = u;
        })
        .catch(() => {});
    }
  }

  function closeBackupSheet() {
    stopQrScan();
    els.backupSheet.hidden = true;
    els.dockBackup.classList.remove("is-active");
    if (els.qrBox) els.qrBox.hidden = true;
    if (els.btnShowQr) els.btnShowQr.textContent = "Show QR";
  }

  els.dockHome?.addEventListener("click", () => {
    closeBackupSheet();
    showView("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockSchedule?.addEventListener("click", () => {
    closeBackupSheet();
    showView("schedule");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockAdd?.addEventListener("click", () => {
    closeBackupSheet();
    openAddForm();
  });
  els.dockLoans?.addEventListener("click", () => {
    closeBackupSheet();
    showView("loans");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockBackup?.addEventListener("click", openBackupSheet);
  els.loanFilters?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    const next = btn.getAttribute("data-filter");
    if (next !== "all" && next !== "active" && next !== "paid") return;
    loanFilter = next;
    els.loanFilters.querySelectorAll(".filter-pill").forEach((el) => {
      const active = el.getAttribute("data-filter") === loanFilter;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderLoansList();
  });
  els.btnCloseSheet.addEventListener("click", closeBackupSheet);
  els.backupSheet.addEventListener("click", (e) => {
    if (e.target === els.backupSheet) closeBackupSheet();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.backupSheet.hidden) closeBackupSheet();
  });

  // —— PWA Service Worker & Install prompt ——

  /** @type {any} */
  let deferredInstallPrompt = null;

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    /** @type {{ standalone?: boolean }} */ (window.navigator).standalone === true;

  const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  function closeInstallSheet() {
    if (els.installSheet) els.installSheet.hidden = true;
  }

  if (!isStandalone) {
    if (isIOS && els.btnInstall) {
      els.btnInstall.hidden = false;
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (els.btnInstall) els.btnInstall.hidden = false;
    });
  }

  els.btnInstall?.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (els.btnInstall) els.btnInstall.hidden = true;
      return;
    }
    if (isIOS && els.installSheet) {
      els.installSheet.hidden = false;
    }
  });

  els.btnCloseInstall?.addEventListener("click", closeInstallSheet);
  els.installSheet?.addEventListener("click", (e) => {
    if (e.target === els.installSheet) closeInstallSheet();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (els.btnInstall) els.btnInstall.hidden = true;
    closeInstallSheet();
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  els.principal.addEventListener("input", () => {
    const input = els.principal;
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    const digitsBeforeCaret = raw.slice(0, caret).replace(/[^0-9.]/g, "").length;
    const formatted = formatIndianInput(raw);
    if (formatted !== raw) {
      input.value = formatted;
      let nextPos = 0;
      let seen = 0;
      while (nextPos < formatted.length && seen < digitsBeforeCaret) {
        if (/[0-9.]/.test(formatted[nextPos])) seen++;
        nextPos++;
      }
      input.setSelectionRange(nextPos, nextPos);
    }
    updateEmiPreview();
  });

  for (const input of [
    els.annualRate,
    els.tenureMonths,
    els.deductionDay,
    els.startDate,
  ]) {
    input.addEventListener("input", updateEmiPreview);
  }

  // —— Boot ——

  loans = loadLoans();
  showView("dashboard");
  checkSyncHash();
})();
