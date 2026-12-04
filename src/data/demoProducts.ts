import { BatikProduct } from '../types/batik';
import {
  DEMO_KAWUNG_SVG,
  DEMO_PARANG_SVG,
  DEMO_SEKAR_JAGAD_SVG,
} from '../utils/image';

export function createDemoProducts(): BatikProduct[] {
  return [
    {
      id: 'BT-0001',
      isSimulationData: true,
      createdAt: '2026-11-12T08:30:00.000Z',
      updatedAt: '2026-11-15T10:15:00.000Z',
      status: 'Terverifikasi (Simulasi)',

      namaProduk: 'Batik Tulis Parang Heritage',
      sku: 'BTK-PRG-001-SIM',
      jenisBatik: 'Batik Tulis',
      namaMotif: 'Parang',
      deskripsi:
        'DATA SIMULASI — Kain batik tulis motif klasik Parang yang dikerjakan dengan canting tangan dan pewarnaan alami bertahap oleh pengrajin binaan simulasi.',
      namaIKM: 'IKM Batik Nusantara',
      lokasiDesa: 'Desa Wukirsari',
      lokasiKabupaten: 'Kabupaten Bantul',
      lokasiProvinsi: 'DI Yogyakarta, Indonesia',
      tahunProduksi: '2026',
      fotoProduk: DEMO_PARANG_SVG,

      jenisKain: 'Katun',
      asalBahanBaku: 'Kain katun primisima tenun dalam negeri (Jawa Tengah)',
      jenisMalam: 'Campuran lilin lebah (beeswax) dan gondorukem',
      sumberBahanPewarna: 'Ekstrak kayu tingi, kulit pohon soga jambal, dan daun indigofera',
      jenisPewarna: 'Alami',
      keteranganBahanTambahan: 'Fiksator alami menggunakan kapur tohor dan tawas dosis ringan',

      teknikProduksi: 'Batik Tulis penuh menggunakan canting klowong dan canting isen',
      tahapanProduksi:
        'Pemolaan pensil, nglowong, nembok, pencelupan pewarna alami berulang (6-8 kali), dan pelorodan dengan air panas',
      perkiraanPenggunaanAirLiter: 85,
      informasiPengelolaanLimbah:
        'Air bekas pelorodan dan pencelupan dialirkan ke bak pengendapan sederhana sebelum dibuang',
      informasiPenggunaanEnergi:
        'Kompor malam listrik suhu terkontrol untuk pencantingan dan kayu bakar terkelola untuk tungku pelorodan',
      keteranganProsesRamahLingkungan:
        'Pengeringan kain dilakukan secara alami dengan angin dan peneduh tanpa mesin pengering listrik',

      penggunaanPewarnaAlami: 'Ya',
      pengelolaanAirLimbah:
        'Bak penyaringan bertingkat dengan arang aktif, ijuk, dan kerikil (skala bengkel IKM)',
      pengelolaanLimbahProduksi:
        'Sisa malam hasil pelorodan disaring dan didaur ulang kembali untuk proses nembok',
      praktikEfisiensiEnergi:
        'Pemanfaatan pencahayaan alami ruang kerja dan kompor batik hemat daya',
      informasiDaurUlang:
        'Kain katun 100% berbahan serat selulosa alami dan kemasan pembungkus menggunakan kertas daur ulang',
      catatanKeberlanjutanTambahan:
        'Data pencatatan merupakan ilustrasi simulasi akademik tanpa klaim uji laboratorium resmi.',

      petunjukPencucian:
        'Cuci manual secara lembut dengan lerak atau deterjen pH netral tanpa pemutih',
      suhuPenyetrikaan: 'Suhu sedang (maksimal 150°C), disarankan menyetrika dari sisi dalam kain',
      caraPenyimpanan:
        'Simpan di tempat kering dan sejuk, hindari paparan sinar matahari langsung secara terus-menerus',
      informasiUmurPakai:
        'Ketahanan warna dan serat optimal untuk pemakaian jangka panjang dengan perawatan lerak yang tepat',

      dokumenPendukung: [
        {
          id: 'DOC-SIM-001',
          category: 'foto_proses',
          fileName: 'simulasi-proses-canting-parang.txt',
          fileType: 'text/plain',
          fileSize: 1024,
          uploadedAt: '2026-11-12T08:30:00.000Z',
          note: 'Bukti pendukung simulasi proses pencantingan (bukan sertifikasi resmi)',
        },
      ],

      verificationHistory: [
        {
          status: 'Terverifikasi (Simulasi)',
          officerName: 'Petugas Pendamping IKM (Simulasi)',
          verifiedAt: '2026-11-15T10:15:00.000Z',
          notes:
            'Kelengkapan data identitas, bahan baku, proses, keberlanjutan, dan perawatan telah diperiksa dalam skenario simulasi.',
          checklist: {
            identitasProduk: true,
            identitasProdusen: true,
            informasiBahanBaku: true,
            informasiProsesProduksi: true,
            informasiKeberlanjutan: true,
            informasiPerawatan: true,
            dokumenPendukung: true,
          },
        },
      ],
      latestVerification: {
        status: 'Terverifikasi (Simulasi)',
        officerName: 'Petugas Pendamping IKM (Simulasi)',
        verifiedAt: '2026-11-15T10:15:00.000Z',
        notes:
          'Kelengkapan data identitas, bahan baku, proses, keberlanjutan, dan perawatan telah diperiksa dalam skenario simulasi.',
        checklist: {
          identitasProduk: true,
          identitasProdusen: true,
          informasiBahanBaku: true,
          informasiProsesProduksi: true,
          informasiKeberlanjutan: true,
          informasiPerawatan: true,
          dokumenPendukung: true,
        },
      },
    },

    {
      id: 'BT-0002',
      isSimulationData: true,
      createdAt: '2026-11-18T09:10:00.000Z',
      updatedAt: '2026-11-20T14:20:00.000Z',
      status: 'Terverifikasi (Simulasi)',

      namaProduk: 'Batik Cap Kawung Natural',
      sku: 'BTK-KWG-002-SIM',
      jenisBatik: 'Batik Cap',
      namaMotif: 'Kawung',
      deskripsi:
        'DATA SIMULASI — Kain batik cap motif geometris Kawung yang diproduksi dengan stempel tembaga dan pewarna alami untuk demonstrasi pencatatan hash ledger.',
      namaIKM: 'IKM Batik Lestari',
      lokasiDesa: 'Kampung Laweyan',
      lokasiKabupaten: 'Kota Surakarta (Solo)',
      lokasiProvinsi: 'Jawa Tengah, Indonesia',
      tahunProduksi: '2026',
      fotoProduk: DEMO_KAWUNG_SVG,

      jenisKain: 'Katun',
      asalBahanBaku: 'Katun mori berkolin pemasok tekstil lokal Solo',
      jenisMalam: 'Malam cap berbasis parafin nabati dan damar',
      sumberBahanPewarna: 'Kulit buah manggis dan ekstrak daun ketapang',
      jenisPewarna: 'Alami',
      keteranganBahanTambahan: 'Fiksasi menggunakan tunjung dan kapur dalam kadar terukur',

      teknikProduksi: 'Batik Cap menggunakan canting cap tembaga buatan pengrajin lokal',
      tahapanProduksi:
        'Persiapan kain mordanting, pengecapan motif Kawung, pencelupan pewarna alam, fiksasi, dan pelorodan',
      perkiraanPenggunaanAirLiter: 60,
      informasiPengelolaanLimbah:
        'Pemisahan residu malam pada bak penangkap lilin sebelum air menuju filtrasi sederhana',
      informasiPenggunaanEnergi:
        'Kompor gas LPG dengan pengatur nyala stabil untuk loyang malam cap',
      keteranganProsesRamahLingkungan:
        'Penggunaan kembali air bilasan pertama untuk tahap pembasahan awal kain berikutnya',

      penggunaanPewarnaAlami: 'Ya',
      pengelolaanAirLimbah:
        'Kolam stabilisasi biologis skala komunal klaster batik simulasi',
      pengelolaanLimbahProduksi:
        'Malam bekas dikumpulkan dan dimurnikan ulang; kain perca dimanfaatkan untuk aksesori',
      praktikEfisiensiEnergi:
        'Penjadwalan pengecapan secara batch untuk mengurangi pemanasan ulang malam',
      informasiDaurUlang:
        'Kain katun murni tanpa campuran serat sintetis sehingga lebih mudah terurai secara hayati',
      catatanKeberlanjutanTambahan:
        'Siap dicatat ke ledger simulasi SHA-256 pada halaman Ledger Digital untuk mendemonstrasikan pembuatan blok baru.',

      petunjukPencucian:
        'Cuci terpisah pada pencucian pertama dengan air dingin dan sabun khusus batik/lerak',
      suhuPenyetrikaan: 'Suhu rendah hingga sedang (110°C–150°C)',
      caraPenyimpanan:
        'Digulung atau digantung menggunakan gantungan berlapis kain pada lemari kering',
      informasiUmurPakai:
        'Dirancang untuk ketahanan pemakaian harian maupun busana semi-formal jangka panjang',

      dokumenPendukung: [],

      verificationHistory: [
        {
          status: 'Terverifikasi (Simulasi)',
          officerName: 'Dinas Pendamping Daerah (Simulasi)',
          verifiedAt: '2026-11-20T14:20:00.000Z',
          notes:
            'Data memenuhi syarat simulasi verifikasi dan siap dibuatkan catatan digital SHA-256 di Ledger.',
          checklist: {
            identitasProduk: true,
            identitasProdusen: true,
            informasiBahanBaku: true,
            informasiProsesProduksi: true,
            informasiKeberlanjutan: true,
            informasiPerawatan: true,
            dokumenPendukung: false,
          },
        },
      ],
      latestVerification: {
        status: 'Terverifikasi (Simulasi)',
        officerName: 'Dinas Pendamping Daerah (Simulasi)',
        verifiedAt: '2026-11-20T14:20:00.000Z',
        notes:
          'Data memenuhi syarat simulasi verifikasi dan siap dibuatkan catatan digital SHA-256 di Ledger.',
        checklist: {
          identitasProduk: true,
          identitasProdusen: true,
          informasiBahanBaku: true,
          informasiProsesProduksi: true,
          informasiKeberlanjutan: true,
          informasiPerawatan: true,
          dokumenPendukung: false,
        },
      },
    },

    {
      id: 'BT-0003',
      isSimulationData: true,
      createdAt: '2026-11-25T11:00:00.000Z',
      updatedAt: '2026-11-25T11:00:00.000Z',
      status: 'Menunggu Verifikasi',

      namaProduk: 'Batik Kombinasi Sekar Jagad',
      sku: 'BTK-SKJ-003-SIM',
      jenisBatik: 'Batik Kombinasi',
      namaMotif: 'Sekar Jagad',
      deskripsi:
        'DATA SIMULASI — Kain batik kombinasi cap dan tulis motif Sekar Jagad khas pesisir utara Jawa yang masih menunggu simulasi pemeriksaan petugas.',
      namaIKM: 'IKM Batik Kreatif',
      lokasiDesa: 'Kelurahan Kauman',
      lokasiKabupaten: 'Kota Pekalongan',
      lokasiProvinsi: 'Jawa Tengah, Indonesia',
      tahunProduksi: '2026',
      fotoProduk: DEMO_SEKAR_JAGAD_SVG,

      jenisKain: 'Katun',
      asalBahanBaku: 'Kain katun halus produksi sentra tekstil Pekalongan',
      jenisMalam: 'Malam klowong dan malam tembok standar IKM',
      sumberBahanPewarna: 'Kombinasi pewarna alam secang dengan aksen warna sintetis terukur',
      jenisPewarna: 'Kombinasi',
      keteranganBahanTambahan: 'Waterglass pada tahap penguncian warna dalam jumlah minimal',

      teknikProduksi:
        'Kombinasi pengecapan rangka motif dengan isen-isen batik tulis menggunakan canting',
      tahapanProduksi:
        'Cap dasar, isen-isen tulis, pewarnaan bertahap coletan, fiksasi, pelorodan, dan penjemuran teduh',
      perkiraanPenggunaanAirLiter: 95,
      informasiPengelolaanLimbah:
        'Limbah cair disalurkan ke instalasi pengolahan air limbah (IPAL) komunal sentra batik',
      informasiPenggunaanEnergi:
        'Kombinasi kompor listrik untuk canting tulis dan pemanas tungku efisien untuk cap',
      keteranganProsesRamahLingkungan:
        'Penggunaan takaran pewarna terukur guna menekan sisa residu larutan pewarna',

      penggunaanPewarnaAlami: 'Sebagian',
      pengelolaanAirLimbah:
        'Terhubung ke unit pengolahan air limbah bersama klaster pengrajin (data simulasi)',
      pengelolaanLimbahProduksi:
        'Pemilahan residu lilin dan pemanfaatan potongan kain sisa untuk kerajinan tas',
      praktikEfisiensiEnergi:
        'Pengaturan jadwal pelorodan terpusat untuk menghemat bahan bakar',
      informasiDaurUlang:
        'Serat dasar 100% katun; label produk menggunakan bahan kain tenun tanpa plastik',
      catatanKeberlanjutanTambahan:
        'Menunggu proses simulasi verifikasi di halaman Verifikasi sebelum dicatat ke Ledger.',

      petunjukPencucian: 'Cuci lembut dengan tangan, hindari perendaman terlalu lama',
      suhuPenyetrikaan: 'Suhu sedang, setrika saat kain hampir kering atau lapisi kain tipis',
      caraPenyimpanan: 'Simpan terlipat rapi dengan alas kertas bebas asam di tempat tidak lembap',
      informasiUmurPakai: 'Belum tersedia',

      dokumenPendukung: [],
      verificationHistory: [],
    },
  ];
}
