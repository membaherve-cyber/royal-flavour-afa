import React from 'react';
import { AdminProvider, useAdmin } from './AdminContext';
import { AdminLayout } from './AdminLayout';
import { DashboardPage } from './pages/DashboardPage';
import { OwnerPerformancePage } from './pages/OwnerPerformancePage';
import { CustomersPage } from './pages/CustomersPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { QuotationsInvoicesPage } from './pages/QuotationsInvoicesPage';
import { OperationsPage } from './pages/OperationsPage';
import { RecipesPage } from './pages/RecipesPage';
import { InventoryPage } from './pages/InventoryPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { PurchasingPage } from './pages/PurchasingPage';
import { StaffPage } from './pages/StaffPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { AccountingPage } from './pages/AccountingPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

interface AdminAppProps {
  onExit: () => void;
}

const AdminContent: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { activeTab } = useAdmin();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'owner_performance':
        return <OwnerPerformancePage />;
      case 'customers':
        return <CustomersPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'quotations_invoices':
        return <QuotationsInvoicesPage />;
      case 'operations':
        return <OperationsPage />;
      case 'recipes':
        return <RecipesPage />;
      case 'inventory':
        return <InventoryPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'purchasing':
        return <PurchasingPage />;
      case 'staff':
        return <StaffPage />;
      case 'expenses':
        return <ExpensesPage />;
      case 'accounting':
        return <AccountingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return <AdminLayout onExitAdmin={onExit}>{renderActivePage()}</AdminLayout>;
};

export const AdminApp: React.FC<AdminAppProps> = ({ onExit }) => {
  return (
    <AdminProvider>
      <AdminContent onExit={onExit} />
    </AdminProvider>
  );
};
