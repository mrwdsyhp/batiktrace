import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Clock,
  Package,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import {
  LedgerStatusBadge,
  SimulationDataBadge,
  StatusBadge,
} from '../components/StatusBadge';
import { ConfirmModal } from '../components/ConfirmModal';

export const DashboardHome: React.FC = () => {
  const {
    products,
    ledger,
    isLoading,
    productHasDPP,
    loadDemoData,
    resetAllData,
  } = useBatik();

  const [resetModalOpen, setResetModalOpen] = useState(false);

  const stats = useMemo(() => {
    const total = products.length;
    const menunggu = products.filter(
      (p) => p.status === 'Menunggu Verifikasi'
    ).length;
    const terverifikasi = products.filter(
      (p) => p.status === 'Terverifikasi (Simulasi)'
    ).length;
    const memilikiDpp = products.filter((p) => productHasDPP(p.id)).length;

    return { total, menunggu, terverifikasi, memilikiDpp };
  }, [products, productHasDPP]);

  const chartData = useMemo(() => {
    const counts = {
      Draft: 0,
      Menunggu: 0,
      Perbaikan: 0,
      Terverifikasi: 0,
      Ditolak: 0,
      'Memiliki DPP': 0,
    };

    for (const p of products) {
      if (p.status === 'Draft') counts.Draft += 1;
      else if (p.status === 'Menunggu Verifikasi') counts.Menunggu += 1;
      else if (p.status === 'Perlu Perbaikan') counts.Perbaikan += 1;
      else if (p.status === 'Terverifikasi (Simulasi)')
        counts.Terverifikasi += 1;
      else if (p.status === 'Ditolak') counts.Ditolak += 1;
      if (productHasDPP(p.id)) counts['Memiliki DPP'] += 1;
    }

    return [
      { name: 'Draft', jumlah: counts.Draft, color: '#9E998E' },
      { name: 'Menunggu', jumlah: counts.Menunggu, color: '#B8964C' },
      { name: 'Perbaikan', jumlah: counts.Perbaikan, color: '#765442' },
      { name: 'Terverifikasi', jumlah: counts.Terverifikasi, color: '#77775F' },
      { name: 'Ditolak', jumlah: counts.Ditolak, color: '#8A302B' },
      { name: 'DPP Aktif', jumlah: counts['Memiliki DPP'], color: '#303E59' },
    ];
  }, [products, productHasDPP]);

  const latestProducts = useMemo(() => {
    return [...products]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 6);
  }, [products]);

  if (isLoading) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#303E59] border-t-transparent" />
          <p className="mt-3 text-xs font-medium text-[#6B675C]">
            Memuat ringkasan data...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-enter space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-[#E6E1D8] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
            Overview
          </h1>
          <p className="mt-1 text-[14px] text-[#6B675C]">
            Ringkasan pencatatan produk IKM, simulasi verifikasi, ledger
            SHA-256, dan penerbitan Digital Product Passport.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => loadDemoData(false)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[#6B675C]" strokeWidth={1.75} />
            Muat Data Demo
          </button>
          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#8A302B] transition-colors duration-150 hover:bg-[#FBEFEE]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            Reset Data
          </button>
          <Link
            to="/dashboard/tambah-produk"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
            Add Product
          </Link>
        </div>
      </div>

      {/* Stat Cards Grid (Mercury-inspired thin border & crisp numerals) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B675C]">
              Total Produk
            </span>
            <Package className="h-4 w-4 text-[#6B675C]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#26251F] tabular-nums">
            {stats.total}
          </p>
          <p className="mt-1 text-[11px] text-[#6B675C]">
            Tersimpan di LocalStorage
          </p>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B675C]">
              Menunggu Verifikasi
            </span>
            <Clock className="h-4 w-4 text-[#6B675C]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#26251F] tabular-nums">
            {stats.menunggu}
          </p>
          <Link
            to="/dashboard/verifikasi"
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#303E59] hover:underline"
          >
            <span>Buka antrean verifikasi</span>
            <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B675C]">
              Terverifikasi (Simulasi)
            </span>
            <ShieldCheck className="h-4 w-4 text-[#6B675C]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#26251F] tabular-nums">
            {stats.terverifikasi}
          </p>
          <p className="mt-1 text-[11px] text-[#6B675C]">
            Siap dicatat ke ledger
          </p>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B675C]">
              Produk Memiliki DPP
            </span>
            <QrCode className="h-4 w-4 text-[#6B675C]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#26251F] tabular-nums">
            {stats.memilikiDpp}
          </p>
          <p className="mt-1 text-[11px] text-[#6B675C] tabular-nums">
            {ledger.length} blok ledger SHA-256
          </p>
        </div>
      </div>

      {/* Chart & Workflow Guide */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#26251F]">
                Distribusi Status Produk
              </h2>
              <p className="text-xs text-[#6B675C]">
                Pembaruan otomatis berdasarkan data LocalStorage
              </p>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="flex h-60 flex-col items-center justify-center rounded-md border border-dashed border-[#E6E1D8] bg-[#F7F5F0] p-6 text-center">
              <Package className="h-6 w-6 text-[#6B675C]" strokeWidth={1.75} />
              <p className="mt-2 text-xs font-semibold text-[#26251F]">
                Belum ada data produk
              </p>
              <p className="mt-1 text-xs text-[#6B675C]">
                Klik &ldquo;Muat Data Demo&rdquo; atau tambahkan produk baru.
              </p>
            </div>
          ) : (
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 12, left: -20, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E6E1D8"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#6B675C', fontSize: 11 }}
                    axisLine={{ stroke: '#E6E1D8' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#6B675C', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#F7F5F0' }}
                    contentStyle={{
                      borderRadius: '6px',
                      borderColor: '#E6E1D8',
                      boxShadow: 'none',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="jumlah"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={42}
                    isAnimationActive={false}
                  >
                    {chartData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Clean Attio-like Stepper Card */}
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5 lg:col-span-4">
          <h2 className="text-sm font-semibold text-[#26251F]">
            Alur Demonstrasi KTI
          </h2>
          <p className="mt-1 text-xs text-[#6B675C]">
            Urutan pengujian alur ketertelusuran produk:
          </p>

          <ol className="mt-4 divide-y divide-[#E6E1D8] text-xs">
            <li className="flex items-start gap-3 py-2.5">
              <span className="text-[11px] font-semibold tabular-nums text-[#765442]">
                01
              </span>
              <div>
                <Link
                  to="/dashboard/tambah-produk"
                  className="font-medium text-[#26251F] hover:text-[#303E59] hover:underline"
                >
                  Input Data Produk
                </Link>
                <p className="mt-0.5 text-[11px] text-[#6B675C]">
                  Catat produk baru atau gunakan data simulasi.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 py-2.5">
              <span className="text-[11px] font-semibold tabular-nums text-[#765442]">
                02
              </span>
              <div>
                <Link
                  to="/dashboard/verifikasi"
                  className="font-medium text-[#26251F] hover:text-[#303E59] hover:underline"
                >
                  Simulasi Verifikasi
                </Link>
                <p className="mt-0.5 text-[11px] text-[#6B675C]">
                  Periksa 7 kriteria kelengkapan data IKM.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 py-2.5">
              <span className="text-[11px] font-semibold tabular-nums text-[#765442]">
                03
              </span>
              <div>
                <Link
                  to="/dashboard/ledger"
                  className="font-medium text-[#26251F] hover:text-[#303E59] hover:underline"
                >
                  Pencatatan Ledger SHA-256
                </Link>
                <p className="mt-0.5 text-[11px] text-[#6B675C]">
                  Hasilkan hash dan uji integritas rantai blok.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 py-2.5">
              <span className="text-[11px] font-semibold tabular-nums text-[#765442]">
                04
              </span>
              <div>
                <Link
                  to="/dpp/BT-0001"
                  className="font-medium text-[#26251F] hover:text-[#303E59] hover:underline"
                >
                  QR Code &amp; Public DPP
                </Link>
                <p className="mt-0.5 text-[11px] text-[#6B675C]">
                  Buka paspor publik dan verifikasi hash data.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>

      {/* Latest Products Table */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white">
        <div className="flex flex-col gap-2 border-b border-[#E6E1D8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              Produk Terbaru
            </h2>
            <p className="text-xs text-[#6B675C]">
              Daftar ringkas status pendaftaran, produsen, dan kesiapan DPP
            </p>
          </div>
          <Link
            to="/dashboard/produk"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#303E59] hover:underline"
          >
            <span>Lihat semua produk ({products.length})</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        {latestProducts.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-xs font-semibold text-[#26251F]">
              Tidak ada produk tersimpan.
            </p>
            <p className="mt-1 text-xs text-[#6B675C]">
              Klik &ldquo;Muat Data Demo&rdquo; atau tambahkan produk pertama.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E6E1D8] bg-[#F7F5F0]/70 text-[12px] font-semibold text-[#6B675C]">
                <tr>
                  <th className="px-5 py-3">Produk</th>
                  <th className="px-5 py-3">Produsen / IKM</th>
                  <th className="px-5 py-3">Jenis</th>
                  <th className="px-5 py-3">Tanggal</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Ledger</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D8]">
                {latestProducts.map((product) => {
                  const hasDpp = productHasDPP(product.id);
                  return (
                    <tr
                      key={product.id}
                      className="transition-colors duration-150 hover:bg-[#F7F5F0]/50"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.fotoProduk}
                            alt={product.namaProduk}
                            className="h-9 w-9 rounded-md border border-[#E6E1D8] object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <span className="text-[12px] font-semibold tabular-nums whitespace-nowrap text-[#303E59]">
                                {product.id}
                              </span>
                              {product.isSimulationData && (
                                <SimulationDataBadge />
                              )}
                            </div>
                            <p className="mt-0.5 font-medium text-[#26251F]">
                              {product.namaProduk}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[#26251F]">
                        {product.namaIKM}
                      </td>
                      <td className="px-5 py-3.5 text-[#6B675C]">
                        {product.jenisBatik}
                      </td>
                      <td className="px-5 py-3.5 text-[#6B675C] tabular-nums">
                        {new Date(product.createdAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={product.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <LedgerStatusBadge recorded={hasDpp} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            to={`/dashboard/produk/${product.id}`}
                            className="rounded-md border border-[#E6E1D8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                          >
                            Detail
                          </Link>
                          {hasDpp && (
                            <Link
                              to={`/dpp/${product.id}`}
                              className="rounded-md bg-[#303E59] px-2.5 py-1 text-[11px] font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                            >
                              DPP
                            </Link>
                          )}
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
        isOpen={resetModalOpen}
        title="Reset Seluruh Data Simulasi?"
        description="Tindakan ini akan menghapus seluruh data produk dan catatan ledger SHA-256 yang tersimpan di browser LocalStorage Anda. Anda dapat memuat ulang data demo kapan saja."
        confirmLabel="Ya, Reset Data"
        cancelLabel="Batal"
        onConfirm={() => {
          resetAllData();
          setResetModalOpen(false);
        }}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
};
