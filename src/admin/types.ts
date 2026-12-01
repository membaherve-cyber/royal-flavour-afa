export type UserRole =
  | 'owner'
  | 'manager'
  | 'accountant'
  | 'procurement'
  | 'event_manager'
  | 'kitchen_manager'
  | 'staff';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  avatar?: string;
}

export type CustomerCategory =
  | 'individual'
  | 'corporate'
  | 'organization'
  | 'institution'
  | 'event_planner'
  | 'recurring';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  category: CustomerCategory;
  totalSpent: number; // in XAF
  outstandingBalance: number; // in XAF
  eventsCount: number;
  preferences?: string;
  notes?: string;
  createdAt: string;
}

export type ProjectCategory =
  | 'wedding'
  | 'corporate'
  | 'birthday'
  | 'private_reception'
  | 'business_lunch'
  | 'cocktail'
  | 'home_catering'
  | 'institutional'
  | 'other';

export type ProjectStatus =
  | 'lead'
  | 'quotation_sent'
  | 'confirmed'
  | 'in_preparation'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface ProjectCostBreakdown {
  foodIngredients: number;
  beverages: number;
  labour: number;
  transportation: number;
  equipmentRental: number;
  decoration: number;
  miscellaneous: number;
  allocatedOverheads: number;
}

export interface CateringProject {
  id: string;
  reference: string; // e.g. RF-PRJ-2026-001
  name: string;
  customerId: string;
  customerName: string;
  category: ProjectCategory;
  eventDate: string;
  eventLocation: string;
  guestCount: number;
  projectManager: string;
  status: ProjectStatus;

  // Financials (in XAF)
  contractAmount: number; // Total agreed selling price
  approvedBudget: number; // Target max cost
  customerDeposit: number;
  paymentsReceived: number;
  estimatedCosts: ProjectCostBreakdown;
  actualCosts: ProjectCostBreakdown;

  // Operational Specs
  selectedMenu: string;
  servingsCount: number;
  assignedStaffIds: string[];
  equipmentNotes?: string;
  specialInstructions?: string;
  createdAt: string;
}

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'converted';

export interface QuoteItem {
  id: string;
  description: string;
  unitPrice: number;
  quantity: number;
  discountPct?: number;
  total: number;
}

export interface Quotation {
  id: string;
  reference: string; // e.g. RF-DEV-2026-042
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: number;
  items: QuoteItem[];
  subtotal: number;
  discountTotal: number;
  totalAmount: number; // in XAF
  validUntil: string;
  status: QuoteStatus;
  terms: string;
  createdAt: string;
}

export type InvoiceType = 'proforma' | 'deposit' | 'final' | 'additional' | 'credit_note';
export type InvoiceStatus = 'draft' | 'issued' | 'partially_paid' | 'paid' | 'overdue' | 'cancelled';

export interface Invoice {
  id: string;
  reference: string; // e.g. RF-FAC-2026-089
  projectId?: string;
  quotationId?: string;
  customerId: string;
  customerName: string;
  type: InvoiceType;
  issueDate: string;
  dueDate: string;
  items: QuoteItem[];
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
}

export type PaymentMethod = 'cash' | 'mtn_momo' | 'orange_money' | 'bank_transfer' | 'cheque';

export interface CustomerPayment {
  id: string;
  reference: string; // e.g. RF-PAY-2026-112
  invoiceId: string;
  invoiceReference: string;
  customerId: string;
  customerName: string;
  projectId?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionRef?: string; // MoMo/Orange/Bank reference
  paymentDate: string;
  notes?: string;
  receivedBy: string;
}

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantityPerServing: number;
  unit: string; // kg, g, l, cl, piece
  unitCost: number; // purchase price in XAF
  totalCostPerServing: number;
}

export interface Recipe {
  id: string;
  name: string;
  category: 'camerounaise' | 'africaine' | 'europeenne' | 'cocktail_dessert';
  baseServings: number;
  description: string;
  ingredients: RecipeIngredient[];
  labourAllocationPerServing: number;
  overheadAllocationPerServing: number;
  totalCostPerServing: number;
  targetMarginPct: number; // e.g. 45%
  recommendedSellingPrice: number;
  currentSellingPrice: number;
  previousCostPerServing?: number;
  hasPriceIncrease?: boolean;
}

