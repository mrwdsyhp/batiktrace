export interface GovernanceActor {
  id: string;
  order: number;
  name: string;
  roleTitle: string;
  positionType: 'flow' | 'standardization';
  responsibilities: string[];
  dppContribution: string;
}

export const GOVERNANCE_ACTORS: GovernanceActor[] = [
  {
    id: 'ikm-batik',
    order: 1,
    name: 'IKM Batik',
    roleTitle: 'Produsen & Sumber Data Primer',
    positionType: 'flow',
    responsibilities: [
      'Memasukkan data identitas produk, motif, bahan baku, dan proses produksi melalui formulir digital.',
      'Memperbarui informasi produk apabila terjadi penyesuaian komposisi atau proses produksi.',
      'Menyediakan dokumen pendukung dan dokumentasi proses produksi batik.',
    ],
    dppContribution: 'Menyediakan data autentik dari tingkat bengkel/klaster pengrajin.',
  },
  {
    id: 'dinas-daerah',
    order: 2,
    name: 'Dinas Daerah',
    roleTitle: 'Pendampingan & Verifikasi Awal (Simulasi)',
    positionType: 'flow',
    responsibilities: [
      'Memberikan pendampingan teknis kepada IKM batik dalam pengisian data produk.',
      'Membantu peningkatan literasi digital dan tata kelola pencatatan IKM di daerah.',
      'Melakukan simulasi pemeriksaan kelengkapan data sebelum produk diajukan ke ekosistem pasar.',
    ],
    dppContribution: 'Meningkatkan akurasi dan kesiapan data produk lokal.',
  },
  {
    id: 'smesco-umkm',
    order: 3,
    name: 'SMESCO / Kementerian UMKM',
    roleTitle: 'Kurasi, Agregasi & Akses Ekosistem',
    positionType: 'flow',
    responsibilities: [
      'Mendukung kurasi dan agregasi profil produk IKM batik berorientasi pasar.',
      'Membantu konektivitas IKM menuju ekosistem digital, promosi, dan kurasi ekspor.',
      'Menghubungkan data produk terkurasi ke infrastruktur DPP nasional konseptual.',
    ],
    dppContribution: 'Menjembatani IKM terfragmentasi dengan standar kurasi pasar global.',
  },
  {
    id: 'peruri-dpp',
    order: 4,
    name: 'Peruri / Ekosistem DPP Nasional',
    roleTitle: 'Infrastruktur Identitas & Pencatatan Digital (Konseptual)',
    positionType: 'flow',
    responsibilities: [
      'Diposisikan secara konseptual sebagai bagian dari ekosistem infrastruktur identitas dan DPP nasional.',
      'Menjadi rujukan integrasi pencatatan hash integritas, jejak audit digital, dan autentikasi identitas.',
      'Menjamin kesinambungan verifikasi identitas digital lintas rantai pasok dalam model penelitian.',
    ],
    dppContribution: 'Lapisan kepercayaan digital dan keterlacakan identitas produk.',
  },
  {
    id: 'kemendag-importir',
    order: 5,
    name: 'Kementerian Perdagangan / Importir',
    roleTitle: 'Kesiapan Ekspor & Transparansi Pasar Tujuan',
    positionType: 'flow',
    responsibilities: [
      'Mendukung kesiapan informasi perdagangan dan pemenuhan keterbukaan data ekspor.',
      'Memfasilitasi kebutuhan informasi produk bagi calon importir dan mitra dagang internasional.',
      'Meningkatkan daya saing produk batik berkelanjutan melalui akses informasi QR Code DPP.',
    ],
    dppContribution: 'Mempermudah due diligence importir dan konsumen luar negeri.',
  },
  {
    id: 'kemenperin',
    order: 6,
    name: 'Kementerian Perindustrian',
    roleTitle: 'Aktor Standardisasi Industri',
    positionType: 'standardization',
    responsibilities: [
      'Berperan dalam perumusan acuan standardisasi industri tekstil dan batik nasional.',
      'Mengaitkan elemen informasi produk dengan standar proses, klasifikasi batik, serta praktik industri hijau.',
      'Memberikan kerangka acuan teknis terhadap struktur data proses produksi dan keberlanjutan pada DPP.',
    ],
    dppContribution: 'Menyelaraskan atribut DPP dengan standar klasifikasi dan proses industri.',
  },
];

export interface DppMappingItem {
  id: string;
  elemenInformasi: string;
  dataDisediakan: string;
  tujuanTransparansi: string;
  fieldCheckerKey:
    | 'identitas'
    | 'asalBahan'
    | 'material'
    | 'pewarna'
    | 'proses'
    | 'air'
    | 'limbah'
    | 'energi'
    | 'perawatan'
    | 'daurUlang'
    | 'identitasDigital';
}

