import {
  BatikProduct,
  LedgerBlock,
  LedgerIntegrityBlockResult,
  LedgerIntegrityReport,
} from '../types/batik';

/**
 * Compute real SHA-256 hex digest using the browser Web Crypto API.
 */
export async function computeSHA256(input: string): Promise<string> {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error(
      'Web Crypto API (crypto.subtle) tidak tersedia di konteks browser ini.'
    );
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Recursively sort object keys to ensure deterministic JSON serialization.
 */
function sortKeysRecursively(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeysRecursively);
  }
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort()) {
      sorted[key] = sortKeysRecursively(record[key]);
    }
    return sorted;
  }
  return value;
}

/**
 * Extract canonical, deterministic representation of a verified product for hashing.
 * Excludes transient UI fields like updatedAt so identical product content produces
 * the exact same SHA-256 hash every time it is verified.
 */
export function buildCanonicalProductJson(product: BatikProduct): string {
  const canonicalObject = {
    id: product.id,
    isSimulationData: product.isSimulationData,
    identitasProduk: {
      namaProduk: product.namaProduk.trim(),
      sku: product.sku.trim(),
      jenisBatik: product.jenisBatik,
      namaMotif: product.namaMotif.trim(),
      deskripsi: product.deskripsi.trim(),
      namaIKM: product.namaIKM.trim(),
      lokasiDesa: product.lokasiDesa.trim(),
      lokasiKabupaten: product.lokasiKabupaten.trim(),
      lokasiProvinsi: product.lokasiProvinsi.trim(),
      tahunProduksi: product.tahunProduksi.trim(),
    },
    bahanBaku: {
      jenisKain: product.jenisKain,
      asalBahanBaku: product.asalBahanBaku.trim(),
      jenisMalam: product.jenisMalam.trim(),
      sumberBahanPewarna: product.sumberBahanPewarna.trim(),
      jenisPewarna: product.jenisPewarna,
      keteranganBahanTambahan: product.keteranganBahanTambahan.trim(),
    },
    prosesProduksi: {
      teknikProduksi: product.teknikProduksi.trim(),
      tahapanProduksi: product.tahapanProduksi.trim(),
      perkiraanPenggunaanAirLiter: product.perkiraanPenggunaanAirLiter,
      informasiPengelolaanLimbah: product.informasiPengelolaanLimbah.trim(),
      informasiPenggunaanEnergi: product.informasiPenggunaanEnergi.trim(),
      keteranganProsesRamahLingkungan:
        product.keteranganProsesRamahLingkungan.trim(),
    },
    keberlanjutan: {
      penggunaanPewarnaAlami: product.penggunaanPewarnaAlami,
      pengelolaanAirLimbah: product.pengelolaanAirLimbah.trim(),
      pengelolaanLimbahProduksi: product.pengelolaanLimbahProduksi.trim(),
      praktikEfisiensiEnergi: product.praktikEfisiensiEnergi.trim(),
      informasiDaurUlang: product.informasiDaurUlang.trim(),
      catatanKeberlanjutanTambahan:
        product.catatanKeberlanjutanTambahan.trim(),
    },
    perawatan: {
      petunjukPencucian: product.petunjukPencucian.trim(),
      suhuPenyetrikaan: product.suhuPenyetrikaan.trim(),
      caraPenyimpanan: product.caraPenyimpanan.trim(),
      informasiUmurPakai: product.informasiUmurPakai.trim(),
    },
    dokumenPendukung: product.dokumenPendukung.map((doc) => ({
      id: doc.id,
      category: doc.category,
      fileName: doc.fileName,
      fileSize: doc.fileSize,
    })),
    verifikasiSimulasi: product.latestVerification
      ? {
          status: product.latestVerification.status,
          officerName: product.latestVerification.officerName,
          verifiedAt: product.latestVerification.verifiedAt,
        }
      : null,
  };

  return JSON.stringify(sortKeysRecursively(canonicalObject));
}

/**
 * Verify a single product's live data hash against its latest ledger block
 * and verify the chain leading up to that block.
 */
