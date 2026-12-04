export type BatikType = 'Batik Tulis' | 'Batik Cap' | 'Batik Kombinasi';

export type FabricType = 'Katun' | 'Sutra' | 'Rayon' | 'Lainnya';

export type DyeType = 'Alami' | 'Sintetis' | 'Kombinasi';

export type NaturalDyeUsage = 'Ya' | 'Tidak' | 'Sebagian';

export type ProductStatus =
  | 'Draft'
  | 'Menunggu Verifikasi'
  | 'Perlu Perbaikan'
  | 'Terverifikasi (Simulasi)'
  | 'Ditolak';

export interface SupportingDocument {
  id: string;
  category:
    | 'foto_produk'
    | 'foto_proses'
    | 'dokumen_bahan_baku'
    | 'dokumen_sertifikasi'
    | 'dokumen_lainnya';
  fileName: string;
  fileType: string;
  fileSize: number;
  dataUrl?: string;
  uploadedAt: string;
  note?: string;
}

export interface VerificationChecklist {
  identitasProduk: boolean;
  identitasProdusen: boolean;
  informasiBahanBaku: boolean;
  informasiProsesProduksi: boolean;
  informasiKeberlanjutan: boolean;
  informasiPerawatan: boolean;
  dokumenPendukung: boolean;
}

export interface VerificationRecord {
  status: ProductStatus;
  officerName: string;
  verifiedAt: string;
  notes: string;
  checklist: VerificationChecklist;
}

export interface BatikProduct {
  id: string;
  isSimulationData: boolean;
  createdAt: string;
  updatedAt: string;
  status: ProductStatus;

  // Bagian 1: Identitas Produk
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
  fotoProduk: string; // Base64 DataURL or SVG/local asset path

  // Bagian 2: Informasi Bahan Baku
  jenisKain: FabricType;
  asalBahanBaku: string;
  jenisMalam: string;
  sumberBahanPewarna: string;
  jenisPewarna: DyeType;
  keteranganBahanTambahan: string;

  // Bagian 3: Informasi Proses Produksi
  teknikProduksi: string;
  tahapanProduksi: string;
  perkiraanPenggunaanAirLiter: number | null;
  informasiPengelolaanLimbah: string;
  informasiPenggunaanEnergi: string;
  keteranganProsesRamahLingkungan: string;

  // Bagian 4: Informasi Keberlanjutan
  penggunaanPewarnaAlami: NaturalDyeUsage;
  pengelolaanAirLimbah: string;
  pengelolaanLimbahProduksi: string;
  praktikEfisiensiEnergi: string;
  informasiDaurUlang: string;
  catatanKeberlanjutanTambahan: string;

  // Bagian 5: Informasi Perawatan Produk
  petunjukPencucian: string;
  suhuPenyetrikaan: string;
  caraPenyimpanan: string;
  informasiUmurPakai: string;

  // Bagian 6: Dokumen Pendukung
  dokumenPendukung: SupportingDocument[];

  // Metadata Verifikasi
  verificationHistory: VerificationRecord[];
  latestVerification?: VerificationRecord;
}

export interface LedgerBlock {
  blockNumber: number;
  transactionId: string;
  productId: string;
  version: number;
  timestamp: string;
  previousHash: string; // "GENESIS" for block 1
  dataHash: string; // Real SHA-256 hex digest via Web Crypto API
  status: 'RECORDED_SIMULATION';
  canonicalPayload: string; // Exact canonical JSON string hashed to produce dataHash
  recordedBy: string;
  productNameSnapshot: string;
  ikmNameSnapshot: string;
}

export interface LedgerIntegrityBlockResult {
  blockNumber: number;
  transactionId: string;
  productId: string;
  previousHashMatches: boolean;
  payloadHashMatches: boolean;
  currentProductMatchesLatestBlock: boolean | null; // null for historical superseded versions
  isBlockValid: boolean;
  reason?: string;
}

export interface LedgerIntegrityReport {
  isValid: boolean;
  checkedAt: string;
  totalBlocks: number;
  results: LedgerIntegrityBlockResult[];
  summary: string;
}

export interface AppSettings {
  simulatedOfficerName: string;
  simulatedInstitutionName: string;
}
