import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distDir = path.join(rootDir, 'dist');
const offlineDir = path.join(rootDir, 'dist-offline');
const offlineAppDir = path.join(offlineDir, 'app');
const templatesDir = path.join(__dirname, 'templates');

if (!fs.existsSync(distDir)) {
  console.error('[package-offline] Không tìm thấy thư mục dist/. Hãy chạy vite build trước.');
  process.exit(1);
}

fs.rmSync(offlineDir, { recursive: true, force: true });
fs.mkdirSync(offlineAppDir, { recursive: true });

fs.cpSync(distDir, offlineAppDir, { recursive: true });

const filesToCopy = [
  'Chay_Tac_Pham.bat',
  'Chay_Tac_Pham.sh',
  'HUONG_DAN_MO_USB.txt',
];

for (const file of filesToCopy) {
  const src = path.join(templatesDir, file);
  const dest = path.join(offlineDir, file);
  fs.copyFileSync(src, dest);
}

console.log('[package-offline] Đã đóng gói thành công thư mục dist-offline/ cho USB dự thi.');
