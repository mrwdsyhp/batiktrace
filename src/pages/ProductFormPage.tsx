import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Droplets,
  FileCheck2,
  Info,
  Layers,
  Leaf,
  Package,
  RotateCcw,
  Save,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import {
  BatikType,
  DyeType,
  FabricType,
  NaturalDyeUsage,
  SupportingDocument,
} from '../types/batik';
import {
  compressImageToDataUrl,
  DEMO_KAWUNG_SVG,
  DEMO_PARANG_SVG,
  DEMO_SEKAR_JAGAD_SVG,
  readSupportingFile,
} from '../utils/image';

interface FormState {
  namaProduk: string;
  sku: string;
  jenisBatik: BatikType;
  namaMotif: string;
  deskripsi: string;
  namaIKM: string;
  lokasiDesa: string;
  lokasiKabupaten: string;
  lokasiProvinsi: string;
  tahunProduksi: string;
  fotoProduk: string;

  jenisKain: FabricType;
  asalBahanBaku: string;
  jenisMalam: string;
  sumberBahanPewarna: string;
  jenisPewarna: DyeType;
  keteranganBahanTambahan: string;

  teknikProduksi: string;
  tahapanProduksi: string;
  perkiraanPenggunaanAirLiter: string;
  informasiPengelolaanLimbah: string;
  informasiPenggunaanEnergi: string;
  keteranganProsesRamahLingkungan: string;

  penggunaanPewarnaAlami: NaturalDyeUsage;
  pengelolaanAirLimbah: string;
  pengelolaanLimbahProduksi: string;
  praktikEfisiensiEnergi: string;
  informasiDaurUlang: string;
  catatanKeberlanjutanTambahan: string;

  petunjukPencucian: string;
  suhuPenyetrikaan: string;
  caraPenyimpanan: string;
  informasiUmurPakai: string;

  dokumenPendukung: SupportingDocument[];
}

const INITIAL_FORM: FormState = {
  namaProduk: '',
  sku: '',
  jenisBatik: 'Batik Tulis',
  namaMotif: '',
  deskripsi: '',
  namaIKM: '',
  lokasiDesa: '',
  lokasiKabupaten: '',
  lokasiProvinsi: '',
  tahunProduksi: '2026',
  fotoProduk: '',

  jenisKain: 'Katun',
  asalBahanBaku: '',
  jenisMalam: '',
  sumberBahanPewarna: '',
  jenisPewarna: 'Alami',
  keteranganBahanTambahan: '',

  teknikProduksi: '',
  tahapanProduksi: '',
  perkiraanPenggunaanAirLiter: '',
  informasiPengelolaanLimbah: '',
  informasiPenggunaanEnergi: '',
  keteranganProsesRamahLingkungan: '',

  penggunaanPewarnaAlami: 'Ya',
  pengelolaanAirLimbah: '',
  pengelolaanLimbahProduksi: '',
  praktikEfisiensiEnergi: '',
  informasiDaurUlang: '',
  catatanKeberlanjutanTambahan: '',

  petunjukPencucian: '',
  suhuPenyetrikaan: '',
  caraPenyimpanan: '',
  informasiUmurPakai: '',

  dokumenPendukung: [],
};

function defaultPlaceholderByType(jenisBatik: BatikType): string {
  if (jenisBatik === 'Batik Cap') return DEMO_KAWUNG_SVG;
  if (jenisBatik === 'Batik Kombinasi') return DEMO_SEKAR_JAGAD_SVG;
  return DEMO_PARANG_SVG;
}

