import fs from 'node:fs';
import path from 'node:path';

const vendorDir = path.resolve('www/vendor');
fs.mkdirSync(vendorDir, { recursive: true });

const filesToCopy = [
  {
    src: 'node_modules/xlsx/dist/xlsx.full.min.js',
    dest: 'www/vendor/xlsx.full.min.js',
  },
  {
    src: 'node_modules/jspdf/dist/jspdf.umd.min.js',
    dest: 'www/vendor/jspdf.umd.min.js',
  },
  {
    src: 'node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js',
    dest: 'www/vendor/jspdf.plugin.autotable.min.js',
  },
];

for (const item of filesToCopy) {
  const srcPath = path.resolve(item.src);
  const destPath = path.resolve(item.dest);
  if (!fs.existsSync(srcPath)) {
    console.error(`[ERROR] Library tidak ditemukan: ${srcPath}`);
    process.exit(1);
  }
  fs.copyFileSync(srcPath, destPath);
  console.log(`[OK] Disalin untuk mode offline: ${item.dest}`);
}
