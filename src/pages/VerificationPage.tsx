import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Hash,
  RotateCcw,
  ShieldAlert,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import { BatikProduct, VerificationChecklist } from '../types/batik';
import { SimulationDataBadge, StatusBadge } from '../components/StatusBadge';

const CHECKLIST_ITEMS: {
  key: keyof VerificationChecklist;
  label: string;
}[] = [
  { key: 'identitasProduk', label: '1. Identitas produk telah diisi.' },
  { key: 'identitasProdusen', label: '2. Identitas produsen telah diisi.' },
  { key: 'informasiBahanBaku', label: '3. Informasi bahan baku tersedia.' },
  { key: 'informasiProsesProduksi', label: '4. Informasi proses produksi tersedia.' },
  { key: 'informasiKeberlanjutan', label: '5. Informasi keberlanjutan tersedia.' },
  { key: 'informasiPerawatan', label: '6. Informasi perawatan produk tersedia.' },
  {
    key: 'dokumenPendukung',
    label: '7. Dokumen pendukung telah diperiksa jika tersedia.',
  },
];

function computeInitialChecklist(product: BatikProduct): VerificationChecklist {
  const filled = (s: string) => Boolean(s && s.trim() && s !== 'Belum tersedia');
  return {
    identitasProduk:
      filled(product.namaProduk) &&
      filled(product.sku) &&
      filled(product.namaMotif),
    identitasProdusen:
      filled(product.namaIKM) &&
      filled(product.lokasiKabupaten) &&
      filled(product.lokasiProvinsi),
    informasiBahanBaku:
      filled(product.asalBahanBaku) || filled(product.sumberBahanPewarna),
    informasiProsesProduksi:
      filled(product.teknikProduksi) || filled(product.tahapanProduksi),
    informasiKeberlanjutan:
      filled(product.pengelolaanAirLimbah) ||
      filled(product.pengelolaanLimbahProduksi),
    informasiPerawatan:
      filled(product.petunjukPencucian) || filled(product.caraPenyimpanan),
    dokumenPendukung: product.dokumenPendukung.length > 0,
  };
}