export const ProductFormPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const isEditMode = Boolean(productId);
  const navigate = useNavigate();
  const { createProduct, updateProduct, getProductById, notify } = useBatik();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    if (productId) {
      const existing = getProductById(productId);
      if (existing) {
        setForm({
          namaProduk: existing.namaProduk,
          sku: existing.sku,
          jenisBatik: existing.jenisBatik,
          namaMotif: existing.namaMotif,
          deskripsi: existing.deskripsi,
          namaIKM: existing.namaIKM,
          lokasiDesa: existing.lokasiDesa,
          lokasiKabupaten: existing.lokasiKabupaten,
          lokasiProvinsi: existing.lokasiProvinsi,
          tahunProduksi: existing.tahunProduksi,
          fotoProduk: existing.fotoProduk,
          jenisKain: existing.jenisKain,
          asalBahanBaku: existing.asalBahanBaku,
          jenisMalam: existing.jenisMalam,
          sumberBahanPewarna: existing.sumberBahanPewarna,
          jenisPewarna: existing.jenisPewarna,
          keteranganBahanTambahan: existing.keteranganBahanTambahan,
          teknikProduksi: existing.teknikProduksi,
          tahapanProduksi: existing.tahapanProduksi,
          perkiraanPenggunaanAirLiter:
            existing.perkiraanPenggunaanAirLiter !== null
              ? String(existing.perkiraanPenggunaanAirLiter)
              : '',
          informasiPengelolaanLimbah: existing.informasiPengelolaanLimbah,
          informasiPenggunaanEnergi: existing.informasiPenggunaanEnergi,
          keteranganProsesRamahLingkungan:
            existing.keteranganProsesRamahLingkungan,
          penggunaanPewarnaAlami: existing.penggunaanPewarnaAlami,
          pengelolaanAirLimbah: existing.pengelolaanAirLimbah,
          pengelolaanLimbahProduksi: existing.pengelolaanLimbahProduksi,
          praktikEfisiensiEnergi: existing.praktikEfisiensiEnergi,
          informasiDaurUlang: existing.informasiDaurUlang,
          catatanKeberlanjutanTambahan: existing.catatanKeberlanjutanTambahan,
          petunjukPencucian: existing.petunjukPencucian,
          suhuPenyetrikaan: existing.suhuPenyetrikaan,
          caraPenyimpanan: existing.caraPenyimpanan,
          informasiUmurPakai: existing.informasiUmurPakai,
          dokumenPendukung: existing.dokumenPendukung,
        });
      }
    }
  }, [productId, getProductById]);

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleProductPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateField('fotoProduk', dataUrl);
      notify('success', 'Foto produk diunggah', file.name);
    } catch (err) {
      notify(
        'error',
        'Gagal mengunggah foto',
        err instanceof Error ? err.message : 'Format gambar tidak didukung.'
      );
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSupportingUpload = async (
    category: SupportingDocument['category'],
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { dataUrl } = await readSupportingFile(file);
      const doc: SupportingDocument = {
        id: `DOC-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        category,
        fileName: file.name,
        fileType: file.type || 'application/octet-stream',
        fileSize: file.size,
        dataUrl,
        uploadedAt: new Date().toISOString(),
        note: 'Bukti pendukung unggahan IKM (bukan sertifikasi resmi)',
      };

      if (category === 'foto_produk' && dataUrl) {
        updateField('fotoProduk', dataUrl);
      }

      updateField('dokumenPendukung', [...form.dokumenPendukung, doc]);
      notify('success', 'Dokumen pendukung ditambahkan', file.name);
      e.target.value = '';
    } catch {
      notify('error', 'Gagal memproses file', 'Silakan coba file lain.');
    }
  };

  const removeSupportingDoc = (docId: string) => {
    updateField(
      'dokumenPendukung',
      form.dokumenPendukung.filter((d) => d.id !== docId)
    );
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!form.namaProduk.trim())
      nextErrors.namaProduk = 'Nama produk batik wajib diisi.';
    if (!form.sku.trim())
      nextErrors.sku = 'Kode produk atau SKU wajib diisi.';
    if (!form.namaMotif.trim())
      nextErrors.namaMotif = 'Nama motif batik wajib diisi.';
    if (!form.namaIKM.trim())
      nextErrors.namaIKM = 'Nama IKM atau produsen wajib diisi.';
    if (!form.lokasiKabupaten.trim())
      nextErrors.lokasiKabupaten = 'Kabupaten/Kota produksi wajib diisi.';
    if (!form.lokasiProvinsi.trim())
      nextErrors.lokasiProvinsi = 'Provinsi produksi wajib diisi.';
    if (!form.tahunProduksi.trim() || !/^\d{4}$/.test(form.tahunProduksi.trim()))
      nextErrors.tahunProduksi = 'Tahun produksi harus berupa 4 digit angka.';

    if (form.perkiraanPenggunaanAirLiter.trim() !== '') {
      const waterVal = Number(form.perkiraanPenggunaanAirLiter);
      if (Number.isNaN(waterVal) || waterVal <= 0) {
        nextErrors.perkiraanPenggunaanAirLiter =
          'Perkiraan penggunaan air harus berupa angka positif (> 0).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (submitForVerification: boolean) => {
    if (!validate()) {
      notify(
        'error',
        'Periksa kembali formulir',
        'Terdapat field identitas utama wajib atau angka penggunaan air yang belum valid.'
      );
      return;
    }

    const waterNum =
      form.perkiraanPenggunaanAirLiter.trim() !== ''
        ? Number(form.perkiraanPenggunaanAirLiter)
        : null;

    const payload = {
      status: (submitForVerification ? 'Menunggu Verifikasi' : 'Draft') as
        | 'Menunggu Verifikasi'
        | 'Draft',
      namaProduk: form.namaProduk.trim(),
      sku: form.sku.trim(),
      jenisBatik: form.jenisBatik,
      namaMotif: form.namaMotif.trim(),
      deskripsi: form.deskripsi.trim() || 'Belum tersedia',
      namaIKM: form.namaIKM.trim(),
      lokasiDesa: form.lokasiDesa.trim() || 'Belum tersedia',
      lokasiKabupaten: form.lokasiKabupaten.trim(),
      lokasiProvinsi: form.lokasiProvinsi.trim(),
      tahunProduksi: form.tahunProduksi.trim(),
      fotoProduk:
        form.fotoProduk || defaultPlaceholderByType(form.jenisBatik),

      jenisKain: form.jenisKain,
      asalBahanBaku: form.asalBahanBaku.trim() || 'Belum tersedia',
      jenisMalam: form.jenisMalam.trim() || 'Belum tersedia',
      sumberBahanPewarna: form.sumberBahanPewarna.trim() || 'Belum tersedia',
      jenisPewarna: form.jenisPewarna,
      keteranganBahanTambahan:
        form.keteranganBahanTambahan.trim() || 'Belum tersedia',

      teknikProduksi: form.teknikProduksi.trim() || 'Belum tersedia',
      tahapanProduksi: form.tahapanProduksi.trim() || 'Belum tersedia',
      perkiraanPenggunaanAirLiter: waterNum,
      informasiPengelolaanLimbah:
        form.informasiPengelolaanLimbah.trim() || 'Belum tersedia',
      informasiPenggunaanEnergi:
        form.informasiPenggunaanEnergi.trim() || 'Belum tersedia',
      keteranganProsesRamahLingkungan:
        form.keteranganProsesRamahLingkungan.trim() || 'Belum tersedia',

      penggunaanPewarnaAlami: form.penggunaanPewarnaAlami,
      pengelolaanAirLimbah:
        form.pengelolaanAirLimbah.trim() || 'Belum tersedia',
      pengelolaanLimbahProduksi:
        form.pengelolaanLimbahProduksi.trim() || 'Belum tersedia',
      praktikEfisiensiEnergi:
        form.praktikEfisiensiEnergi.trim() || 'Belum tersedia',
      informasiDaurUlang: form.informasiDaurUlang.trim() || 'Belum tersedia',
      catatanKeberlanjutanTambahan:
        form.catatanKeberlanjutanTambahan.trim() || 'Belum tersedia',

      petunjukPencucian: form.petunjukPencucian.trim() || 'Belum tersedia',
      suhuPenyetrikaan: form.suhuPenyetrikaan.trim() || 'Belum tersedia',
      caraPenyimpanan: form.caraPenyimpanan.trim() || 'Belum tersedia',
      informasiUmurPakai: form.informasiUmurPakai.trim() || 'Belum tersedia',

      dokumenPendukung: form.dokumenPendukung,
    };

    if (isEditMode && productId) {
      const updated = updateProduct(productId, payload, submitForVerification);
      if (updated) {
        notify(
          'success',
          submitForVerification
            ? 'Perubahan disimpan & diajukan verifikasi'
            : 'Perubahan disimpan sebagai Draft',
          `Produk ${updated.id} (${updated.namaProduk}) berhasil diperbarui.`
        );
        navigate(`/dashboard/produk/${updated.id}`);
      }
      return;
    }

    const created = createProduct(payload, submitForVerification);
    notify(
      'success',
      submitForVerification
        ? 'Produk disimpan & diajukan verifikasi'
        : 'Produk disimpan sebagai Draft',
      `ID Produk ${created.id} telah tersimpan ke LocalStorage.`
    );
    navigate(`/dashboard/produk/${created.id}`);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    notify('info', 'Formulir direset', 'Seluruh isian telah dikembalikan ke awal.');
  };

  const inputClass = (field?: string) =>
    `mt-1.5 w-full rounded-md border bg-white px-3 py-2 text-[14px] text-[#26251F] placeholder:text-[#6B675C]/60 transition-colors duration-150 focus:outline-none ${
      field && errors[field]
        ? 'border-[#8A302B] focus:border-[#8A302B]'
        : 'border-[#E6E1D8] focus:border-[#303E59]'
    }`;

  const categoryLabels: Record<SupportingDocument['category'], string> = {
    foto_produk: 'Foto Produk',
    foto_proses: 'Foto Proses Produksi',
    dokumen_bahan_baku: 'Dokumen Pendukung Bahan Baku',
    dokumen_sertifikasi: 'Dokumen Sertifikasi (Opsional)',
    dokumen_lainnya: 'Dokumen Pendukung Lainnya',
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <p className="text-[12px] font-medium text-[#765442]">
          Formulir Pencatatan IKM
        </p>
        <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
          {isEditMode
            ? `Perbarui Data Produk (${productId})`
            : 'Add Product'}
        </h1>
        <p className="mt-1 text-[14px] text-[#6B675C]">
          Lengkapi informasi produk batik dalam enam kelompok data terstruktur
          untuk kebutuhan verifikasi simulasi dan Digital Product Passport.
        </p>
      </div>

      {/* Bagian 1: Identitas Produk */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <Package className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              1. Identitas Produk
            </h2>
            <p className="text-xs text-[#6B675C]">
              Kolom bertanda (*) wajib diisi sebagai identitas utama produk.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Nama Produk Batik *
            </label>
            <input
              type="text"
              value={form.namaProduk}
              onChange={(e) => updateField('namaProduk', e.target.value)}
              placeholder="Contoh: Batik Tulis Mega Mendung"
              className={inputClass('namaProduk')}
            />
            {errors.namaProduk && (
              <p className="mt-1 text-[11px] text-[#8A302B]">{errors.namaProduk}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Kode Produk / SKU *
            </label>
            <input
              type="text"
              value={form.sku}
              onChange={(e) => updateField('sku', e.target.value)}
              placeholder="Contoh: BTK-MM-2026-01"
              className={inputClass('sku')}
            />
            {errors.sku && (
              <p className="mt-1 text-[11px] text-[#8A302B]">{errors.sku}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Jenis Batik *
            </label>
            <select
              value={form.jenisBatik}
              onChange={(e) =>
                updateField('jenisBatik', e.target.value as BatikType)
              }
              className={inputClass()}
            >
              <option value="Batik Tulis">Batik Tulis</option>
              <option value="Batik Cap">Batik Cap</option>
              <option value="Batik Kombinasi">Batik Kombinasi</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Nama Motif *
            </label>
            <input
              type="text"
              value={form.namaMotif}
              onChange={(e) => updateField('namaMotif', e.target.value)}
              placeholder="Contoh: Parang, Kawung, Sekar Jagad"
              className={inputClass('namaMotif')}
            />
            {errors.namaMotif && (
              <p className="mt-1 text-[11px] text-[#8A302B]">{errors.namaMotif}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-[#26251F]">
              Deskripsi Produk
            </label>
            <textarea
              rows={3}
              value={form.deskripsi}
              onChange={(e) => updateField('deskripsi', e.target.value)}
              placeholder="Uraikan filosofi motif, dimensi kain, dan karakter produk..."
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Nama IKM atau Produsen *
            </label>
            <input
              type="text"
              value={form.namaIKM}
              onChange={(e) => updateField('namaIKM', e.target.value)}
              placeholder="Contoh: IKM Batik Nusantara"
              className={inputClass('namaIKM')}
            />
            {errors.namaIKM && (
              <p className="mt-1 text-[11px] text-[#8A302B]">{errors.namaIKM}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Tahun Produksi *
            </label>
            <input
              type="text"
              value={form.tahunProduksi}
              onChange={(e) => updateField('tahunProduksi', e.target.value)}
              placeholder="2026"
              className={inputClass('tahunProduksi')}
            />
            {errors.tahunProduksi && (
              <p className="mt-1 text-[11px] text-[#8A302B]">
                {errors.tahunProduksi}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Desa / Kelurahan Produksi
            </label>
            <input
              type="text"
              value={form.lokasiDesa}
              onChange={(e) => updateField('lokasiDesa', e.target.value)}
              placeholder="Contoh: Desa Wukirsari"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Kabupaten / Kota Produksi *
            </label>
            <input
              type="text"
              value={form.lokasiKabupaten}
              onChange={(e) => updateField('lokasiKabupaten', e.target.value)}
              placeholder="Contoh: Kabupaten Bantul"
              className={inputClass('lokasiKabupaten')}
            />
            {errors.lokasiKabupaten && (
              <p className="mt-1 text-[11px] text-[#8A302B]">
                {errors.lokasiKabupaten}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Provinsi Produksi *
            </label>
            <input
              type="text"
              value={form.lokasiProvinsi}
              onChange={(e) => updateField('lokasiProvinsi', e.target.value)}
              placeholder="Contoh: DI Yogyakarta, Indonesia"
              className={inputClass('lokasiProvinsi')}
            />
            {errors.lokasiProvinsi && (
              <p className="mt-1 text-[11px] text-[#8A302B]">
                {errors.lokasiProvinsi}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Foto Produk (Opsional, unggah lokal)
            </label>
            <div className="mt-1.5 flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-3.5 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#EFECE4]">
                <Upload className="h-3.5 w-3.5 text-[#303E59]" strokeWidth={1.75} />
                {uploadingPhoto ? 'Memproses...' : 'Pilih Foto Lokal'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProductPhotoUpload}
                  className="hidden"
                />
              </label>
              {form.fotoProduk && (
                <img
                  src={form.fotoProduk}
                  alt="Preview foto produk"
                  className="h-10 w-14 rounded-md border border-[#E6E1D8] object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 2: Informasi Bahan Baku */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <Layers className="h-[18px] w-[18px] text-[#765442]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              2. Informasi Bahan Baku
            </h2>
            <p className="text-xs text-[#6B675C]">
              Rincian material kain, lilin/malam, dan sumber bahan pewarna.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Jenis Kain Dasar
            </label>
            <select
              value={form.jenisKain}
              onChange={(e) =>
                updateField('jenisKain', e.target.value as FabricType)
              }
              className={inputClass()}
            >
              <option value="Katun">Katun</option>
              <option value="Sutra">Sutra</option>
              <option value="Rayon">Rayon</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Jenis Pewarna
            </label>
            <select
              value={form.jenisPewarna}
              onChange={(e) =>
                updateField('jenisPewarna', e.target.value as DyeType)
              }
              className={inputClass()}
            >
              <option value="Alami">Alami</option>
              <option value="Sintetis">Sintetis</option>
              <option value="Kombinasi">Kombinasi</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Asal Bahan Baku
            </label>
            <input
              type="text"
              value={form.asalBahanBaku}
              onChange={(e) => updateField('asalBahanBaku', e.target.value)}
              placeholder="Contoh: Kain mori katun tenun lokal Jawa Tengah"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Jenis Malam / Lilin
            </label>
            <input
              type="text"
              value={form.jenisMalam}
              onChange={(e) => updateField('jenisMalam', e.target.value)}
              placeholder="Contoh: Campuran lilin lebah dan gondorukem"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Sumber Bahan Pewarna
            </label>
            <input
              type="text"
              value={form.sumberBahanPewarna}
              onChange={(e) =>
                updateField('sumberBahanPewarna', e.target.value)
              }
              placeholder="Contoh: Kayu tingi, soga jambal, indigofera"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Keterangan Bahan Tambahan
            </label>
            <input
              type="text"
              value={form.keteranganBahanTambahan}
              onChange={(e) =>
                updateField('keteranganBahanTambahan', e.target.value)
              }
              placeholder="Contoh: Fiksator tawas dan kapur tohor"
              className={inputClass()}
            />
          </div>
        </div>
      </section>

      {/* Bagian 3: Informasi Proses Produksi */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <Droplets className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              3. Informasi Proses Produksi
            </h2>
            <p className="text-xs text-[#6B675C]">
              Teknik pembatikan, tahapan, serta estimasi konsumsi air dan energi.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Teknik Produksi
            </label>
            <input
              type="text"
              value={form.teknikProduksi}
              onChange={(e) => updateField('teknikProduksi', e.target.value)}
              placeholder="Contoh: Canting tulis klowong dan isen-isen"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Perkiraan Penggunaan Air (Liter)
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={form.perkiraanPenggunaanAirLiter}
              onChange={(e) =>
                updateField('perkiraanPenggunaanAirLiter', e.target.value)
              }
              placeholder="Contoh: 85"
              className={inputClass('perkiraanPenggunaanAirLiter')}
            />
            {errors.perkiraanPenggunaanAirLiter && (
              <p className="mt-1 text-[11px] text-[#8A302B]">
                {errors.perkiraanPenggunaanAirLiter}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-[#26251F]">
              Tahapan Produksi
            </label>
            <textarea
              rows={2}
              value={form.tahapanProduksi}
              onChange={(e) => updateField('tahapanProduksi', e.target.value)}
              placeholder="Contoh: Pemolaan, nglowong, nembok, pencelupan pewarna berulang, pelorodan..."
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Informasi Pengelolaan Limbah
            </label>
            <input
              type="text"
              value={form.informasiPengelolaanLimbah}
              onChange={(e) =>
                updateField('informasiPengelolaanLimbah', e.target.value)
              }
              placeholder="Contoh: Dialirkan ke bak pengendapan dan filtrasi"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Informasi Penggunaan Energi
            </label>
            <input
              type="text"
              value={form.informasiPenggunaanEnergi}
              onChange={(e) =>
                updateField('informasiPenggunaanEnergi', e.target.value)
              }
              placeholder="Contoh: Kompor malam listrik suhu terkontrol"
              className={inputClass()}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-[#26251F]">
              Keterangan Proses Produksi Ramah Lingkungan
            </label>
            <input
              type="text"
              value={form.keteranganProsesRamahLingkungan}
              onChange={(e) =>
                updateField('keteranganProsesRamahLingkungan', e.target.value)
              }
              placeholder="Contoh: Pengeringan alami di tempat teduh tanpa mesin pengering"
              className={inputClass()}
            />
          </div>
        </div>
      </section>

      {/* Bagian 4: Informasi Keberlanjutan */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <Leaf className="h-[18px] w-[18px] text-[#77775F]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              4. Informasi Keberlanjutan
            </h2>
            <p className="text-xs text-[#6B675C]">
              Catat praktik aktual secara transparan tanpa klaim lingkungan yang
              belum terbukti.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Penggunaan Pewarna Alami
            </label>
            <select
              value={form.penggunaanPewarnaAlami}
              onChange={(e) =>
                updateField(
                  'penggunaanPewarnaAlami',
                  e.target.value as NaturalDyeUsage
                )
              }
              className={inputClass()}
            >
              <option value="Ya">Ya</option>
              <option value="Sebagian">Sebagian</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Pengelolaan Air Limbah
            </label>
            <input
              type="text"
              value={form.pengelolaanAirLimbah}
              onChange={(e) =>
                updateField('pengelolaanAirLimbah', e.target.value)
              }
              placeholder="Contoh: Filtrasi bertingkat arang aktif dan ijuk"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Pengelolaan Limbah Produksi
            </label>
            <input
              type="text"
              value={form.pengelolaanLimbahProduksi}
              onChange={(e) =>
                updateField('pengelolaanLimbahProduksi', e.target.value)
              }
              placeholder="Contoh: Pemurnian dan pemakaian ulang malam bekas"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Praktik Efisiensi Energi
            </label>
            <input
              type="text"
              value={form.praktikEfisiensiEnergi}
              onChange={(e) =>
                updateField('praktikEfisiensiEnergi', e.target.value)
              }
              placeholder="Contoh: Pencahayaan alami dan pengecapan terjadwal"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Informasi Bahan yang Dapat Didaur Ulang
            </label>
            <input
              type="text"
              value={form.informasiDaurUlang}
              onChange={(e) =>
                updateField('informasiDaurUlang', e.target.value)
              }
              placeholder="Contoh: Serat katun 100% dan kemasan kertas daur ulang"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Catatan Keberlanjutan Tambahan
            </label>
            <input
              type="text"
              value={form.catatanKeberlanjutanTambahan}
              onChange={(e) =>
                updateField('catatanKeberlanjutanTambahan', e.target.value)
              }
              placeholder="Catatan tambahan terkait praktik produksi berkelanjutan"
              className={inputClass()}
            />
          </div>
        </div>
      </section>

      {/* Bagian 5: Informasi Perawatan Produk */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <Sparkles className="h-[18px] w-[18px] text-[#765442]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              5. Informasi Perawatan Produk
            </h2>
            <p className="text-xs text-[#6B675C]">
              Panduan bagi konsumen untuk menjaga ketahanan warna dan serat
              kain.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Petunjuk Pencucian
            </label>
            <input
              type="text"
              value={form.petunjukPencucian}
              onChange={(e) =>
                updateField('petunjukPencucian', e.target.value)
              }
              placeholder="Contoh: Cuci lembut dengan tangan menggunakan lerak"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Suhu Penyetrikaan
            </label>
            <input
              type="text"
              value={form.suhuPenyetrikaan}
              onChange={(e) => updateField('suhuPenyetrikaan', e.target.value)}
              placeholder="Contoh: Suhu sedang maks. 150°C dari sisi dalam"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Cara Penyimpanan
            </label>
            <input
              type="text"
              value={form.caraPenyimpanan}
              onChange={(e) => updateField('caraPenyimpanan', e.target.value)}
              placeholder="Contoh: Simpan di tempat kering dan terhindar sinar matahari langsung"
              className={inputClass()}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Informasi Umur Pakai / Ketahanan Produk
            </label>
            <input
              type="text"
              value={form.informasiUmurPakai}
              onChange={(e) =>
                updateField('informasiUmurPakai', e.target.value)
              }
              placeholder="Contoh: Pemakaian jangka panjang dengan perawatan lerak"
              className={inputClass()}
            />
          </div>
        </div>
      </section>

      {/* Bagian 6: Dokumen Pendukung */}
      <section className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-[#E6E1D8] pb-4">
          <FileCheck2 className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              6. Dokumen Pendukung (Opsional)
            </h2>
            <p className="text-xs text-[#6B675C]">
              Unggah foto atau dokumen pendukung untuk ditinjau pada simulasi
              verifikasi.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3.5 text-xs text-[#6B675C]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]" strokeWidth={1.75} />
          <p>
            <strong className="text-[#26251F]">Catatan Keterbukaan:</strong>{' '}
            Dokumen sertifikasi bersifat opsional. Unggahan dokumen pada
            prototipe ini hanya merupakan bukti pendukung internal IKM dan{' '}
            <strong className="text-[#26251F]">
              tidak otomatis membuktikan sertifikasi resmi
            </strong>
            .
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(
            Object.keys(categoryLabels) as SupportingDocument['category'][]
          ).map((cat) => (
            <label
              key={cat}
              className="flex cursor-pointer flex-col justify-between rounded-md border border-dashed border-[#E6E1D8] bg-[#F7F5F0]/60 p-3.5 transition-colors duration-150 hover:border-[#303E59] hover:bg-[#F7F5F0]"
            >
              <span className="text-xs font-medium text-[#26251F]">
                {categoryLabels[cat]}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#303E59]">
                <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                Pilih berkas...
              </span>
              <input
                type="file"
                onChange={(e) => handleSupportingUpload(cat, e)}
                className="hidden"
              />
            </label>
          ))}
        </div>

        {form.dokumenPendukung.length > 0 && (
          <div className="mt-5 space-y-2">
            <h3 className="text-[11px] font-semibold tracking-wider text-[#6B675C] uppercase">
              Dokumen Terlampir ({form.dokumenPendukung.length})
            </h3>
            <div className="divide-y divide-[#E6E1D8] rounded-md border border-[#E6E1D8]">
              {form.dokumenPendukung.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#26251F]">
                      {doc.fileName}
                    </p>
                    <p className="text-[11px] text-[#6B675C]">
                      {categoryLabels[doc.category]} —{' '}
                      {(doc.fileSize / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSupportingDoc(doc.id)}
                    className="rounded-md p-1.5 text-[#6B675C] transition-colors duration-150 hover:bg-[#FBEFEE] hover:text-[#8A302B]"
                    title="Hapus dokumen"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {Object.keys(errors).length > 0 && (
        <div className="flex items-start gap-2.5 rounded-md border border-[#EED0CD] bg-[#FBEFEE] p-4 text-xs text-[#8A302B]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          <div>
            <p className="font-semibold">Validasi Formulir Gagal:</p>
            <ul className="mt-1 list-disc pl-4">
              {Object.values(errors).map((msg, i) => (
                <li key={i}>{msg}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col-reverse gap-3 rounded-lg border border-[#E6E1D8] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-4 py-2 text-xs font-medium text-[#6B675C] transition-colors duration-150 hover:bg-[#F7F5F0] hover:text-[#26251F]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          Reset Form
        </button>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => handleSubmit(false)}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-4 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
          >
            <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
            Simpan sebagai Draft
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
            Simpan dan Ajukan Verifikasi
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#6B675C]">
        <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        <span>
          Produk baru tidak langsung berstatus terverifikasi; pemeriksaan
          dilakukan melalui menu Verification.
        </span>
      </div>
    </div>
  );
};
