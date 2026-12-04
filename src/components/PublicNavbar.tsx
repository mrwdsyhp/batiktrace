import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const PublicNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navItems = [
    { label: 'Beranda', to: '/' },
    {
      label: 'Tentang',
      to: isHome ? '#tentang-sistem' : '/#tentang-sistem',
      isHash: isHome,
    },
    {
      label: 'Ketertelusuran',
      to: isHome ? '#cara-kerja' : '/#cara-kerja',
      isHash: isHome,
    },
    { label: 'Katalog Produk', to: '/produk' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E6E1D8] bg-[#F7F5F0]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="focus:outline-none">
          <BrandLogo variant="dark" size="md" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) =>
            item.isHash ? (
              <a
                key={item.label}
                href={item.to}
                className="text-[14px] font-medium text-[#6B675C] transition-colors duration-150 hover:text-[#26251F]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className={`text-[14px] font-medium transition-colors duration-150 ${
                  location.pathname === item.to
                    ? 'text-[#26251F] underline decoration-[#765442] decoration-1 underline-offset-8'
                    : 'text-[#6B675C] hover:text-[#26251F]'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 border-b border-[#26251F] pb-0.5 text-[14px] font-medium text-[#26251F] transition-colors duration-150 hover:border-[#765442] hover:text-[#765442]"
          >
            <span>Dashboard Sistem</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#26251F] transition-colors duration-150 hover:bg-[#EFECE4] md:hidden"
          aria-label="Buka menu navigasi"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E6E1D8] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) =>
              item.isHash ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[#26251F] hover:bg-[#F7F5F0]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[#26251F] hover:bg-[#F7F5F0]"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2.5 text-xs font-medium text-white"
            >
              <span>Dashboard Sistem</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
