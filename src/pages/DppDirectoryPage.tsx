import React from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowRight, ExternalLink, Eye, QrCode, ShieldCheck } from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import { SimulationDataBadge, StatusBadge } from '../components/StatusBadge';

export const DppDirectoryPage: React.FC = () => {
  const { products, getLatestProductBlock, productHasDPP } = useBatik();

  const dppActiveProducts = products.filter((p) => productHasDPP(p.id));
  const pendingProducts = products.filter((p) => !productHasDPP(p.id));

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <p className="text-[12px] font-medium text-[#765442]">
          Direktori Paspor Produk Digital
        </p>
        <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
          DPP &amp; QR Directory
        </h1>
        <p className="mt-1 text-[14px] text-[#6B675C]">
          Produk yang telah terverifikasi simulasi dan tercatat pada ledger
          SHA-256 sehingga memiliki QR Code dan halaman DPP publik.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
          Produk Memiliki DPP Aktif ({dppActiveProducts.length})
        </h2>

        {dppActiveProducts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#E6E1D8] bg-white p-8 text-center">
            <QrCode className="mx-auto h-7 w-7 text-[#6B675C]" strokeWidth={1.75} />
            <p className="mt-2.5 text-xs font-semibold text-[#26251F]">
              Belum ada produk yang memiliki DPP aktif
            </p>
            <p className="mt-1 text-xs text-[#6B675C]">
              Selesaikan proses verifikasi dan pencatatan ledger SHA-256
              terlebih dahulu.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dppActiveProducts.map((p) => {
              const block = getLatestProductBlock(p.id);
              const dppUrl =
                typeof window !== 'undefined'
                  ? `${window.location.origin}/dpp/${p.id}`
                  : `http://localhost:5173/dpp/${p.id}`;

              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E6E1D8] bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold tabular-nums text-[#303E59]">
                            {p.id}
                          </span>
                          {p.isSimulationData && <SimulationDataBadge />}
                        </div>
                        <h3 className="mt-1 text-sm font-semibold text-[#26251F]">
                          {p.namaProduk}
                        </h3>
                        <p className="text-xs text-[#6B675C]">
                          {p.namaIKM} — {p.jenisBatik}
                        </p>
                      </div>
                      <div className="rounded-md border border-[#E6E1D8] bg-white p-1.5">
                        <QRCodeSVG
                          value={dppUrl}
                          size={56}
                          fgColor="#26251F"
                          bgColor="#FFFFFF"
                        />
                      </div>
                    </div>

                    {block && (
                      <div className="mt-4 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3 text-[11px]">
                        <div className="flex items-center gap-1.5 font-semibold text-[#26251F]">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-[#23533A]"
                            strokeWidth={1.75}
                          />
                          <span>
                            Blok #{block.blockNumber} — {block.transactionId}
                          </span>
                        </div>
                        <p className="mt-1 truncate font-mono text-[#6B675C]">
                          SHA-256: {block.dataHash}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#E6E1D8] pt-3">
                    <Link
                      to={`/dashboard/produk/${p.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Kelola QR
                    </Link>
                    <Link
                      to={`/dpp/${p.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Buka DPP
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {pendingProducts.length > 0 && (
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <h2 className="text-xs font-semibold text-[#26251F]">
            Produk Belum Memiliki DPP ({pendingProducts.length})
          </h2>
          <p className="mt-1 text-xs text-[#6B675C]">
            Produk berikut belum dapat menerbitkan QR DPP sebelum terverifikasi
            simulasi dan dicatat ke ledger SHA-256.
          </p>
          <div className="mt-3 divide-y divide-[#E6E1D8]">
            {pendingProducts.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
              >
                <div>
                  <span className="font-semibold tabular-nums text-[#303E59]">
                    {p.id}
                  </span>{' '}
                  — <span className="font-medium text-[#26251F]">{p.namaProduk}</span>{' '}
                  <span className="text-[#6B675C]">({p.namaIKM})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <StatusBadge status={p.status} />
                  <Link
                    to={
                      p.status === 'Terverifikasi (Simulasi)'
                        ? '/dashboard/ledger'
                        : '/dashboard/verifikasi'
                    }
                    className="inline-flex items-center gap-1 font-medium text-[#303E59] hover:underline"
                  >
                    <span>
                      {p.status === 'Terverifikasi (Simulasi)'
                        ? 'Catat ke Ledger'
                        : 'Proses Verifikasi'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
