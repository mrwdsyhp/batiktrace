import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, FileBadge, Info } from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import { DPP_MAPPING_ITEMS, DppMappingItem } from '../data/governanceData';
import { BatikProduct } from '../types/batik';

function checkAvailabilityForProduct(
  product: BatikProduct | undefined,
  key: DppMappingItem['fieldCheckerKey'],
  hasLedger: boolean
): { available: boolean; label: string } {
  if (!product) {
    return { available: true, label: 'Didukung Skema BATIKTRACE' };
  }

  const isFilled = (s: string | null | undefined) =>
    Boolean(s && s.trim() && s.trim() !== 'Belum tersedia');

  switch (key) {
    case 'identitas':
      return isFilled(product.namaProduk) && isFilled(product.namaIKM)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Sebagian / Belum Tersedia' };
    case 'asalBahan':
      return isFilled(product.asalBahanBaku)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Belum tersedia' };
    case 'material':
      return isFilled(product.jenisKain) && isFilled(product.jenisMalam)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Sebagian / Belum Tersedia' };
    case 'pewarna':
      return isFilled(product.jenisPewarna) &&
        isFilled(product.sumberBahanPewarna)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Sebagian / Belum Tersedia' };
    case 'proses':
      return isFilled(product.teknikProduksi) &&
        isFilled(product.tahapanProduksi)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Belum tersedia' };
    case 'air':
      return product.perkiraanPenggunaanAirLiter !== null
        ? {
            available: true,
            label: `Tersedia (${product.perkiraanPenggunaanAirLiter} L)`,
          }
        : { available: false, label: 'Belum tersedia' };
    case 'limbah':
      return isFilled(product.pengelolaanAirLimbah) ||
        isFilled(product.informasiPengelolaanLimbah)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Belum tersedia' };
    case 'energi':
      return isFilled(product.informasiPenggunaanEnergi)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Belum tersedia' };
    case 'perawatan':
      return isFilled(product.petunjukPencucian) &&
        isFilled(product.suhuPenyetrikaan)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Sebagian / Belum Tersedia' };
    case 'daurUlang':
      return isFilled(product.informasiDaurUlang)
        ? { available: true, label: 'Tersedia pada Produk' }
        : { available: false, label: 'Belum tersedia' };
    case 'identitasDigital':
      return hasLedger
        ? { available: true, label: 'Aktif (Hash SHA-256 & QR)' }
        : { available: false, label: 'Menunggu Pencatatan Ledger' };
    default:
      return { available: false, label: 'Belum tersedia' };
  }
}

export const DppMappingPage: React.FC = () => {
  const { products, productHasDPP } = useBatik();
  const [selectedProductId, setSelectedProductId] = useState<string>(
    products[0]?.id || ''
  );

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId),
    [products, selectedProductId]
  );

  const hasLedger = selectedProduct
    ? productHasDPP(selectedProduct.id)
    : false;

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#765442]">
              Kesesuaian Informasi &amp; Standar Penelitian
            </p>
            <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
              DPP Mapping
            </h1>
            <p className="mt-1 text-[14px] text-[#6B675C]">
              Matriks elemen informasi produk pada BATIKTRACE beserta tujuan
              transparansi dan status ketersediaannya secara aktual.
            </p>
          </div>

          {products.length > 0 && (
            <div className="min-w-[240px]">
              <label className="block text-[11px] font-medium text-[#6B675C]">
                Uji Ketersediaan terhadap Produk:
              </label>
              <select
                value={selectedProduct?.id || ''}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E6E1D8] bg-white px-3 py-2 text-xs font-medium text-[#26251F] focus:border-[#303E59] focus:outline-none"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id} — {p.namaProduk}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#E6E1D8] bg-white p-3.5 text-xs text-[#6B675C]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]" strokeWidth={1.75} />
          <p>
            <strong className="text-[#26251F]">Catatan Penelitian:</strong>{' '}
            Pemetaan ini merupakan rancangan elemen informasi penelitian yang
            diarahkan untuk mendukung kesiapan Digital Product Passport (DPP)
            dan{' '}
            <strong className="text-[#26251F]">
              tidak boleh dianggap sebagai daftar final kewajiban hukum ESPR
              (Ecodesign for Sustainable Products Regulation)
            </strong>{' '}
            untuk seluruh produk tekstil.
          </p>
        </div>
      </div>

      {/* Mapping Table */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white">
        <div className="flex items-center gap-2 border-b border-[#E6E1D8] px-5 py-4">
          <FileBadge className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <h2 className="text-sm font-semibold text-[#26251F]">
            Tabel Pemetaan 11 Elemen Informasi DPP
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#E6E1D8] bg-[#F7F5F0]/70 text-[12px] font-semibold text-[#6B675C]">
              <tr>
                <th className="px-5 py-3">1. Elemen Informasi</th>
                <th className="px-5 py-3">
                  2. Data yang Disediakan BATIKTRACE
                </th>
                <th className="px-5 py-3">3. Tujuan Transparansi</th>
                <th className="px-5 py-3">4. Status Ketersediaan Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E1D8]">
              {DPP_MAPPING_ITEMS.map((item) => {
                const status = checkAvailabilityForProduct(
                  selectedProduct,
                  item.fieldCheckerKey,
                  hasLedger
                );
                return (
                  <tr
                    key={item.id}
                    className="align-top transition-colors duration-150 hover:bg-[#F7F5F0]/50"
                  >
                    <td className="px-5 py-4 font-semibold text-[#26251F]">
                      {item.elemenInformasi}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[#26251F]">
                      {item.dataDisediakan}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[#6B675C]">
                      {item.tujuanTransparansi}
                    </td>
                    <td className="px-5 py-4">
                      {status.available ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#CFE3D6] bg-[#EEF5F0] px-2 py-0.5 text-[11px] font-medium text-[#23533A]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          {status.label}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EADBB3] bg-[#FBF6E8] px-2 py-0.5 text-[11px] font-medium text-[#7D5D1E]">
                          <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                          {status.label}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
