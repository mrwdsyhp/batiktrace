/**
 * Resize and compress a user-selected image file to JPEG DataURL
 * so it fits comfortably within browser LocalStorage limits (~150KB max).
 */
export async function compressImageToDataUrl(
  file: File,
  maxWidth = 800,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid.'));
      img.onload = () => {
        const ratio = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * ratio);
        const height = Math.round(img.height * ratio);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Read supporting non-image or small document metadata (and DataURL if small <= 300KB).
 */
export async function readSupportingFile(
  file: File
): Promise<{ dataUrl?: string }> {
  if (file.type.startsWith('image/')) {
    const compressed = await compressImageToDataUrl(file, 720, 0.72);
    return { dataUrl: compressed };
  }
  if (file.size <= 300 * 1024) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ dataUrl: String(reader.result) });
      reader.onerror = () => resolve({});
      reader.readAsDataURL(file);
    });
  }
  return {};
}

/**
 * Authentic batik textile photography paths stored in public/images/
 * for simulation demo products (clearly labeled DATA SIMULASI in UI).
 */
export const DEMO_PARANG_SVG = '/images/batik-parang.jpg';

export const DEMO_KAWUNG_SVG = '/images/batik-kawung.jpg';

export const DEMO_SEKAR_JAGAD_SVG = '/images/batik-sekar-jagad.jpg';
