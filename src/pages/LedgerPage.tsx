import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Blocks,
  CheckCircle2,
  Hash,
  Info,
  Link2,
  QrCode,
  ShieldCheck,
  ShieldX,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import { BatikProduct, LedgerIntegrityReport } from '../types/batik';
import { verifyFullLedgerIntegrity } from '../utils/crypto';
import { SimulationDataBadge } from '../components/StatusBadge';

export const LedgerPage: React.FC = () => {
  const {
    products,
    ledger,
    recordProductToLedger,
    needsNewLedgerVersion,
    notify,
  } = useBatik();

  const [readyProducts, setReadyProducts] = useState<BatikProduct[]>([]);
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [checkingIntegrity, setCheckingIntegrity] = useState(false);
  const [integrityReport, setIntegrityReport] =
    useState<LedgerIntegrityReport | null>(null);
  const [expandedPayloadBlock, setExpandedPayloadBlock] = useState<
    number | null
  >(null);

  const verifiedProducts = useMemo(
    () => products.filter((p) => p.status === 'Terverifikasi (Simulasi)'),
    [products]
  );

  useEffect(() => {
    let active = true;
    async function computeReady() {
      const pending: BatikProduct[] = [];
      for (const p of verifiedProducts) {
        const needed = await needsNewLedgerVersion(p);
        if (needed) pending.push(p);
      }
      if (active) setReadyProducts(pending);
    }
    computeReady();
    return () => {
      active = false;
    };
  }, [verifiedProducts, ledger, needsNewLedgerVersion]);

  const sortedBlocks = useMemo(
    () => [...ledger].sort((a, b) => b.blockNumber - a.blockNumber),
    [ledger]
  );

  const handleRecord = async (product: BatikProduct) => {
    setRecordingId(product.id);
    try {
      const block = await recordProductToLedger(product.id);
      setIntegrityReport(null);
      notify(
        'success',
        'Catatan Digital SHA-256 Berhasil Dibuat',
        `Blok #${block.blockNumber} (${block.transactionId}) untuk ${product.id} tercatat di ledger simulasi.`
      );
    } catch (err) {
      notify(
        'error',
        'Gagal Membuat Catatan Digital',
        err instanceof Error ? err.message : 'Terjadi kesalahan komputasi hash.'
      );
    } finally {
      setRecordingId(null);
    }
  };

  const handleCheckIntegrity = async () => {
    setCheckingIntegrity(true);
    try {
      const report = await verifyFullLedgerIntegrity(ledger, products);
      setIntegrityReport(report);
      notify(
        report.isValid ? 'success' : 'warning',
        report.isValid
          ? 'Integritas Ledger: VALID'
          : 'Integritas Ledger: TIDAK VALID',
        report.summary
      );
    } finally {
      setCheckingIntegrity(false);
    }
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#765442]">
              Simulasi Pencatatan Kriptografi SHA-256
            </p>
            <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
              Ledger
            </h1>
          </div>

          <button
            type="button"
            disabled={checkingIntegrity}
            onClick={handleCheckIntegrity}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43] disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
            {checkingIntegrity
              ? 'Memeriksa Rantai Hash...'
              : 'Periksa Integritas Ledger'}
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#E6E1D8] bg-white p-3.5 text-xs text-[#6B675C]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#303E59]" strokeWidth={1.75} />
          <p>
            Ledger ini merupakan simulasi rantai pencatatan berbasis hash
            SHA-256 pada penyimpanan lokal. Sistem belum menggunakan jaringan
            blockchain terdistribusi, mekanisme konsensus, maupun node
            independen.
          </p>
        </div>
      </div>

      {/* Integrity Report */}
      {integrityReport && (
        <div
          className={`rounded-lg border p-5 ${
            integrityReport.isValid
              ? 'border-[#CFE3D6] bg-[#EEF5F0] text-[#23533A]'
              : 'border-[#EED0CD] bg-[#FBEFEE] text-[#8A302B]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {integrityReport.isValid ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              ) : (
                <ShieldX className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              )}
              <div>
                <h2 className="text-sm font-semibold">
                  Hasil Pemeriksaan Integritas Ledger:{' '}
                  <span>{integrityReport.isValid ? 'Valid' : 'Tidak Valid'}</span>
                </h2>
                <p className="text-xs opacity-90">{integrityReport.summary}</p>
              </div>
            </div>
            <span className="text-[11px] opacity-80 tabular-nums">
              Diperiksa:{' '}
              {new Date(integrityReport.checkedAt).toLocaleString('id-ID')}
            </span>
          </div>

          {integrityReport.results.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {integrityReport.results.map((res) => (
                <div
                  key={res.blockNumber}
                  className="rounded-md border border-[#E6E1D8] bg-white p-3 text-xs text-[#26251F]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      Blok #{res.blockNumber} ({res.productId})
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                        res.isBlockValid
                          ? 'bg-[#EEF5F0] text-[#23533A]'
                          : 'bg-[#FBEFEE] text-[#8A302B]'
                      }`}
                    >
                      {res.isBlockValid ? 'Valid' : 'Tidak Valid'}
                    </span>
                  </div>
                  {res.reason && (
                    <p className="mt-1.5 text-[11px] text-[#8A302B]">
                      {res.reason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Ready to Record Queue */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[#26251F]">
          <Hash className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
          Produk Terverifikasi Siap Dicatat ({readyProducts.length})
        </h2>
        <p className="mt-1 text-xs text-[#6B675C]">
          Produk yang telah disetujui pada Verification akan dihitung hash
          SHA-256 melalui Web Crypto API dan ditautkan ke hash blok sebelumnya.
        </p>

        {readyProducts.length === 0 ? (
          <div className="mt-4 rounded-md border border-dashed border-[#E6E1D8] bg-[#F7F5F0] p-5 text-center text-xs text-[#6B675C]">
            <p>
              Seluruh produk Terverifikasi (Simulasi) sudah tercatat pada versi
              terbaru ledger, atau belum ada produk terverifikasi.
            </p>
            <Link
              to="/dashboard/verifikasi"
              className="mt-2 inline-flex items-center gap-1 font-medium text-[#303E59] hover:underline"
            >
              <span>Periksa antrean di Verification</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {readyProducts.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-4 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold tabular-nums text-[#303E59]">
                      {p.id}
                    </span>
                    {p.isSimulationData && <SimulationDataBadge />}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#26251F]">
                    {p.namaProduk}
                  </p>
                  <p className="text-xs text-[#6B675C]">
                    {p.namaIKM} — {p.jenisBatik}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={recordingId === p.id}
                  onClick={() => handleRecord(p)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43] disabled:opacity-60"
                >
                  <Hash className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {recordingId === p.id
                    ? 'Menghitung SHA-256...'
                    : 'Buat Catatan Digital'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ledger Chain */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
        <div className="flex items-center justify-between border-b border-[#E6E1D8] pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#26251F]">
              <Blocks className="h-4 w-4 text-[#303E59]" strokeWidth={1.75} />
              Rantai Catatan Ledger Digital ({sortedBlocks.length} Blok)
            </h2>
            <p className="mt-0.5 text-xs text-[#6B675C]">
              Blok 1 merujuk ke <code className="font-mono">GENESIS</code>; blok
              berikutnya merujuk ke hash SHA-256 blok sebelumnya.
            </p>
          </div>
        </div>

        {sortedBlocks.length === 0 ? (
          <div className="py-12 text-center">
            <AlertTriangle className="mx-auto h-7 w-7 text-[#6B675C]" strokeWidth={1.75} />
            <p className="mt-2 text-xs font-semibold text-[#26251F]">
              Belum Ada Catatan Ledger
            </p>
            <p className="mt-1 text-xs text-[#6B675C]">
              Verifikasi produk terlebih dahulu lalu tekan &ldquo;Buat Catatan
              Digital&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {sortedBlocks.map((block) => (
              <div
                key={block.transactionId}
                className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0]/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#303E59] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                      Blok #{block.blockNumber}
                    </span>
                    <span className="rounded border border-[#E6E1D8] bg-white px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#26251F]">
                      {block.transactionId}
                    </span>
                    <span className="rounded border border-[#CFE3D6] bg-[#EEF5F0] px-2 py-0.5 text-[10px] font-semibold text-[#23533A]">
                      {block.status}
                    </span>
                    <span className="rounded border border-[#E6E1D8] bg-white px-2 py-0.5 text-[11px] text-[#6B675C]">
                      Versi {block.version}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#6B675C] tabular-nums">
                    {new Date(block.timestamp).toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-3">
                  <div>
                    <span className="text-[11px] text-[#6B675C]">
                      Produk Terkait
                    </span>
                    <p className="mt-0.5 font-semibold text-[#26251F]">
                      {block.productId} — {block.productNameSnapshot}
                    </p>
                    <p className="text-[11px] text-[#6B675C]">
                      {block.ikmNameSnapshot}
                    </p>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <div className="rounded border border-[#E6E1D8] bg-white p-2.5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#303E59] uppercase">
                        Hash SHA-256 (dataHash)
                      </span>
                      <p className="mt-0.5 break-all font-mono text-[11px] text-[#26251F]">
                        {block.dataHash}
                      </p>
                    </div>
                    <div className="flex items-start gap-2 rounded border border-[#E6E1D8] bg-white/70 p-2.5">
                      <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#765442]" strokeWidth={1.75} />
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold tracking-wider text-[#765442] uppercase">
                          Previous Hash
                        </span>
                        <p className="break-all font-mono text-[11px] text-[#6B675C]">
                          {block.previousHash}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E1D8] pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPayloadBlock(
                        expandedPayloadBlock === block.blockNumber
                          ? null
                          : block.blockNumber
                      )
                    }
                    className="text-xs font-medium text-[#303E59] hover:underline"
                  >
                    {expandedPayloadBlock === block.blockNumber
                      ? 'Sembunyikan Payload JSON Kanonik'
                      : 'Lihat Payload JSON yang Di-hash'}
                  </button>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/dashboard/produk/${block.productId}`}
                      className="rounded-md border border-[#E6E1D8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
                    >
                      Detail &amp; QR
                    </Link>
                    <Link
                      to={`/dpp/${block.productId}`}
                      className="inline-flex items-center gap-1 rounded-md bg-[#303E59] px-2.5 py-1 text-[11px] font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
                    >
                      <QrCode className="h-3 w-3" strokeWidth={1.75} />
                      Buka DPP
                    </Link>
                  </div>
                </div>

                {expandedPayloadBlock === block.blockNumber && (
                  <pre className="mt-3 max-h-56 overflow-auto rounded-md border border-[#E6E1D8] bg-[#26251F] p-3.5 font-mono text-[11px] text-[#F7F5F0]">
                    {JSON.stringify(
                      JSON.parse(block.canonicalPayload),
                      null,
                      2
                    )}
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
