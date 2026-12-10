(() => {
  "use strict";

  const STORAGE_KEY = "emi-tracker-loans";
  const EXPENSES_KEY = "emi-tracker-expenses";
  const BUDGET_KEY = "emi-tracker-budget";
  const CUSTOM_CATS_KEY = "emi-tracker-categories";
  const CUSTOM_BANKS_KEY = "emi-tracker-banks";
  const PROFILE_KEY = "emi-tracker-profile";
  const ACCENT_KEY = "emi-tracker-accent";
  const THEME_KEY = "emi-tracker-theme";

  const EXPENSE_CATEGORIES = {
    food: "Food",
    transport: "Transport",
    shopping: "Shopping",
    bills: "Bills",
    health: "Health",
    entertainment: "Fun",
    other: "Other",
    salary: "Salary",
    freelance: "Freelance",
    invest: "Returns",
    refund: "Refund",
    gift_in: "Bonus",
  };

  const DEFAULT_CAT_ICONS = {
    food: "utensils",
    transport: "car",
    shopping: "bag",
    bills: "receipt",
    health: "heart",
    entertainment: "film",
    other: "tag",
    salary: "briefcase",
    freelance: "wallet",
    invest: "trending",
    refund: "banknote",
    gift_in: "gift",
  };

  const CATEGORY_ICONS = {
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />',
    car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17a2 2 0 1 0 4 0m6 0a2 2 0 1 0 4 0M5 17h10" />',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0" />',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M8 7h8M8 11h8M8 15h5" />',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.5" /><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 7h5M17 17h5" />',
    tag: '<path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.59-8.59a1 1 0 0 0 0-1.41Z" /><circle cx="7" cy="7" r="1.2" />',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v3M10 2v3M14 2v3" />',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1Z" />',
    fuel: '<path d="M3 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17M3 22h12M6 10h6M15 11h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2v-8l-3-3" />',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M12 18h.01" />',
    dumbbell: '<path d="m6.5 6.5 11 11M21 21l-1-1M3 3l1 1M18 22l4-4M2 6l4-4M3 10l7-7M14 21l7-7" />',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />',
    music: '<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
    banknote: '<rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 12h.01M18 12h.01" />',
    trending: '<path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" />',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />',
    tv: '<rect x="2" y="7" width="20" height="15" rx="2" /><path d="m17 2-5 5-5-5" />',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z" />',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />',
    graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5Z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />',
    paw: '<circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />',
  };

  function getCategoryIconKey(id) {
    if (DEFAULT_CAT_ICONS[id]) return DEFAULT_CAT_ICONS[id];
    const custom = customCategories.find((c) => c.id === id);
    return custom && CATEGORY_ICONS[custom.icon] ? custom.icon : "tag";
  }

  function renderCatIconSvg(iconKey, cls = "cat-pill-icon") {
    const paths = CATEGORY_ICONS[iconKey] || CATEGORY_ICONS.tag;
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
  }

  function renderModeIconSvg(mode) {
    if (mode === "card") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2.5" /><path d="M2 10h20M6 15h4" /></svg>';
    }
    if (mode === "cash") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 12h.01M18 12h.01" /></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" /></svg>';
  }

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
    viewExpenses: document.getElementById("view-expenses"),
    viewExpenseForm: document.getElementById("view-expense-form"),
    viewForm: document.getElementById("view-form"),
    viewDetail: document.getElementById("view-detail"),
    viewSettings: document.getElementById("view-settings"),
    viewProfile: document.getElementById("view-profile"),
    btnCloseProfile: document.getElementById("btn-close-profile"),
    btnChangeAvatar: document.getElementById("btn-change-avatar"),
    btnRemoveAvatar: document.getElementById("btn-remove-avatar"),
    profPhotoActions: document.getElementById("prof-photo-actions"),
    profileAvatarInput: document.getElementById("profile-avatar-input"),
    profAvatarInitial: document.getElementById("prof-avatar-initial"),
    profAvatarImg: document.getElementById("prof-avatar-img"),
    profDisplayName: document.getElementById("prof-display-name"),
    profBadge: document.getElementById("prof-badge"),
    profDisplaySub: document.getElementById("prof-display-sub"),
    profileForm: document.getElementById("profile-form"),
    profName: document.getElementById("prof-name"),
    profEmail: document.getElementById("prof-email"),
    profPhone: document.getElementById("prof-phone"),
    profDob: document.getElementById("prof-dob"),
    profCity: document.getElementById("prof-city"),
    profOccupation: document.getElementById("prof-occupation"),
    profIncome: document.getElementById("prof-income"),
    btnPickStartDate: document.getElementById("btn-pick-start-date"),
    startDateDisplay: document.getElementById("start-date-display"),
    btnPickProfDob: document.getElementById("btn-pick-prof-dob"),
    profDobDisplay: document.getElementById("prof-dob-display"),
    datePickerSheet: document.getElementById("date-picker-sheet"),
    dpTitle: document.getElementById("dp-title"),
    btnCloseDp: document.getElementById("btn-close-dp"),
    btnDpPrev: document.getElementById("btn-dp-prev"),
    btnDpNext: document.getElementById("btn-dp-next"),
    dpMonthSelect: document.getElementById("dp-month-select"),
    dpYearSelect: document.getElementById("dp-year-select"),
    dpGrid: document.getElementById("dp-grid"),
    btnDpClear: document.getElementById("btn-dp-clear"),
    btnDpToday: document.getElementById("btn-dp-today"),
    profileSavedToast: document.getElementById("profile-saved-toast"),
    btnResetProfile: document.getElementById("btn-reset-profile"),
    btnBack: document.getElementById("btn-back"),
    btnInstall: document.getElementById("btn-install"),
    topbarSub: document.getElementById("topbar-sub"),
    dockHome: document.getElementById("dock-home"),
    dockExpenses: document.getElementById("dock-expenses"),
    dockAdd: document.getElementById("dock-add"),
    dockSchedule: document.getElementById("dock-schedule"),
    dockSettings: document.getElementById("dock-settings"),
    btnLoansSchedule: document.getElementById("btn-loans-schedule"),
    addChooserSheet: document.getElementById("add-chooser-sheet"),
    btnCloseChooser: document.getElementById("btn-close-chooser"),
    btnChooseExpense: document.getElementById("btn-choose-expense"),
    btnChooseEmi: document.getElementById("btn-choose-emi"),
    homeExpenseCard: document.getElementById("home-expense-card"),
    homeExpMonth: document.getElementById("home-exp-month"),
    homeExpTotal: document.getElementById("home-exp-total"),
    homeExpPill: document.getElementById("home-exp-pill"),
    homeExpBar: document.getElementById("home-exp-bar"),
    homeExpSub: document.getElementById("home-exp-sub"),
    expMonthLabel: document.getElementById("exp-month-label"),
    expTotal: document.getElementById("exp-total"),
    btnSetBudget: document.getElementById("btn-set-budget"),
    budgetSheet: document.getElementById("budget-sheet"),
    btnCloseBudgetSheet: document.getElementById("btn-close-budget-sheet"),
    budgetInput: document.getElementById("budget-input"),
    budgetPresets: document.getElementById("budget-presets"),
    btnClearBudget: document.getElementById("btn-clear-budget"),
    btnSaveBudget: document.getElementById("btn-save-budget"),
    expBudgetLabel: document.getElementById("exp-budget-label"),
    expBudgetPct: document.getElementById("exp-budget-pct"),
    expBudgetBar: document.getElementById("exp-budget-bar"),
    expBudgetRemaining: document.getElementById("exp-budget-remaining"),
    expIncomeSummary: document.getElementById("exp-income-summary"),
    expTypeToggle: document.getElementById("exp-type-toggle"),
    btnExpPrev: document.getElementById("btn-exp-prev"),
    btnExpNext: document.getElementById("btn-exp-next"),
    expMonthCurrent: document.getElementById("exp-month-current"),
    expCatFilters: document.getElementById("exp-cat-filters"),
    expDailyReadout: document.getElementById("exp-daily-readout"),
    expenseDailyChart: document.getElementById("expense-daily-chart"),
    insAvgDay: document.getElementById("ins-avg-day"),
    insAvgSub: document.getElementById("ins-avg-sub"),
    insPeakDay: document.getElementById("ins-peak-day"),
    insPeakSub: document.getElementById("ins-peak-sub"),
    insNetFlow: document.getElementById("ins-net-flow"),
    insNetSub: document.getElementById("ins-net-sub"),
    insVsPrev: document.getElementById("ins-vs-prev"),
    insVsSub: document.getElementById("ins-vs-sub"),
    expenseCategoryChart: document.getElementById("expense-category-chart"),
    expenseModeChart: document.getElementById("expense-mode-chart"),
    expenseBankChart: document.getElementById("expense-bank-chart"),
    expBankTotalBalance: document.getElementById("exp-bank-total-balance"),
    bankBalanceList: document.getElementById("bank-balance-list"),
    bankBalanceSheet: document.getElementById("bank-balance-sheet"),
    bankBalTitle: document.getElementById("bank-bal-title"),
    btnCloseBankBal: document.getElementById("btn-close-bank-bal"),
    bankBalInput: document.getElementById("bank-bal-input"),
    btnClearBankBal: document.getElementById("btn-clear-bank-bal"),
    btnSaveBankBal: document.getElementById("btn-save-bank-bal"),
    expenseList: document.getElementById("expense-list"),
    emptyExpenses: document.getElementById("empty-expenses"),
    viewTransactions: document.getElementById("view-transactions"),
    expHeroCard: document.getElementById("exp-hero-card"),
    txBankChips: document.getElementById("tx-bank-chips"),
    txBankTotal: document.getElementById("tx-bank-total"),
    transactionsList: document.getElementById("transactions-list"),
    emptyTransactions: document.getElementById("empty-transactions"),
    txSummary: document.getElementById("tx-summary"),
    txTotalOut: document.getElementById("tx-total-out"),
    txTotalIn: document.getElementById("tx-total-in"),
    txCount: document.getElementById("tx-count"),
    txTypeFilters: document.getElementById("tx-type-filters"),
    expenseForm: document.getElementById("expense-form"),
    expFormTitle: document.getElementById("exp-form-title"),
    expenseId: document.getElementById("expense-id"),
    expAmount: document.getElementById("exp-amount"),
    expQuickAmounts: document.getElementById("exp-quick-amounts"),
    expFormCats: document.getElementById("exp-form-cats"),
    addCatSheet: document.getElementById("add-cat-sheet"),
    btnCloseCatSheet: document.getElementById("btn-close-cat-sheet"),
    newCatInput: document.getElementById("new-cat-input"),
    catIconGrid: document.getElementById("cat-icon-grid"),
    btnSaveCat: document.getElementById("btn-save-cat"),
    expFormModes: document.getElementById("exp-form-modes"),
    expDate: document.getElementById("exp-date"),
    expDateQuick: document.getElementById("exp-date-quick"),
    btnToggleCal: document.getElementById("btn-toggle-cal"),
    customCal: document.getElementById("custom-cal"),
    btnCalPrev: document.getElementById("btn-cal-prev"),
    btnCalNext: document.getElementById("btn-cal-next"),
    calMonthLabel: document.getElementById("cal-month-label"),
    calGrid: document.getElementById("cal-grid"),
    expNote: document.getElementById("exp-note"),
    expFormBanks: document.getElementById("exp-form-banks"),
    addBankSheet: document.getElementById("add-bank-sheet"),
    myBanksField: document.getElementById("my-banks-field"),
    myBanksList: document.getElementById("my-banks-list"),
    bankPresetGrid: document.getElementById("bank-preset-grid"),
    newBankInput: document.getElementById("new-bank-input"),
    btnSaveBank: document.getElementById("btn-save-bank"),
    btnCloseBankSheet: document.getElementById("btn-close-bank-sheet"),
    expFormError: document.getElementById("exp-form-error"),
    expSavedToast: document.getElementById("exp-saved-toast"),
    btnDeleteExpense: document.getElementById("btn-delete-expense"),
    btnCancelExpense: document.getElementById("btn-cancel-expense"),
    themeToggle: document.getElementById("theme-toggle"),
    accentPicker: document.getElementById("accent-picker"),
    loanFilters: document.getElementById("loan-filters"),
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
  let expenses = [];
  let monthlyBudget = 0;
  /** @type {{ id: string, label: string }[]} */
  let customCategories = [];
  let customBanks = [];
  let selectedExpBank = "";

  const DEFAULT_BANKS = [
    { id: "hdfc", label: "HDFC" },
    { id: "sbi", label: "SBI" },
    { id: "icici", label: "ICICI" },
    { id: "axis", label: "Axis" },
    { id: "kotak", label: "Kotak" },
    { id: "idfc", label: "IDFC" },
    { id: "bob", label: "BoB" },
    { id: "pnb", label: "PNB" },
    { id: "yes", label: "Yes" },
    { id: "federal", label: "Federal" },
  ];

  const BANK_LOGO_PATHS = {
    hdfc: '<rect x="3" y="3" width="18" height="18" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M12 3v6M12 15v6M3 12h6M15 12h6" />',
    sbi: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="10.5" r="2.2" /><path d="M12 12.7V21" />',
    icici: '<path d="M7 19 12 5l5 14M9.5 14h5" /><circle cx="12" cy="4" r="1" />',
    axis: '<path d="M4 19 12 4l8 15M8 14h8" />',
    kotak: '<path d="M6.5 12c0-2.5 2-4.5 4.5-4.5 1.8 0 3.2 1 4 2.5.8-1.5 2.2-2.5 4-2.5 2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5c-1.8 0-3.2-1-4-2.5-.8 1.5-2.2 2.5-4 2.5-2.5 0-4.5-2-4.5-4.5Z" transform="scale(0.78) translate(1.2 3.3)" />',
    idfc: '<rect x="4" y="5" width="16" height="3.5" rx="1" /><rect x="4" y="10.25" width="12" height="3.5" rx="1" /><rect x="4" y="15.5" width="8" height="3.5" rx="1" />',
    bob: '<path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 5v3M6.5 8l2 2M17.5 8l-2 2" />',
    pnb: '<path d="M12 3 19 12l-7 9-7-9 7-9Z" /><circle cx="12" cy="12" r="2.5" />',
    yes: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" />',
    federal: '<path d="M4 19h16M6 19V9l6-4 6 4v10M10 19v-5h4v5" />',
    default: '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18M12 3 3 8v2h18V8l-9-5Z" />',
  };

  function renderBankLogoSvg(bankId, cls = "cat-pill-icon") {
    const key = String(bankId || "").toLowerCase();
    const path = BANK_LOGO_PATHS[key] || BANK_LOGO_PATHS.default;
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  }

  function loadCustomBanks() {
    try {
      const raw = localStorage.getItem(CUSTOM_BANKS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed
            .filter((b) => b && typeof b.id === "string" && typeof b.label === "string")
            .map((b) => ({
              id: b.id,
              label: b.label,
              openingBalance: Number(b.openingBalance) || 0,
            }))
        : [];
    } catch {
      return [];
    }
  }

  function saveCustomBanks(list) {
    try {
      localStorage.setItem(CUSTOM_BANKS_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  }

  function getAllBanks() {
    return customBanks;
  }

  function getBankLabel(id) {
    if (!id) return "";
    const key = String(id).toLowerCase();
    const found = [...customBanks, ...DEFAULT_BANKS].find((b) => b.id === id || b.id === key);
    return found ? found.label : String(id);
  }
  let expenseMonthYM = todayISO().slice(0, 7);
  let expenseCatFilter = "all";
  // Transactions history screen: type filter ("all" | "expense" | "income") and where the expense form returns to
  let txTypeFilter = "all";
  let expenseFormReturnView = "expenses";
  let activeExpenseId = null;
  let selectedExpType = "expense";
  let selectedExpCat = "food";
  let selectedExpMode = "upi";
  let calViewYM = todayISO().slice(0, 7);

  function loadCustomCategories() {
    try {
      const raw = localStorage.getItem(CUSTOM_CATS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((c) => c && typeof c.id === "string" && typeof c.label === "string")
        : [];
    } catch {
      return [];
    }
  }

  function saveCustomCategories(list) {
    try {
      localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(list));
    } catch {
      /* ignore storage errors */
    }
  }

  function getAllCategories() {
    const builtIn = Object.entries(EXPENSE_CATEGORIES).map(([id, label]) => ({ id, label }));
    return [...builtIn, ...customCategories];
  }

  function getCategoryLabel(id) {
    if (EXPENSE_CATEGORIES[id]) return EXPENSE_CATEGORIES[id];
    const custom = customCategories.find((c) => c.id === id);
    return custom ? custom.label : "Other";
  }

  function loadExpenses() {
    try {
      const raw = localStorage.getItem(EXPENSES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveExpenses(list) {
    try {
      localStorage.setItem(EXPENSES_KEY, JSON.stringify(list));
    } catch {
      /* ignore storage errors */
    }
  }

  function loadBudget() {
    try {
      const n = Number(localStorage.getItem(BUDGET_KEY) || "0");
      return Number.isFinite(n) && n > 0 ? n : 0;
    } catch {
      return 0;
    }
  }

  function saveBudget(n) {
    monthlyBudget = Number.isFinite(n) && n > 0 ? round2(n) : 0;
    try {
      localStorage.setItem(BUDGET_KEY, String(monthlyBudget));
    } catch {
      /* ignore storage errors */
    }
  }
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

  function formatAxisINR(amount) {
    const n = Math.round(Number(amount) || 0);
    if (n >= 100000) {
      const val = (n / 100000).toFixed(1).replace(/\.0$/, "");
      return `₹${val}L`;
    }
    if (n >= 1000) {
      const val = (n / 1000).toFixed(1).replace(/\.0$/, "");
      return `₹${val}k`;
    }
    return `₹${n}`;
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
    const padL = 34;
    const padR = 12;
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
          <circle cx="${p.x}" cy="${p.y}" r="${i === points.length - 1 ? 5 : 3.5}" fill="var(--brand)" stroke="#0B0E0C" stroke-width="2" class="chart-dot-visible" />
        </g>`
      )
      .join("");

    els.paidChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="EMI paid per month line chart">
        <defs>
          <linearGradient id="neonArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--brand)" stop-opacity="0.28" />
            <stop offset="100%" stop-color="var(--brand)" stop-opacity="0" />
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
        <text x="${padL - 5}" y="${padT + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal)}</text>
        <text x="${padL - 5}" y="${midY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal / 2)}</text>
        <text x="${padL - 5}" y="${baseY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">₹0</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#neonArea)" />` : ""}
        <path d="${linePath}" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#neonLineGlow)" />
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
              <div class="month-total-wrap">
                <strong class="month-total">${formatINR(m.total)}</strong>
              </div>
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

  /** @param {"dashboard" | "schedule" | "loans" | "expenses" | "expense-form" | "settings" | "form" | "detail"} view */
  function showView(view) {
    if (currentView === "settings" && view !== "settings") {
      stopQrScan();
      if (els.qrBox) els.qrBox.hidden = true;
      if (els.btnShowQr) els.btnShowQr.textContent = "Show QR";
    }
    currentView = view;
    els.viewDashboard.hidden = view !== "dashboard";
    if (els.viewSchedule) els.viewSchedule.hidden = view !== "schedule";
    if (els.viewLoans) els.viewLoans.hidden = view !== "loans";
    if (els.viewExpenses) els.viewExpenses.hidden = view !== "expenses";
    if (els.viewTransactions) els.viewTransactions.hidden = view !== "transactions";
    if (els.viewExpenseForm) els.viewExpenseForm.hidden = view !== "expense-form";
    if (els.viewSettings) els.viewSettings.hidden = view !== "settings";
    if (els.viewProfile) els.viewProfile.hidden = view !== "profile";
    els.viewForm.hidden = view !== "form";
    els.viewDetail.hidden = view !== "detail";
    if (els.btnBack) {
      els.btnBack.hidden =
        view === "dashboard" ||
        view === "expenses" ||
        view === "loans" ||
        view === "settings";
    }
    els.dockHome?.classList.toggle("is-active", view === "dashboard");
    els.dockExpenses?.classList.toggle(
      "is-active",
      view === "expenses" || view === "expense-form" || view === "transactions"
    );
    els.dockSchedule?.classList.toggle(
      "is-active",
      view === "schedule" || view === "loans" || view === "detail"
    );
    els.dockSettings?.classList.toggle("is-active", view === "settings");

    if (view === "dashboard") {
      if (els.topbarSub) els.topbarSub.textContent = "All your dues, one place";
      renderDashboard();
    } else if (view === "expenses") {
      if (els.topbarSub) els.topbarSub.textContent = "Daily expenses";
      renderExpensesView();
    } else if (view === "transactions") {
      if (els.topbarSub) els.topbarSub.textContent = "All transactions";
      renderTransactionsView();
    } else if (view === "schedule") {
      if (els.topbarSub) els.topbarSub.textContent = "Upcoming schedule";
      renderMonthlyDeductions();
    } else if (view === "loans") {
      if (els.topbarSub) els.topbarSub.textContent = "Your EMIs";
      renderLoansList();
    } else if (view === "settings") {
      if (els.topbarSub) els.topbarSub.textContent = "Settings";
      cachedSyncUrl = "";
      if (loans.length || expenses.length) {
        buildSyncUrl()
          .then((u) => {
            cachedSyncUrl = u;
          })
          .catch(() => {});
      }
    } else if (view === "profile") {
      if (els.topbarSub) els.topbarSub.textContent = "Profile";
      renderProfileView();
    } else if (view === "expense-form") {
      if (els.topbarSub) els.topbarSub.textContent = els.expenseId?.value ? "Edit expense" : "New expense";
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
    renderHomeExpenseSummary();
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
            stroke="var(--brand)"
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
        const fill = i === 0 ? "var(--brand)" : "#2A302C";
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
        <text x="${padL - 5}" y="${padT + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal)}</text>
        <text x="${padL - 5}" y="${midY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal / 2)}</text>
        <text x="${padL - 5}" y="${baseY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">₹0</text>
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
        rect.setAttribute("fill", i === idx ? "var(--brand)" : "#2A302C");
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
    syncStartDateDisplay();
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
    syncStartDateDisplay();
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
      version: 2,
      exportedAt: new Date().toISOString(),
      loans,
      expenses,
      monthlyBudget,
      customCategories,
      customBanks,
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
    setDataStatus(`Exported ${loans.length} EMI(s) & ${expenses.length} expense(s) to JSON.`);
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
        const importedExpenses =
          parsed && typeof parsed === "object" && Array.isArray(parsed.expenses)
            ? parsed.expenses.filter(
                (e) =>
                  e &&
                  typeof e === "object" &&
                  Number.isFinite(Number(e.amount)) &&
                  Number(e.amount) > 0
              )
            : null;
        const importedBudget =
          parsed && typeof parsed === "object" && Number.isFinite(Number(parsed.monthlyBudget))
            ? Number(parsed.monthlyBudget)
            : null;
        if (!imported && !importedExpenses) {
          setDataStatus(
            "Invalid backup. Need a loans or expenses array.",
            true
          );
          return;
        }
        const loanCount = imported ? imported.length : 0;
        const expCount = importedExpenses ? importedExpenses.length : 0;
        const ok = window.confirm(
          `Replace current data with this backup (${loanCount} EMI(s)${
            importedExpenses ? `, ${expCount} expense(s)` : ""
          })?`
        );
        if (!ok) {
          setDataStatus("Import cancelled.");
          return;
        }
        if (imported) {
          loans = imported;
          activeLoanId = null;
          saveLoans();
        }
        if (importedExpenses) {
          expenses = importedExpenses.map((e) => ({
            id: typeof e.id === "string" && e.id ? e.id : uid(),
            type: e.type === "income" ? "income" : "expense",
            amount: round2(Number(e.amount)),
            category: typeof e.category === "string" && e.category ? e.category : "other",
            mode: e.mode === "card" || e.mode === "cash" ? e.mode : "upi",
            date:
              typeof e.date === "string" && e.date.length >= 10
                ? e.date.slice(0, 10)
                : todayISO(),
            note: typeof e.note === "string" ? e.note : "",
            bank: typeof e.bank === "string" ? e.bank : "",
          }));
          saveExpenses(expenses);
        }
        if (importedBudget !== null && importedBudget >= 0) {
          saveBudget(importedBudget);
        }
        if (parsed && typeof parsed === "object" && Array.isArray(parsed.customCategories)) {
          customCategories = parsed.customCategories.filter(
            (c) => c && typeof c.id === "string" && typeof c.label === "string"
          );
          saveCustomCategories(customCategories);
          renderCategoryPills();
        }
        if (Array.isArray(parsed.customBanks)) {
          customBanks = parsed.customBanks
            .filter((b) => b && typeof b.id === "string" && typeof b.label === "string")
            .map((b) => ({ id: b.id, label: b.label }));
          saveCustomBanks(customBanks);
          renderBankPills();
        }
        setDataStatus(
          `Imported ${loanCount} EMI(s)${importedExpenses ? ` & ${expCount} expense(s)` : ""}. Data saved to this browser.`
        );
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
  // Handles back navigation from any nested screen (Transactions, Expense form, Loan form, Loan detail, Profile)
  function handleBackNavigation() {
    if (currentView === "profile") {
      showView(profileReturnView || "expenses");
      return;
    }
    if (currentView === "transactions") {
      showView("expenses");
      return;
    }
    if (currentView === "expense-form") {
      showView(expenseFormReturnView || "expenses");
      return;
    }
    if (currentView === "form") {
      if (activeLoanId && findLoan(activeLoanId)) {
        openDetail(activeLoanId);
      } else {
        showView("dashboard");
      }
      return;
    }
    if (currentView === "detail") {
      showView("loans");
      return;
    }
    showView("expenses");
  }

  els.btnBack?.addEventListener("click", handleBackNavigation);
  document.querySelectorAll(".view-back-btn").forEach((btn) => {
    btn.addEventListener("click", handleBackNavigation);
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
    const loanTuples = loanList.map((l) => [
      l.lender,
      l.principal,
      l.annualRate,
      l.tenureMonths,
      l.deductionDay,
      l.startDate,
      encodePaidMask(l.schedule),
    ]);
    const expTuples = expenses.map((e) => [
      e.amount,
      e.category,
      e.mode,
      e.date,
      e.note || "",
      e.type === "income" ? 1 : 0,
      e.bank || "",
    ]);
    const catTuples = customCategories.map((c) => [c.id, c.label, c.icon || "tag"]);
    const bankTuples = customBanks.map((b) =>
      b.openingBalance ? [b.id, b.label, round2(Number(b.openingBalance) || 0)] : [b.id, b.label]
    );
    const payload =
      expTuples.length || monthlyBudget > 0 || catTuples.length || bankTuples.length
        ? { v: 2, l: loanTuples, e: expTuples, b: monthlyBudget, c: catTuples, k: bankTuples }
        : loanTuples;
    const raw = new TextEncoder().encode(JSON.stringify(payload));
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
    const parsed = JSON.parse(text);
    const isV2 = parsed && !Array.isArray(parsed) && parsed.v === 2;
    const tuples = isV2 ? parsed.l : parsed;
    if (!Array.isArray(tuples)) throw new Error("Invalid sync data");
    /** @type {Loan[]} */
    const restoredLoans = [];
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
      restoredLoans.push({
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
    const restoredExpenses = [];
    if (isV2 && Array.isArray(parsed.e)) {
      for (const et of parsed.e) {
        if (!Array.isArray(et) || et.length < 4) continue;
        const [amount, category, payMode, date, note = "", typeFlag = 0, bank = ""] = et;
        const amt = Number(amount);
        if (!Number.isFinite(amt) || amt <= 0) continue;
        restoredExpenses.push({
          id: uid(),
          type: typeFlag === 1 ? "income" : "expense",
          amount: round2(amt),
          category: typeof category === "string" && category ? category : "other",
          mode: payMode === "card" || payMode === "cash" ? String(payMode) : "upi",
          date: String(date || todayISO()).slice(0, 10),
          note: String(note || ""),
          bank: String(bank || ""),
        });
      }
    }
    const restoredCats =
      isV2 && Array.isArray(parsed.c)
        ? parsed.c
            .filter((ct) => Array.isArray(ct) && ct.length >= 2)
            .map(([id, label, icon = "tag"]) => ({
              id: String(id),
              label: String(label),
              icon: String(icon || "tag"),
            }))
        : null;
    const restoredBudget = isV2 && Number.isFinite(Number(parsed.b)) ? Number(parsed.b) : null;
    return {
      loans: restoredLoans,
      expenses: isV2 ? restoredExpenses : null,
      budget: restoredBudget,
      customCategories: restoredCats,
      customBanks:
        isV2 && Array.isArray(parsed.k)
          ? parsed.k
              .filter((bk) => Array.isArray(bk) && bk.length >= 2)
              .map(([id, label, openingBalance]) => ({
                id: String(id),
                label: String(label),
                openingBalance: Number(openingBalance) || 0,
              }))
          : null,
    };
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
    if (!loans.length && !expenses.length) {
      setDataStatus("Add at least one EMI or expense before sharing a sync link.", true);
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
    if (!loans.length && !expenses.length) {
      setDataStatus("Add at least one EMI or expense before generating a QR code.", true);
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
    const loanCount = incoming.loans.length;
    const expCount = incoming.expenses ? incoming.expenses.length : 0;
    if (!loanCount && !expCount) {
      if (fromScanner) setDataStatus("No valid data found in QR code.", true);
      return false;
    }
    loans = incoming.loans;
    saveLoans(loans);
    if (incoming.expenses) {
      expenses = incoming.expenses;
      saveExpenses(expenses);
    }
    if (incoming.budget !== null && incoming.budget >= 0) {
      saveBudget(incoming.budget);
    }
    if (incoming.customCategories) {
      customCategories = incoming.customCategories;
      saveCustomCategories(customCategories);
      renderCategoryPills();
    }
    if (incoming.customBanks) {
      customBanks = incoming.customBanks;
      saveCustomBanks(customBanks);
      renderBankPills();
    }
    if (fromScanner) closeBackupSheet();
    showView("expenses");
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
                  setDataStatus(`Could not decode QR: ${err?.message || "invalid data"}`, true);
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
      setDataStatus("This sync link is invalid or corrupted.", true);
    } finally {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  els.btnShareSync?.addEventListener("click", shareOrCopySyncLink);
  els.btnShowQr?.addEventListener("click", toggleQrCode);
  els.btnScanQr?.addEventListener("click", toggleQrScan);
  window.addEventListener("hashchange", checkSyncHash);

  // —— Appearance, Accent theme & Bottom dock ——

  const VALID_ACCENTS = new Set(["lime", "sky", "yellow", "mint", "lavender", "coral"]);

  function applyTheme(mode, persist = true) {
    const theme = mode === "dark" ? "dark" : "light";
    if (theme === "dark") {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0e0c" : "#f4f5f6");
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        /* ignore storage errors */
      }
    }
    els.themeToggle?.querySelectorAll(".theme-opt").forEach((el) => {
      const active = el.getAttribute("data-theme-opt") === theme;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
  }

  els.themeToggle?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".theme-opt");
    if (!btn) return;
    const next = btn.getAttribute("data-theme-opt");
    if (next) applyTheme(next);
  });

  function applyAccent(accentId, persist = true) {
    const id = VALID_ACCENTS.has(accentId) ? accentId : "lime";
    if (id === "lime") {
      delete document.documentElement.dataset.accent;
    } else {
      document.documentElement.dataset.accent = id;
    }
    if (persist) {
      try {
        localStorage.setItem(ACCENT_KEY, id);
      } catch {
        /* ignore storage errors */
      }
    }
    els.accentPicker?.querySelectorAll(".accent-swatch").forEach((el) => {
      const active = el.getAttribute("data-accent") === id;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
  }

  function closeBackupSheet() {
    stopQrScan();
    if (els.qrBox) els.qrBox.hidden = true;
    if (els.btnShowQr) els.btnShowQr.textContent = "Show QR";
  }

  els.accentPicker?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".accent-swatch");
    if (!btn) return;
    const next = btn.getAttribute("data-accent");
    if (next) applyAccent(next);
  });

  // —— Daily Expenses ——

  function getExpensesForMonth(ym) {
    return expenses
      .filter((e) => typeof e.date === "string" && e.date.slice(0, 7) === ym)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function shiftMonthYM(ym, delta) {
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }

  function formatDayHeading(iso) {
    const today = todayISO();
    if (iso === today) return "Today";
    const [y, m, d] = today.split("-").map(Number);
    const yest = new Date(y, m - 1, d - 1);
    const yestISO = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, "0")}-${String(
      yest.getDate()
    ).padStart(2, "0")}`;
    if (iso === yestISO) return "Yesterday";
    return formatDate(iso);
  }

  function renderHomeExpenseSummary() {
    if (!els.homeExpTotal) return;
    const ym = todayISO().slice(0, 7);
    const list = getExpensesForMonth(ym);
    const spentList = list.filter((e) => e.type !== "income");
    const total = spentList.reduce((s, e) => s + Number(e.amount || 0), 0);
    const incomeTotal = list
      .filter((e) => e.type === "income")
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    if (els.homeExpMonth) els.homeExpMonth.textContent = formatMonthLabel(ym, false);
    els.homeExpTotal.textContent = formatINR(total);

    if (monthlyBudget > 0) {
      const pct = Math.round((total / monthlyBudget) * 100);
      const rem = round2(monthlyBudget - total);
      if (els.homeExpPill) {
        els.homeExpPill.textContent =
          rem >= 0 ? `${formatINR(rem)} left` : `Over ${formatINR(Math.abs(rem))}`;
      }
      if (els.homeExpBar) {
        els.homeExpBar.style.width = `${Math.min(100, pct)}%`;
        els.homeExpBar.classList.toggle("is-over", rem < 0);
      }
      if (els.homeExpSub) {
        els.homeExpSub.textContent =
          incomeTotal > 0
            ? `${pct}% of budget · +${formatINR(incomeTotal)} income`
            : `${pct}% of ${formatINR(monthlyBudget)} budget · ${spentList.length} ${
                spentList.length === 1 ? "entry" : "entries"
              }`;
      }
    } else {
      if (els.homeExpPill) {
        els.homeExpPill.textContent =
          incomeTotal > 0
            ? `+${formatINR(incomeTotal)}`
            : `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
      }
      if (els.homeExpBar) {
        els.homeExpBar.style.width = total > 0 ? "100%" : "0%";
        els.homeExpBar.classList.remove("is-over");
      }
      if (els.homeExpSub) {
        els.homeExpSub.textContent =
          list.length > 0 ? "Tap to inspect categories or set a budget" : "Tap to log your first daily expense";
      }
    }
  }

  function renderExpensesView() {
    const allMonth = getExpensesForMonth(expenseMonthYM);
    const spentMonth = allMonth.filter((e) => e.type !== "income");
    const incomeMonth = allMonth.filter((e) => e.type === "income");
    const filtered =
      expenseCatFilter === "all"
        ? allMonth
        : allMonth.filter((e) => e.category === expenseCatFilter);
    const activeSpent =
      expenseCatFilter === "all"
        ? spentMonth
        : filtered.filter((e) => e.type !== "income");
    const activeIncome =
      expenseCatFilter === "all"
        ? incomeMonth
        : filtered.filter((e) => e.type === "income");
    const total = spentMonth.reduce((s, e) => s + Number(e.amount || 0), 0);
    const activeTotal = activeSpent.reduce((s, e) => s + Number(e.amount || 0), 0);
    const incomeTotal = activeIncome.reduce((s, e) => s + Number(e.amount || 0), 0);

    if (els.expMonthLabel) {
      const baseLabel = `Spent · ${formatMonthLabel(expenseMonthYM, false)}`;
      els.expMonthLabel.textContent =
        expenseCatFilter === "all"
          ? baseLabel
          : `${getCategoryLabel(expenseCatFilter)} · ${formatMonthLabel(expenseMonthYM, false)}`;
    }
    if (els.expMonthCurrent) els.expMonthCurrent.textContent = formatMonthLabel(expenseMonthYM, false);
    if (els.expTotal) els.expTotal.textContent = formatINR(activeTotal);
    if (els.expIncomeSummary) {
      els.expIncomeSummary.textContent = `+${formatINR(incomeTotal)} in`;
    }

    if (monthlyBudget > 0) {
      const pct = Math.round((total / monthlyBudget) * 100);
      const rem = round2(monthlyBudget - total);
      if (els.btnSetBudget) els.btnSetBudget.textContent = `Budget ${formatINR(monthlyBudget)}`;
      if (els.expBudgetPct) els.expBudgetPct.textContent = `${pct}%`;
      if (els.expBudgetBar) {
        els.expBudgetBar.style.width = `${Math.min(100, pct)}%`;
      }
      if (els.expBudgetRemaining) {
        els.expBudgetRemaining.textContent =
          rem >= 0 ? `${formatINR(rem)} remaining` : `Over budget by ${formatINR(Math.abs(rem))}`;
      }
    } else {
      if (els.btnSetBudget) els.btnSetBudget.textContent = "Set budget";
      if (els.expBudgetPct) els.expBudgetPct.textContent = "—";
      if (els.expBudgetBar) els.expBudgetBar.style.width = "0%";
      if (els.expBudgetRemaining) els.expBudgetRemaining.textContent = "Tap Set budget to track a limit";
    }

    renderExpenseInsights(filtered, activeSpent, activeTotal, incomeTotal);
    renderBankBalancesCard();
    renderExpenseDailyChart(activeSpent);
    renderExpenseCategoryChart(spentMonth);
    renderExpenseModeChart(activeSpent);
    renderExpenseBankChart(activeSpent);
    renderExpenseList(filtered);
  }

  function renderExpenseInsights(allMonth, spentMonth, totalSpent, totalIncome) {
    // 1. Avg / day
    const [yr, mo] = expenseMonthYM.split("-").map(Number);
    const today = todayISO();
    const isCurrentMonth = today.slice(0, 7) === expenseMonthYM;
    const daysInMonth = new Date(yr, mo, 0).getDate();
    const elapsedDays = isCurrentMonth ? Math.max(1, Number(today.slice(8, 10))) : daysInMonth;

    /** @type {Map<string, number>} */
    const byDay = new Map();
    for (const e of spentMonth) {
      byDay.set(e.date, round2((byDay.get(e.date) || 0) + Number(e.amount || 0)));
    }
    const activeDays = byDay.size;
    const avgPerDay = totalSpent > 0 ? totalSpent / elapsedDays : 0;
    if (els.insAvgDay) els.insAvgDay.textContent = formatINR(avgPerDay);
    if (els.insAvgSub) {
      els.insAvgSub.textContent =
        activeDays === 1 ? "1 active day" : `${activeDays} active days`;
    }

    // 2. Peak day
    let peakDate = "";
    let peakAmt = 0;
    for (const [d, amt] of byDay.entries()) {
      if (amt > peakAmt) {
        peakAmt = amt;
        peakDate = d;
      }
    }
    if (els.insPeakDay) els.insPeakDay.textContent = peakAmt > 0 ? formatINR(peakAmt) : "—";
    if (els.insPeakSub) els.insPeakSub.textContent = peakDate ? formatDate(peakDate) : "No spend yet";

    // 3. Net flow
    const net = round2(totalIncome - totalSpent);
    if (els.insNetFlow) {
      els.insNetFlow.textContent =
        net === 0 ? "₹0" : `${net > 0 ? "+" : "-"}${formatINR(Math.abs(net))}`;
      els.insNetFlow.classList.toggle("amt-income", net > 0);
      els.insNetFlow.classList.toggle("amt-expense", net < 0);
    }
    if (els.insNetSub) {
      if (totalIncome > 0) {
        const savingsPct = Math.round((net / totalIncome) * 100);
        els.insNetSub.textContent =
          savingsPct >= 0 ? `${savingsPct}% saved` : `${Math.abs(savingsPct)}% over income`;
      } else {
        const n = allMonth.length;
        els.insNetSub.textContent = n === 1 ? "1 entry" : `${n} entries`;
      }
    }

    // 4. vs Last month
    const prevYM = shiftMonthYM(expenseMonthYM, -1);
    const prevSpent = getExpensesForMonth(prevYM)
      .filter((e) => e.type !== "income" && (expenseCatFilter === "all" || e.category === expenseCatFilter))
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    if (els.insVsPrev) {
      els.insVsPrev.classList.remove("amt-income", "amt-expense");
      if (prevSpent <= 0) {
        els.insVsPrev.textContent = "—";
      } else {
        const deltaPct = Math.round(((totalSpent - prevSpent) / prevSpent) * 100);
        const trendSvg =
          deltaPct > 0
            ? `<svg class="insight-trend-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>`
            : deltaPct < 0
              ? `<svg class="insight-trend-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l6 6 4-4 8 8" /><path d="M15 17h6v-6" /></svg>`
              : `<svg class="insight-trend-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" /><path d="m17 8 4 4-4 4" /></svg>`;
        els.insVsPrev.innerHTML = `<span class="insight-val-row"><span>${deltaPct > 0 ? "+" : ""}${deltaPct}%</span>${trendSvg}</span>`;
        if (deltaPct < 0) els.insVsPrev.classList.add("amt-income");
        else if (deltaPct > 0) els.insVsPrev.classList.add("amt-expense");
      }
    }
    if (els.insVsSub) {
      els.insVsSub.textContent =
        prevSpent > 0 ? `Prev: ${formatINR(prevSpent)}` : "No prior data";
    }
  }

  function renderExpenseDailyChart(monthList) {
    if (!els.expenseDailyChart) return;
    if (!monthList.length) {
      if (els.expDailyReadout) els.expDailyReadout.textContent = "—";
      els.expenseDailyChart.innerHTML = `<p class="chart-empty">No daily expenses logged for this month yet.</p>`;
      return;
    }

    /** @type {Map<string, number>} */
    const byDay = new Map();
    for (const e of monthList) {
      byDay.set(e.date, round2((byDay.get(e.date) || 0) + Number(e.amount || 0)));
    }
    const days = Array.from(byDay.entries())
      .map(([date, total]) => ({ date, total }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-10);

    const W = 360;
    const H = 158;
    const padL = 34;
    const padR = 12;
    const padT = 16;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(...days.map((d) => d.total), 1);
    const stepX = days.length > 1 ? plotW / (days.length - 1) : 0;

    const points = days.map((d, i) => {
      const x = days.length > 1 ? padL + i * stepX : padL + plotW / 2;
      const y = padT + plotH - (d.total / maxVal) * plotH;
      const dayNum = Number(d.date.slice(8, 10));
      return { ...d, dayNum, x: round2(x), y: round2(y) };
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
    const labelStride = days.length > 7 ? Math.ceil(days.length / 6) : 1;

    const xLabels = points
      .map((p, i) => {
        const show = i === 0 || i === points.length - 1 || i % labelStride === 0;
        if (!show) return "";
        return `<text x="${p.x}" y="${H - 6}" text-anchor="middle" fill="#8a958e" font-size="10" font-weight="600">${p.dayNum}</text>`;
      })
      .join("");

    const dots = points
      .map(
        (p, i) => `
        <g class="chart-point" data-idx="${i}">
          <circle cx="${p.x}" cy="${p.y}" r="12" fill="transparent" class="chart-dot" />
          <circle cx="${p.x}" cy="${p.y}" r="${i === points.length - 1 ? 5 : 3.5}" fill="var(--brand)" stroke="#0B0E0C" stroke-width="2" class="chart-dot-visible" />
        </g>`
      )
      .join("");

    els.expenseDailyChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily spend line chart">
        <defs>
          <linearGradient id="expNeonArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--brand)" stop-opacity="0.28" />
            <stop offset="100%" stop-color="var(--brand)" stop-opacity="0" />
          </linearGradient>
          <filter id="expNeonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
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
        <text x="${padL - 5}" y="${padT + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal)}</text>
        <text x="${padL - 5}" y="${midY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">${formatAxisINR(maxVal / 2)}</text>
        <text x="${padL - 5}" y="${baseY + 3}" text-anchor="end" fill="#8e9792" font-size="9.5">₹0</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#expNeonArea)" />` : ""}
        <path d="${linePath}" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#expNeonLineGlow)" />
        ${xLabels}
        ${dots}
      </svg>
    `;

    const selectDay = (idx) => {
      const p = points[idx];
      if (!p) return;
      if (els.expDailyReadout) {
        els.expDailyReadout.textContent = `${formatDate(p.date)} · ${formatINR(p.total)}`;
      }
      els.expenseDailyChart.querySelectorAll(".chart-dot-visible").forEach((el, i) => {
        el.setAttribute("r", i === idx ? "5.5" : "3.5");
      });
    };

    selectDay(points.length - 1);
    els.expenseDailyChart.querySelectorAll(".chart-point").forEach((g) => {
      const idx = Number(g.getAttribute("data-idx"));
      g.addEventListener("click", () => selectDay(idx));
      g.addEventListener("mouseenter", () => selectDay(idx));
    });
  }

  function renderExpenseCategoryChart(monthList) {
    if (!els.expenseCategoryChart) return;
    if (!monthList.length) {
      els.expenseCategoryChart.innerHTML = `<p class="chart-empty">No category breakdown yet.</p>`;
      return;
    }
    const total = monthList.reduce((s, e) => s + Number(e.amount || 0), 0);
    /** @type {Map<string, number>} */
    const byCat = new Map();
    for (const e of monthList) {
      byCat.set(e.category, round2((byCat.get(e.category) || 0) + Number(e.amount || 0)));
    }
    const rows = Array.from(byCat.entries())
      .map(([cat, amt]) => ({ cat, amt, pct: total > 0 ? Math.round((amt / total) * 100) : 0 }))
      .sort((a, b) => b.amt - a.amt);

    els.expenseCategoryChart.innerHTML = rows
      .map(
        (r, i) => `
        <div class="lender-bar-row">
          <div class="lender-bar-head">
            <span class="lender-bar-name cat-chart-label">${renderCatIconSvg(getCategoryIconKey(r.cat))}<span>${escapeHtml(getCategoryLabel(r.cat))}</span></span>
            <span class="lender-bar-val ${i === 0 ? "is-top" : ""}">${formatINR(r.amt)} · ${r.pct}%</span>
          </div>
          <div class="lender-bar-track">
            <div class="lender-bar-fill ${i === 0 ? "is-top" : ""}" style="width:${Math.max(4, r.pct)}%"></div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderExpenseModeChart(monthList) {
    if (!els.expenseModeChart) return;
    const total = monthList.reduce((s, e) => s + Number(e.amount || 0), 0);
    if (!monthList.length || total <= 0) {
      els.expenseModeChart.innerHTML = `<p class="chart-empty">No payment mode data for this month yet.</p>`;
      return;
    }
    const modes = [
      { id: "upi", label: "UPI", color: "var(--brand)" },
      { id: "card", label: "Card", color: "#60a5fa" },
      { id: "cash", label: "Cash", color: "#f59e0b" },
    ];
    const totals = modes.map((m) => {
      const amt = monthList
        .filter((e) => (e.mode || "upi") === m.id)
        .reduce((s, e) => s + Number(e.amount || 0), 0);
      return { ...m, amt, pct: Math.round((amt / total) * 100) };
    });

    const r = 46;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const arcs = totals
      .filter((t) => t.amt > 0)
      .map((t) => {
        const dash = (t.amt / total) * c;
        const arc = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${t.color}" stroke-width="16" stroke-dasharray="${dash} ${c - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)" />`;
        offset += dash;
        return arc;
      })
      .join("");

    const legend = totals
      .map(
        (t) => `
        <div class="split-item">
          <span class="split-dot" style="background:${t.color}"></span>
          <div>
            <span>${t.label} · ${t.pct}%</span>
            <strong>${formatINR(t.amt)}</strong>
          </div>
        </div>`
      )
      .join("");

    els.expenseModeChart.innerHTML = `
      <div class="donut-wrap">
        <svg viewBox="0 0 120 120" class="donut-svg" role="img" aria-label="Payment mode split donut chart">
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(128,128,128,0.14)" stroke-width="16" />
          ${arcs}
        </svg>
        <div class="donut-center">
          <strong>${formatAxisINR(total)}</strong>
          <span>Total</span>
        </div>
      </div>
      <div class="split-legend">${legend}</div>
    `;
  }

  function renderExpenseBankChart(monthList) {
    if (!els.expenseBankChart) return;
    const withBank = monthList.filter((e) => e.bank && e.bank.trim());
    if (!withBank.length) {
      els.expenseBankChart.innerHTML = `<p class="chart-empty">No bank data logged for this month yet.</p>`;
      return;
    }
    const total = withBank.reduce((s, e) => s + Number(e.amount || 0), 0);
    /** @type {Map<string, number>} */
    const byBank = new Map();
    for (const e of withBank) {
      const key = e.bank.trim();
      byBank.set(key, round2((byBank.get(key) || 0) + Number(e.amount || 0)));
    }
    const rows = Array.from(byBank.entries())
      .map(([bank, amt]) => ({ bank, amt, pct: total > 0 ? Math.round((amt / total) * 100) : 0 }))
      .sort((a, b) => b.amt - a.amt);

    els.expenseBankChart.innerHTML = rows
      .map(
        (r, i) => `
        <div class="lender-bar-row">
          <div class="lender-bar-head">
            <span class="lender-bar-name cat-chart-label">${renderBankLogoSvg(r.bank)}<span>${escapeHtml(getBankLabel(r.bank))}</span></span>
            <span class="lender-bar-val ${i === 0 ? "is-top" : ""}">${formatINR(r.amt)} · ${r.pct}%</span>
          </div>
          <div class="lender-bar-track">
            <div class="lender-bar-fill ${i === 0 ? "is-top" : ""}" style="width:${Math.max(4, r.pct)}%"></div>
          </div>
        </div>
      `
      )
      .join("");
  }

  /**
   * Renders grouped expense rows (by date) into a list container.
   * Shared by the month-filtered Expenses list and the all-months Transactions list.
   * @param {any[]} list
   * @param {HTMLElement | null} [listEl]
   * @param {HTMLElement | null} [emptyEl]
   */
  function renderExpenseList(list, listEl = els.expenseList, emptyEl = els.emptyExpenses) {
    if (!listEl || !emptyEl) return;
    if (!list.length) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    /** @type {Map<string, any[]>} */
    const grouped = new Map();
    for (const item of list) {
      let arr = grouped.get(item.date);
      if (!arr) {
        arr = [];
        grouped.set(item.date, arr);
      }
      arr.push(item);
    }

    const html = Array.from(grouped.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([date, items]) => {
        const dayNet = items.reduce(
          (s, e) => s + (e.type === "income" ? Number(e.amount || 0) : -Number(e.amount || 0)),
          0
        );
        const daySign = dayNet > 0 ? "+" : dayNet < 0 ? "-" : "";
        const dayCls = dayNet > 0 ? "amt-income" : dayNet < 0 ? "amt-expense" : "";
        const shortDate = (() => {
          const [y, m, d] = String(date || "").split("-").map(Number);
          if (!y || !m || !d) return "";
          const dt = new Date(y, m - 1, d);
          return dt.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });
        })();
        const rows = items
          .map((e) => {
            const isIncome = e.type === "income";
            const catLabel = getCategoryLabel(e.category);
            const hasNote = Boolean(e.note && e.note.trim());
            const noteLine = hasNote
              ? `<span class="expense-item-note">${escapeHtml(e.note.trim())}</span>`
              : "";
            const bankBadge =
              e.bank && e.bank.trim()
                ? `<span class="mode-badge">${renderBankLogoSvg(e.bank, "mode-icon")}<span>${escapeHtml(getBankLabel(e.bank.trim()))}</span></span>`
                : "";
            const amtCls = isIncome ? "amt-income" : "amt-expense";
            const amtPrefix = isIncome ? "+" : "-";
            return `
              <button type="button" class="expense-item" data-exp-id="${e.id}">
                <div class="expense-item-main">
                  <span class="exp-item-icon-wrap${isIncome ? " is-income" : ""}">${renderCatIconSvg(getCategoryIconKey(e.category), "")}</span>
                  <div class="expense-item-left">
                    <span class="expense-item-title-row">
                      <span class="expense-item-title">${escapeHtml(catLabel)}</span>
                      <span class="mode-badge">${renderModeIconSvg(e.mode || "upi")}<span>${escapeHtml(e.mode || "upi")}</span></span>
                      ${bankBadge}
                    </span>
                    ${noteLine}
                  </div>
                </div>
                <div class="expense-item-right">
                  <strong class="expense-item-amt ${amtCls}">${amtPrefix}${formatINR(e.amount)}</strong>
                  <span class="expense-item-date">${escapeHtml(shortDate)}</span>
                </div>
              </button>
            `;
          })
          .join("");
        return `
          <div class="expense-group">
            <div class="expense-group-head">
              <span>${escapeHtml(formatDayHeading(date))}</span>
              <span class="${dayCls}">${daySign}${formatINR(Math.abs(dayNet))}</span>
            </div>
            <div class="expense-group-items">${rows}</div>
          </div>
        `;
      })
      .join("");

    listEl.innerHTML = html;
    listEl.querySelectorAll(".expense-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-exp-id");
        if (id) openEditExpenseForm(id);
      });
    });
  }

  // Renders the full transaction history (all months, expenses and income), grouped by date
  function renderTransactionsView() {
    if (!els.viewTransactions) return;
    const everything = expenses.slice();
    const isIncome = (/** @type {any} */ e) => e.type === "income";
    const filtered =
      txTypeFilter === "all"
        ? everything
        : everything.filter((e) => (txTypeFilter === "income" ? isIncome(e) : !isIncome(e)));

    const totalOut = everything
      .filter((e) => !isIncome(e))
      .reduce((s, e) => s + Number(e.amount || 0), 0);
    const totalIn = everything.filter(isIncome).reduce((s, e) => s + Number(e.amount || 0), 0);
    const monthCount = new Set(everything.map((e) => String(e.date || "").slice(0, 7))).size;

    if (els.txTotalOut) els.txTotalOut.textContent = formatINR(totalOut);
    if (els.txTotalIn) els.txTotalIn.textContent = formatINR(totalIn);
    // No transactions yet: hide the totals row and show plain text instead of zero pills
    const hasData = everything.length > 0;
    const totalsRow = els.txSummary?.querySelector(".tx-summary-row");
    if (totalsRow) totalsRow.hidden = !hasData;
    renderTxBankBalances();

    if (els.txCount) {
      const n = everything.length;
      const monthsLabel = `${monthCount} ${monthCount === 1 ? "month" : "months"}`;
      els.txCount.textContent = hasData
        ? `${n} ${n === 1 ? "entry" : "entries"} across ${monthsLabel}`
        : "No transactions yet";
    }

    renderExpenseList(filtered, els.transactionsList, els.emptyTransactions);
  }

  function renderCategoryPills() {
    const all = getAllCategories();
    if (els.expCatFilters) {
      els.expCatFilters.innerHTML = [
        `<button type="button" class="filter-pill${
          expenseCatFilter === "all" ? " is-active" : ""
        }" data-cat="all" role="tab" aria-selected="${expenseCatFilter === "all"}">All</button>`,
        ...all.map(
          (c) =>
            `<button type="button" class="filter-pill${
              expenseCatFilter === c.id ? " is-active" : ""
            }" data-cat="${escapeHtml(c.id)}" role="tab" aria-selected="${
              expenseCatFilter === c.id
            }">${renderCatIconSvg(getCategoryIconKey(c.id))}<span>${escapeHtml(c.label)}</span></button>`
        ),
      ].join("");
    }
    if (els.expFormCats) {
      els.expFormCats.innerHTML = [
        ...all.map(
          (c) =>
            `<button type="button" class="filter-pill${
              selectedExpCat === c.id ? " is-active" : ""
            }" data-cat="${escapeHtml(c.id)}" role="radio" aria-checked="${
              selectedExpCat === c.id
            }">${renderCatIconSvg(getCategoryIconKey(c.id))}<span>${escapeHtml(c.label)}</span></button>`
        ),
        `<button type="button" class="filter-pill" data-cat="__add__" aria-label="Add category" title="Add category"><svg class="cat-pill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>`,
      ].join("");
    }
  }

  function renderBankPills() {
    if (!els.expFormBanks) return;
    const all = getAllBanks();
    const addLabel = all.length ? "" : "<span>Add bank</span>";
    els.expFormBanks.innerHTML = [
      ...all.map(
        (b) =>
          `<button type="button" class="filter-pill${
            selectedExpBank === b.id ? " is-active" : ""
          }" data-bank="${escapeHtml(b.id)}" role="radio" aria-checked="${
            selectedExpBank === b.id
          }">${renderBankLogoSvg(b.id)}<span>${escapeHtml(b.label)}</span></button>`
      ),
      `<button type="button" class="filter-pill" data-bank="__add__" aria-label="Add bank" title="Add bank"><svg class="cat-pill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>${addLabel}</button>`,
    ].join("");
  }

  function renderBankPresetGrid() {
    if (els.myBanksField && els.myBanksList) {
      els.myBanksField.hidden = customBanks.length === 0;
      els.myBanksList.innerHTML = customBanks
        .map(
          (b) =>
            `<button type="button" class="filter-pill is-active" data-remove-bank="${escapeHtml(b.id)}" aria-label="Remove ${escapeHtml(b.label)}" title="Remove ${escapeHtml(b.label)}">${renderBankLogoSvg(b.id)}<span>${escapeHtml(b.label)}</span><svg class="cat-pill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>`
        )
        .join("");
    }
    if (!els.bankPresetGrid) return;
    els.bankPresetGrid.innerHTML = DEFAULT_BANKS.map((b) => {
      const active = customBanks.some((cb) => cb.id === b.id);
      return `<button type="button" class="filter-pill${
        active ? " is-active" : ""
      }" data-preset-bank="${escapeHtml(b.id)}" aria-pressed="${active}">${renderBankLogoSvg(b.id)}<span>${escapeHtml(b.label)}</span></button>`;
    }).join("");
  }

  function setExpFormBank(bankId) {
    selectedExpBank = bankId || "";
    if (!els.expFormBanks) return;
    els.expFormBanks.querySelectorAll(".filter-pill").forEach((b) => {
      const active = b.getAttribute("data-bank") === selectedExpBank;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
  }

  function openAddBankSheet() {
    renderBankPresetGrid();
    if (els.newBankInput) els.newBankInput.value = "";
    if (els.addBankSheet) els.addBankSheet.hidden = false;
  }

  function closeAddBankSheet() {
    if (els.addBankSheet) els.addBankSheet.hidden = true;
  }

  function getYesterdayISO() {
    const [y, m, d] = todayISO().split("-").map(Number);
    const dt = new Date(y, m - 1, d - 1);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
      dt.getDate()
    ).padStart(2, "0")}`;
  }

  function setExpenseDate(iso) {
    const val = String(iso || todayISO()).slice(0, 10);
    if (els.expDate) els.expDate.value = val;
    calViewYM = val.slice(0, 7);
    const today = todayISO();
    const yest = getYesterdayISO();
    const preset = val === today ? "today" : val === yest ? "yesterday" : "custom";
    els.expDateQuick?.querySelectorAll(".filter-pill").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-date-preset") === preset);
    });
    if (els.btnToggleCal) {
      els.btnToggleCal.textContent = preset === "custom" ? formatDate(val) : "Pick date";
    }
    if (els.customCal && !els.customCal.hidden) renderCustomCalendar();
  }

  function renderCustomCalendar() {
    if (!els.calGrid || !els.calMonthLabel) return;
    const [y, m] = calViewYM.split("-").map(Number);
    els.calMonthLabel.textContent = formatMonthLabel(calViewYM, false);
    const firstDow = new Date(y, m - 1, 1).getDay();
    const daysInMonth = new Date(y, m, 0).getDate();
    const selected = els.expDate?.value || todayISO();
    const today = todayISO();

    const cells = [];
    for (let i = 0; i < firstDow; i++) {
      cells.push(`<span class="cal-day cal-day-empty"></span>`);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cls = [
        "cal-day",
        iso === today ? "is-today" : "",
        iso === selected ? "is-selected" : "",
      ]
        .filter(Boolean)
        .join(" ");
      cells.push(`<button type="button" class="${cls}" data-cal-iso="${iso}">${day}</button>`);
    }
    els.calGrid.innerHTML = cells.join("");
  }

  function setExpFormType(type) {
    selectedExpType = type === "income" ? "income" : "expense";
    els.expTypeToggle?.querySelectorAll(".theme-opt").forEach((el) => {
      const active = el.getAttribute("data-exp-type") === selectedExpType;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
    if (els.expFormTitle && !activeExpenseId) {
      els.expFormTitle.textContent = selectedExpType === "income" ? "Add Income" : "Add Expense";
    }
  }

  function setExpFormCat(cat) {
    const exists = getAllCategories().some((c) => c.id === cat);
    selectedExpCat = exists ? cat : "food";
    els.expFormCats?.querySelectorAll(".filter-pill").forEach((el) => {
      const active = el.getAttribute("data-cat") === selectedExpCat;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
  }

  function setExpFormMode(mode) {
    selectedExpMode = mode === "card" || mode === "cash" ? mode : "upi";
    els.expFormModes?.querySelectorAll(".filter-pill").forEach((el) => {
      const active = el.getAttribute("data-mode") === selectedExpMode;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
  }

  function openAddExpenseForm() {
    activeExpenseId = null;
    expenseFormReturnView = "expenses";
    if (els.expenseId) els.expenseId.value = "";
    if (els.expFormTitle) els.expFormTitle.textContent = "Add Expense";
    if (els.expAmount) els.expAmount.value = "";
    if (els.expNote) els.expNote.value = "";
    if (els.expFormError) els.expFormError.hidden = true;
    if (els.btnDeleteExpense) els.btnDeleteExpense.hidden = true;
    if (els.addCatRow) els.addCatRow.hidden = true;
    if (els.customCal) els.customCal.hidden = true;
    setExpFormType("expense");
    renderCategoryPills();
    renderBankPills();
    setExpFormCat(selectedExpCat);
    setExpFormMode(selectedExpMode);
    setExpFormBank(selectedExpBank);
    setExpenseDate(todayISO());
    showView("expense-form");
    els.expAmount?.focus();
  }

  function openEditExpenseForm(id) {
    const item = expenses.find((e) => e.id === id);
    if (!item) return;
    activeExpenseId = item.id;
    if (els.expenseId) els.expenseId.value = item.id;
    if (els.expFormTitle) els.expFormTitle.textContent = "Edit Expense";
    if (els.expAmount) els.expAmount.value = formatIndianInput(String(item.amount));
    if (els.expNote) els.expNote.value = item.note || "";
    if (els.expFormError) els.expFormError.hidden = true;
    if (els.btnDeleteExpense) els.btnDeleteExpense.hidden = false;
    if (els.addCatRow) els.addCatRow.hidden = true;
    if (els.customCal) els.customCal.hidden = true;
    setExpFormType(item.type === "income" ? "income" : "expense");
    renderCategoryPills();
    renderBankPills();
    setExpFormCat(item.category);
    setExpFormMode(item.mode);
    setExpFormBank(item.bank || "");
    setExpenseDate(item.date);
    // Remember where the edit was opened from so save/delete/done can return there
    expenseFormReturnView = currentView === "transactions" ? "transactions" : "expenses";
    showView("expense-form");
  }

  let expToastTimer = 0;

  function showExpSavedToast(msg) {
    if (!els.expSavedToast) return;
    els.expSavedToast.textContent = msg;
    els.expSavedToast.hidden = false;
    if (expToastTimer) clearTimeout(expToastTimer);
    expToastTimer = window.setTimeout(() => {
      if (els.expSavedToast) els.expSavedToast.hidden = true;
    }, 2500);
  }

  function onExpenseFormSubmit(e) {
    e.preventDefault();
    const rawAmt = String(els.expAmount?.value || "").replace(/,/g, "").trim();
    const amount = Number(rawAmt);
    const date = String(els.expDate?.value || todayISO()).slice(0, 10);
    const note = String(els.expNote?.value || "").trim();
    const bank = String(selectedExpBank || "").trim();

    if (!Number.isFinite(amount) || amount <= 0) {
      if (els.expFormError) {
        els.expFormError.textContent = "Enter a valid amount greater than ₹0.";
        els.expFormError.hidden = false;
      }
      return;
    }

    if (!bank) {
      if (els.expFormError) {
        els.expFormError.textContent = "Select a bank.";
        els.expFormError.hidden = false;
      }
      return;
    }

    if (els.expFormError) els.expFormError.hidden = true;

    const isEdit = Boolean(activeExpenseId);
    if (isEdit) {
      const idx = expenses.findIndex((x) => x.id === activeExpenseId);
      if (idx >= 0) {
        expenses[idx] = {
          id: activeExpenseId,
          type: selectedExpType,
          amount: round2(amount),
          category: selectedExpCat,
          mode: selectedExpMode,
          date,
          note,
          bank,
        };
      }
    } else {
      expenses.unshift({
        id: uid(),
        type: selectedExpType,
        amount: round2(amount),
        category: selectedExpCat,
        mode: selectedExpMode,
        date,
        note,
        bank,
      });
    }

    saveExpenses(expenses);
    expenseMonthYM = date.slice(0, 7);

    if (isEdit) {
      showView(expenseFormReturnView);
    } else {
      renderExpensesView();
      renderDashboard();
      if (els.expAmount) els.expAmount.value = "";
      if (els.expNote) els.expNote.value = "";
      showExpSavedToast(`Saved ${formatINR(amount)} · ${getCategoryLabel(selectedExpCat)} — ready for next`);
      els.expAmount?.focus();
    }
  }

  function deleteActiveExpense() {
    if (!activeExpenseId) return;
    if (!window.confirm("Delete this expense?")) return;
    expenses = expenses.filter((e) => e.id !== activeExpenseId);
    activeExpenseId = null;
    saveExpenses(expenses);
    showView(expenseFormReturnView);
  }

  function openAddChooser() {
    if (els.addChooserSheet) els.addChooserSheet.hidden = false;
  }

  function closeAddChooser() {
    if (els.addChooserSheet) els.addChooserSheet.hidden = true;
  }

  els.homeExpenseCard?.addEventListener("click", () => {
    expenseMonthYM = todayISO().slice(0, 7);
    showView("expenses");
  });
  els.btnLoansSchedule?.addEventListener("click", () => {
    showView("schedule");
  });
  function openBudgetSheet() {
    if (els.budgetInput) {
      els.budgetInput.value = monthlyBudget > 0 ? formatIndianInput(String(monthlyBudget)) : "";
    }
    if (els.budgetSheet) els.budgetSheet.hidden = false;
    els.budgetInput?.focus();
  }

  function closeBudgetSheet() {
    if (els.budgetSheet) els.budgetSheet.hidden = true;
  }

  els.btnSetBudget?.addEventListener("click", openBudgetSheet);
  els.btnCloseBudgetSheet?.addEventListener("click", closeBudgetSheet);
  els.budgetSheet?.addEventListener("click", (e) => {
    if (e.target === els.budgetSheet) closeBudgetSheet();
  });
  els.budgetInput?.addEventListener("input", () => {
    const input = els.budgetInput;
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
  });
  els.budgetPresets?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".quick-amt-chip");
    if (!btn || !els.budgetInput) return;
    const val = btn.getAttribute("data-budget-preset");
    if (val) els.budgetInput.value = formatIndianInput(val);
  });
  els.btnClearBudget?.addEventListener("click", () => {
    saveBudget(0);
    closeBudgetSheet();
    renderExpensesView();
    renderHomeExpenseSummary();
  });
  els.btnSaveBudget?.addEventListener("click", () => {
    const num = Number(String(els.budgetInput?.value || "").replace(/,/g, "").trim());
    if (!Number.isFinite(num) || num < 0) return;
    saveBudget(num);
    closeBudgetSheet();
    renderExpensesView();
    renderHomeExpenseSummary();
  });
  els.btnExpPrev?.addEventListener("click", () => {
    expenseMonthYM = shiftMonthYM(expenseMonthYM, -1);
    renderExpensesView();
  });
  els.btnExpNext?.addEventListener("click", () => {
    expenseMonthYM = shiftMonthYM(expenseMonthYM, 1);
    renderExpensesView();
  });
  els.expCatFilters?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    expenseCatFilter = btn.getAttribute("data-cat") || "all";
    els.expCatFilters.querySelectorAll(".filter-pill").forEach((el) => {
      const active = el.getAttribute("data-cat") === expenseCatFilter;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderExpensesView();
  });
  // Spent hero card on Expenses opens the transactions history (mouse, touch, or keyboard).
  // Clicks on inner buttons (e.g. Set budget) are ignored so they keep their own action.
  els.expHeroCard?.addEventListener("click", (e) => {
    const target = /** @type {HTMLElement | null} */ (e.target);
    if (target?.closest?.("button")) return;
    showView("transactions");
  });
  els.expHeroCard?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showView("transactions");
    }
  });

  // Type filter on the Transactions screen: all, expenses only, or income only
  els.txTypeFilters?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    txTypeFilter = btn.getAttribute("data-type") || "all";
    els.txTypeFilters?.querySelectorAll(".filter-pill").forEach((el) => {
      const active = el.getAttribute("data-type") === txTypeFilter;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderTransactionsView();
  });

  let selectedNewCatIcon = "coffee";

  function renderCatIconGrid() {
    if (!els.catIconGrid) return;
    els.catIconGrid.innerHTML = Object.keys(CATEGORY_ICONS)
      .map(
        (key) => `
        <button type="button" class="icon-picker-btn${
          selectedNewCatIcon === key ? " is-active" : ""
        }" data-icon-key="${key}" role="radio" aria-checked="${
          selectedNewCatIcon === key
        }" aria-label="${key}">${renderCatIconSvg(key, "")}</button>
      `
      )
      .join("");
  }

  function openAddCatSheet() {
    selectedNewCatIcon = "coffee";
    renderCatIconGrid();
    if (els.newCatInput) els.newCatInput.value = "";
    if (els.addCatSheet) els.addCatSheet.hidden = false;
    els.newCatInput?.focus();
  }

  function closeAddCatSheet() {
    if (els.addCatSheet) els.addCatSheet.hidden = true;
  }

  els.expAmount?.addEventListener("input", () => {
    const input = els.expAmount;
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
  });

  els.expQuickAmounts?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".quick-amt-chip");
    if (!btn || !els.expAmount) return;
    const raw = btn.getAttribute("data-amt");
    if (raw === "clear") {
      els.expAmount.value = "";
      return;
    }
    const add = Number(raw);
    const cur = Number(String(els.expAmount.value || "").replace(/,/g, "").trim()) || 0;
    if (Number.isFinite(add)) {
      els.expAmount.value = formatIndianInput(String(round2(cur + add)));
    }
  });
  els.expFormCats?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    const cat = btn.getAttribute("data-cat");
    if (cat === "__add__") {
      openAddCatSheet();
      return;
    }
    if (cat) setExpFormCat(cat);
  });
  els.catIconGrid?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".icon-picker-btn");
    if (!btn) return;
    const key = btn.getAttribute("data-icon-key");
    if (key && CATEGORY_ICONS[key]) {
      selectedNewCatIcon = key;
      renderCatIconGrid();
    }
  });
  els.btnSaveCat?.addEventListener("click", () => {
    const label = String(els.newCatInput?.value || "").trim();
    if (!label) return;
    const id = "custom_" + label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    const existing = customCategories.find((c) => c.id === id);
    if (existing) {
      existing.label = label;
      existing.icon = selectedNewCatIcon;
    } else if (!EXPENSE_CATEGORIES[id]) {
      customCategories.push({ id, label, icon: selectedNewCatIcon });
    }
    saveCustomCategories(customCategories);
    selectedExpCat = id;
    closeAddCatSheet();
    renderCategoryPills();
    setExpFormCat(id);
  });
  els.expFormBanks?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    const bank = btn.getAttribute("data-bank") || "";
    if (bank === "__add__") {
      openAddBankSheet();
      return;
    }
    setExpFormBank(bank);
    if (els.expFormError && !els.expFormError.hidden) {
      els.expFormError.hidden = true;
    }
  });
  els.btnCloseBankSheet?.addEventListener("click", closeAddBankSheet);
  els.addBankSheet?.addEventListener("click", (e) => {
    if (e.target === els.addBankSheet) closeAddBankSheet();
  });
  els.myBanksList?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.("[data-remove-bank]");
    if (!btn) return;
    const id = btn.getAttribute("data-remove-bank") || "";
    customBanks = customBanks.filter((b) => b.id !== id);
    if (selectedExpBank === id) {
      selectedExpBank = customBanks[0]?.id || "";
    }
    saveCustomBanks(customBanks);
    renderBankPresetGrid();
    renderBankPills();
    setExpFormBank(selectedExpBank);
  });
  els.bankPresetGrid?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.("[data-preset-bank]");
    if (!btn) return;
    const id = btn.getAttribute("data-preset-bank") || "";
    const preset = DEFAULT_BANKS.find((b) => b.id === id);
    if (!preset) return;
    const idx = customBanks.findIndex((b) => b.id === id);
    if (idx >= 0) {
      customBanks.splice(idx, 1);
      if (selectedExpBank === id) {
        selectedExpBank = customBanks[0]?.id || "";
      }
    } else {
      customBanks.push({ id: preset.id, label: preset.label });
      selectedExpBank = preset.id;
    }
    saveCustomBanks(customBanks);
    renderBankPresetGrid();
    renderBankPills();
    setExpFormBank(selectedExpBank);
  });
  els.btnSaveBank?.addEventListener("click", () => {
    const label = String(els.newBankInput?.value || "").trim();
    if (!label) {
      closeAddBankSheet();
      return;
    }
    const presetMatch = DEFAULT_BANKS.find((b) => b.label.toLowerCase() === label.toLowerCase());
    const id = presetMatch
      ? presetMatch.id
      : "bank_" + label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    const existing = customBanks.find((b) => b.id === id);
    if (existing) {
      existing.label = presetMatch ? presetMatch.label : label;
    } else {
      customBanks.push({ id, label: presetMatch ? presetMatch.label : label });
    }
    saveCustomBanks(customBanks);
    selectedExpBank = id;
    closeAddBankSheet();
    renderBankPills();
    setExpFormBank(id);
  });
  els.btnCloseCatSheet?.addEventListener("click", closeAddCatSheet);
  els.addCatSheet?.addEventListener("click", (e) => {
    if (e.target === els.addCatSheet) closeAddCatSheet();
  });
  els.expDateQuick?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (!btn) return;
    const preset = btn.getAttribute("data-date-preset");
    if (preset === "today") {
      if (els.customCal) els.customCal.hidden = true;
      setExpenseDate(todayISO());
    } else if (preset === "yesterday") {
      if (els.customCal) els.customCal.hidden = true;
      setExpenseDate(getYesterdayISO());
    } else if (preset === "custom" && els.customCal) {
      els.customCal.hidden = !els.customCal.hidden;
      if (!els.customCal.hidden) renderCustomCalendar();
    }
  });
  els.btnCalPrev?.addEventListener("click", () => {
    calViewYM = shiftMonthYM(calViewYM, -1);
    renderCustomCalendar();
  });
  els.btnCalNext?.addEventListener("click", () => {
    calViewYM = shiftMonthYM(calViewYM, 1);
    renderCustomCalendar();
  });
  els.calGrid?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".cal-day");
    if (!btn) return;
    const iso = btn.getAttribute("data-cal-iso");
    if (!iso) return;
    if (els.customCal) els.customCal.hidden = true;
    setExpenseDate(iso);
  });
  els.expFormModes?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".filter-pill");
    if (btn) setExpFormMode(btn.getAttribute("data-mode") || "upi");
  });
  els.expenseForm?.addEventListener("submit", onExpenseFormSubmit);
  els.btnCancelExpense?.addEventListener("click", () => showView(expenseFormReturnView));
  els.btnDeleteExpense?.addEventListener("click", deleteActiveExpense);
  els.btnCloseChooser?.addEventListener("click", closeAddChooser);
  els.addChooserSheet?.addEventListener("click", (e) => {
    if (e.target === els.addChooserSheet) closeAddChooser();
  });
  els.btnChooseExpense?.addEventListener("click", () => {
    closeAddChooser();
    openAddExpenseForm();
  });
  els.btnChooseEmi?.addEventListener("click", () => {
    closeAddChooser();
    openAddForm();
  });

  els.expTypeToggle?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.(".theme-opt");
    if (btn) setExpFormType(btn.getAttribute("data-exp-type") || "expense");
  });
  document.querySelectorAll("[data-emi-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-emi-subtab");
      if (target === "schedule" || target === "loans") showView(target);
    });
  });
  els.dockSchedule?.addEventListener("click", () => {
    showView("schedule");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockHome?.addEventListener("click", () => {
    showView("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockExpenses?.addEventListener("click", () => {
    showView("expenses");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockAdd?.addEventListener("click", () => {
    if (currentView === "expenses" || currentView === "transactions") {
      openAddExpenseForm();
    } else {
      openAddChooser();
    }
  });
  els.dockLoans?.addEventListener("click", () => {
    showView("loans");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  els.dockSettings?.addEventListener("click", () => {
    showView("settings");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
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

  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "s") return;
    if (els.budgetSheet && !els.budgetSheet.hidden) {
      e.preventDefault();
      els.btnSaveBudget?.click();
    } else if (els.addCatSheet && !els.addCatSheet.hidden) {
      e.preventDefault();
      els.btnSaveCat?.click();
    } else if (els.addBankSheet && !els.addBankSheet.hidden) {
      e.preventDefault();
      els.btnSaveBank?.click();
    } else if (els.bankBalanceSheet && !els.bankBalanceSheet.hidden) {
      e.preventDefault();
      els.btnSaveBankBal?.click();
    } else if (currentView === "expense-form") {
      e.preventDefault();
      els.expenseForm?.requestSubmit();
    } else if (currentView === "form") {
      e.preventDefault();
      els.loanForm?.requestSubmit();
    } else if (currentView === "profile") {
      e.preventDefault();
      els.profileForm?.requestSubmit();
    }
  });

  // —— Per-Bank Account Balances (Opening Balance + Income - Expenses) ——

  let activeBalanceBankId = "";

  // Returns the saved opening balance for a bank ID (defaults to 0)
  function getBankOpeningBalance(bankId) {
    const found = customBanks.find((b) => b.id === bankId);
    return found ? Number(found.openingBalance) || 0 : 0;
  }

  // Computes current balance for a bank across all logged transactions
  function getBankBalance(bankId) {
    let bal = getBankOpeningBalance(bankId);
    for (const e of expenses) {
      if ((e.bank || "").trim() !== bankId) continue;
      const amt = Number(e.amount || 0);
      bal += e.type === "income" ? amt : -amt;
    }
    return round2(bal);
  }

  // Returns every bank to show balances for: saved banks plus any bank IDs used in expenses
  function getBalanceBankList() {
    /** @type {Map<string, { id: string, label: string, openingBalance: number }>} */
    const bankMap = new Map();
    for (const b of customBanks) {
      bankMap.set(b.id, { id: b.id, label: b.label, openingBalance: Number(b.openingBalance) || 0 });
    }
    for (const e of expenses) {
      const id = (e.bank || "").trim();
      if (id && !bankMap.has(id)) {
        bankMap.set(id, { id, label: getBankLabel(id), openingBalance: 0 });
      }
    }
    return Array.from(bankMap.values());
  }

  // Renders read-only bank balance chips on the Transactions screen (same numbers as the Expenses hero)
  function renderTxBankBalances() {
    if (!els.txBankChips) return;
    const list = getBalanceBankList();
    if (!list.length) {
      if (els.txBankTotal) els.txBankTotal.textContent = "₹0";
      els.txBankChips.innerHTML = `<span class="tx-bank-empty">No banks yet. Add one from an expense.</span>`;
      return;
    }
    let combined = 0;
    els.txBankChips.innerHTML = list
      .map((b) => {
        const bal = getBankBalance(b.id);
        combined += bal;
        const sign = bal < 0 ? "-" : "";
        return `
          <span class="hero-bank-chip">
            <span class="hero-bank-chip-icon">${renderBankLogoSvg(b.id, "")}</span>
            <span class="hero-bank-chip-name">${escapeHtml(b.label)}</span>
            <strong class="hero-bank-chip-amt${bal < 0 ? " is-neg" : ""}">${sign}${formatINR(Math.abs(bal))}</strong>
          </span>
        `;
      })
      .join("");
    if (els.txBankTotal) {
      const totalSign = combined < 0 ? "-" : "";
      els.txBankTotal.textContent = `${totalSign}${formatINR(Math.abs(round2(combined)))}`;
    }
  }

  // Renders the Bank balances card on the Expenses screen
  function renderBankBalancesCard() {
    if (!els.bankBalanceList) return;
    const list = getBalanceBankList();
    if (!list.length) {
      if (els.expBankTotalBalance) els.expBankTotalBalance.textContent = "₹0";
      els.bankBalanceList.innerHTML = `
        <button type="button" class="hero-bank-chip hero-bank-chip-empty" id="btn-add-bank-from-bal">
          <span>+ Add banks to track balances</span>
        </button>
      `;
      els.bankBalanceList
        .querySelector("#btn-add-bank-from-bal")
        ?.addEventListener("click", () => openAddBankSheet());
      return;
    }

    let combined = 0;
    const html = list
      .map((b) => {
        const bal = getBankBalance(b.id);
        combined += bal;
        const sign = bal < 0 ? "-" : "";
        return `
          <button type="button" class="hero-bank-chip" data-bal-bank="${escapeHtml(b.id)}" title="Tap to set opening balance">
            <span class="hero-bank-chip-icon">${renderBankLogoSvg(b.id, "")}</span>
            <span class="hero-bank-chip-name">${escapeHtml(b.label)}</span>
            <strong class="hero-bank-chip-amt${bal < 0 ? " is-neg" : ""}">${sign}${formatINR(Math.abs(bal))}</strong>
          </button>
        `;
      })
      .join("");

    if (els.expBankTotalBalance) {
      const totalSign = combined < 0 ? "-" : "";
      els.expBankTotalBalance.textContent = `${totalSign}${formatINR(Math.abs(round2(combined)))}`;
    }
    els.bankBalanceList.innerHTML = html;
    els.bankBalanceList.querySelectorAll(".hero-bank-chip[data-bal-bank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-bal-bank");
        if (id) openBankBalanceSheet(id);
      });
    });
  }

  // Opens the opening balance sheet for a specific bank
  function openBankBalanceSheet(bankId) {
    if (!els.bankBalanceSheet) return;
    activeBalanceBankId = bankId;
    const label = getBankLabel(bankId);
    const opening = getBankOpeningBalance(bankId);
    if (els.bankBalTitle) els.bankBalTitle.textContent = `${label} · Opening balance`;
    if (els.bankBalInput) {
      els.bankBalInput.value = opening > 0 ? formatIndianInput(String(opening)) : "";
    }
    els.bankBalanceSheet.hidden = false;
    window.setTimeout(() => els.bankBalInput?.focus(), 60);
  }

  // Closes the opening balance sheet
  function closeBankBalanceSheet() {
    if (els.bankBalanceSheet) els.bankBalanceSheet.hidden = true;
    activeBalanceBankId = "";
  }

  els.bankBalInput?.addEventListener("input", () => {
    const raw = els.bankBalInput.value;
    const formatted = formatIndianInput(raw);
    if (raw !== formatted) els.bankBalInput.value = formatted;
  });

  els.btnCloseBankBal?.addEventListener("click", closeBankBalanceSheet);
  els.bankBalanceSheet?.addEventListener("click", (e) => {
    if (e.target === els.bankBalanceSheet) closeBankBalanceSheet();
  });

  els.btnClearBankBal?.addEventListener("click", () => {
    if (!activeBalanceBankId) return;
    const found = customBanks.find((b) => b.id === activeBalanceBankId);
    if (found) {
      found.openingBalance = 0;
      saveCustomBanks(customBanks);
    }
    closeBankBalanceSheet();
    renderBankBalancesCard();
  });

  els.btnSaveBankBal?.addEventListener("click", () => {
    if (!activeBalanceBankId) return;
    const num = Number(String(els.bankBalInput?.value || "").replace(/,/g, "").trim()) || 0;
    const val = Math.max(0, round2(num));
    const found = customBanks.find((b) => b.id === activeBalanceBankId);
    if (found) {
      found.openingBalance = val;
    } else {
      customBanks.push({
        id: activeBalanceBankId,
        label: getBankLabel(activeBalanceBankId),
        openingBalance: val,
      });
    }
    saveCustomBanks(customBanks);
    closeBankBalanceSheet();
    renderBankBalancesCard();
  });

  // —— Profile Module (Static / LocalStorage, defaults to Guest) ——

  const DEFAULT_PROFILE = {
    name: "Guest",
    email: "",
    phone: "",
    dob: "",
    city: "",
    occupation: "",
    monthlyIncome: "",
    avatar: "",
  };

  let userProfile = { ...DEFAULT_PROFILE };
  let profileReturnView = "expenses";
  let profileToastTimer = 0;

  // Loads saved profile from localStorage or falls back to Guest defaults
  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_PROFILE,
        ...(parsed && typeof parsed === "object" ? parsed : {}),
        name: String(parsed?.name || "Guest").trim() || "Guest",
      };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  // Persists profile details to localStorage
  function saveProfile(profile) {
    userProfile = { ...DEFAULT_PROFILE, ...profile };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
    } catch {
      /* ignore storage errors */
    }
  }

  // Computes up to 2 uppercase initials from the user's name
  function getProfileInitials(name) {
    const clean = String(name || "Guest").trim();
    if (!clean) return "G";
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 1).toUpperCase();
  }

  // Returns true when profile is still the default Guest state
  function isGuestProfile(p) {
    return (
      String(p.name || "Guest").trim().toLowerCase() === "guest" &&
      !p.email &&
      !p.phone &&
      !p.city &&
      !p.occupation &&
      !p.avatar
    );
  }

  // Syncs all top-right header profile avatar buttons with current name/photo
  function renderProfileAvatars() {
    const initials = getProfileInitials(userProfile.name);
    const hasImg = Boolean(userProfile.avatar);
    document.querySelectorAll(".profile-avatar-btn").forEach((btn) => {
      const initEl = btn.querySelector(".profile-avatar-initial");
      const imgEl = btn.querySelector(".profile-avatar-img");
      if (initEl) {
        initEl.textContent = initials;
        initEl.hidden = hasImg;
      }
      if (imgEl) {
        if (hasImg) {
          imgEl.setAttribute("src", userProfile.avatar);
          imgEl.hidden = false;
        } else {
          imgEl.removeAttribute("src");
          imgEl.hidden = true;
        }
      }
      btn.setAttribute("title", `${userProfile.name} · Profile`);
    });
  }

  // Renders the Profile screen hero card and populates form inputs
  function renderProfileView() {
    const p = userProfile;
    const initials = getProfileInitials(p.name);
    const hasImg = Boolean(p.avatar);
    const guest = isGuestProfile(p);

    if (els.profAvatarInitial) {
      els.profAvatarInitial.textContent = initials;
      els.profAvatarInitial.hidden = hasImg;
    }
    if (els.profAvatarImg) {
      if (hasImg) {
        els.profAvatarImg.setAttribute("src", p.avatar);
        els.profAvatarImg.hidden = false;
      } else {
        els.profAvatarImg.removeAttribute("src");
        els.profAvatarImg.hidden = true;
      }
    }
    if (els.profPhotoActions) els.profPhotoActions.hidden = !hasImg;
    if (els.profDisplayName) els.profDisplayName.textContent = p.name || "Guest";
    if (els.profBadge) els.profBadge.textContent = guest ? "Guest Account" : "Personal Profile";
    if (els.profDisplaySub) {
      const parts = [p.occupation, p.city, p.email].filter(Boolean);
      els.profDisplaySub.textContent = parts.length ? parts.join(" · ") : "Tap below to add your details";
    }

    if (els.profName) els.profName.value = p.name || "Guest";
    if (els.profEmail) els.profEmail.value = p.email || "";
    if (els.profPhone) els.profPhone.value = p.phone || "";
    if (els.profDob) els.profDob.value = p.dob || "";
    syncProfDobDisplay();
    if (els.profCity) els.profCity.value = p.city || "";
    if (els.profOccupation) els.profOccupation.value = p.occupation || "";
    if (els.profIncome) els.profIncome.value = p.monthlyIncome ? formatIndianInput(String(p.monthlyIncome)) : "";
  }

  // Displays a brief confirmation toast on the Profile screen
  function showProfileToast(msg) {
    if (!els.profileSavedToast) return;
    els.profileSavedToast.textContent = msg;
    els.profileSavedToast.hidden = false;
    if (profileToastTimer) clearTimeout(profileToastTimer);
    profileToastTimer = window.setTimeout(() => {
      if (els.profileSavedToast) els.profileSavedToast.hidden = true;
    }, 2400);
  }

  // Opens Profile screen and remembers the view to return to
  function openProfileView() {
    if (currentView !== "profile") {
      profileReturnView = currentView || "expenses";
    }
    showView("profile");
  }

  document.querySelectorAll(".profile-avatar-btn").forEach((btn) => {
    btn.addEventListener("click", openProfileView);
  });

  els.btnCloseProfile?.addEventListener("click", () => {
    showView(profileReturnView || "expenses");
  });

  els.btnChangeAvatar?.addEventListener("click", () => {
    els.profileAvatarInput?.click();
  });

  els.profileAvatarInput?.addEventListener("change", (e) => {
    const file = /** @type {HTMLInputElement} */ (e.target).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        saveProfile({ ...userProfile, avatar: dataUrl });
        renderProfileAvatars();
        renderProfileView();
        showProfileToast("Profile photo updated");
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
    /** @type {HTMLInputElement} */ (e.target).value = "";
  });

  els.btnRemoveAvatar?.addEventListener("click", () => {
    saveProfile({ ...userProfile, avatar: "" });
    renderProfileAvatars();
    renderProfileView();
    showProfileToast("Profile photo removed");
  });

  els.profileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = String(els.profName?.value || "").trim() || "Guest";
    saveProfile({
      ...userProfile,
      name,
      email: String(els.profEmail?.value || "").trim(),
      phone: String(els.profPhone?.value || "").trim(),
      dob: String(els.profDob?.value || "").trim(),
      city: String(els.profCity?.value || "").trim(),
      occupation: String(els.profOccupation?.value || "").trim(),
      monthlyIncome: els.profIncome?.value ? formatIndianInput(String(els.profIncome.value)) : "",
    });
    renderProfileAvatars();
    renderProfileView();
    showProfileToast("Profile saved");
  });

  els.btnResetProfile?.addEventListener("click", () => {
    if (!window.confirm("Reset profile back to Guest?")) return;
    saveProfile({ ...DEFAULT_PROFILE });
    renderProfileAvatars();
    renderProfileView();
    showProfileToast("Reset to Guest");
  });

  // Indian comma formatting for Profile Monthly Income input
  els.profIncome?.addEventListener("input", () => {
    const raw = els.profIncome.value;
    const formatted = formatIndianInput(raw);
    if (raw !== formatted) els.profIncome.value = formatted;
  });

  // —— Shared Custom Date Picker Sheet (Loan First Due Date & Profile DOB) ——

  /** @type {{ inputEl: HTMLInputElement | null, onSelect: (iso: string) => void, allowClear: boolean } | null} */
  let activeDatePicker = null;
  let dpViewYear = Number(todayISO().slice(0, 4));
  let dpViewMonth = Number(todayISO().slice(5, 7));

  // Formats an ISO date (YYYY-MM-DD) for display on custom date trigger buttons
  function formatDateTriggerLabel(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Pick date";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  // Syncs the Loan form First due date button label with the hidden input
  function syncStartDateDisplay() {
    if (!els.startDateDisplay) return;
    const val = els.startDate?.value || "";
    els.startDateDisplay.textContent = formatDateTriggerLabel(val);
    els.btnPickStartDate?.classList.toggle("is-empty", !val);
  }

  // Syncs the Profile DOB button label with the hidden input
  function syncProfDobDisplay() {
    if (!els.profDobDisplay) return;
    const val = els.profDob?.value || "";
    els.profDobDisplay.textContent = formatDateTriggerLabel(val);
    els.btnPickProfDob?.classList.toggle("is-empty", !val);
  }

  // Populates the year dropdown once (1930 to current year + 25)
  function ensureDatePickerYears() {
    if (!els.dpYearSelect || els.dpYearSelect.options.length > 0) return;
    const maxYear = new Date().getFullYear() + 25;
    const frag = document.createDocumentFragment();
    for (let y = maxYear; y >= 1930; y--) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      frag.appendChild(opt);
    }
    els.dpYearSelect.appendChild(frag);
  }

  // Renders the custom date picker calendar grid for dpViewYear / dpViewMonth
  function renderDatePicker() {
    if (!els.dpGrid) return;
    ensureDatePickerYears();
    if (els.dpMonthSelect) els.dpMonthSelect.value = String(dpViewMonth);
    if (els.dpYearSelect) els.dpYearSelect.value = String(dpViewYear);

    const firstDow = new Date(dpViewYear, dpViewMonth - 1, 1).getDay();
    const daysInMonth = new Date(dpViewYear, dpViewMonth, 0).getDate();
    const selected = activeDatePicker?.inputEl?.value || "";
    const today = todayISO();

    const cells = [];
    for (let i = 0; i < firstDow; i++) {
      cells.push(`<span class="cal-day cal-day-empty"></span>`);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${dpViewYear}-${String(dpViewMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cls = [
        "cal-day",
        iso === today ? "is-today" : "",
        iso === selected ? "is-selected" : "",
      ]
        .filter(Boolean)
        .join(" ");
      cells.push(`<button type="button" class="${cls}" data-dp-iso="${iso}">${day}</button>`);
    }
    els.dpGrid.innerHTML = cells.join("");
  }

  // Opens the custom date picker sheet bound to a target hidden input
  function openDatePicker({ title, inputEl, allowClear, onSelect }) {
    if (!els.datePickerSheet) return;
    activeDatePicker = { inputEl, allowClear: Boolean(allowClear), onSelect };
    const seed = inputEl?.value && /^\d{4}-\d{2}-\d{2}$/.test(inputEl.value) ? inputEl.value : todayISO();
    dpViewYear = Number(seed.slice(0, 4));
    dpViewMonth = Number(seed.slice(5, 7));
    if (els.dpTitle) els.dpTitle.textContent = title || "Select date";
    if (els.btnDpClear) els.btnDpClear.hidden = !allowClear;
    renderDatePicker();
    els.datePickerSheet.hidden = false;
  }

  // Closes the custom date picker sheet
  function closeDatePicker() {
    if (els.datePickerSheet) els.datePickerSheet.hidden = true;
    activeDatePicker = null;
  }

  els.btnPickStartDate?.addEventListener("click", () => {
    openDatePicker({
      title: "First due date",
      inputEl: /** @type {HTMLInputElement | null} */ (els.startDate),
      allowClear: false,
      onSelect: (iso) => {
        if (els.startDate) els.startDate.value = iso;
        syncStartDateDisplay();
        updateEmiPreview();
      },
    });
  });

  els.btnPickProfDob?.addEventListener("click", () => {
    openDatePicker({
      title: "Date of Birth",
      inputEl: /** @type {HTMLInputElement | null} */ (els.profDob),
      allowClear: true,
      onSelect: (iso) => {
        if (els.profDob) els.profDob.value = iso;
        syncProfDobDisplay();
      },
    });
  });

  els.btnCloseDp?.addEventListener("click", closeDatePicker);
  els.datePickerSheet?.addEventListener("click", (e) => {
    if (e.target === els.datePickerSheet) closeDatePicker();
  });

  els.btnDpPrev?.addEventListener("click", () => {
    dpViewMonth -= 1;
    if (dpViewMonth < 1) {
      dpViewMonth = 12;
      dpViewYear -= 1;
    }
    renderDatePicker();
  });

  els.btnDpNext?.addEventListener("click", () => {
    dpViewMonth += 1;
    if (dpViewMonth > 12) {
      dpViewMonth = 1;
      dpViewYear += 1;
    }
    renderDatePicker();
  });

  els.dpMonthSelect?.addEventListener("change", () => {
    dpViewMonth = Number(els.dpMonthSelect.value) || 1;
    renderDatePicker();
  });

  els.dpYearSelect?.addEventListener("change", () => {
    dpViewYear = Number(els.dpYearSelect.value) || new Date().getFullYear();
    renderDatePicker();
  });

  els.dpGrid?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (e.target)?.closest?.("[data-dp-iso]");
    const iso = btn?.getAttribute("data-dp-iso");
    if (!iso || !activeDatePicker) return;
    activeDatePicker.onSelect(iso);
    closeDatePicker();
  });

  els.btnDpToday?.addEventListener("click", () => {
    if (!activeDatePicker) return;
    activeDatePicker.onSelect(todayISO());
    closeDatePicker();
  });

  els.btnDpClear?.addEventListener("click", () => {
    if (!activeDatePicker) return;
    activeDatePicker.onSelect("");
    closeDatePicker();
  });

  window.addEventListener("storage", (e) => {
    if (
      e.key === STORAGE_KEY ||
      e.key === EXPENSES_KEY ||
      e.key === BUDGET_KEY ||
      e.key === CUSTOM_CATS_KEY ||
      e.key === CUSTOM_BANKS_KEY ||
      e.key === PROFILE_KEY
    ) {
      loans = loadLoans();
      expenses = loadExpenses();
      monthlyBudget = loadBudget();
      customCategories = loadCustomCategories();
      customBanks = loadCustomBanks();
      userProfile = loadProfile();
      renderProfileAvatars();
      if (currentView === "profile") renderProfileView();
      renderCategoryPills();
      renderBankPills();
      renderExpensesView();
      if (currentView === "transactions") renderTransactionsView();
      renderDashboard();
    }
  });

  // —— Boot ——

  try {
    applyTheme(localStorage.getItem(THEME_KEY) || "light", false);
    applyAccent(localStorage.getItem(ACCENT_KEY) || "lime", false);
  } catch {
    applyTheme("light", false);
    applyAccent("lime", false);
  }
  loans = loadLoans();
  expenses = loadExpenses();
  monthlyBudget = loadBudget();
  customCategories = loadCustomCategories();
  customBanks = loadCustomBanks();
  userProfile = loadProfile();
  renderProfileAvatars();
  renderCategoryPills();
  renderBankPills();
  showView("expenses");
  checkSyncHash();
})();
