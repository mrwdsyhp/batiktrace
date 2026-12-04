import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  FilePlus2,
  Link2,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { useBatik } from '../context/BatikContext';

export const LandingPage: React.FC = () => {
  const { products, ledger, productHasDPP, getLatestProductBlock } = useBatik();

  const stats = useMemo(() => {
    const total = products.length;
    const verified = products.filter(
      (p) => p.status === 'Terverifikasi (Simulasi)'
    ).length;
    const dppCount = products.filter((p) => productHasDPP(p.id)).length;
    const blocksCount = ledger.length;
    return { total, verified, dppCount, blocksCount };
  }, [products, ledger, productHasDPP]);

  const featuredProduct = useMemo(() => {
    return (
      products.find((p) => productHasDPP(p.id)) ??
      products[0] ??
      null
    );
  }, [products, productHasDPP]);

  const featuredBlock = featuredProduct
    ? getLatestProductBlock(featuredProduct.id)
    : undefined;

  const sampleDppUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/dpp/${featuredProduct?.id ?? 'BT-0001'}`
      : `http://localhost:5173/dpp/${featuredProduct?.id ?? 'BT-0001'}`;

  const showcaseProducts = useMemo(() => products.slice(0, 3), [products]);

  const traceabilityJourney = [
    {
      step: '01',
      title: 'Bahan Baku & Identitas IKM',
      desc: 'Pengrajin mencatat asal kain mori, jenis malam, sumber pewarna, dan lokasi sentra produksi secara terstruktur.',
      icon: FilePlus2,
    },
    {
      step: '02',
      title: 'Pemeriksaan Pendamping',
      desc: 'Lembaga pendamping melakukan simulasi verifikasi tujuh aspek kelengkapan sebelum produk layak dicatat.',
      icon: ClipboardCheck,
    },
    {
      step: '03',
      title: 'Catatan Hash SHA-256',
      desc: 'Data terverifikasi di-hash melalui Web Crypto API dan dirangkai ke blok ledger lokal untuk menjaga integritas.',
      icon: Link2,
    },
    {
      step: '04',
      title: 'QR Code & Paspor Publik',
      desc: 'QR Code mengarah ke halaman Digital Product Passport yang dapat diaudit oleh konsumen maupun calon importir.',
      icon: QrCode,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#26251F]">
      <PublicNavbar />

      <main className="flex-1">
        {/* Editorial Hero Section */}
        <section className="border-b border-[#E6E1D8] bg-[#F7F5F0]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="animate-enter lg:col-span-7 lg:pr-8">
              <p className="text-[13px] font-medium text-[#765442]">
                Digital Product Passport — Prototipe Akademik KTI
              </p>

              <h1 className="mt-4 text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#26251F] sm:text-[48px] lg:text-[60px]">
                Setiap Motif Memiliki Cerita.{' '}
                <span className="text-[#765442]">
                  Setiap Produk Memiliki Identitas.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-[16px] font-normal leading-[1.6] text-[#6B675C]">
                BATIKTRACE adalah sistem Digital Product Passport berbasis QR
                Code dan simulasi pencatatan hash SHA-256 untuk menghadirkan
                transparansi rantai pasok, autentisitas teknik, serta informasi
                keberlanjutan batik Indonesia bagi pasar ekspor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-md bg-[#303E59] px-5 py-3 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                >
                  <span>Mulai Demo</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/produk"
                  className="inline-flex items-center gap-2 rounded-md border border-[#E6E1D8] bg-white px-5 py-3 text-[14px] font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                >
                  <span>Jelajahi Produk</span>
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#E6E1D8] pt-6 text-[13px] text-[#6B675C] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#77775F]" strokeWidth={1.75} />
                  <span>Hash SHA-256 Web Crypto</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#77775F]" strokeWidth={1.75} />
                  <span>QR Code Terhubung DPP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#77775F]" strokeWidth={1.75} />
                  <span>Berjalan Lokal di Browser</span>
                </div>
              </div>
            </div>

            {/* Product Identity Document Card */}
            <div className="animate-enter lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
                {/* Document Header Strip */}
                <div className="flex items-center justify-between border-b border-[#E6E1D8] bg-[#F7F5F0] px-5 py-3">
                  <span className="text-[12px] font-medium text-[#6B675C]">
                    Digital Product Passport
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums text-[#26251F]">
                    {featuredProduct?.id ?? 'BT-0001'} · DATA SIMULASI
                  </span>
                </div>

                {/* Authentic Batik Photography */}
                {featuredProduct && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6E1D8] bg-[#F2EFE8]">
                    <img
                      src={featuredProduct.fotoProduk}
                      alt={featuredProduct.namaProduk}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Document Body: Clear Hierarchy on Product Name, Origin, Verification Status & QR */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 border-b border-[#E6E1D8] pb-5">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[#765442]">
                        {featuredProduct?.jenisBatik ?? 'Batik Tulis'} — Motif{' '}
                        {featuredProduct?.namaMotif ?? 'Parang'}
                      </p>
                      <h2 className="mt-1.5 text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#26251F]">
                        {featuredProduct?.namaProduk ??
                          'Batik Tulis Parang Heritage'}
                      </h2>
                      <p className="mt-1.5 text-[14px] font-medium text-[#26251F]">
                        {featuredProduct?.namaIKM ?? 'IKM Batik Nusantara'}
                      </p>
                      <p className="text-[13px] text-[#6B675C]">
                        {featuredProduct?.lokasiKabupaten ?? 'Kabupaten Bantul'},{' '}
                        {featuredProduct?.lokasiProvinsi ??
                          'DI Yogyakarta, Indonesia'}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-md border border-[#E6E1D8] bg-white p-1.5">
                      <QRCodeSVG
                        value={sampleDppUrl}
                        size={80}
                        fgColor="#26251F"
                        bgColor="#FFFFFF"
                        level="M"
                      />
                    </div>
                  </div>

                  {/* Key Passport Metadata Rows */}
                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6B675C]">Status Verifikasi</dt>
                      <dd className="inline-flex items-center gap-1.5 font-medium text-[#23533A]">
                        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {featuredProduct?.status ?? 'Terverifikasi (Simulasi)'}
                        </span>
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6B675C]">Material &amp; Pewarna</dt>
                      <dd className="font-medium text-[#26251F]">
                        {featuredProduct?.jenisKain ?? 'Katun'}, Pewarna{' '}
                        {featuredProduct?.jenisPewarna ?? 'Alami'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#6B675C]">Catatan Ledger</dt>
                      <dd className="text-[12px] font-medium tabular-nums text-[#26251F]">
                        {featuredBlock
                          ? `Blok #${featuredBlock.blockNumber} (${featuredBlock.transactionId})`
                          : 'Simulasi SHA-256'}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 border-t border-[#E6E1D8] pt-4">
                    <Link
                      to={`/dpp/${featuredProduct?.id ?? 'BT-0001'}`}
                      className="flex w-full items-center justify-between text-xs font-semibold text-[#303E59] transition-colors duration-150 hover:text-[#26251F]"
                    >
                      <span>Buka Dokumen Digital Product Passport</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust and Live Application Statistics */}
        <section className="border-b border-[#E6E1D8] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#E6E1D8]">
              <div className="md:pr-8">
                <p className="text-[13px] font-medium text-[#6B675C]">
                  Produk Tercatat
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-[#26251F] tabular-nums sm:text-4xl">
                  {stats.total}
                </p>
                <p className="mt-1 text-[13px] text-[#6B675C]">
                  Entri aktif di penyimpanan lokal
                </p>
              </div>

              <div className="md:px-8">
                <p className="text-[13px] font-medium text-[#6B675C]">
                  Terverifikasi (Simulasi)
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-[#26251F] tabular-nums sm:text-4xl">
                  {stats.verified}
                </p>
                <p className="mt-1 text-[13px] text-[#6B675C]">
                  Melalui tujuh kriteria pemeriksaan
                </p>
              </div>

              <div className="md:px-8">
                <p className="text-[13px] font-medium text-[#6B675C]">
                  DPP &amp; QR Aktif
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-[#26251F] tabular-nums sm:text-4xl">
                  {stats.dppCount}
                </p>
                <p className="mt-1 text-[13px] text-[#6B675C]">
                  Dapat diaudit oleh importir
                </p>
              </div>

              <div className="md:pl-8">
                <p className="text-[13px] font-medium text-[#6B675C]">
                  Blok Ledger SHA-256
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-[#26251F] tabular-nums sm:text-4xl">
                  {stats.blocksCount}
                </p>
                <p className="mt-1 text-[13px] text-[#6B675C]">
                  Rantai hash terverifikasi lokal
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Traceability Journey */}
        <section id="cara-kerja" className="border-b border-[#E6E1D8] bg-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium text-[#765442]">
                  Ketertelusuran Produk
                </p>
                <h2 className="mt-2.5 text-[24px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#26251F] sm:text-[28px]">
                  Dari Bengkel IKM hingga Paspor Digital Ekspor
                </h2>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#6B675C]">
                  Setiap tahapan pencatatan dirancang agar pengrajin batik
                  dapat membuktikan asal bahan, teknik pembuatan, dan praktik
                  keberlanjutan secara jujur kepada konsumen serta calon mitra
                  dagang internasional.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 text-[14px] text-[#26251F]">
                  <Link
                    to="/dashboard/tata-kelola"
                    className="inline-flex items-center gap-1.5 font-medium text-[#303E59] hover:underline"
                  >
                    <span>Lihat Model Tata Kelola Multi-Aktor</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link
                    to="/dashboard/pemetaan-dpp"
                    className="inline-flex items-center gap-1.5 font-medium text-[#303E59] hover:underline"
                  >
                    <span>Lihat Pemetaan Informasi DPP</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {traceabilityJourney.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-lg border border-[#E6E1D8] bg-white p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tabular-nums text-[#765442]">
                          {item.step}
                        </span>
                        <Icon
                          className="h-[18px] w-[18px] text-[#303E59]"
                          strokeWidth={1.75}
                        />
                      </div>
                      <h3 className="mt-4 text-[16px] font-semibold text-[#26251F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6B675C]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Product Showcase (Authentic Batik Textile Photography, minimal label clutter) */}
        <section className="border-b border-[#E6E1D8] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E6E1D8] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[13px] font-medium text-[#77775F]">
                  Katalog Simulasi
                </p>
                <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-[#26251F] sm:text-[28px]">
                  Contoh Produk Batik Terdaftar
                </h2>
              </div>
              <Link
                to="/produk"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#303E59] hover:underline"
              >
                <span>Lihat Seluruh Produk ({products.length})</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {showcaseProducts.map((product) => {
                const hasDpp = productHasDPP(product.id);
                return (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E6E1D8] bg-[#F7F5F0]/40 transition-colors duration-150 hover:border-[#765442]/50"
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
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="font-semibold tabular-nums text-[#303E59]">
                            {product.id}
                          </span>
                          {product.isSimulationData && (
                            <span className="text-[11px] font-medium text-[#765442]">
                              Data Simulasi
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 text-[19px] font-semibold leading-snug tracking-[-0.01em] text-[#26251F]">
                          {product.namaProduk}
                        </h3>
                        <p className="mt-1 text-[14px] font-medium text-[#26251F]">
                          {product.namaIKM}
                        </p>
                        <p className="text-[13px] text-[#6B675C]">
                          {product.lokasiKabupaten}, {product.lokasiProvinsi}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E6E1D8] pt-3 text-[12px] text-[#6B675C]">
                          <span>{product.status}</span>
                          <span>{hasDpp ? 'DPP Aktif' : 'Belum Tercatat'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-[#E6E1D8] bg-white px-5 py-3">
                      <Link
                        to={`/dashboard/produk/${product.id}`}
                        className="flex-1 text-center text-[13px] font-medium text-[#26251F] hover:text-[#303E59]"
                      >
                        Detail Produk
                      </Link>
                      {hasDpp && (
                        <>
                          <span className="h-3.5 w-px bg-[#E6E1D8]" />
                          <Link
                            to={`/dpp/${product.id}`}
                            className="flex-1 text-center text-[13px] font-semibold text-[#303E59] hover:underline"
                          >
                            Buka DPP
                          </Link>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Academic Prototype Context */}
        <section id="tentang-sistem" className="bg-batik-hairline">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-[#E6E1D8] bg-white p-8 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#765442]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                    <span>Ruang Lingkup Simulasi Akademik</span>
                  </div>
                  <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.015em] text-[#26251F] sm:text-[26px]">
                    Dirancang untuk Demonstrasi Karya Tulis Ilmiah
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#6B675C]">
                    BATIKTRACE mendemonstrasikan alur pencatatan produk IKM,
                    verifikasi pendamping, pencatatan hash SHA-256 nyata via Web
                    Crypto API, dan penerbitan QR Code Digital Product Passport
                    secara lokal di browser. Sistem ini merupakan model
                    konseptual penelitian, bukan blockchain publik ataupun
                    sertifikasi resmi instansi pemerintah.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
                  <Link
                    to="/dashboard"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#303E59] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#232E43] lg:w-auto"
                  >
                    <span>Masuk ke Dashboard</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link
                    to="/dashboard/ledger"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#E6E1D8] bg-white px-5 py-2.5 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F7F5F0] lg:w-auto"
                  >
                    <span>Periksa Simulasi Ledger</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
