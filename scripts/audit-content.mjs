import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.join(rootDir, 'src', 'content');
const publicDir = path.join(rootDir, 'public');

const files = fs.readdirSync(contentDir).filter((f) => f.endsWith('.ts'));

let verifiedCount = 0;
let pendingCount = 0;
const placeholders = [];
const missingAssets = [];
const externalMediaWarnings = [];

const siteMetaPath = path.join(contentDir, 'siteMeta.ts');
const siteMetaText = fs.readFileSync(siteMetaPath, 'utf8');
const statusMatches = siteMetaText.matchAll(/verificationStatus:\s*'(verified|pending|symbolic)'/g);
for (const m of statusMatches) {
  if (m[1] === 'verified') verifiedCount++;
  if (m[1] === 'pending') pendingCount++;
}

for (const file of files) {
  const fullPath = path.join(contentDir, file);
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    const phMatch = line.match(/\[(TRA CỨU|ĐIỀN|CẬP NHẬT|BỔ SUNG|CHƯA XÁC MINH)[^\]]*\]/);
    if (phMatch) {
      placeholders.push(`${file}:${lineNum} -> ${phMatch[0]}`);
    }

    const mediaMatch = line.match(/(?:imageUrl|beforeImageUrl|afterImageUrl|audioUrl):\s*(['"`])([^'"`]+)\1/);
    if (mediaMatch) {
      const val = mediaMatch[2];
      if (/^https?:\/\//i.test(val)) {
        externalMediaWarnings.push(`${file}:${lineNum} -> External URL forbidden for offline mode: ${val}`);
      } else {
        const rel = val.replace(/^\.\//, '');
        const assetPath = path.join(publicDir, rel);
        if (!fs.existsSync(assetPath)) {
          missingAssets.push(`${file}:${lineNum} -> Missing file: public/${rel}`);
        }
      }
    }

    if (/(?:imageUrl|beforeImageUrl|afterImageUrl):\s*undefined/.test(line)) {
      missingAssets.push(`${file}:${lineNum} -> imageUrl is undefined`);
    }
  });
}

console.log('================================================================');
console.log('  BAO CAO KIEM TRA NOI DUNG & NGUON TRICH DAN (AUDIT CONTENT)');
console.log('================================================================');
console.log(`ArchivalSource verified : ${verifiedCount}`);
console.log(`ArchivalSource pending  : ${pendingCount}`);
console.log('');
console.log(`Nhan can bo sung (${placeholders.length}):`);
if (placeholders.length === 0) {
  console.log('  - Khong con nhan cho bo sung.');
} else {
  placeholders.forEach((p) => console.log(`  - ${p}`));
}
console.log('');
console.log(`Tai nguyen anh/am thanh thieu (${missingAssets.length}):`);
if (missingAssets.length === 0) {
  console.log('  - Tat ca duong dan media deu ton tai trong public/assets/.');
} else {
  missingAssets.forEach((m) => console.log(`  - ${m}`));
}
console.log('');
if (externalMediaWarnings.length > 0) {
  console.log(`CANH BAO OFFLINE USB (${externalMediaWarnings.length}):`);
  externalMediaWarnings.forEach((w) => console.log(`  ! ${w}`));
  process.exitCode = 1;
} else {
  console.log('Offline USB Check: 0 external media URLs (DAT).');
}