export const VerificationPage: React.FC = () => {
  const { products, settings, verifyProduct, notify } = useBatik();

  const [tab, setTab] = useState<'pending' | 'all'>('pending');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [officerName, setOfficerName] = useState(settings.simulatedOfficerName);
  const [notes, setNotes] = useState('');
  const [checklist, setChecklist] = useState<VerificationChecklist>({
    identitasProduk: false,
    identitasProdusen: false,
    informasiBahanBaku: false,
    informasiProsesProduksi: false,
    informasiKeberlanjutan: false,
    informasiPerawatan: false,
    dokumenPendukung: false,
  });
  const [justVerifiedId, setJustVerifiedId] = useState<string | null>(null);

  const waitingProducts = useMemo(
    () => products.filter((p) => p.status === 'Menunggu Verifikasi'),
    [products]
  );

  const displayedList = useMemo(
    () => (tab === 'pending' ? waitingProducts : products),
    [tab, waitingProducts, products]
  );

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedId) ?? null,
    [products, selectedId]
  );

  const handleOpenInspect = (product: BatikProduct) => {
    setSelectedId(product.id);
    setJustVerifiedId(null);
    setOfficerName(settings.simulatedOfficerName);
    setNotes(product.latestVerification?.notes || '');
    setChecklist(
      product.latestVerification?.checklist ?? computeInitialChecklist(product)
    );
  };

  const handleToggleChecklist = (key: keyof VerificationChecklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDecision = (
    decision: 'Terverifikasi (Simulasi)' | 'Perlu Perbaikan' | 'Ditolak'
  ) => {
    if (!selectedProduct) return;

    if (
      (decision === 'Perlu Perbaikan' || decision === 'Ditolak') &&
      !notes.trim()
    ) {
      notify(
        'error',
        'Catatan wajib diisi',
        decision === 'Perlu Perbaikan'
          ? 'Petugas harus mengisi catatan perbaikan sebelum mengembalikan data.'
          : 'Petugas harus mengisi alasan penolakan sebelum menolak data.'
      );
      return;
    }

    if (decision === 'Terverifikasi (Simulasi)') {
      const mandatoryKeys: (keyof VerificationChecklist)[] = [
        'identitasProduk',
        'identitasProdusen',
        'informasiBahanBaku',
        'informasiProsesProduksi',
        'informasiKeberlanjutan',
        'informasiPerawatan',
      ];
      const unchecked = mandatoryKeys.some((k) => !checklist[k]);
      if (unchecked) {
        notify(
          'warning',
          'Checklist belum lengkap',
          'Pastikan poin 1 sampai 6 pada checklist pemeriksaan telah dicentang sebelum menyetujui verifikasi.'
        );
        return;
      }
    }

    verifyProduct(
      selectedProduct.id,
      decision,
      officerName,
      notes ||
        'Kelengkapan data produk telah diperiksa dalam skenario simulasi pendamping IKM.',
      checklist
    );

    if (decision === 'Terverifikasi (Simulasi)') {
      setJustVerifiedId(selectedProduct.id);
      notify(
        'success',
        'Verifikasi Simulasi Disetujui',
        `${selectedProduct.id} kini berstatus Terverifikasi (Simulasi) dan siap dicatat ke Ledger SHA-256.`
      );
    } else if (decision === 'Perlu Perbaikan') {
      setSelectedId(null);
      notify(
        'warning',
        'Dikembalikan untuk Perbaikan',
        `Catatan perbaikan telah dikirim untuk ${selectedProduct.id}.`
      );
    } else {
      setSelectedId(null);
      notify(
        'info',
        'Data Ditolak (Simulasi)',
        `Status ${selectedProduct.id} diperbarui menjadi Ditolak.`
      );
    }
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#765442]">
              Peran Petugas / Lembaga Pendamping
            </p>
            <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
              Verification
            </h1>
          </div>

          <div className="inline-flex rounded-md border border-[#E6E1D8] bg-white p-1">
            <button
              type="button"
              onClick={() => setTab('pending')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                tab === 'pending'
                  ? 'bg-[#303E59] text-white'
                  : 'text-[#6B675C] hover:text-[#26251F]'
              }`}
            >
              Menunggu ({waitingProducts.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('all')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                tab === 'all'
                  ? 'bg-[#303E59] text-white'
                  : 'text-[#6B675C] hover:text-[#26251F]'
              }`}
            >
              Semua Produk ({products.length})
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#E6E1D8] bg-white p-3.5 text-xs text-[#6B675C]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]" strokeWidth={1.75} />
          <p>
            Verifikasi pada halaman ini merupakan{' '}
            <strong className="text-[#26251F]">
              simulasi peran kelembagaan
            </strong>{' '}
            dan bukan verifikasi resmi oleh instansi pemerintah.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Product Queue */}
        <div className="space-y-3 lg:col-span-5">
          {displayedList.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E6E1D8] bg-white p-8 text-center">
              <ClipboardCheck
                className="mx-auto h-7 w-7 text-[#6B675C]"
                strokeWidth={1.75}
              />
              <p className="mt-2.5 text-xs font-semibold text-[#26251F]">
                Tidak ada produk pada daftar ini
              </p>
              <p className="mt-1 text-xs text-[#6B675C]">
                {tab === 'pending'
                  ? 'Semua pengajuan produk sudah diperiksa, atau tambahkan produk baru untuk diuji.'
                  : 'Belum ada data produk di penyimpanan lokal.'}
              </p>
              <Link
                to="/dashboard/tambah-produk"
                className="mt-4 inline-block rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white"
              >
                Add Product
              </Link>
            </div>
          ) : (
            displayedList.map((product) => {
              const isSelected = selectedProduct?.id === product.id;
              return (
                <div
                  key={product.id}
                  className={`rounded-lg border bg-white p-4 transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#303E59] ring-1 ring-[#303E59]'
                      : 'border-[#E6E1D8] hover:border-[#6B675C]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[12px] font-semibold tabular-nums text-[#303E59]">
                          {product.id}
                        </span>
                        {product.isSimulationData && <SimulationDataBadge />}
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-[#26251F]">
                        {product.namaProduk}
                      </h3>
                      <p className="text-xs text-[#6B675C]">
                        {product.namaIKM} —{' '}
                        {new Date(product.createdAt).toLocaleDateString(
                          'id-ID',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}
                      </p>
                    </div>
                    <StatusBadge status={product.status} />
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs text-[#6B675C]">
                    {product.jenisBatik}, Motif {product.namaMotif}, Kain{' '}
                    {product.jenisKain}, Pewarna {product.jenisPewarna}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#E6E1D8] pt-3">
                    <span className="text-[11px] text-[#6B675C]">
                      {product.lokasiKabupaten}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenInspect(product)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                    >
                      <FileSearch className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Periksa Data
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Inspection Workspace */}
        <div className="lg:col-span-7">
          {!selectedProduct ? (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed border-[#E6E1D8] bg-white p-8 text-center">
              <UserCheck className="h-8 w-8 text-[#6B675C]" strokeWidth={1.75} />
              <h2 className="mt-3 text-sm font-semibold text-[#26251F]">
                Pilih Produk untuk Diperiksa
              </h2>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#6B675C]">
                Tekan tombol <strong>&ldquo;Periksa Data&rdquo;</strong> pada
                salah satu produk di sebelah kiri untuk membuka ringkasan data
                dan checklist pemeriksaan petugas simulasi.
              </p>
            </div>
          ) : (
            <div className="space-y-5 rounded-lg border border-[#E6E1D8] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6E1D8] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tabular-nums text-[#303E59]">
                      {selectedProduct.id}
                    </span>
                    <StatusBadge status={selectedProduct.status} />
                  </div>
                  <h2 className="mt-1.5 text-lg font-semibold text-[#26251F]">
                    {selectedProduct.namaProduk}
                  </h2>
                  <p className="text-xs text-[#6B675C]">
                    {selectedProduct.namaIKM} —{' '}
                    {selectedProduct.lokasiKabupaten},{' '}
                    {selectedProduct.lokasiProvinsi}
                  </p>
                </div>

                <Link
                  to={`/dashboard/produk/${selectedProduct.id}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#303E59] hover:underline"
                >
                  <span>Lihat Detail</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>

              {justVerifiedId === selectedProduct.id && (
                <div className="flex flex-col gap-3 rounded-md border border-[#CFE3D6] bg-[#EEF5F0] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5 text-xs text-[#23533A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <div>
                      <p className="font-semibold">
                        Verifikasi Simulasi Berhasil Disetujui
                      </p>
                      <p className="mt-0.5">
                        Langkah berikutnya: buka menu Ledger untuk membuat
                        catatan hash SHA-256.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/dashboard/ledger"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                  >
                    <Hash className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Buka Ledger
                  </Link>
                </div>
              )}

              {/* Summary Grid */}
              <div className="grid grid-cols-1 gap-3 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-semibold text-[#26251F]">
                    Bahan &amp; Pewarna
                  </span>
                  <p className="mt-0.5 text-[#6B675C]">
                    {selectedProduct.jenisKain} — Pewarna{' '}
                    {selectedProduct.jenisPewarna} (
                    {selectedProduct.sumberBahanPewarna})
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-[#26251F]">
                    Proses &amp; Air
                  </span>
                  <p className="mt-0.5 text-[#6B675C]">
                    {selectedProduct.teknikProduksi} — Air:{' '}
                    {selectedProduct.perkiraanPenggunaanAirLiter !== null
                      ? `${selectedProduct.perkiraanPenggunaanAirLiter} L`
                      : 'Belum tersedia'}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-[#26251F]">
                    Keberlanjutan
                  </span>
                  <p className="mt-0.5 text-[#6B675C]">
                    Pewarna alami: {selectedProduct.penggunaanPewarnaAlami} —{' '}
                    {selectedProduct.pengelolaanAirLimbah}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-[#26251F]">
                    Perawatan &amp; Dokumen
                  </span>
                  <p className="mt-0.5 text-[#6B675C]">
                    {selectedProduct.petunjukPencucian} — Dokumen:{' '}
                    {selectedProduct.dokumenPendukung.length} berkas
                  </p>
                </div>
              </div>

              {/* 7-Item Checklist */}
              <div>
                <h3 className="text-[11px] font-semibold tracking-wider text-[#6B675C] uppercase">
                  Checklist Pemeriksaan Petugas (7 Kriteria)
                </h3>
                <div className="mt-2.5 space-y-1.5">
                  {CHECKLIST_ITEMS.map((item) => (
                    <label
                      key={item.key}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-[#E6E1D8] px-3.5 py-2.5 text-xs transition-colors duration-150 hover:bg-[#F7F5F0]"
                    >
                      <input
                        type="checkbox"
                        checked={checklist[item.key]}
                        onChange={() => handleToggleChecklist(item.key)}
                        className="h-4 w-4 rounded border-[#E6E1D8] text-[#303E59] focus:ring-[#303E59]"
                      />
                      <span className="font-medium text-[#26251F]">
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-[#26251F]">
                    Nama Petugas Simulasi
                  </label>
                  <input
                    type="text"
                    value={officerName}
                    onChange={(e) => setOfficerName(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#E6E1D8] px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#26251F]">
                    Catatan Pemeriksaan / Perbaikan / Penolakan
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Wajib diisi jika dikembalikan atau ditolak"
                    className="mt-1.5 w-full rounded-md border border-[#E6E1D8] px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E6E1D8] pt-4">
                <button
                  type="button"
                  onClick={() => handleDecision('Ditolak')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#EED0CD] bg-[#FBEFEE] px-3.5 py-2 text-xs font-medium text-[#8A302B] transition-colors duration-150 hover:bg-[#F6DFDD]"
                >
                  <XCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Tolak Data
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision('Perlu Perbaikan')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#EADBB3] bg-[#FBF6E8] px-3.5 py-2 text-xs font-medium text-[#7D5D1E] transition-colors duration-150 hover:bg-[#F5EBD0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Kembalikan untuk Perbaikan
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision('Terverifikasi (Simulasi)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Setujui Verifikasi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
