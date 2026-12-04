import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Factory,
  Hash,
  Info,
  Layers,
  Leaf,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Sparkles,
} from 'lucide-react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { useBatik } from '../context/BatikContext';
import { SimulationDataBadge, StatusBadge } from '../components/StatusBadge';
import { verifyProductIntegrity } from '../utils/crypto';
import { LedgerBlock } from '../types/batik';

export const PublicDppPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { getProductById, ledger, isLoading } = useBatik();

  const product = productId ? getProductById(productId) : undefined;

  const [verifying, setVerifying] = useState(false);
  const [integrityState, setIntegrityState] = useState<{
    hasRecord: boolean;
    chainValid: boolean;
    dataMatches: boolean;
    computedHash: string;
    recordedHash: string | null;
    latestBlock: LedgerBlock | null;
    message: string;
  } | null>(null);
  const [manualCheckTriggered, setManualCheckTriggered] = useState(false);

  useEffect(() => {
    let active = true;
    async function runInitialCheck() {
      if (!product) return;
      const result = await verifyProductIntegrity(product, ledger);
      if (active) setIntegrityState(result);
    }
    runInitialCheck();
    return () => {
      active = false;
    };
  }, [product, ledger]);

  const handleManualCheck = async () => {
    if (!product) return;
    setVerifying(true);
    try {
      const result = await verifyProductIntegrity(product, ledger);
      setIntegrityState(result);
      setManualCheckTriggered(true);
    } finally {
      setVerifying(false);
    }
  };

  const val = (v: string | number | null | undefined, suffix = '') => {
    if (v === null || v === undefined || String(v).trim() === '') {
      return 'Belum tersedia';
    }
    return `${v}${suffix}`;
  };

  const currentDppUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `http://localhost:5173/dpp/${productId}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#26251F]">
      <PublicNavbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D8] pb-4">
          <Link
            to="/produk"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B675C] transition-colors duration-150 hover:text-[#26251F]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Kembali ke Daftar Produk
          </Link>
          <span className="text-[13px] font-medium text-[#765442]">
            Digital Product Passport
          </span>
        </div>

        {isLoading ? (
          <div className="rounded-lg border border-[#E6E1D8] bg-white p-12 text-center text-xs text-[#6B675C]">
            Memuat Digital Product Passport...
          </div>
        ) : !product ? (
          <div className="rounded-lg border border-[#E6E1D8] bg-white p-12 text-center">
            <AlertTriangle
              className="mx-auto h-8 w-8 text-[#8A302B]"
              strokeWidth={1.75}
            />
            <h1 className="mt-3 text-[24px] font-semibold text-[#26251F]">
              Digital Product Passport Tidak Ditemukan
            </h1>
            <p className="mt-2 text-[14px] text-[#6B675C]">
              Produk dengan ID{' '}
              <span className="font-semibold tabular-nums text-[#26251F]">
                {productId}
              </span>{' '}
              tidak tersedia di penyimpanan lokal perangkat ini.
            </p>
            <Link
              to="/produk"
              className="mt-6 inline-block rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white"
            >
              Lihat Produk Tersedia
            </Link>
          </div>
        ) : (
          <div className="animate-enter space-y-6">
            {/* A. Header Produk */}
            <section className="overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D8] bg-[#F7F5F0] px-6 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-[12px] font-medium text-[#6B675C]">
                    Dokumen Identitas Produk
                  </span>
                  {product.isSimulationData && <SimulationDataBadge />}
                </div>
                <span className="text-[13px] font-semibold tabular-nums text-[#26251F]">
                  ID: {product.id}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-md border border-[#E6E1D8] bg-[#F2EFE8]">
                    <img
                      src={product.fotoProduk}
                      alt={product.namaProduk}
                      className="h-60 w-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-medium text-[#26251F]">
                      {product.jenisBatik}
                    </span>
                    <StatusBadge status={product.status} />
                  </div>

                  <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[34px]">
                    {product.namaProduk}
                  </h1>

                  <p className="text-[15px] leading-[1.6] text-[#6B675C]">
                    {val(product.deskripsi)}
                  </p>

                  <div className="grid grid-cols-1 gap-3 border-t border-[#E6E1D8] pt-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <Factory
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]"
                        strokeWidth={1.75}
                      />
                      <div className="text-xs">
                        <span className="text-[11px] text-[#6B675C]">
                          Produsen / IKM
                        </span>
                        <p className="font-medium text-[#26251F]">
                          {product.namaIKM}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#303E59]"
                        strokeWidth={1.75}
                      />
                      <div className="text-xs">
                        <span className="text-[11px] text-[#6B675C]">
                          Lokasi Produksi
                        </span>
                        <p className="font-medium text-[#26251F]">
                          {product.lokasiKabupaten}, {product.lokasiProvinsi}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* B & C. Identitas & Asal Produk + Informasi Material */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
                <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
                  <Factory className="h-4 w-4 text-[#765442]" strokeWidth={1.75} />
                  Identitas dan Asal Produk
                </h2>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Nama IKM</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.namaIKM)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Lokasi Produksi</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {product.lokasiDesa !== 'Belum tersedia'
                        ? `${product.lokasiDesa}, `
                        : ''}
                      {product.lokasiKabupaten}, {product.lokasiProvinsi}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Motif Batik</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.namaMotif)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Teknik Pembuatan</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.teknikProduksi)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B675C]">Tahun Produksi</dt>
                    <dd className="text-right font-medium text-[#26251F] tabular-nums">
                      {val(product.tahunProduksi)}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
                <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
                  <Layers className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
                  Informasi Material
                </h2>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Jenis Kain</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.jenisKain)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Asal Bahan Baku</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.asalBahanBaku)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Jenis Pewarna</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.jenisPewarna)} ({val(product.sumberBahanPewarna)})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Jenis Malam / Lilin</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.jenisMalam)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B675C]">Bahan Tambahan</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.keteranganBahanTambahan)}
                    </dd>
                  </div>
                </dl>
              </section>
            </div>

            {/* D & E. Proses Produksi + Keberlanjutan */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
                <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
                  <Droplets className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
                  Informasi Proses Produksi
                </h2>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Teknik Produksi</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.teknikProduksi)}
                    </dd>
                  </div>
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Tahapan Produksi</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.tahapanProduksi)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Perkiraan Penggunaan Air</dt>
                    <dd className="text-right font-medium text-[#26251F] tabular-nums">
                      {val(product.perkiraanPenggunaanAirLiter, ' Liter')}
                    </dd>
                  </div>
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Pengelolaan Limbah</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.informasiPengelolaanLimbah)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B675C]">Penggunaan Energi</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.informasiPenggunaanEnergi)}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
                <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
                  <Leaf className="h-4 w-4 text-[#77775F]" strokeWidth={1.75} />
                  Informasi Keberlanjutan
                </h2>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Penggunaan Pewarna Alami</dt>
                    <dd className="text-right font-medium text-[#26251F]">
                      {val(product.penggunaanPewarnaAlami)}
                    </dd>
                  </div>
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Pengelolaan Air Limbah</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.pengelolaanAirLimbah)}
                    </dd>
                  </div>
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">
                      Pengelolaan Limbah Produksi
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.pengelolaanLimbahProduksi)}
                    </dd>
                  </div>
                  <div className="border-b border-[#E6E1D8] pb-2">
                    <dt className="text-[#6B675C]">Efisiensi Energi</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.praktikEfisiensiEnergi)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B675C]">Informasi Daur Ulang</dt>
                    <dd className="mt-0.5 font-medium text-[#26251F]">
                      {val(product.informasiDaurUlang)}
                    </dd>
                  </div>
                </dl>
              </section>
            </div>

            {/* F. Informasi Perawatan */}
            <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
              <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B675C] uppercase">
                <Sparkles className="h-4 w-4 text-[#765442]" strokeWidth={1.75} />
                Informasi Perawatan Produk
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4">
                  <span className="font-semibold text-[#26251F]">
                    Cara Mencuci
                  </span>
                  <p className="mt-1 leading-relaxed text-[#6B675C]">
                    {val(product.petunjukPencucian)}
                  </p>
                </div>
                <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4">
                  <span className="font-semibold text-[#26251F]">
                    Suhu Penyetrikaan
                  </span>
                  <p className="mt-1 leading-relaxed text-[#6B675C]">
                    {val(product.suhuPenyetrikaan)}
                  </p>
                </div>
                <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4">
                  <span className="font-semibold text-[#26251F]">
                    Cara Penyimpanan
                  </span>
                  <p className="mt-1 leading-relaxed text-[#6B675C]">
                    {val(product.caraPenyimpanan)}
                  </p>
                </div>
              </div>
            </section>

            {/* G. Digital Verification */}
            <section className="rounded-lg border border-[#E6E1D8] bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-[#E6E1D8] pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[12px] font-medium text-[#303E59]">
                    Audit Kriptografi Lokal (Simulasi)
                  </p>
                  <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.015em] text-[#26251F] sm:text-[24px]">
                    Digital Verification &amp; Integritas Ledger
                  </h2>
                </div>

                <button
                  type="button"
                  disabled={verifying}
                  onClick={handleManualCheck}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43] disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  {verifying
                    ? 'Memeriksa Hash SHA-256...'
                    : 'Periksa Integritas Data'}
                </button>
              </div>

              {!integrityState?.hasRecord || !integrityState.latestBlock ? (
                <div className="mt-5 flex items-start gap-3 rounded-md border border-[#EADBB3] bg-[#FBF6E8] p-4 text-xs text-[#7D5D1E]">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-semibold">
                      Belum Memiliki Catatan Ledger Digital
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Produk ini belum tercatat pada simulasi ledger SHA-256.
                      Halaman ini tidak menampilkan bukti pencatatan digital
                      sebelum verifikasi simulasi dan pencatatan hash selesai
                      dilakukan.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-9">
                    <div
                      className={`flex items-start gap-2.5 rounded-md border p-4 text-xs ${
                        integrityState.chainValid && integrityState.dataMatches
                          ? 'border-[#CFE3D6] bg-[#EEF5F0] text-[#23533A]'
                          : 'border-[#EED0CD] bg-[#FBEFEE] text-[#8A302B]'
                      }`}
                    >
                      {integrityState.chainValid &&
                      integrityState.dataMatches ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                        />
                      ) : (
                        <ShieldX
                          className="mt-0.5 h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                        />
                      )}
                      <div>
                        <p className="font-semibold">{integrityState.message}</p>
                        {manualCheckTriggered && (
                          <p className="mt-0.5 text-[11px] opacity-85">
                            Pemeriksaan ulang hash SHA-256 langsung di browser
                            selesai dijalankan via Web Crypto API.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                      <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5">
                        <span className="text-[11px] text-[#6B675C]">
                          ID Transaksi Simulasi
                        </span>
                        <p className="mt-0.5 font-semibold tabular-nums text-[#26251F]">
                          {integrityState.latestBlock.transactionId} (Blok #
                          {integrityState.latestBlock.blockNumber})
                        </p>
                      </div>
                      <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5">
                        <span className="text-[11px] text-[#6B675C]">
                          Waktu Pencatatan
                        </span>
                        <p className="mt-0.5 font-medium text-[#26251F] tabular-nums">
                          {new Date(
                            integrityState.latestBlock.timestamp
                          ).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5 text-xs">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#303E59] uppercase">
                        <Hash className="h-3.5 w-3.5" strokeWidth={1.75} /> Hash SHA-256 Tercatat
                      </span>
                      <p className="mt-1 break-all font-mono text-[11px] text-[#26251F]">
                        {integrityState.latestBlock.dataHash}
                      </p>
                    </div>

                    <div className="rounded-md border border-[#E6E1D8] bg-white p-3.5 text-xs">
                      <span className="text-[10px] font-semibold tracking-wider text-[#765442] uppercase">
                        Previous Hash
                      </span>
                      <p className="mt-1 break-all font-mono text-[11px] text-[#6B675C]">
                        {integrityState.latestBlock.previousHash}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[#6B675C]">
                        Status Integritas Ledger:
                      </span>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 font-medium ${
                          integrityState.chainValid &&
                          integrityState.dataMatches
                            ? 'border-[#CFE3D6] bg-[#EEF5F0] text-[#23533A]'
                            : 'border-[#EED0CD] bg-[#FBEFEE] text-[#8A302B]'
                        }`}
                      >
                        {integrityState.chainValid && integrityState.dataMatches
                          ? 'Valid (Sesuai Catatan Simulasi)'
                          : 'Tidak Valid / Perlu Pembaruan'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4 text-center lg:col-span-3">
                    <div className="rounded border border-[#E6E1D8] bg-white p-2.5">
                      <QRCodeSVG
                        value={currentDppUrl}
                        size={108}
                        fgColor="#26251F"
                        bgColor="#FFFFFF"
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold tabular-nums text-[#26251F]">
                      {product.id}
                    </p>
                    <p className="text-[10px] text-[#6B675C]">
                      Tautan DPP Lokal
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* H. Catatan Transparansi */}
            <section className="rounded-lg border border-[#E6E1D8] bg-[#26251F] p-6 text-[#F7F5F0]">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B9A6]"
                  strokeWidth={1.75}
                />
                <div>
                  <h2 className="text-[13px] font-semibold text-[#C8B9A6]">
                    Catatan Transparansi
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#F7F5F0]/85">
                    Informasi pada Digital Product Passport ini disediakan untuk
                    meningkatkan transparansi identitas, bahan, proses produksi,
                    dan informasi keberlanjutan produk batik. Status verifikasi
                    dan pencatatan digital pada prototipe ini merupakan simulasi
                    akademik dan bukan sertifikasi resmi.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
