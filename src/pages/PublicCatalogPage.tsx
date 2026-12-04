import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Filter,
  MapPin,
  Package,
  Plus,
  QrCode,
  Search,
} from 'lucide-react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { useBatik } from '../context/BatikContext';
import { BatikType, ProductStatus } from '../types/batik';
import {
  LedgerStatusBadge,
  SimulationDataBadge,
  StatusBadge,
} from '../components/StatusBadge';

export const PublicCatalogPage: React.FC = () => {
  const { products, productHasDPP, isLoading } = useBatik();

  const [search, setSearch] = useState('');
  const [batikType, setBatikType] = useState<'ALL' | BatikType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ProductStatus>('ALL');
  const [ikmFilter, setIkmFilter] = useState<string>('ALL');

  const ikmOptions = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.namaIKM))).sort();
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.namaProduk.toLowerCase().includes(q) ||
        p.namaMotif.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      const matchType = batikType === 'ALL' || p.jenisBatik === batikType;
      const matchStatus = statusFilter === 'ALL' || p.status === statusFilter;
      const matchIkm = ikmFilter === 'ALL' || p.namaIKM === ikmFilter;
      return matchSearch && matchType && matchStatus && matchIkm;
    });
  }, [products, search, batikType, statusFilter, ikmFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#26251F]">
      <PublicNavbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="border-b border-[#E6E1D8] pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#765442]">
                Direktori Produk &amp; Ketertelusuran
              </p>
              <h1 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[34px]">
                Daftar Produk Batik
              </h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-[#6B675C]">
                Telusuri produk batik yang tercatat dalam prototipe BATIKTRACE.
                Produk demonstrasi ditandai secara terbuka sebagai{' '}
                <strong className="font-medium text-[#26251F]">
                  Data Simulasi
                </strong>
                .
              </p>
            </div>
            <Link
              to="/dashboard/tambah-produk"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              Daftarkan Produk
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-[#E6E1D8] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B675C]"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama produk atau motif..."
                className="w-full rounded-md border border-[#E6E1D8] bg-white py-2 pl-8.5 pr-3 text-xs text-[#26251F] placeholder:text-[#6B675C]/70 focus:border-[#303E59] focus:outline-none"
              />
            </div>

            <div className="relative">
              <Filter
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B675C]"
                strokeWidth={1.75}
              />
              <select
                value={batikType}
                onChange={(e) =>
                  setBatikType(e.target.value as 'ALL' | BatikType)
                }
                className="w-full rounded-md border border-[#E6E1D8] bg-white py-2 pl-8.5 pr-3 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
              >
                <option value="ALL">Semua Jenis Batik</option>
                <option value="Batik Tulis">Batik Tulis</option>
                <option value="Batik Cap">Batik Cap</option>
                <option value="Batik Kombinasi">Batik Kombinasi</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'ALL' | ProductStatus)
              }
              className="w-full rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
            >
              <option value="ALL">Semua Status Verifikasi</option>
              <option value="Terverifikasi (Simulasi)">
                Terverifikasi (Simulasi)
              </option>
              <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
              <option value="Perlu Perbaikan">Perlu Perbaikan</option>
              <option value="Draft">Draft</option>
              <option value="Ditolak">Ditolak</option>
            </select>

            <select
              value={ikmFilter}
              onChange={(e) => setIkmFilter(e.target.value)}
              className="w-full rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
            >
              <option value="ALL">Semua Nama IKM</option>
              {ikmOptions.map((ikm) => (
                <option key={ikm} value={ikm}>
                  {ikm}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-xs text-[#6B675C]">
            Memuat daftar produk...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-[#E6E1D8] bg-white p-12 text-center">
            <Package className="mx-auto h-8 w-8 text-[#6B675C]" strokeWidth={1.75} />
            <h2 className="mt-3 text-sm font-semibold text-[#26251F]">
              Tidak ada produk ditemukan
            </h2>
            <p className="mt-1 text-xs text-[#6B675C]">
              Coba ubah filter pencarian atau muat data demo melalui Dashboard.
            </p>
            <Link
              to="/dashboard"
              className="mt-4 inline-block rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white"
            >
              Ke Dashboard
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const hasDpp = productHasDPP(product.id);
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E6E1D8] bg-white transition-colors duration-150 hover:border-[#765442]/50"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6E1D8] bg-[#F2EFE8]">
                      <img
                        src={product.fotoProduk}
                        alt={product.namaProduk}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold tabular-nums text-[#303E59]">
                          {product.id}
                        </span>
                        {product.isSimulationData && <SimulationDataBadge />}
                      </div>

                      <h2 className="mt-2 text-[19px] font-semibold leading-snug tracking-[-0.01em] text-[#26251F]">
                        {product.namaProduk}
                      </h2>
                      <p className="mt-0.5 text-[13px] font-medium text-[#765442]">
                        {product.jenisBatik} — Motif {product.namaMotif}
                      </p>

                      <div className="mt-3 space-y-1 text-[13px] text-[#6B675C]">
                        <p className="font-medium text-[#26251F]">
                          {product.namaIKM}
                        </p>
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          <span>
                            {product.lokasiKabupaten}, {product.lokasiProvinsi}
                          </span>
                        </p>
                        <p>
                          Bahan: {product.jenisKain} / Pewarna:{' '}
                          {product.jenisPewarna}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        <StatusBadge status={product.status} />
                        <LedgerStatusBadge recorded={hasDpp} />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-[#E6E1D8] bg-[#F7F5F0]/50 px-5 py-3">
                    <Link
                      to={`/dashboard/produk/${product.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Lihat Detail
                    </Link>
                    {hasDpp && (
                      <Link
                        to={`/dpp/${product.id}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                      >
                        <QrCode className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Lihat DPP
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
