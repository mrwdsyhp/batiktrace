import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  AppSettings,
  BatikProduct,
  LedgerBlock,
  ProductStatus,
  VerificationChecklist,
  VerificationRecord,
} from '../types/batik';
import { buildCanonicalProductJson, computeSHA256 } from '../utils/crypto';
import {
  buildDemoSeedData,
  DEFAULT_SETTINGS,
  generateNextProductId,
  generateTransactionId,
  hasBeenInitialized,
  loadLedgerFromStorage,
  loadProductsFromStorage,
  loadSettingsFromStorage,
  markInitialized,
  saveLedgerToStorage,
  saveProductsToStorage,
  saveSettingsToStorage,
} from '../utils/storage';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}

export type NewProductInput = Omit<
  BatikProduct,
  | 'id'
  | 'isSimulationData'
  | 'createdAt'
  | 'updatedAt'
  | 'verificationHistory'
  | 'latestVerification'
>;

interface BatikContextValue {
  products: BatikProduct[];
  ledger: LedgerBlock[];
  settings: AppSettings;
  isLoading: boolean;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (
    type: ToastMessage['type'],
    title: string,
    description?: string
  ) => void;

  // Product operations
  createProduct: (
    input: NewProductInput,
    submitForVerification: boolean
  ) => BatikProduct;
  updateProduct: (
    productId: string,
    updates: Partial<NewProductInput>,
    submitForVerification?: boolean
  ) => BatikProduct | null;
  deleteProduct: (productId: string) => void;
  getProductById: (productId: string) => BatikProduct | undefined;

  // Verification simulation
  verifyProduct: (
    productId: string,
    decision: 'Terverifikasi (Simulasi)' | 'Perlu Perbaikan' | 'Ditolak',
    officerName: string,
    notes: string,
    checklist: VerificationChecklist
  ) => BatikProduct | null;

  // Ledger SHA-256 simulation
  recordProductToLedger: (
    productId: string,
    recordedBy?: string
  ) => Promise<LedgerBlock>;
  getProductLedgerBlocks: (productId: string) => LedgerBlock[];
  getLatestProductBlock: (productId: string) => LedgerBlock | undefined;
  productHasDPP: (productId: string) => boolean;
  needsNewLedgerVersion: (product: BatikProduct) => Promise<boolean>;

  // Demo & settings
  loadDemoData: (replaceExisting?: boolean) => Promise<void>;
  resetAllData: () => void;
  updateSettings: (next: AppSettings) => void;
}

const BatikContext = createContext<BatikContextValue | undefined>(undefined);

