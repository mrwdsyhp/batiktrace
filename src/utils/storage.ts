import { createDemoProducts } from '../data/demoProducts';
import { AppSettings, BatikProduct, LedgerBlock } from '../types/batik';
import { buildCanonicalProductJson, computeSHA256 } from './crypto';

const PRODUCTS_KEY = 'batiktrace_products_v1';
const LEDGER_KEY = 'batiktrace_ledger_v1';
const SETTINGS_KEY = 'batiktrace_settings_v1';
const INITIALIZED_KEY = 'batiktrace_initialized_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  simulatedOfficerName: 'Petugas Pendamping IKM (Simulasi)',
  simulatedInstitutionName: 'Dinas Perindustrian & Pendamping IKM Daerah (Simulasi)',
};

export function loadProductsFromStorage(): BatikProduct[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Upgrade legacy SVG placeholders on demo products to authentic textile photos
    return parsed.map((p: BatikProduct) => {
      if (typeof p.fotoProduk === 'string' && p.fotoProduk.startsWith('data:image/svg+xml')) {
        if (p.id === 'BT-0001' || p.jenisBatik === 'Batik Tulis') {
          return { ...p, fotoProduk: '/images/batik-parang.jpg' };
        }
        if (p.id === 'BT-0002' || p.jenisBatik === 'Batik Cap') {
          return { ...p, fotoProduk: '/images/batik-kawung.jpg' };
        }
        return { ...p, fotoProduk: '/images/batik-sekar-jagad.jpg' };
      }
      return p;
    });
  } catch {
    return [];
  }
}

export function saveProductsToStorage(products: BatikProduct[]): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function loadLedgerFromStorage(): LedgerBlock[] {
  try {
    const raw = localStorage.getItem(LEDGER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLedgerToStorage(ledger: LedgerBlock[]): void {
  localStorage.setItem(LEDGER_KEY, JSON.stringify(ledger));
}

export function loadSettingsFromStorage(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettingsToStorage(settings: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function hasBeenInitialized(): boolean {
  return localStorage.getItem(INITIALIZED_KEY) === 'true';
}

export function markInitialized(): void {
  localStorage.setItem(INITIALIZED_KEY, 'true');
}

export function generateNextProductId(existingProducts: BatikProduct[]): string {
  let maxNum = 0;
  for (const p of existingProducts) {
    const match = /^BT-(\d+)$/i.exec(p.id);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  const next = maxNum + 1;
  return `BT-${String(next).padStart(4, '0')}`;
}

export function generateTransactionId(blockNumber: number): string {
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TX-${String(blockNumber).padStart(4, '0')}-${randomSuffix}`;
}

/**
 * Create the 3 demonstration products and compute a genuine SHA-256 Genesis Block
 * for BT-0001 (Batik Tulis Parang Heritage) via Web Crypto API.
 */
export async function buildDemoSeedData(): Promise<{
  products: BatikProduct[];
  ledger: LedgerBlock[];
}> {
  const demoProducts = createDemoProducts();
  const genesisProduct = demoProducts[0]; // BT-0001
  const canonicalPayload = buildCanonicalProductJson(genesisProduct);
  const dataHash = await computeSHA256(canonicalPayload);

  const genesisBlock: LedgerBlock = {
    blockNumber: 1,
    transactionId: 'TX-0001-DEMO',
    productId: genesisProduct.id,
    version: 1,
    timestamp: '2026-11-15T10:18:00.000Z',
    previousHash: 'GENESIS',
    dataHash,
    status: 'RECORDED_SIMULATION',
    canonicalPayload,
    recordedBy: 'Petugas Pendamping IKM (Simulasi)',
    productNameSnapshot: genesisProduct.namaProduk,
    ikmNameSnapshot: genesisProduct.namaIKM,
  };

  return {
    products: demoProducts,
    ledger: [genesisBlock],
  };
}
