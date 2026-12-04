import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { BatikProduct, LedgerBlock } from '../types/batik';

interface QRCodeCardProps {
  product: BatikProduct;
  latestBlock?: LedgerBlock;
}

export const QRCodeCard: React.FC<QRCodeCardProps> = ({
  product,
  latestBlock,
}) => {
  const [copied, setCopied] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const isEligible =
    product.status === 'Terverifikasi (Simulasi)' && Boolean(latestBlock);

  const dppPath = `/dpp/${product.id}`;
  const dppUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${dppPath}`
      : `http://localhost:5173${dppPath}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(dppUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadPng = async () => {
    if (!isEligible) return;
    try {
      const qrDataUrl = await QRCode.toDataURL(dppUrl, {
        width: 512,
        margin: 2,
        color: {
          dark: '#26251F',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'H',
      });

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 720;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#303E59';
        ctx.fillRect(0, 0, canvas.width, 84);

        ctx.fillStyle = '#F7F5F0';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BATIKTRACE | DIGITAL PRODUCT PASSPORT', 300, 42);

        ctx.fillStyle = '#E6E1D8';
        ctx.font = '13px sans-serif';
        ctx.fillText('Simulasi Akademik Ketertelusuran Batik Indonesia', 300, 64);

        ctx.drawImage(img, 90, 108, 420, 420);

        ctx.fillStyle = '#26251F';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(product.id, 300, 568);

        ctx.fillStyle = '#26251F';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(product.namaProduk.slice(0, 42), 300, 602);

        ctx.fillStyle = '#765442';
        ctx.font = '14px sans-serif';
        ctx.fillText(`${product.namaIKM} / ${product.jenisBatik}`, 300, 630);

        ctx.fillStyle = '#6B675C';
        ctx.font = '12px monospace';
        ctx.fillText(dppUrl.slice(0, 64), 300, 668);

        ctx.fillStyle = '#77775F';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('STATUS: SIMULASI PENCATATAN SHA-256 (BUKAN SERTIFIKAT RESMI)', 300, 696);

        const link = document.createElement('a');
        link.download = `QR-DPP-${product.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      };
      img.src = qrDataUrl;
    } catch (err) {
      console.error('Gagal mengunduh QR PNG:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isEligible) {
    return (
      <div className="rounded-lg border border-dashed border-[#E6E1D8] bg-[#F7F5F0] p-6 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md border border-[#E6E1D8] bg-white text-[#765442]">
          <ShieldAlert className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#26251F]">
          QR Code &amp; DPP Belum Aktif
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#6B675C]">
          QR Code Digital Product Passport hanya diterbitkan setelah produk
          selesai melalui <strong>Simulasi Verifikasi</strong> dan memiliki{' '}
          <strong>Catatan Digital SHA-256 pada Ledger</strong>.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {product.status !== 'Terverifikasi (Simulasi)' ? (
            <Link
              to="/dashboard/verifikasi"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
            >
              Lanjutkan ke Verifikasi
            </Link>
          ) : (
            <Link
              to="/dashboard/ledger"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
            >
              Catat ke Ledger SHA-256
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
      <div className="no-print flex items-center justify-between gap-2 border-b border-[#E6E1D8] pb-3.5">
        <div className="flex items-center gap-2.5">
          <QrCode className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <div>
            <h3 className="text-sm font-semibold text-[#26251F]">
              QR Code Digital Product Passport
            </h3>
            <p className="text-xs text-[#6B675C]">
              Pindai untuk membuka halaman DPP publik
            </p>
          </div>
        </div>
        <span className="rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-2 py-0.5 text-[11px] font-medium text-[#26251F] tabular-nums">
          Blok #{latestBlock?.blockNumber}
        </span>
      </div>

      <div
        ref={printRef}
        className="mt-4 flex flex-col items-center rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] p-5 text-center"
      >
        <div className="rounded-md border border-[#E6E1D8] bg-white p-3.5">
          <QRCodeCanvas
            value={dppUrl}
            size={184}
            bgColor="#FFFFFF"
            fgColor="#26251F"
            level="H"
            includeMargin={true}
          />
        </div>

        <p className="mt-3.5 text-base font-semibold tracking-wider tabular-nums text-[#26251F]">
          {product.id}
        </p>
        <p className="mt-0.5 text-sm font-medium text-[#26251F]">
          {product.namaProduk}
        </p>
        <p className="text-xs text-[#6B675C]">
          {product.namaIKM} / {product.jenisBatik}
        </p>

        <div className="no-print mt-3 flex w-full max-w-sm items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-2.5 py-1.5">
          <span className="truncate font-mono text-[11px] text-[#6B675C]">
            {dppUrl}
          </span>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="ml-auto inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-[#303E59] transition-colors duration-150 hover:bg-[#F7F5F0]"
            title="Salin URL DPP"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={1.75} /> Disalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} /> Salin
              </>
            )}
          </button>
        </div>
      </div>

      <div className="no-print mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          Unduh PNG
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F7F5F0]"
        >
          <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
          Cetak Label
        </button>
        <Link
          to={dppPath}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-3 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#ECE8DF]"
        >
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
          Buka DPP
        </Link>
      </div>
    </div>
  );
};
