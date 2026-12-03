import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AdminUser,
  Customer,
  CustomerEnquiry,
  CateringProject,
  Quotation,
  Invoice,
  CustomerPayment,
  Recipe,
  InventoryItem,
  Supplier,
  PurchaseOrder,
  StaffMember,
  BusinessExpense,
  ChartOfAccount,
  JournalEntry,
  StockMovement,
  AuditLogItem,
  WebsiteContent,
  MediaAsset,
} from './types';
import {
  INITIAL_USER,
  INITIAL_CUSTOMERS,
  INITIAL_ENQUIRIES,
  INITIAL_PROJECTS,
  INITIAL_QUOTATIONS,
  INITIAL_INVOICES,
  INITIAL_PAYMENTS,
  INITIAL_RECIPES,
  INITIAL_INVENTORY,
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_STAFF,
  INITIAL_EXPENSES,
  INITIAL_ACCOUNTS,
  INITIAL_JOURNAL_ENTRIES,
  INITIAL_STOCK_MOVEMENTS,
  INITIAL_AUDIT_LOG,
  INITIAL_WEBSITE_CONTENT,
  INITIAL_MEDIA,
} from './mockData';

interface FinancialMetrics {
  totalRevenue: number;
  totalCashReceived: number;
  totalExpenses: number;
  directProjectCosts: number;
  grossProfit: number;
  operatingProfit: number;
  outstandingReceivables: number;
  outstandingPayables: number;
  availableCash: number;
  bankBalances: number;
  mobileMoneyBalances: number;
  inventoryValuation: number;
  confirmedProjectsValue: number;
  expectedRevenueUpcoming: number;
  profitMarginPct: number;
  healthStatus: 'green' | 'orange' | 'red';
  healthMessage: string;
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AdminContextType {
  currentUser: AdminUser;
  setCurrentUser: React.Dispatch<React.SetStateAction<AdminUser>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Toast
  toast: ToastNotification | null;
  notify: (message: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: () => void;

  // Entities
  customers: Customer[];
  enquiries: CustomerEnquiry[];
  projects: CateringProject[];
  quotations: Quotation[];
  invoices: Invoice[];
  payments: CustomerPayment[];
  recipes: Recipe[];
  inventory: InventoryItem[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  staff: StaffMember[];
  expenses: BusinessExpense[];
  accounts: ChartOfAccount[];
  journalEntries: JournalEntry[];
  stockMovements: StockMovement[];
  auditLogs: AuditLogItem[];
  websiteContent: WebsiteContent;
  mediaAssets: MediaAsset[];

  // Metrics
  metrics: FinancialMetrics;

  // Actions
  addCustomer: (cust: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'outstandingBalance' | 'eventsCount'>) => Customer;
  addProject: (prj: Omit<CateringProject, 'id' | 'reference' | 'createdAt'>) => CateringProject;
  updateProject: (id: string, updates: Partial<CateringProject>) => void;
  addQuotation: (quote: Omit<Quotation, 'id' | 'reference' | 'createdAt'>) => Quotation;
  convertQuoteToProject: (quoteId: string) => CateringProject | null;
  addInvoice: (inv: Omit<Invoice, 'id' | 'reference' | 'createdAt' | 'paidAmount' | 'balanceDue'>) => Invoice;
  recordCustomerPayment: (payment: Omit<CustomerPayment, 'id' | 'reference'>) => void;
  addExpense: (exp: Omit<BusinessExpense, 'id' | 'reference'>) => void;
  addPurchaseOrder: (po: Omit<PurchaseOrder, 'id' | 'reference' | 'createdAt' | 'paidAmount'>) => PurchaseOrder;
  receivePurchaseOrder: (poId: string) => void;
  adjustStock: (itemId: string, qtyDelta: number, reason: string) => void;
  updateRecipe: (id: string, updates: Partial<Recipe>) => void;
  addSupplier: (sup: Omit<Supplier, 'id' | 'totalPurchased' | 'outstandingPayable'>) => Supplier;
  addStaffMember: (member: Omit<StaffMember, 'id' | 'eventsWorkedCount'>) => StaffMember;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'entryNumber' | 'totalDebit' | 'totalCredit' | 'isBalanced'>) => JournalEntry;
  addEnquiry: (enq: Omit<CustomerEnquiry, 'id' | 'reference' | 'createdAt'>) => CustomerEnquiry;
  updateEnquiryStatus: (id: string, status: CustomerEnquiry['status']) => void;
  updateWebsiteContent: (updates: Partial<WebsiteContent>) => void;
  publishWebsiteContent: () => void;
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'uploadedAt'>) => MediaAsset;
  deleteMediaAsset: (id: string) => void;
  executeE2E100GuestsSimulation: () => void;
  resetAllData: () => void;
}

const STORAGE_PREFIX = 'rf_admin_v2_';

function loadOr<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AdminUser>(() => loadOr('user', INITIAL_USER));
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [customers, setCustomers] = useState<Customer[]>(() => loadOr('customers', INITIAL_CUSTOMERS));
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => loadOr('enquiries', INITIAL_ENQUIRIES));
  const [projects, setProjects] = useState<CateringProject[]>(() => loadOr('projects', INITIAL_PROJECTS));
  const [quotations, setQuotations] = useState<Quotation[]>(() => loadOr('quotations', INITIAL_QUOTATIONS));
  const [invoices, setInvoices] = useState<Invoice[]>(() => loadOr('invoices', INITIAL_INVOICES));
  const [payments, setPayments] = useState<CustomerPayment[]>(() => loadOr('payments', INITIAL_PAYMENTS));
  const [recipes, setRecipes] = useState<Recipe[]>(() => loadOr('recipes', INITIAL_RECIPES));
  const [inventory, setInventory] = useState<InventoryItem[]>(() => loadOr('inventory', INITIAL_INVENTORY));
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => loadOr('suppliers', INITIAL_SUPPLIERS));
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(() => loadOr('pos', INITIAL_PURCHASE_ORDERS));
  const [staff, setStaff] = useState<StaffMember[]>(() => loadOr('staff', INITIAL_STAFF));
  const [expenses, setExpenses] = useState<BusinessExpense[]>(() => loadOr('expenses', INITIAL_EXPENSES));
  const [accounts, setAccounts] = useState<ChartOfAccount[]>(() => loadOr('accounts', INITIAL_ACCOUNTS));
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => loadOr('journals', INITIAL_JOURNAL_ENTRIES));
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(() => loadOr('stock_movs', INITIAL_STOCK_MOVEMENTS));
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(() => loadOr('audit', INITIAL_AUDIT_LOG));
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(() => loadOr('cms', INITIAL_WEBSITE_CONTENT));
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(() => loadOr('media', INITIAL_MEDIA));
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const notify = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}`;
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4500);
  };

  const dismissToast = () => setToast(null);

  // Sync state to localStorage
  useEffect(() => save('user', currentUser), [currentUser]);
  useEffect(() => save('customers', customers), [customers]);
  useEffect(() => save('enquiries', enquiries), [enquiries]);
  useEffect(() => save('projects', projects), [projects]);
  useEffect(() => save('quotations', quotations), [quotations]);
  useEffect(() => save('invoices', invoices), [invoices]);
  useEffect(() => save('payments', payments), [payments]);
  useEffect(() => save('recipes', recipes), [recipes]);
  useEffect(() => save('inventory', inventory), [inventory]);
  useEffect(() => save('suppliers', suppliers), [suppliers]);
  useEffect(() => save('pos', purchaseOrders), [purchaseOrders]);
  useEffect(() => save('staff', staff), [staff]);
  useEffect(() => save('expenses', expenses), [expenses]);
  useEffect(() => save('accounts', accounts), [accounts]);
  useEffect(() => save('journals', journalEntries), [journalEntries]);
  useEffect(() => save('stock_movs', stockMovements), [stockMovements]);
  useEffect(() => save('audit', auditLogs), [auditLogs]);
  useEffect(() => save('cms', websiteContent), [websiteContent]);
  useEffect(() => save('media', mediaAssets), [mediaAssets]);

  // Log an audit entry
  const logAudit = (action: string, entityType: string, entityReference: string, details: string) => {
    const item: AuditLogItem = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      userName: `${currentUser.name} (${currentUser.role})`,
      action,
      entityType,
      entityReference,
      details,
    };
    setAuditLogs((prev) => [item, ...prev]);
  };

  // Automated Financial Metrics Calculation (XAF / FCFA)
  const totalRevenue = invoices.reduce((acc, inv) => acc + (inv.status !== 'cancelled' ? inv.totalAmount : 0), 0);
  const totalCashReceived = payments.reduce((acc, p) => acc + p.amount, 0);
  const totalExpenses = expenses.reduce((acc, exp) => acc + (exp.status === 'approved' ? exp.amount : 0), 0);
  const directProjectCosts = expenses.filter((e) => e.isDirectProjectCost && e.status === 'approved').reduce((acc, e) => acc + e.amount, 0);

  const grossProfit = totalRevenue - directProjectCosts;
  const operatingProfit = totalRevenue - totalExpenses;
  const outstandingReceivables = invoices
    .filter((inv) => inv.status !== 'paid' && inv.status !== 'cancelled')
    .reduce((acc, inv) => acc + inv.balanceDue, 0);

  const outstandingPayables = suppliers.reduce((acc, s) => acc + s.outstandingPayable, 0);

  // Cash and bank accounts
  const bankBICEC = accounts.find((a) => a.code === '521000')?.currentBalance || 0;
  const bankAfriland = accounts.find((a) => a.code === '522000')?.currentBalance || 0;
  const caisseCash = accounts.find((a) => a.code === '571000')?.currentBalance || 0;
  const momoBal = accounts.find((a) => a.code === '572100')?.currentBalance || 0;
  const orangeBal = accounts.find((a) => a.code === '572200')?.currentBalance || 0;

  const bankBalances = bankBICEC + bankAfriland;
  const mobileMoneyBalances = momoBal + orangeBal;
  const availableCash = bankBalances + caisseCash + mobileMoneyBalances;

  const inventoryValuation = inventory.reduce((acc, item) => acc + item.currentStock * item.averagePurchasePrice, 0);
  const confirmedProjects = projects.filter((p) => p.status === 'confirmed' || p.status === 'in_preparation' || p.status === 'in_progress');
  const confirmedProjectsValue = confirmedProjects.reduce((acc, p) => acc + p.contractAmount, 0);
  const expectedRevenueUpcoming = confirmedProjects.reduce((acc, p) => acc + (p.contractAmount - p.paymentsReceived), 0);

  const profitMarginPct = totalRevenue > 0 ? Math.round((operatingProfit / totalRevenue) * 100) : 0;

  // Financial Health Indicator
  let healthStatus: 'green' | 'orange' | 'red' = 'green';
  let healthMessage = 'Performance financière saine : trésorerie positive et marges conformes aux objectifs.';

  if (availableCash < 1500000 || outstandingReceivables > 4000000 || profitMarginPct < 25) {
    healthStatus = 'orange';
    healthMessage = 'Attention requise : créances clients en hausse ou trésorerie sous tension.';
  }
  if (availableCash < 500000 || operatingProfit < 0 || outstandingPayables > availableCash) {
    healthStatus = 'red';
    healthMessage = 'Alerte critique : trésorerie insuffisante pour couvrir les dettes fournisseurs à court terme.';
  }

  const metrics: FinancialMetrics = {
    totalRevenue,
    totalCashReceived,
    totalExpenses,
    directProjectCosts,
    grossProfit,
    operatingProfit,
    outstandingReceivables,
    outstandingPayables,
    availableCash,
    bankBalances,
    mobileMoneyBalances,
    inventoryValuation,
    confirmedProjectsValue,
    expectedRevenueUpcoming,
    profitMarginPct,
    healthStatus,
    healthMessage,
  };

  // Add Customer
  const addCustomer = (custData: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'outstandingBalance' | 'eventsCount'>): Customer => {
    const newCust: Customer = {
      ...custData,
      id: `cust-${Date.now()}`,
      totalSpent: 0,
      outstandingBalance: 0,
      eventsCount: 0,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setCustomers((prev) => [newCust, ...prev]);
    logAudit('CREATE_CUSTOMER', 'Customer', newCust.name, `Enregistrement du client ${newCust.name} (${newCust.city})`);
    notify(`Client ${newCust.name} enregistré avec succès`, 'success');
    return newCust;
  };

  // Add Project
  const addProject = (prjData: Omit<CateringProject, 'id' | 'reference' | 'createdAt'>): CateringProject => {
    const ref = `RF-PRJ-2026-${String(projects.length + 1).padStart(3, '0')}`;
    const newPrj: CateringProject = {
      ...prjData,
      id: `prj-${Date.now()}`,
      reference: ref,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setProjects((prev) => [newPrj, ...prev]);

    // Update customer event count
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === newPrj.customerId
          ? { ...c, eventsCount: c.eventsCount + 1, totalSpent: c.totalSpent + newPrj.contractAmount }
          : c
      )
    );

    logAudit('CREATE_PROJECT', 'CateringProject', newPrj.reference, `Création projet ${newPrj.name} (${newPrj.contractAmount.toLocaleString()} FCFA)`);
    notify(`Projet ${newPrj.reference} créé (${newPrj.contractAmount.toLocaleString()} FCFA)`, 'success');
    return newPrj;
  };

  // Update Project
  const updateProject = (id: string, updates: Partial<CateringProject>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    logAudit('UPDATE_PROJECT', 'CateringProject', id, `Mise à jour du projet`);
  };

  // Add Quotation
  const addQuotation = (qData: Omit<Quotation, 'id' | 'reference' | 'createdAt'>): Quotation => {
    const ref = `RF-DEV-2026-${String(quotations.length + 43).padStart(3, '0')}`;
    const newQuote: Quotation = {
      ...qData,
      id: `dev-${Date.now()}`,
      reference: ref,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setQuotations((prev) => [newQuote, ...prev]);
    logAudit('CREATE_QUOTATION', 'Quotation', newQuote.reference, `Devis créé pour ${newQuote.customerName} (${newQuote.totalAmount.toLocaleString()} FCFA)`);
    notify(`Devis ${newQuote.reference} généré pour ${newQuote.customerName}`, 'success');
    return newQuote;
  };

  // Convert Quote To Project (Strategic Automation 1)
  const convertQuoteToProject = (quoteId: string, quoteObj?: Quotation): CateringProject | null => {
    const quote = quoteObj || quotations.find((q) => q.id === quoteId);
    if (!quote) return null;

    // 1. Mark quote as converted
    setQuotations((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status: 'converted' } : q))
    );

    // 2. Create project
    const estimatedCosts = {
      foodIngredients: Math.round(quote.totalAmount * 0.28),
      beverages: Math.round(quote.totalAmount * 0.08),
      labour: Math.round(quote.totalAmount * 0.1),
      transportation: Math.round(quote.totalAmount * 0.03),
      equipmentRental: Math.round(quote.totalAmount * 0.05),
      decoration: Math.round(quote.totalAmount * 0.04),
      miscellaneous: Math.round(quote.totalAmount * 0.02),
      allocatedOverheads: Math.round(quote.totalAmount * 0.02),
    };

    const newPrj = addProject({
      name: `${quote.eventType} — ${quote.customerName}`,
      customerId: quote.customerId,
      customerName: quote.customerName,
      category: 'other',
      eventDate: quote.eventDate,
      eventLocation: quote.eventLocation,
      guestCount: quote.guestCount,
      projectManager: currentUser.name,
      status: 'confirmed',
      contractAmount: quote.totalAmount,
      approvedBudget: Math.round(quote.totalAmount * 0.62),
      customerDeposit: 0,
      paymentsReceived: 0,
      estimatedCosts,
      actualCosts: {
        foodIngredients: 0,
        beverages: 0,
        labour: 0,
        transportation: 0,
        equipmentRental: 0,
        decoration: 0,
        miscellaneous: 0,
        allocatedOverheads: 0,
      },
      selectedMenu: quote.items.map((i) => i.description).join('; '),
      servingsCount: quote.guestCount,
      assignedStaffIds: ['stf-001'],
    });

    // 3. Automatically create proforma / deposit invoice (Strategic Automation 5)
    addInvoice({
      projectId: newPrj.id,
      quotationId: quote.id,
      customerId: quote.customerId,
      customerName: quote.customerName,
      type: 'deposit',
      issueDate: new Date().toISOString().substring(0, 10),
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().substring(0, 10),
      items: [
        {
          id: `inv-it-1`,
          description: `Acompte 60% — ${newPrj.name} (${newPrj.reference})`,
          unitPrice: Math.round(newPrj.contractAmount * 0.6),
          quantity: 1,
          total: Math.round(newPrj.contractAmount * 0.6),
        },
      ],
      subtotal: Math.round(newPrj.contractAmount * 0.6),
      taxAmount: 0,
      totalAmount: Math.round(newPrj.contractAmount * 0.6),
      status: 'issued',
    });

    logAudit('CONVERT_QUOTATION', 'Quotation', quote.reference, `Conversion devis ${quote.reference} en projet ${newPrj.reference}`);
    notify(`Devis ${quote.reference} converti en projet ${newPrj.reference} avec facture d'acompte générée !`, 'success');
    return newPrj;
  };

  // Add Invoice
  const addInvoice = (invData: Omit<Invoice, 'id' | 'reference' | 'createdAt' | 'paidAmount' | 'balanceDue'>): Invoice => {
    const ref = `RF-FAC-2026-${String(invoices.length + 84).padStart(3, '0')}`;
    const newInv: Invoice = {
      ...invData,
      id: `fac-${Date.now()}`,
      reference: ref,
      paidAmount: 0,
      balanceDue: invData.totalAmount,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setInvoices((prev) => [newInv, ...prev]);

    // Update customer outstanding balance
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === newInv.customerId
          ? { ...c, outstandingBalance: c.outstandingBalance + newInv.balanceDue }
          : c
      )
    );

    // Double-entry accounting: Debit 411000 Clients / Credit 701000 Ventes Traiteur
    addJournalEntry({
      journalType: 'sales',
      referenceDoc: newInv.reference,
      date: newInv.issueDate,
      description: `Facture émise ${newInv.reference} (${newInv.customerName})`,
      lines: [
        { accountCode: '411000', accountName: 'Clients (Créances)', debit: newInv.totalAmount, credit: 0 },
        { accountCode: '701000', accountName: 'Ventes de prestations traiteur', debit: 0, credit: newInv.totalAmount },
      ],
      postedBy: currentUser.name,
      projectId: newInv.projectId,
    });

    logAudit('CREATE_INVOICE', 'Invoice', newInv.reference, `Facture émise pour ${newInv.customerName} (${newInv.totalAmount.toLocaleString()} FCFA)`);
    notify(`Facture ${newInv.reference} émise (${newInv.totalAmount.toLocaleString()} FCFA)`, 'success');
    return newInv;
  };

  // Record Customer Payment (Strategic Automation 5)
  const recordCustomerPayment = (pData: Omit<CustomerPayment, 'id' | 'reference'>) => {
    const ref = `RF-PAY-2026-${String(payments.length + 113).padStart(3, '0')}`;
    const newPayment: CustomerPayment = {
      ...pData,
      id: `pay-${Date.now()}`,
      reference: ref,
    };
    setPayments((prev) => [newPayment, ...prev]);

    // 1. Update Invoice status & balance
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== newPayment.invoiceId) return inv;
        const newPaid = inv.paidAmount + newPayment.amount;
        const newBalance = Math.max(0, inv.totalAmount - newPaid);
        const newStatus = newBalance === 0 ? 'paid' : 'partially_paid';
        return {
          ...inv,
          paidAmount: newPaid,
          balanceDue: newBalance,
          status: newStatus,
        };
      })
    );

    // 2. Update Customer outstanding balance
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === newPayment.customerId
          ? { ...c, outstandingBalance: Math.max(0, c.outstandingBalance - newPayment.amount) }
          : c
      )
    );

    // 3. Update Project paymentsReceived
    if (newPayment.projectId) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === newPayment.projectId
            ? { ...p, paymentsReceived: p.paymentsReceived + newPayment.amount }
            : p
        )
      );
    }

    // 4. Double-Entry Accounting Entry:
    // Debit 521000/571000/572100 Cash/Bank/MoMo / Credit 411000 Clients
    let debitAccount = '521000';
    let debitName = 'Banque BICEC Compte Principal';
    if (newPayment.paymentMethod === 'cash') {
      debitAccount = '571000';
      debitName = 'Caisse centrale espèces';
    } else if (newPayment.paymentMethod === 'mtn_momo') {
      debitAccount = '572100';
      debitName = 'Compte MTN Mobile Money Marchand';
    } else if (newPayment.paymentMethod === 'orange_money') {
      debitAccount = '572200';
      debitName = 'Compte Orange Money Marchand';
    }

    // Update account balances
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.code === debitAccount) return { ...acc, currentBalance: acc.currentBalance + newPayment.amount };
        if (acc.code === '411000') return { ...acc, currentBalance: acc.currentBalance - newPayment.amount };
        return acc;
      })
    );

    addJournalEntry({
      journalType: newPayment.paymentMethod === 'cash' ? 'cash' : 'bank',
      referenceDoc: newPayment.reference,
      date: newPayment.paymentDate,
      description: `Règlement reçu ${newPayment.reference} (${newPayment.customerName}) via ${newPayment.paymentMethod}`,
      lines: [
        { accountCode: debitAccount, accountName: debitName, debit: newPayment.amount, credit: 0 },
        { accountCode: '411000', accountName: 'Clients (Créances)', debit: 0, credit: newPayment.amount },
      ],
      postedBy: currentUser.name,
      projectId: newPayment.projectId,
    });

    logAudit('RECORD_PAYMENT', 'CustomerPayment', newPayment.reference, `Paiement de ${newPayment.amount.toLocaleString()} FCFA reçu (${newPayment.paymentMethod})`);
    notify(`Paiement de ${newPayment.amount.toLocaleString()} FCFA enregistré (${newPayment.paymentMethod}) - Écriture comptable validée`, 'success');
  };

  // Add Expense (Strategic Automation 6)
  const addExpense = (expData: Omit<BusinessExpense, 'id' | 'reference'>) => {
    const ref = `RF-EXP-2026-${String(expenses.length + 223).padStart(3, '0')}`;
    const newExp: BusinessExpense = {
      ...expData,
      id: `exp-${Date.now()}`,
      reference: ref,
    };
    setExpenses((prev) => [newExp, ...prev]);

    // If attached to project, update actual costs
    if (newExp.projectId && newExp.isDirectProjectCost) {
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== newExp.projectId) return p;
          const costs = { ...p.actualCosts };
          if (newExp.category === 'food_purchases') costs.foodIngredients += newExp.amount;
          else if (newExp.category === 'beverages') costs.beverages += newExp.amount;
          else if (newExp.category === 'project_labour') costs.labour += newExp.amount;
          else if (newExp.category === 'transport_fuel') costs.transportation += newExp.amount;
          else if (newExp.category === 'equipment_rental') costs.equipmentRental += newExp.amount;
          else if (newExp.category === 'decoration') costs.decoration += newExp.amount;
          else costs.miscellaneous += newExp.amount;
          return { ...p, actualCosts: costs };
        })
      );
    }

    // Double-entry accounting entry
    let creditAccount = '521000';
    let creditName = 'Banque BICEC Compte Principal';
    if (newExp.paymentMethod === 'cash') {
      creditAccount = '571000';
      creditName = 'Caisse centrale espèces';
    } else if (newExp.paymentMethod === 'mtn_momo') {
      creditAccount = '572100';
      creditName = 'Compte MTN Mobile Money Marchand';
    } else if (newExp.paymentMethod === 'orange_money') {
      creditAccount = '572200';
      creditName = 'Compte Orange Money Marchand';
    }

    // Determine charge account
    let chargeCode = '601000';
    let chargeName = 'Achats d’ingrédients & denrées alimentaires';
    if (newExp.category === 'transport_fuel') {
      chargeCode = '624000';
      chargeName = 'Transports & carburant de livraison';
    } else if (newExp.category === 'utilities_water_elec') {
      chargeCode = '605000';
      chargeName = 'Énergie, Eau et Électricité';
    } else if (newExp.category === 'equipment_rental') {
      chargeCode = '613000';
      chargeName = 'Locations de matériel de banquet & vaisselle';
    } else if (newExp.category === 'project_labour') {
      chargeCode = '641000';
      chargeName = 'Rémunération du personnel de brigade (Extras)';
    }

    // Update account balances
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.code === creditAccount) return { ...acc, currentBalance: acc.currentBalance - newExp.amount };
        if (acc.code === chargeCode) return { ...acc, currentBalance: acc.currentBalance + newExp.amount };
        return acc;
      })
    );

    addJournalEntry({
      journalType: newExp.paymentMethod === 'cash' ? 'cash' : 'bank',
      referenceDoc: newExp.reference,
      date: newExp.date,
      description: `Dépense ${newExp.reference} : ${newExp.description}`,
      lines: [
        { accountCode: chargeCode, accountName: chargeName, debit: newExp.amount, credit: 0 },
        { accountCode: creditAccount, accountName: creditName, debit: 0, credit: newExp.amount },
      ],
      postedBy: currentUser.name,
      projectId: newExp.projectId,
    });

    logAudit('RECORD_EXPENSE', 'BusinessExpense', newExp.reference, `Dépense enregistrée : ${newExp.amount.toLocaleString()} FCFA (${newExp.category})`);
    notify(`Dépense ${newExp.reference} enregistrée : ${newExp.amount.toLocaleString()} FCFA`, 'info');
  };

  // Add Purchase Order
  const addPurchaseOrder = (poData: Omit<PurchaseOrder, 'id' | 'reference' | 'createdAt' | 'paidAmount'>): PurchaseOrder => {
    const ref = `RF-PO-2026-${String(purchaseOrders.length + 33).padStart(3, '0')}`;
    const newPO: PurchaseOrder = {
      ...poData,
      id: `po-${Date.now()}`,
      reference: ref,
      paidAmount: 0,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setPurchaseOrders((prev) => [newPO, ...prev]);

    // Update supplier totalPurchased & payable
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === newPO.supplierId
          ? { ...s, totalPurchased: s.totalPurchased + newPO.totalAmount, outstandingPayable: s.outstandingPayable + newPO.totalAmount }
          : s
      )
    );

    logAudit('CREATE_PO', 'PurchaseOrder', newPO.reference, `Bon de commande ${newPO.reference} émis vers ${newPO.supplierName}`);
    notify(`Bon de commande ${newPO.reference} émis (${newPO.totalAmount.toLocaleString()} FCFA)`, 'info');
    return newPO;
  };

  // Receive Purchase Order (Strategic Automation 3)
  const receivePurchaseOrder = (poId: string, poObj?: PurchaseOrder) => {
    const po = poObj || purchaseOrders.find((p) => p.id === poId);
    if (!po) return;

    // 1. Update PO status
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId
          ? {
              ...p,
              status: 'received_full',
              receivedDate: new Date().toISOString().substring(0, 10),
              items: p.items.map((it) => ({ ...it, quantityReceived: it.quantityOrdered })),
            }
          : p
      )
    );

    // 2. Increase stock in inventory
    po.items.forEach((item) => {
      adjustStock(item.itemId, item.quantityOrdered, `Réception commande ${po.reference}`);
    });

    logAudit('RECEIVE_PO', 'PurchaseOrder', po.reference, `Réception marchandise confirmée pour ${po.reference}`);
    notify(`Réception marchandise ${po.reference} confirmée : stocks augmentés et dette fournisseur enregistrée`, 'success');
  };

  // Adjust Stock (Strategic Automation 4)
  const adjustStock = (itemId: string, qtyDelta: number, reason: string) => {
    const item = inventory.find((i) => i.id === itemId);
    if (!item) return;

    const previousStock = item.currentStock;
    const newStock = Math.max(0, previousStock + qtyDelta);

    setInventory((prev) =>
      prev.map((i) =>
        i.id === itemId
          ? {
              ...i,
              currentStock: newStock,
              lastRestockedAt: qtyDelta > 0 ? new Date().toISOString().substring(0, 10) : i.lastRestockedAt,
            }
          : i
      )
    );

    // Log stock movement
    const movement: StockMovement = {
      id: `mov-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      itemId: item.id,
      itemName: item.name,
      type: qtyDelta > 0 ? 'purchase_received' : 'project_consumption',
      quantity: qtyDelta,
      previousStock,
      newStock,
      reason,
      performedBy: currentUser.name,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setStockMovements((prev) => [movement, ...prev]);

    logAudit('ADJUST_STOCK', 'InventoryItem', item.sku, `Ajustement stock ${item.name} (${qtyDelta > 0 ? '+' : ''}${qtyDelta} ${item.unit}) : ${reason}`);
  };

  // Update Recipe (Strategic Automation 7 - Price adjustment recalculation)
  const updateRecipe = (id: string, updates: Partial<Recipe>) => {
    setRecipes((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const merged = { ...r, ...updates };
        // Recalculate cost per serving if ingredients changed
        if (updates.ingredients) {
          const ingTotal = updates.ingredients.reduce((acc, ing) => acc + ing.totalCostPerServing, 0);
          merged.totalCostPerServing = ingTotal + merged.labourAllocationPerServing + merged.overheadAllocationPerServing;
          merged.recommendedSellingPrice = Math.round(merged.totalCostPerServing / (1 - merged.targetMarginPct / 100));
        }
        return merged;
      })
    );
    logAudit('UPDATE_RECIPE', 'Recipe', id, `Fiche technique recette mise à jour`);
  };

  // Add Supplier
  const addSupplier = (supData: Omit<Supplier, 'id' | 'totalPurchased' | 'outstandingPayable'>): Supplier => {
    const newSup: Supplier = {
      ...supData,
      id: `sup-${Date.now()}`,
      totalPurchased: 0,
      outstandingPayable: 0,
    };
    setSuppliers((prev) => [newSup, ...prev]);
    logAudit('CREATE_SUPPLIER', 'Supplier', newSup.name, `Fournisseur enregistré : ${newSup.name} (${newSup.location})`);
    return newSup;
  };

  // Add Staff Member
  const addStaffMember = (memberData: Omit<StaffMember, 'id' | 'eventsWorkedCount'>): StaffMember => {
    const newMember: StaffMember = {
      ...memberData,
      id: `stf-${Date.now()}`,
      eventsWorkedCount: 0,
    };
    setStaff((prev) => [newMember, ...prev]);
    logAudit('CREATE_STAFF', 'StaffMember', newMember.name, `Employé ajouté : ${newMember.name} (${newMember.role})`);
    return newMember;
  };

  // Add Enquiry
  const addEnquiry = (enqData: Omit<CustomerEnquiry, 'id' | 'reference' | 'createdAt'>): CustomerEnquiry => {
    const ref = `ENQ-2026-${String(enquiries.length + 84).padStart(3, '0')}`;
    const newEnq: CustomerEnquiry = {
      ...enqData,
      id: `enq-${Date.now()}`,
      reference: ref,
      createdAt: new Date().toISOString().substring(0, 10),
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    logAudit('CREATE_ENQUIRY', 'CustomerEnquiry', newEnq.reference, `Nouvelle demande client (${newEnq.customerName})`);
    notify(`Nouvelle demande ${newEnq.reference} enregistrée`, 'success');
    return newEnq;
  };

  // Update Enquiry Status
  const updateEnquiryStatus = (id: string, status: CustomerEnquiry['status']) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    logAudit('UPDATE_ENQUIRY', 'CustomerEnquiry', id, `Statut demande modifié: ${status}`);
    notify(`Demande mise à jour (${status})`, 'info');
  };

  // Update Website Content (CMS)
  const updateWebsiteContent = (updates: Partial<WebsiteContent>) => {
    setWebsiteContent((prev) => ({ ...prev, ...updates }));
    logAudit('UPDATE_CMS', 'WebsiteContent', 'DRAFT', `Brouillon de contenu site modifié`);
    notify('Brouillon de contenu enregistré avec succès', 'info');
  };

  // Publish Website Content to Public Site
  const publishWebsiteContent = () => {
    const published = { ...websiteContent, lastPublishedAt: new Date().toISOString().replace('T', ' ').substring(0, 19) };
    setWebsiteContent(published);
    logAudit('PUBLISH_CMS', 'WebsiteContent', 'LIVE', `Publication du contenu sur le site public`);
    notify('Contenu publié en direct sur le site public !', 'success');
  };

  // Add Media Asset
  const addMediaAsset = (assetData: Omit<MediaAsset, 'id' | 'uploadedAt'>): MediaAsset => {
    const newAsset: MediaAsset = {
      ...assetData,
      id: `med-${Date.now()}`,
      uploadedAt: new Date().toISOString().substring(0, 10),
    };
    setMediaAssets((prev) => [newAsset, ...prev]);
    logAudit('UPLOAD_MEDIA', 'MediaAsset', newAsset.name, `Fichier média téléversé: ${newAsset.filename}`);
    notify(`Fichier ${newAsset.filename} ajouté à la médiathèque`, 'success');
    return newAsset;
  };

  // Delete Media Asset
  const deleteMediaAsset = (id: string) => {
    setMediaAssets((prev) => prev.filter((m) => m.id !== id));
    logAudit('DELETE_MEDIA', 'MediaAsset', id, `Fichier média supprimé`);
    notify('Fichier média supprimé de la bibliothèque', 'info');
  };

  // Add Journal Entry (Balanced Double-Entry)
  const addJournalEntry = (entryData: Omit<JournalEntry, 'id' | 'entryNumber' | 'totalDebit' | 'totalCredit' | 'isBalanced'>): JournalEntry => {
    const entryNumber = `JRN-2026-${String(journalEntries.length + 385).padStart(5, '0')}`;
    const totalDebit = entryData.lines.reduce((acc, l) => acc + l.debit, 0);
    const totalCredit = entryData.lines.reduce((acc, l) => acc + l.credit, 0);
    const isBalanced = Math.abs(totalDebit - totalCredit) < 1;

    const newEntry: JournalEntry = {
      ...entryData,
      id: `jrn-${Date.now()}`,
      entryNumber,
      totalDebit,
      totalCredit,
      isBalanced,
    };

    setJournalEntries((prev) => [newEntry, ...prev]);
    return newEntry;
  };

  // Section 25: Automated End-to-End Simulation (100-Guest Reception Lifecycle)
  const executeE2E100GuestsSimulation = () => {
    const timeRef = Date.now().toString().slice(-4);
    
    // Step 1: Register customer
    const newCust = addCustomer({
      name: `M. Paul Biyebe (Événement 100 pax #${timeRef})`,
      phone: '+237 699 88 77 66',
      email: `paul.biyebe.${timeRef}@gmail.com`,
      address: 'Quartier Bonapriso',
      city: 'Douala',
      category: 'individual',
      preferences: 'Buffet d’exception camerounais avec Ndolé Royal & Poulet DG pour 100 convives.',
      notes: 'Workflow de bout en bout exécuté conformément au cahier des charges section 25.',
    });

    // Step 2 & 5: Generate Quote (100 guests at 15,000 FCFA/pax = 1,500,000 FCFA)
    const quote = addQuotation({
      customerId: newCust.id,
      customerName: newCust.name,
      customerPhone: newCust.phone,
      customerEmail: newCust.email,
      eventType: 'Banquet de Célébration (100 Pax)',
      eventDate: '2026-12-24',
      eventLocation: 'Hôtel Méridien / Salle VIP Douala',
      guestCount: 100,
      items: [
        {
          id: `it-sim-1`,
          description: 'Menu Gastronomique Terroir Chic (Ndolé Royal Crevettes & Poulet DG)',
          unitPrice: 12500,
          quantity: 100,
          total: 1250000,
        },
        {
          id: `it-sim-2`,
          description: 'Cocktail d’accueil signature Afah & Verrines',
          unitPrice: 1500,
          quantity: 100,
          total: 150000,
        },
        {
          id: `it-sim-3`,
          description: 'Service Maître d’hôtel & 4 serveurs dédiés',
          unitPrice: 100000,
          quantity: 1,
          total: 100000,
        },
      ],
      subtotal: 1500000,
      discountTotal: 0,
      totalAmount: 1500000,
      validUntil: '2026-12-15',
      status: 'sent',
      terms: 'Acompte de 60% à la réservation (900 000 FCFA), solde à la livraison.',
    });

    // Step 6 & 7: Convert quote to project (budget established automatically)
    const project = convertQuoteToProject(quote.id, quote);
    if (!project) return;

    // Step 10 & 13: Procurement — Purchase Order for ingredients
    const po = addPurchaseOrder({
      supplierId: suppliers[0]?.id || 'sup-001',
      supplierName: suppliers[0]?.name || 'Ferme Avicole du Wouri',
      projectId: project.id,
      projectName: project.name,
      requestedBy: 'Chef Afah',
      status: 'approved',
      items: [
        {
          itemId: 'inv-001',
          itemName: 'Poulet fermier découpé frais',
          unit: 'kg',
          quantityOrdered: 35,
          quantityReceived: 0,
          unitPrice: 3200,
          totalPrice: 112000,
        },
      ],
      totalAmount: 112000,
      expectedDeliveryDate: '2026-12-23',
      notes: 'Commande passée dans le cadre du projet 100 pax.',
    });

    // Step 14: Receive purchased ingredients -> stock automatically increased
    receivePurchaseOrder(po.id, po);

    // Step 19: Record actual consumption & direct project expenses
    addExpense({
      date: '2026-12-23',
      category: 'food_purchases',
      description: `Denrées fraîches marché Sandaga pour ${project.name}`,
      amount: 245000,
      paymentMethod: 'cash',
      recipient: 'Marché Sandaga',
      projectId: project.id,
      projectName: project.name,
      isDirectProjectCost: true,
      receiptNumber: `REC-SIM-${timeRef}`,
      approvedBy: 'Chef Afah',
      status: 'approved',
    });

    addExpense({
      date: '2026-12-24',
      category: 'project_labour',
      description: `Rémunération brigade extras service salle (4 serveurs + Maître d'hôtel)`,
      amount: 95000,
      paymentMethod: 'cash',
      recipient: 'Brigade Extras Afah',
      projectId: project.id,
      projectName: project.name,
      isDirectProjectCost: true,
      receiptNumber: `EXT-SIM-${timeRef}`,
      approvedBy: 'Chef Afah',
      status: 'approved',
    });

    addExpense({
      date: '2026-12-24',
      category: 'transport_fuel',
      description: 'Navette logistique camionnette livraison et retour matériel',
      amount: 35000,
      paymentMethod: 'mtn_momo',
      recipient: 'TotalEnergies Akwa',
      projectId: project.id,
      projectName: project.name,
      isDirectProjectCost: true,
      receiptNumber: `TOT-SIM-${timeRef}`,
      approvedBy: 'Chef Afah',
      status: 'approved',
    });

    // Step 21: Register customer payment (60% acompte = 900 000 FCFA via MTN MoMo)
    const inv = invoices.find((i) => i.projectId === project.id) || {
      id: `fac-sim-${timeRef}`,
      reference: `RF-FAC-2026-SIM`,
      customerId: newCust.id,
      customerName: newCust.name,
      projectId: project.id,
      totalAmount: 900000,
      balanceDue: 900000,
    };

    recordCustomerPayment({
      invoiceId: inv.id,
      invoiceReference: inv.reference,
      customerId: newCust.id,
      customerName: newCust.name,
      projectId: project.id,
      amount: 900000,
      paymentMethod: 'mtn_momo',
      transactionRef: `MOMO-SIM-${timeRef}`,
      paymentDate: '2026-12-20',
      receivedBy: 'Chef Afah',
      notes: 'Acompte 60% perçu pour validation ferme de la réception.',
    });

    logAudit('E2E_SIMULATION_SUCCESS', 'Workflow', project.reference, `Exécution complète du cycle traiteur 100 pax : Devis 1.5M FCFA -> Projet -> Achats -> Événement -> Encaissement MoMo -> Écritures comptables`);
    notify(`Workflow 100 invités exécuté avec succès : Projet ${project.reference} créé, acompte MoMo enregistré et comptabilité équilibrée !`, 'success');
  };

  // Reset to initial mock data
  const resetAllData = () => {
    setCustomers(INITIAL_CUSTOMERS);
    setProjects(INITIAL_PROJECTS);
    setQuotations(INITIAL_QUOTATIONS);
    setInvoices(INITIAL_INVOICES);
    setPayments(INITIAL_PAYMENTS);
    setRecipes(INITIAL_RECIPES);
    setInventory(INITIAL_INVENTORY);
    setSuppliers(INITIAL_SUPPLIERS);
    setPurchaseOrders(INITIAL_PURCHASE_ORDERS);
    setStaff(INITIAL_STAFF);
    setExpenses(INITIAL_EXPENSES);
    setAccounts(INITIAL_ACCOUNTS);
    setJournalEntries(INITIAL_JOURNAL_ENTRIES);
    setStockMovements(INITIAL_STOCK_MOVEMENTS);
    setAuditLogs(INITIAL_AUDIT_LOG);
    setCurrentUser(INITIAL_USER);
    logAudit('RESET_SYSTEM', 'System', 'ALL', 'Réinitialisation complète des données aux valeurs de référence');
    notify('Toutes les données ont été réinitialisées aux valeurs de référence', 'info');
  };

  return (
    <AdminContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        activeTab,
        setActiveTab,
        toast,
        notify,
        dismissToast,
        customers,
        enquiries,
        projects,
        quotations,
        invoices,
        payments,
        recipes,
        inventory,
        suppliers,
        purchaseOrders,
        staff,
        expenses,
        accounts,
        journalEntries,
        stockMovements,
        auditLogs,
        websiteContent,
        mediaAssets,
        metrics,
        addCustomer,
        addEnquiry,
        updateEnquiryStatus,
        updateWebsiteContent,
        publishWebsiteContent,
        addMediaAsset,
        deleteMediaAsset,
        addProject,
        updateProject,
        addQuotation,
        convertQuoteToProject,
        addInvoice,
        recordCustomerPayment,
        addExpense,
        addPurchaseOrder,
        receivePurchaseOrder,
        adjustStock,
        updateRecipe,
        addSupplier,
        addStaffMember,
        addJournalEntry,
        executeE2E100GuestsSimulation,
        resetAllData,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