export const BatikProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<BatikProduct[]>([]);
  const [ledger, setLedger] = useState<LedgerBlock[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastMessage['type'], title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  // Initialize from LocalStorage or seed initial demo data on first visit
  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const storedSettings = loadSettingsFromStorage();
        if (active) setSettings(storedSettings);

        if (!hasBeenInitialized()) {
          const seed = await buildDemoSeedData();
          if (!active) return;
          saveProductsToStorage(seed.products);
          saveLedgerToStorage(seed.ledger);
          markInitialized();
          setProducts(seed.products);
          setLedger(seed.ledger);
        } else {
          const storedProducts = loadProductsFromStorage();
          const storedLedger = loadLedgerFromStorage();
          if (!active) return;
          setProducts(storedProducts);
          setLedger(storedLedger);
        }
      } catch (err) {
        console.error('Gagal menginisialisasi data BATIKTRACE:', err);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  const createProduct = useCallback(
    (input: NewProductInput, submitForVerification: boolean): BatikProduct => {
      const now = new Date().toISOString();
      const id = generateNextProductId(products);
      const status: ProductStatus = submitForVerification
        ? 'Menunggu Verifikasi'
        : 'Draft';

      const newProduct: BatikProduct = {
        ...input,
        id,
        isSimulationData: false,
        createdAt: now,
        updatedAt: now,
        status,
        verificationHistory: [],
      };

      const nextProducts = [newProduct, ...products];
      setProducts(nextProducts);
      saveProductsToStorage(nextProducts);
      return newProduct;
    },
    [products]
  );

  const updateProduct = useCallback(
    (
      productId: string,
      updates: Partial<NewProductInput>,
      submitForVerification?: boolean
    ): BatikProduct | null => {
      let updatedProduct: BatikProduct | null = null;
      const now = new Date().toISOString();

      const nextProducts = products.map((p) => {
        if (p.id !== productId) return p;

        let nextStatus = p.status;
        if (submitForVerification === true) {
          nextStatus = 'Menunggu Verifikasi';
        } else if (submitForVerification === false) {
          nextStatus = 'Draft';
        }

        // Important rule: editing a verified product resets verification status
        // so unverified edits cannot retain verified status without re-verification.
        const wasVerified = p.status === 'Terverifikasi (Simulasi)';
        if (wasVerified && submitForVerification === undefined) {
          nextStatus = 'Menunggu Verifikasi';
        }

        updatedProduct = {
          ...p,
          ...updates,
          status: nextStatus,
          updatedAt: now,
        };
        return updatedProduct;
      });

      if (updatedProduct) {
        setProducts(nextProducts);
        saveProductsToStorage(nextProducts);
      }
      return updatedProduct;
    },
    [products]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      const nextProducts = products.filter((p) => p.id !== productId);
      setProducts(nextProducts);
      saveProductsToStorage(nextProducts);
      notify('info', 'Produk dihapus', `Produk ${productId} telah dihapus dari daftar.`);
    },
    [products, notify]
  );

  const getProductById = useCallback(
    (productId: string) => products.find((p) => p.id === productId),
    [products]
  );

  const verifyProduct = useCallback(
    (
      productId: string,
      decision: 'Terverifikasi (Simulasi)' | 'Perlu Perbaikan' | 'Ditolak',
      officerName: string,
      notes: string,
      checklist: VerificationChecklist
    ): BatikProduct | null => {
      const now = new Date().toISOString();
      let updated: BatikProduct | null = null;

      const record: VerificationRecord = {
        status: decision,
        officerName: officerName.trim() || settings.simulatedOfficerName,
        verifiedAt: now,
        notes: notes.trim(),
        checklist,
      };

      const nextProducts = products.map((p) => {
        if (p.id !== productId) return p;
        updated = {
          ...p,
          status: decision,
          updatedAt: now,
          latestVerification: record,
          verificationHistory: [...p.verificationHistory, record],
        };
        return updated;
      });

      if (updated) {
        setProducts(nextProducts);
        saveProductsToStorage(nextProducts);
      }
      return updated;
    },
    [products, settings.simulatedOfficerName]
  );

  const recordProductToLedger = useCallback(
    async (productId: string, recordedBy?: string): Promise<LedgerBlock> => {
      const product = products.find((p) => p.id === productId);
      if (!product) {
        throw new Error('Produk tidak ditemukan.');
      }
      if (product.status !== 'Terverifikasi (Simulasi)') {
        throw new Error(
          'Hanya produk dengan status Terverifikasi (Simulasi) yang dapat dicatat ke ledger.'
        );
      }

      const canonicalPayload = buildCanonicalProductJson(product);
      const dataHash = await computeSHA256(canonicalPayload);

      const sortedLedger = [...ledger].sort(
        (a, b) => a.blockNumber - b.blockNumber
      );
      const existingProductBlocks = sortedLedger.filter(
        (b) => b.productId === productId
      );

      // Prevent duplicate identical hash if already the latest block for this product
      const latestForProduct =
        existingProductBlocks[existingProductBlocks.length - 1];
      if (latestForProduct && latestForProduct.dataHash === dataHash) {
        throw new Error(
          'Data produk saat ini sudah tercatat dengan hash SHA-256 yang identik pada blok terbaru.'
        );
      }

      const nextBlockNumber =
        sortedLedger.length > 0
          ? sortedLedger[sortedLedger.length - 1].blockNumber + 1
          : 1;
      const previousHash =
        sortedLedger.length > 0
          ? sortedLedger[sortedLedger.length - 1].dataHash
          : 'GENESIS';

      const newBlock: LedgerBlock = {
        blockNumber: nextBlockNumber,
        transactionId: generateTransactionId(nextBlockNumber),
        productId: product.id,
        version: existingProductBlocks.length + 1,
        timestamp: new Date().toISOString(),
        previousHash,
        dataHash,
        status: 'RECORDED_SIMULATION',
        canonicalPayload,
        recordedBy: recordedBy || settings.simulatedOfficerName,
        productNameSnapshot: product.namaProduk,
        ikmNameSnapshot: product.namaIKM,
      };

      const nextLedger = [...sortedLedger, newBlock];
      setLedger(nextLedger);
      saveLedgerToStorage(nextLedger);
      return newBlock;
    },
    [products, ledger, settings.simulatedOfficerName]
  );

  const getProductLedgerBlocks = useCallback(
    (productId: string) =>
      ledger
        .filter((b) => b.productId === productId)
        .sort((a, b) => a.blockNumber - b.blockNumber),
    [ledger]
  );

  const getLatestProductBlock = useCallback(
    (productId: string) => {
      const blocks = getProductLedgerBlocks(productId);
      return blocks.length > 0 ? blocks[blocks.length - 1] : undefined;
    },
    [getProductLedgerBlocks]
  );

  const productHasDPP = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      const hasLedger = ledger.some((b) => b.productId === productId);
      return Boolean(
        product && product.status === 'Terverifikasi (Simulasi)' && hasLedger
      );
    },
    [products, ledger]
  );

  const needsNewLedgerVersion = useCallback(
    async (product: BatikProduct) => {
      if (product.status !== 'Terverifikasi (Simulasi)') return false;
      const latest = getLatestProductBlock(product.id);
      if (!latest) return true;
      const currentHash = await computeSHA256(
        buildCanonicalProductJson(product)
      );
      return currentHash !== latest.dataHash;
    },
    [getLatestProductBlock]
  );

  const loadDemoData = useCallback(
    async (replaceExisting = false) => {
      const seed = await buildDemoSeedData();
      if (replaceExisting) {
        setProducts(seed.products);
        setLedger(seed.ledger);
        saveProductsToStorage(seed.products);
        saveLedgerToStorage(seed.ledger);
        markInitialized();
        notify(
          'success',
          'Data demo dimuat ulang',
          '3 produk demonstrasi (DATA SIMULASI) dan blok genesis ledger telah dimuat.'
        );
        return;
      }

      // Merge demo products that aren't already present
      const existingIds = new Set(products.map((p) => p.id));
      const newDemoProducts = seed.products.filter((p) => !existingIds.has(p.id));
      const mergedProducts = [...products, ...newDemoProducts];

      let nextLedger = [...ledger];
      const hasBt0001Block = nextLedger.some((b) => b.productId === 'BT-0001');
      if (!hasBt0001Block) {
        const sorted = [...nextLedger].sort(
          (a, b) => a.blockNumber - b.blockNumber
        );
        const genesisSeedBlock = seed.ledger[0];
        const blockNumber =
          sorted.length > 0 ? sorted[sorted.length - 1].blockNumber + 1 : 1;
        const previousHash =
          sorted.length > 0 ? sorted[sorted.length - 1].dataHash : 'GENESIS';
        nextLedger = [
          ...sorted,
          {
            ...genesisSeedBlock,
            blockNumber,
            previousHash,
            transactionId:
              blockNumber === 1
                ? genesisSeedBlock.transactionId
                : generateTransactionId(blockNumber),
          },
        ];
      }

      setProducts(mergedProducts);
      setLedger(nextLedger);
      saveProductsToStorage(mergedProducts);
      saveLedgerToStorage(nextLedger);
      markInitialized();
      notify(
        'success',
        'Data demo tersedia',
        `${newDemoProducts.length > 0 ? newDemoProducts.length + ' produk demo ditambahkan.' : 'Seluruh data demo sudah tersedia di sistem.'}`
      );
    },
    [products, ledger, notify]
  );

  const resetAllData = useCallback(() => {
    setProducts([]);
    setLedger([]);
    saveProductsToStorage([]);
    saveLedgerToStorage([]);
    markInitialized();
    notify(
      'warning',
      'Data simulasi direset',
      'Seluruh data produk dan ledger lokal telah dikosongkan.'
    );
  }, [notify]);

  const updateSettings = useCallback(
    (next: AppSettings) => {
      setSettings(next);
      saveSettingsToStorage(next);
      notify('success', 'Pengaturan disimpan', 'Preferensi simulasi telah diperbarui.');
    },
    [notify]
  );

  const value = useMemo<BatikContextValue>(
    () => ({
      products,
      ledger,
      settings,
      isLoading,
      toasts,
      dismissToast,
      notify,
      createProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      verifyProduct,
      recordProductToLedger,
      getProductLedgerBlocks,
      getLatestProductBlock,
      productHasDPP,
      needsNewLedgerVersion,
      loadDemoData,
      resetAllData,
      updateSettings,
    }),
    [
      products,
      ledger,
      settings,
      isLoading,
      toasts,
      dismissToast,
      notify,
      createProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      verifyProduct,
      recordProductToLedger,
      getProductLedgerBlocks,
      getLatestProductBlock,
      productHasDPP,
      needsNewLedgerVersion,
      loadDemoData,
      resetAllData,
      updateSettings,
    ]
  );

  return (
    <BatikContext.Provider value={value}>{children}</BatikContext.Provider>
  );
};

export function useBatik(): BatikContextValue {
  const ctx = useContext(BatikContext);
  if (!ctx) {
    throw new Error('useBatik must be used inside BatikProvider');
  }
  return ctx;
}
