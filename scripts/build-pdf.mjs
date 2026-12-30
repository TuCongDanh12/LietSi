import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, 'dist-print');
const outPdf = path.join(outDir, 'Nhung_Dong_Ten_Khong_Khuat_A4.pdf');

let playwright;
try {
  playwright = await import('playwright');
} catch {
  console.log(
    '[build-pdf] Chua cai dat playwright trong devDependencies.\n' +
      'Ban co the xuat PDF truc tiep bang cach mo #/print-book tren Chrome/Edge va bam "In / Xuat file PDF A4".\n' +
      'Hoac cai dat playwright: npm install -D playwright && npx playwright install chromium'
  );
  process.exit(0);
}

if (!fs.existsSync(distDir)) {
  console.error('[build-pdf] Chua co thu muc dist/. Hay chay npm run build truoc.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
};

const server = http.createServer((req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];
  let filePath = path.join(distDir, reqUrl === '/' ? 'index.html' : reqUrl);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
  });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

fs.mkdirSync(outDir, { recursive: true });

const browser = await playwright.chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/#/print-book`, {
    waitUntil: 'networkidle',
  });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: outPdf,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`[build-pdf] Da xuat thanh cong: ${outPdf}`);
} finally {
  await browser.close();
  server.close();
}
