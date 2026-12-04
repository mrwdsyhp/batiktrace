import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BatikProvider } from './context/BatikContext';
import { ToastNotification } from './components/ToastNotification';
import { DashboardLayout } from './components/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { DashboardHome } from './pages/DashboardHome';
import { ProductFormPage } from './pages/ProductFormPage';
import { DashboardProductsPage } from './pages/DashboardProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { VerificationPage } from './pages/VerificationPage';
import { LedgerPage } from './pages/LedgerPage';
import { DppDirectoryPage } from './pages/DppDirectoryPage';
import { GovernancePage } from './pages/GovernancePage';
import { DppMappingPage } from './pages/DppMappingPage';
import { SettingsPage } from './pages/SettingsPage';
import { PublicCatalogPage } from './pages/PublicCatalogPage';
import { PublicDppPage } from './pages/PublicDppPage';

export const App: React.FC = () => {
  return (
    <BatikProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/produk" element={<PublicCatalogPage />} />
          <Route path="/dpp/:productId" element={<PublicDppPage />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="tambah-produk" element={<ProductFormPage />} />
            <Route path="edit-produk/:productId" element={<ProductFormPage />} />
            <Route path="produk" element={<DashboardProductsPage />} />
            <Route path="produk/:productId" element={<ProductDetailPage />} />
            <Route path="verifikasi" element={<VerificationPage />} />
            <Route path="ledger" element={<LedgerPage />} />
            <Route path="dpp" element={<DppDirectoryPage />} />
            <Route path="tata-kelola" element={<GovernancePage />} />
            <Route path="pemetaan-dpp" element={<DppMappingPage />} />
            <Route path="pengaturan" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastNotification />
      </BrowserRouter>
    </BatikProvider>
  );
};

export default App;
