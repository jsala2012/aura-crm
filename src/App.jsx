import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CRMProvider } from './context/CRMContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';

import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { AlertsView } from './views/AlertsView';
import { ProductsView } from './views/ProductsView';
import { CompaniesView } from './views/CompaniesView';
import { ContactsView } from './views/ContactsView';
import { LicensesView } from './views/LicensesView';
import { TemplatesView } from './views/TemplatesView';
import { AttentionsView } from './views/AttentionsView';
import { UsersView } from './views/UsersView';

import { CompanyModal } from './components/Modals/CompanyModal';
import { LicenseModal } from './components/Modals/LicenseModal';

const MainLayout = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);

  if (!currentUser) {
    return <LoginView />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            setActiveTab={setActiveTab}
            openCompanyModal={() => setIsCompanyModalOpen(true)}
            openLicenseModal={() => setIsLicenseModalOpen(true)}
          />
        );
      case 'alerts':
        return <AlertsView />;
      case 'products':
        return (
          <ProductsView
            openAssignModal={() => setIsLicenseModalOpen(true)}
          />
        );
      case 'companies':
        return <CompaniesView />;
      case 'contacts':
        return <ContactsView />;
      case 'licenses':
        return <LicensesView />;
      case 'templates':
        return <TemplatesView />;
      case 'attentions':
        return <AttentionsView />;
      case 'users':
        return <UsersView />;
      default:
        return (
          <DashboardView
            setActiveTab={setActiveTab}
            openCompanyModal={() => setIsCompanyModalOpen(true)}
            openLicenseModal={() => setIsLicenseModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <Navbar setActiveTab={setActiveTab} />
        {renderActiveView()}
      </div>

      <CompanyModal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
      />

      <LicenseModal
        isOpen={isLicenseModalOpen}
        onClose={() => setIsLicenseModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <CRMProvider>
        <MainLayout />
      </CRMProvider>
    </AuthProvider>
  );
}