export type StockCategory =
  | 'meat_poultry'
  | 'fish_seafood'
  | 'vegetables'
  | 'fruits'
  | 'dry_ingredients'
  | 'beverages'
  | 'spices_condiments'
  | 'packaging'
  | 'kitchen_consumables'
  | 'cleaning';

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: StockCategory;
  unit: string;
  currentStock: number;
  minimumStock: number;
  averagePurchasePrice: number;
  lastPurchasePrice: number;
  primarySupplierId: string;
  primarySupplierName: string;
  location: string; // e.g. Chambre Froide, Réserve Sèche
  expiryDate?: string;
  lastRestockedAt: string;
}

export type MovementType =
  | 'purchase_received'
  | 'project_consumption'
  | 'wastage'
  | 'damaged'
  | 'manual_adjustment';

export interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: MovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  projectId?: string;
  projectName?: string;
  reason: string;
  performedBy: string;
  timestamp: string;
}

export interface SupplierProductPrice {
  productId: string;
  productName: string;
  unit: string;
  currentPrice: number;
  previousPrice?: number;
  lastUpdated: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  location: string; // e.g. Marché Sandaga, Douala
  categoriesSupplied: StockCategory[];
  paymentTerms: string;
  isPreferred: boolean;
  performanceRating: number; // 1 to 5
  totalPurchased: number;
  outstandingPayable: number;
  productPrices: SupplierProductPrice[];
}

export type PurchaseStatus =
  | 'requested'
  | 'approved'
  | 'ordered'
  | 'received_partial'
  | 'received_full'
  | 'paid'
  | 'cancelled';

export interface PurchaseOrderItem {
  itemId: string;
  itemName: string;
  unit: string;
  quantityOrdered: number;
  quantityReceived: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseOrder {
  id: string;
  reference: string; // e.g. RF-PO-2026-031
  supplierId: string;
  supplierName: string;
  projectId?: string;
  projectName?: string;
  requestedBy: string;
  status: PurchaseStatus;
  items: PurchaseOrderItem[];
  totalAmount: number;
  paidAmount: number;
  expectedDeliveryDate: string;
  receivedDate?: string;
  notes?: string;
  createdAt: string;
}

export type StaffRole =
  | 'chef_executif'
  | 'second_de_cuisine'
  | 'chef_partie'
  | 'commis'
  | 'maitre_hotel'
  | 'serveur'
  | 'barman'
  | 'plongeur'
  | 'chauffeur_logistique'
  | 'decorateur';

export interface StaffMember {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email?: string;
  isPermanent: boolean;
  baseSalaryOrDailyRate: number; // in XAF
  status: 'active' | 'on_leave' | 'inactive';
  eventsWorkedCount: number;
  specialties?: string;
}

export interface ProjectLabourAllocation {
  id: string;
  projectId: string;
  staffId: string;
  staffName: string;
  role: StaffRole;
  daysWorked: number;
  dailyRate: number;
  allowanceTransport: number;
  totalCost: number;
}

export type ExpenseCategory =
  | 'food_purchases'
  | 'beverages'
  | 'project_labour'
  | 'permanent_salaries'
  | 'transport_fuel'
  | 'equipment_rental'
  | 'venue_rental'
  | 'decoration'
  | 'utilities_water_elec'
  | 'marketing_telecom'
  | 'admin_licences'
  | 'maintenance'
  | 'miscellaneous';

export interface BusinessExpense {
  id: string;
  reference: string; // e.g. RF-EXP-2026-218
  date: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  paymentMethod: PaymentMethod;
  recipient: string;
  projectId?: string;
  projectName?: string;
  isDirectProjectCost: boolean;
  receiptNumber?: string;
  approvedBy: string;
  status: 'approved' | 'pending_approval' | 'rejected';
}

// Accounting (OHADA/SYSCOHADA Standard Double-Entry)
export type AccountClass =
  | '1_capitaux' // Equity & Long-term Debt
  | '2_immobilisations' // Fixed Assets
  | '3_stocks' // Inventory
  | '4_tiers' // Receivables & Payables
  | '5_tresorerie' // Cash, Bank, Mobile Money
  | '6_charges' // Expenses
  | '7_produits'; // Revenues

export interface ChartOfAccount {
  code: string; // e.g. 521000 Bank, 571000 Cash, 701000 Catering Revenue
  name: string;
  accountClass: AccountClass;
  type: 'debit' | 'credit';
  currentBalance: number;
  description?: string;
}

export interface JournalLine {
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  entryNumber: string; // e.g. JRN-2026-00412
  date: string;
  journalType: 'sales' | 'purchases' | 'cash' | 'bank' | 'general';
  referenceDoc: string; // Invoice, PO, Expense reference
  description: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
  postedBy: string;
  projectId?: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  userName: string;
  action: string;
  entityType: string;
  entityReference: string;
  details: string;
}
