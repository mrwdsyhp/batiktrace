import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ClipboardCheck,
  Edit,
  Hash,
  Layers,
  Leaf,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import {
  LedgerStatusBadge,
  SimulationDataBadge,
  StatusBadge,
} from '../components/StatusBadge';
import { QRCodeCard } from '../components/QRCodeCard';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const {
    getProductById,
    getProductLedgerBlocks,
    getLatestProductBlock,
    needsNewLedgerVersion,
    recordProductToLedger,
    notify,
  } = useBatik();

  const product = productId ? getProductById(productId) : undefined;
  const blocks = productId ? getProductLedgerBlocks(productId) : [];
  const latestBlock = productId ? getLatestProductBlock(productId) : undefined;

  const [needsUpdate, setNeedsUpdate] = useState(false);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    let active = true;
    async function check() {
      if (!product) return;
      const needed = await needsNewLedgerVersion(product);
      if (active) setNeedsUpdate(needed);
    }
    check();
    return () => {
      active = false;
    };
  }, [product, blocks.length, needsNewLedgerVersion]);

  if (!product) {
    return (
      <div className="rounded-lg border border-[#E6E1D8] bg-white p-10 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-[#8A302B]" strokeWidth={1.75} />
        <h1 className="mt-3 text-base font-semibold text-[#26251F]">
          Produk Tidak Ditemukan
        </h1>
        <p className="mt-1 text-xs text-[#6B675C]">
          Data produk dengan ID <span className="font-semibold">{productId}</span>{' '}
          tidak tersedia di LocalStorage.
        </p>
        <Link
          to="/dashboard/produk"
          className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Kembali ke Products
        </Link>
      </div>
    );
  }

  const handleRecordNow = async () => {
    setRecording(true);
    try {
      const newBlock = await recordProductToLedger(product.id);
      notify(
        'success',
        'Catatan Digital SHA-256 Dibuat',
        `Blok #${newBlock.blockNumber} (${newBlock.transactionId}) berhasil dicatat ke Ledger.`
      );
      setNeedsUpdate(false);
    } catch (err) {
      notify(
        'error',
        'Gagal mencatat ke ledger',
        err instanceof Error ? err.message : 'Terjadi kesalahan.'
      );
    } finally {
      setRecording(false);
    }
  };

  const displayVal = (val: string | number | null | undefined) => {
    if (val === null || val === undefined || String(val).trim() === '') {
      return 'Belum tersedia';
    }
    return String(val);
  };

  return (
    <div className="animate-enter space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/dashboard/produk"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B675C] transition-colors duration-150 hover:text-[#26251F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Kembali ke Products
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/dashboard/edit-produk/${product.id}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
          >
            <Edit className="h-3.5 w-3.5" strokeWidth={1.75} />
            Edit Data
          </Link>

          {product.status === 'Menunggu Verifikasi' && (
            <Link
              to="/dashboard/verifikasi"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#EADBB3] bg-[#FBF6E8] px-3 py-1.5 text-xs font-medium text-[#7D5D1E] transition-colors duration-150 hover:bg-[#F5EBD0]"
            >
              <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              Periksa di Verifikasi
            </Link>
          )}

          {product.status === 'Terverifikasi (Simulasi)' &&
            (!latestBlock || needsUpdate) && (
              <button
                type="button"
                disabled={recording}
                onClick={handleRecordNow}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43] disabled:opacity-60"
              >
                <Hash className="h-3.5 w-3.5" strokeWidth={1.75} />
                {recording ? 'Menghitung SHA-256...' : 'Buat Catatan Digital'}
              </button>
            )}
        </div>
      </div>

      {/* Product Header Card */}
      <div className="no-print rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <img
              src={product.fotoProduk}
              alt={product.namaProduk}
              className="h-52 w-full rounded-md border border-[#E6E1D8] object-cover"
            />
          </div>

          <div className="space-y-3 md:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-2 py-0.5 text-xs font-semibold tabular-nums text-[#26251F]">
                {product.id}
              </span>
              <span className="text-xs font-medium text-[#6B675C]">
                SKU: {product.sku}
              </span>
              {product.isSimulationData && <SimulationDataBadge />}
              <StatusBadge status={product.status} />
              <LedgerStatusBadge
                recorded={Boolean(latestBlock)}
                needsUpdate={Boolean(latestBlock) && needsUpdate}
              />
            </div>

            <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
              {product.namaProduk}
            </h1>

            <p className="text-[14px] leading-relaxed text-[#6B675C]">
              {displayVal(product.deskripsi)}
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-2 text-xs sm:grid-cols-3">
              <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3">
                <span className="text-[11px] text-[#6B675C]">Produsen / IKM</span>
                <p className="mt-0.5 font-medium text-[#26251F]">
                  {product.namaIKM}
                </p>
              </div>
              <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3">
                <span className="text-[11px] text-[#6B675C]">Jenis &amp; Motif</span>
                <p className="mt-0.5 font-medium text-[#26251F]">
                  {product.jenisBatik} / {product.namaMotif}
                </p>
              </div>
              <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3">
                <span className="flex items-center gap-1 text-[11px] text-[#6B675C]">
                  <MapPin className="h-3 w-3" strokeWidth={1.75} /> Lokasi Produksi
                </span>
                <p className="mt-0.5 font-medium text-[#26251F]">
                  {product.lokasiKabupaten}, {product.lokasiProvinsi}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code & Ledger Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <QRCodeCard product={product} latestBlock={latestBlock} />
        </div>

        <div className="no-print space-y-4 lg:col-span-7">
          <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#26251F]">
              <ShieldCheck className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
              Status &amp; Riwayat Verifikasi (Simulasi)
            </h2>

            {product.latestVerification ? (
              <div className="mt-3 space-y-1.5 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5 text-xs">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-medium text-[#26251F]">
                    Petugas Simulasi: {product.latestVerification.officerName}
                  </span>
                  <span className="text-[#6B675C] tabular-nums">
                    {new Date(
                      product.latestVerification.verifiedAt
                    ).toLocaleString('id-ID')}
                  </span>
                </div>
                <p className="text-[#6B675C]">
                  Catatan:{' '}
                  {product.latestVerification.notes || 'Tidak ada catatan.'}
                </p>
              </div>
            ) : (
              <p className="mt-2.5 text-xs text-[#6B675C]">
                Produk ini belum melalui proses simulasi verifikasi petugas.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#26251F]">
                <Hash className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
                Catatan Ledger SHA-256 ({blocks.length} Versi)
              </h2>
              <Link
                to="/dashboard/ledger"
                className="text-xs font-medium text-[#303E59] hover:underline"
              >
                Buka Ledger
              </Link>
            </div>

            {blocks.length === 0 ? (
              <p className="mt-2.5 text-xs text-[#6B675C]">
                Belum ada catatan digital pada ledger simulasi untuk produk ini.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {blocks.map((b) => (
                  <div
                    key={b.transactionId}
                    className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#26251F]">
                        Blok #{b.blockNumber} (Versi {b.version}) —{' '}
                        <span className="font-medium text-[#303E59]">
                          {b.transactionId}
                        </span>
                      </span>
                      <span className="text-[#6B675C] tabular-nums">
                        {new Date(b.timestamp).toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-2 break-all rounded border border-[#E6E1D8] bg-white p-2 font-mono text-[11px] text-[#26251F]">
                      SHA-256: {b.dataHash}
                    </p>
                    <p className="mt-1 break-all font-mono text-[10px] text-[#6B675C]">
                      Previous Hash: {b.previousHash}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Attributes */}
      <div className="no-print grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
            <Layers className="h-4 w-4 text-[#765442]" strokeWidth={1.75} />
            Bahan Baku &amp; Material
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Jenis Kain</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.jenisKain)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Asal Bahan Baku</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.asalBahanBaku)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Jenis Malam</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.jenisMalam)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Jenis Pewarna</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.jenisPewarna)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Sumber Pewarna</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.sumberBahanPewarna)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B675C]">Bahan Tambahan</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.keteranganBahanTambahan)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
            <Package className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
            Proses Produksi
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Teknik Produksi</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.teknikProduksi)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Tahapan Produksi</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.tahapanProduksi)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Perkiraan Air</dt>
              <dd className="text-right font-medium text-[#26251F] tabular-nums">
                {product.perkiraanPenggunaanAirLiter !== null
                  ? `${product.perkiraanPenggunaanAirLiter} Liter`
                  : 'Belum tersedia'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Penggunaan Energi</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.informasiPenggunaanEnergi)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B675C]">Pengelolaan Limbah</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.informasiPengelolaanLimbah)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
            <Leaf className="h-4 w-4 text-[#77775F]" strokeWidth={1.75} />
            Informasi Keberlanjutan
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Pewarna Alami</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {product.penggunaanPewarnaAlami}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Pengelolaan Air Limbah</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.pengelolaanAirLimbah)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Limbah Produksi</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.pengelolaanLimbahProduksi)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Efisiensi Energi</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.praktikEfisiensiEnergi)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B675C]">Potensi Daur Ulang</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.informasiDaurUlang)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
          <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
            <Sparkles className="h-4 w-4 text-[#765442]" strokeWidth={1.75} />
            Perawatan &amp; Dokumen
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Pencucian</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.petunjukPencucian)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Suhu Setrika</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.suhuPenyetrikaan)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
              <dt className="text-[#6B675C]">Penyimpanan</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {displayVal(product.caraPenyimpanan)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B675C]">Dokumen Pendukung</dt>
              <dd className="text-right font-medium text-[#26251F]">
                {product.dokumenPendukung.length > 0
                  ? `${product.dokumenPendukung.length} berkas (bukti pendukung non-resmi)`
                  : 'Belum tersedia'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};