export async function verifyProductIntegrity(
  product: BatikProduct,
  ledger: LedgerBlock[]
): Promise<{
  hasRecord: boolean;
  chainValid: boolean;
  dataMatches: boolean;
  computedHash: string;
  recordedHash: string | null;
  latestBlock: LedgerBlock | null;
  message: string;
}> {
  const canonicalJson = buildCanonicalProductJson(product);
  const computedHash = await computeSHA256(canonicalJson);

  const productBlocks = ledger
    .filter((b) => b.productId === product.id)
    .sort((a, b) => a.blockNumber - b.blockNumber);

  if (productBlocks.length === 0) {
    return {
      hasRecord: false,
      chainValid: false,
      dataMatches: false,
      computedHash,
      recordedHash: null,
      latestBlock: null,
      message: 'Produk ini belum memiliki catatan pada ledger simulasi.',
    };
  }

  const latestBlock = productBlocks[productBlocks.length - 1];
  const fullReport = await verifyFullLedgerIntegrity(ledger, [product]);
  const blockResult = fullReport.results.find(
    (r) => r.blockNumber === latestBlock.blockNumber
  );
  const chainValid = Boolean(
    blockResult?.previousHashMatches && blockResult?.payloadHashMatches
  );
  const dataMatches = computedHash === latestBlock.dataHash;

  if (chainValid && dataMatches) {
    return {
      hasRecord: true,
      chainValid: true,
      dataMatches: true,
      computedHash,
      recordedHash: latestBlock.dataHash,
      latestBlock,
      message: 'Integritas data sesuai dengan catatan simulasi.',
    };
  }

  if (!chainValid) {
    return {
      hasRecord: true,
      chainValid: false,
      dataMatches,
      computedHash,
      recordedHash: latestBlock.dataHash,
      latestBlock,
      message:
        'Peringatan: Rantai hash pada ledger simulasi tidak konsisten atau mengalami perubahan.',
    };
  }

  return {
    hasRecord: true,
    chainValid: true,
    dataMatches: false,
    computedHash,
    recordedHash: latestBlock.dataHash,
    latestBlock,
    message:
      'Peringatan: Data produk saat ini berbeda dengan hash SHA-256 yang terakhir dicatat pada ledger simulasi.',
  };
}

/**
 * Verify the entire simulated ledger chain:
 * 1. Block 1 has previousHash === "GENESIS"
 * 2. Block N has previousHash === Block N-1 dataHash
 * 3. Each block's sha256(canonicalPayload) === block.dataHash
 * 4. For the latest block of each product, current product payload hash matches block.dataHash
 */
export async function verifyFullLedgerIntegrity(
  ledger: LedgerBlock[],
  products: BatikProduct[]
): Promise<LedgerIntegrityReport> {
  const checkedAt = new Date().toISOString();
  const sorted = [...ledger].sort((a, b) => a.blockNumber - b.blockNumber);

  if (sorted.length === 0) {
    return {
      isValid: true,
      checkedAt,
      totalBlocks: 0,
      results: [],
      summary: 'Ledger simulasi masih kosong. Belum ada blok catatan untuk diperiksa.',
    };
  }

  // Find the highest blockNumber per productId
  const latestBlockByProduct = new Map<string, number>();
  for (const block of sorted) {
    latestBlockByProduct.set(block.productId, block.blockNumber);
  }

  const productMap = new Map<string, BatikProduct>();
  for (const p of products) {
    productMap.set(p.id, p);
  }

  const results: LedgerIntegrityBlockResult[] = [];
  let allValid = true;

  for (let i = 0; i < sorted.length; i++) {
    const block = sorted[i];
    const expectedPrev = i === 0 ? 'GENESIS' : sorted[i - 1].dataHash;
    const previousHashMatches =
      block.previousHash === expectedPrev && block.blockNumber === i + 1;

    const recomputedPayloadHash = await computeSHA256(block.canonicalPayload);
    const payloadHashMatches = recomputedPayloadHash === block.dataHash;

    let currentProductMatchesLatestBlock: boolean | null = null;
    const isLatestForProduct =
      latestBlockByProduct.get(block.productId) === block.blockNumber;

    if (isLatestForProduct) {
      const currentProduct = productMap.get(block.productId);
      if (currentProduct) {
        const currentCanonical = buildCanonicalProductJson(currentProduct);
        const currentHash = await computeSHA256(currentCanonical);
        currentProductMatchesLatestBlock = currentHash === block.dataHash;
      } else {
        currentProductMatchesLatestBlock = false;
      }
    }

    const isBlockValid =
      previousHashMatches &&
      payloadHashMatches &&
      currentProductMatchesLatestBlock !== false;

    if (!isBlockValid) {
      allValid = false;
    }

    const reasons: string[] = [];
    if (!previousHashMatches) {
      reasons.push(
        i === 0
          ? 'Blok pertama tidak merujuk ke GENESIS atau nomor blok tidak urut.'
          : `Previous hash tidak cocok dengan hash Blok #${sorted[i - 1].blockNumber}.`
      );
    }
    if (!payloadHashMatches) {
      reasons.push('Hash payload historis blok tidak sesuai dengan SHA-256 data tersimpan.');
    }
    if (currentProductMatchesLatestBlock === false) {
      reasons.push(
        'Data produk saat ini telah berubah sejak pencatatan terakhir (perlu versi blok baru atau telah dimodifikasi).'
      );
    }

    results.push({
      blockNumber: block.blockNumber,
      transactionId: block.transactionId,
      productId: block.productId,
      previousHashMatches,
      payloadHashMatches,
      currentProductMatchesLatestBlock,
      isBlockValid,
      reason: reasons.length > 0 ? reasons.join(' ') : undefined,
    });
  }

  return {
    isValid: allValid,
    checkedAt,
    totalBlocks: sorted.length,
    results,
    summary: allValid
      ? `Seluruh ${sorted.length} catatan blok simulasi valid dan rantai hash SHA-256 konsisten.`
      : 'Ditemukan ketidaksesuaian pada rantai hash atau perubahan data produk setelah pencatatan.',
  };
}
