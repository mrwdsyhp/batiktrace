import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print border-t border-[#E6E1D8] bg-[#F7F5F0] text-[#26251F]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo variant="dark" size="md" showTagline />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#6B675C]">
              Digital Product Passport untuk transparansi asal-usul, material,
              proses produksi, dan keberlanjutan batik Indonesia.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[13px] font-semibold text-[#26251F]">
              Navigasi Sistem
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] text-[#6B675C]">
              <li>
                <Link to="/dashboard" className="hover:text-[#765442]">
                  Dashboard Internal
                </Link>
              </li>
              <li>
                <Link to="/produk" className="hover:text-[#765442]">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link to="/dashboard/verifikasi" className="hover:text-[#765442]">
                  Simulasi Verifikasi
                </Link>
              </li>
              <li>
                <Link to="/dashboard/ledger" className="hover:text-[#765442]">
                  Simulasi Ledger SHA-256
                </Link>
              </li>
              <li>
                <Link to="/dashboard/tata-kelola" className="hover:text-[#765442]">
                  Tata Kelola Multi-Aktor
                </Link>
              </li>
              <li>
                <Link to="/dashboard/pemetaan-dpp" className="hover:text-[#765442]">
                  Pemetaan Informasi DPP
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
              <h4 className="text-[13px] font-semibold text-[#765442]">
                Catatan Akademik KTI
              </h4>
              <p className="mt-2 text-[13px] leading-relaxed text-[#6B675C]">
                BATIKTRACE adalah prototipe penelitian untuk Karya Tulis Ilmiah:{' '}
                <span className="font-medium text-[#26251F]">
                  &ldquo;Pengembangan Sistem Digital Product Passport Berbasis
                  Blockchain dan Model Tata Kelola Multi-Aktor untuk Meningkatkan
                  Daya Saing Ekspor Industri Kreatif Batik Berkelanjutan.&rdquo;
                </span>
              </p>
              <p className="mt-2.5 border-t border-[#E6E1D8] pt-2.5 text-[12px] leading-relaxed text-[#6B675C]">
                Seluruh pencatatan hash SHA-256 dan verifikasi kelembagaan
                dijalankan sebagai simulasi lokal di browser, bukan jaringan
                blockchain produksi ataupun sertifikasi pemerintah resmi.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E6E1D8] pt-6 text-[11px] text-[#6B675C] sm:flex-row sm:items-center">
          <span>BATIKTRACE — Tracing Heritage, Building Trust</span>
          <span>Prototipe Akademik Berjalan Lokal di Browser</span>
        </div>
      </div>
    </footer>
  );
};
