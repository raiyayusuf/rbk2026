/* ============================================
   scripts/upload-dummy.js
   UPLOAD FOTO DUMMY TESTIMONIAL KE CLOUDINARY
   ============================================ */

const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const SOURCE = "./public/dummy-image/testimonial";
const TARGET = "rabiku/dummy";
const PATTERN = /^dummy-testimonial \((\d+)\)\.jpg$/;

/* ============================================
   UPLOAD (YANG SUDAH ADA DILEWATI)
   ============================================ */
async function main() {
  const files = fs.readdirSync(SOURCE).filter((f) => PATTERN.test(f));
  let failed = 0;

  for (const file of files) {
    const number = file.match(PATTERN)[1];

    try {
      const result = await cloudinary.uploader.upload(path.join(SOURCE, file), {
        public_id: `${TARGET}/testimonial-${number}`,
        asset_folder: TARGET,
        overwrite: false,
      });
      console.log(result.existing ? "⏭️  sudah ada:" : "✅ terupload:", file);
    } catch (error) {
      failed++;
      console.error(`❌ ${file}: ${error.message}`);
    }
  }

  console.log(`\nTotal ${files.length} foto, gagal ${failed}`);
  if (failed || files.length === 0) process.exitCode = 1;
}

main();