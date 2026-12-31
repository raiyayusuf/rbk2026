/* ============================================
   src/lib/image-tone.ts
   DETEKSI FOTO BAGIAN BAWAH GELAP
   ============================================ */

export const isDarkImage = (img: HTMLImageElement) => {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  // Potongan sesuai object-cover 3:4
  const { naturalWidth: w, naturalHeight: h } = img;
  const cropW = Math.min(w, h * 0.75);
  const cropH = Math.min(h, w / 0.75);
  const x = (w - cropW) / 2;
  const y = (h - cropH) / 2;

  // Ambil 45% area bawah
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(
    img,
    x,
    y + cropH * 0.55,
    cropW,
    cropH * 0.45,
    0,
    0,
    size,
    size,
  );

  const { data } = ctx.getImageData(0, 0, size, size);
  let darkPixels = 0;
  for (let i = 0; i < data.length; i += 4) {
    const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    if (luma < 100) darkPixels++;
  }

  return darkPixels / (size * size) > 0.35;
};
