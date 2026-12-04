import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit,
  Eye,
  Plus,
  QrCode,
  Search,
  Trash2,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import {
  LedgerStatusBadge,
  SimulationDataBadge,
  StatusBadge,
} from '../components/StatusBadge';
import { ConfirmModal } from '../components/ConfirmModal';
import { BatikType, ProductStatus } from '../types/batik';

export const DashboardProductsPage: React.FC = () => {
  const { products, productHasDPP, deleteProduct } = useBatik();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | BatikType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ProductStatus>('ALL');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.namaProduk.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.namaIKM.toLowerCase().includes(q) ||
        p.namaMotif.toLowerCase().includes(q);
      const matchesType = typeFilter === 'ALL' || p.jenisBatik === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [products, search, typeFilter, statusFilter]);

  return (
    <div className="animate-enter space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E6E1D8] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
            Products
          </h1>
          <p className="mt-1 text-[14px] text-[#6B675C]">
            Kelola data produk batik IKM, perbarui entri draft/perbaikan, dan
            pantau kesiapan Digital Product Passport.
          </p>
        </div>

        <Link
          to="/dashboard/tambah-produk"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
          Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#E6E1D8] bg-white p-3.5 sm:grid-cols-3">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B675C]"
            strokeWidth={1.75}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama produk, ID, motif, atau IKM..."
            className="w-full rounded-md border border-[#E6E1D8] bg-white py-2 pl-8.5 pr-3 text-xs text-[#26251F] placeholder:text-[#6B675C]/70 focus:border-[#303E59] focus:outline-none"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'ALL' | BatikType)}
          className="rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
        >
          <option value="ALL">Semua Jenis Batik</option>
          <option value="Batik Tulis">Batik Tulis</option>
          <option value="Batik Cap">Batik Cap</option>
          <option value="Batik Kombinasi">Batik Kombinasi</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'ALL' | ProductStatus)
          }
          className="rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
        >
          <option value="ALL">Semua Status Verifikasi</option>
          <option value="Draft">Draft</option>
          <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
          <option value="Perlu Perbaikan">Perlu Perbaikan</option>
          <option value="Terverifikasi (Simulasi)">
            Terverifikasi (Simulasi)
          </option>
          <option value="Ditolak">Ditolak</option>
        </select>
      </div>

      {/* Product Table */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-xs font-semibold text-[#26251F]">
              Tidak ada produk yang sesuai filter
            </p>
            <p className="mt-1 text-xs text-[#6B675C]">
              Ubah kata kunci pencarian atau tambahkan produk batik baru.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E6E1D8] bg-[#F7F5F0]/70 text-[12px] font-semibold text-[#6B675C]">
                <tr>
                  <th className="px-5 py-3">Identitas Produk</th>
                  <th className="px-5 py-3">Produsen / Lokasi</th>
                  <th className="px-5 py-3">Material</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Ledger</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D8]">
                {filtered.map((p) => {
                  const hasDpp = productHasDPP(p.id);
                  return (
                    <tr
                      key={p.id}
                      className="transition-colors duration-150 hover:bg-[#F7F5F0]/50"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.fotoProduk}
                            alt={p.namaProduk}
                            className="h-10 w-10 rounded-md border border-[#E6E1D8] object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <span className="text-[12px] font-semibold tabular-nums whitespace-nowrap text-[#303E59]">
                                {p.id}
                              </span>
                              {p.isSimulationData && <SimulationDataBadge />}
                            </div>
                            <p className="mt-0.5 font-medium text-[#26251F]">
                              {p.namaProduk}
                            </p>
                            <p className="text-[11px] text-[#6B675C]">
                              {p.jenisBatik} — Motif {p.namaMotif}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#26251F]">
                          {p.namaIKM}
                        </p>
                        <p className="text-[11px] text-[#6B675C]">
                          {p.lokasiKabupaten}, {p.lokasiProvinsi}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-[#26251F]">
                        <p>{p.jenisKain}</p>
                        <p className="text-[11px] text-[#6B675C]">
                          Pewarna {p.jenisPewarna}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <LedgerStatusBadge recorded={hasDpp} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            to={`/dashboard/produk/${p.id}`}
                            className="inline-flex items-center gap-1 rounded-md border border-[#E6E1D8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                          >
                            <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                            Detail
                          </Link>
                          <Link
                            to={`/dashboard/edit-produk/${p.id}`}
                            className="inline-flex items-center rounded-md border border-[#E6E1D8] bg-white p-1.5 text-[#6B675C] transition-colors duration-150 hover:bg-[#F2EFE8] hover:text-[#26251F]"
                            title="Edit produk"
                          >
                            <Edit className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </Link>
                          {hasDpp && (
                            <Link
                              to={`/dpp/${p.id}`}
                              className="inline-flex items-center rounded-md bg-[#303E59] p-1.5 text-white transition-colors duration-150 hover:bg-[#232E43]"
                              title="Buka DPP Publik"
                            >
                              <QrCode className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </Link>
                          )}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p.id)}
                            className="rounded-md p-1.5 text-[#6B675C] transition-colors duration-150 hover:bg-[#FBEFEE] hover:text-[#8A302B]"
                            title="Hapus produk"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Hapus Produk?"
        description={`Apakah Anda yakin ingin menghapus produk ${deleteTarget} dari daftar LocalStorage? Riwayat blok ledger historis yang sudah tercatat tetap dipertahankan sebagai jejak audit simulasi.`}
        confirmLabel="Hapus Produk"
        cancelLabel="Batal"
        onConfirm={() => {
          if (deleteTarget) deleteProduct(deleteTarget);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