export const DPP_MAPPING_ITEMS: DppMappingItem[] = [
  {
    id: 'map-1',
    elemenInformasi: 'Identitas produk dan produsen',
    dataDisediakan:
      'ID produk unik, SKU, nama produk, jenis batik, nama motif, nama IKM, lokasi produksi (desa/kabupaten/provinsi), tahun produksi.',
    tujuanTransparansi:
      'Memastikan keterlacakan asal geografis, kejelasan produsen IKM, dan klasifikasi teknik batik.',
    fieldCheckerKey: 'identitas',
  },
  {
    id: 'map-2',
    elemenInformasi: 'Asal bahan baku',
    dataDisediakan:
      'Informasi asal kain dasar, sumber bahan pewarna, dan sumber lilin/malam.',
    tujuanTransparansi:
      'Memberikan transparansi rantai pasok hulu serta memverifikasi penggunaan bahan lokal.',
    fieldCheckerKey: 'asalBahan',
  },
  {
    id: 'map-3',
    elemenInformasi: 'Komposisi material',
    dataDisediakan:
      'Jenis kain dasar (katun, sutra, rayon, lainnya), jenis malam, dan keterangan bahan tambahan.',
    tujuanTransparansi:
      'Memudahkan importir dan konsumen mengetahui karakter material tekstil serta potensi daur ulang.',
    fieldCheckerKey: 'material',
  },
  {
    id: 'map-4',
    elemenInformasi: 'Informasi pewarna',
    dataDisediakan:
      'Kategori pewarna (alami, sintetis, kombinasi), status penggunaan pewarna alami, dan sumber zat warna.',
    tujuanTransparansi:
      'Mengungkap profil pewarnaan secara jujur tanpa klaim berlebihan bagi pasar berorientasi keberlanjutan.',
    fieldCheckerKey: 'pewarna',
  },
  {
    id: 'map-5',
    elemenInformasi: 'Proses produksi',
    dataDisediakan:
      'Teknik produksi, uraian tahapan produksi (pemolaan, pencantingan/cap, pewarnaan, pelorodan), dan praktik ramah lingkungan.',
    tujuanTransparansi:
      'Menunjukkan nilai keahlian kriya (craftsmanship) dan membedakan batik tulis, cap, dan kombinasi.',
    fieldCheckerKey: 'proses',
  },
  {
    id: 'map-6',
    elemenInformasi: 'Penggunaan air',
    dataDisediakan:
      'Perkiraan volume penggunaan air per unit/batch produksi (dalam satuan liter).',
    tujuanTransparansi:
      'Mendorong kesadaran jejak air dan keterbukaan intensitas konsumsi air pada tahap pencelupan dan pelorodan.',
    fieldCheckerKey: 'air',
  },
  {
    id: 'map-7',
    elemenInformasi: 'Pengelolaan limbah',
    dataDisediakan:
      'Informasi pengelolaan air limbah (bak filtrasi/IPAL) dan pengelolaan limbah padat/malam bekas.',
    tujuanTransparansi:
      'Memberikan gambaran mitigasi dampak lingkungan pada tingkat bengkel IKM atau sentra batik.',
    fieldCheckerKey: 'limbah',
  },
  {
    id: 'map-8',
    elemenInformasi: 'Informasi energi',
    dataDisediakan:
      'Sumber energi proses pencantingan/pelorodan dan catatan praktik efisiensi energi.',
    tujuanTransparansi:
      'Mendokumentasikan transisi menuju pemanasan yang lebih efisien pada proses pembatikan.',
    fieldCheckerKey: 'energi',
  },
  {
    id: 'map-9',
    elemenInformasi: 'Petunjuk perawatan',
    dataDisediakan:
      'Cara mencuci (misal menggunakan lerak), suhu penyetrikaan, cara penyimpanan, dan catatan ketahanan produk.',
    tujuanTransparansi:
      'Memperpanjang usia pakai (product longevity) sekaligus mengurangi kerusakan kain akibat salah rawat.',
    fieldCheckerKey: 'perawatan',
  },
  {
    id: 'map-10',
    elemenInformasi: 'Informasi daur ulang',
    dataDisediakan:
      'Keterangan potensi daur ulang atau biodegradabilitas serat kain serta kemasan ramah lingkungan.',
    tujuanTransparansi:
      'Mendukung prinsip ekonomi sirkular dan informasi pasca-pakai (end-of-life) bagi konsumen.',
    fieldCheckerKey: 'daurUlang',
  },
  {
    id: 'map-11',
    elemenInformasi: 'Identitas digital produk',
    dataDisediakan:
      'QR Code unik yang terhubung ke URL halaman DPP publik, hash SHA-256, ID transaksi simulasi, dan riwayat blok ledger.',
    tujuanTransparansi:
      'Menyediakan akses cepat informasi produk sekaligus verifikasi integritas data berbasis kriptografi.',
    fieldCheckerKey: 'identitasDigital',
  },
];
