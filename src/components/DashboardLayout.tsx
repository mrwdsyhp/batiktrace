import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Blocks,
  ClipboardCheck,
  ExternalLink,
  FileBadge,
  Home,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  QrCode,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface SidebarItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  end?: boolean;
}

const PRIMARY_ITEMS: SidebarItem[] = [
  {
    label: 'Overview',
    to: '/dashboard',
    icon: <LayoutDashboard className="h-[18px] w-[18px]" strokeWidth={1.75} />,
    end: true,
  },
  {
    label: 'Products',
    to: '/dashboard/produk',
    icon: <Package className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'Add Product',
    to: '/dashboard/tambah-produk',
    icon: <Plus className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'Verification',
    to: '/dashboard/verifikasi',
    icon: <ClipboardCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'Ledger',
    to: '/dashboard/ledger',
    icon: <Blocks className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'Governance',
    to: '/dashboard/tata-kelola',
    icon: <Users className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'DPP Mapping',
    to: '/dashboard/pemetaan-dpp',
    icon: <FileBadge className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
];

const SECONDARY_ITEMS: SidebarItem[] = [
  {
    label: 'DPP & QR Directory',
    to: '/dashboard/dpp',
    icon: <QrCode className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
  {
    label: 'Settings',
    to: '/dashboard/pengaturan',
    icon: <Settings className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
];

export const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderNav = (onNavigate?: () => void) => (
    <div className="flex-1 overflow-y-auto px-3 py-4">
      <p className="px-2.5 pb-2 text-[11px] font-medium text-[#6B675C]">
        Workspace
      </p>
      <nav className="space-y-0.5">
        {PRIMARY_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-[#EFECE4] font-semibold text-[#26251F]'
                  : 'text-[#6B675C] hover:bg-[#F7F5F0] hover:text-[#26251F]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={isActive ? 'text-[#303E59]' : 'text-[#6B675C]'}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="my-4 border-t border-[#E6E1D8]" />

      <p className="px-2.5 pb-2 text-[11px] font-medium text-[#6B675C]">
        Utilitas
      </p>
      <nav className="space-y-0.5">
        {SECONDARY_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-[#EFECE4] font-semibold text-[#26251F]'
                  : 'text-[#6B675C] hover:bg-[#F7F5F0] hover:text-[#26251F]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={isActive ? 'text-[#303E59]' : 'text-[#6B675C]'}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F5F0] text-[#26251F]">
      {/* Desktop Sidebar (Mercury / Attio clean neutral surface) */}
      <aside className="no-print hidden w-60 shrink-0 flex-col border-r border-[#E6E1D8] bg-white lg:flex">
        <div className="flex h-14 items-center border-b border-[#E6E1D8] px-4">
          <Link to="/" className="focus:outline-none">
            <BrandLogo variant="dark" size="sm" />
          </Link>
        </div>

        {renderNav()}

        <div className="border-t border-[#E6E1D8] p-3 space-y-1">
          <div className="mb-2 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-2.5 py-2 text-[11px] text-[#6B675C]">
            <span className="font-semibold text-[#26251F]">
              Mode Simulasi KTI
            </span>
            <p className="mt-0.5 leading-snug">
              LocalStorage &amp; Web Crypto SHA-256
            </p>
          </div>
          <Link
            to="/produk"
            className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium text-[#6B675C] transition-colors duration-150 hover:bg-[#F7F5F0] hover:text-[#26251F]"
          >
            <span>Katalog Publik</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#6B675C] transition-colors duration-150 hover:bg-[#F7F5F0] hover:text-[#26251F]"
          >
            <Home className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Landing Page</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#26251F]/35"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-64 max-w-[82vw] flex-col border-r border-[#E6E1D8] bg-white">
            <div className="flex h-14 items-center justify-between border-b border-[#E6E1D8] px-4">
              <BrandLogo variant="dark" size="sm" />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-md p-1.5 text-[#6B675C] hover:bg-[#F7F5F0]"
                aria-label="Tutup sidebar"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            {renderNav(() => setSidebarOpen(false))}
            <div className="border-t border-[#E6E1D8] p-3 space-y-1">
              <Link
                to="/produk"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium text-[#26251F] hover:bg-[#F7F5F0]"
              >
                <span>Katalog Publik</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-[#6B675C] hover:bg-[#F7F5F0]"
              >
                <Home className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Landing Page</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E6E1D8] bg-[#F7F5F0]/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-1.5 text-[#26251F] hover:bg-[#EFECE4] lg:hidden"
              aria-label="Buka menu dashboard"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <div className="flex items-center gap-2 text-[14px] text-[#6B675C]">
              <span className="font-semibold text-[#26251F]">BATIKTRACE</span>
              <span className="text-[#E6E1D8]">/</span>
              <span className="hidden text-[13px] sm:inline">
                Sistem Pencatatan, Verifikasi &amp; Simulasi Ledger DPP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/produk"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
            >
              <QrCode className="h-3.5 w-3.5 text-[#6B675C]" strokeWidth={1.75} />
              <span className="hidden sm:inline">Katalog DPP</span>
            </Link>
            <Link
              to="/dashboard/tambah-produk"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Add Product</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
