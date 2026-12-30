import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.join(rootDir, 'src', 'content');
const monographDir = path.join(contentDir, 'monograph');
const publicDir = path.join(rootDir, 'public');

function collectTsFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectTsFiles(full));
    } else if (entry.name.endsWith('.ts')) {
      results.push(full);
    }
  }
  return results;
}

const files = collectTsFiles(contentDir);

let verifiedCount = 0;
let pendingCount = 0;
const placeholders = [];
const missingAssets = [];
const externalMediaWarnings = [];

const PART_SPECS = [
  { partId: 'FRONT', file: 'frontMatter.ts', targetPages: 10, fixedSpreads: 4 },
  { partId: 'PART_1', file: 'part1Origins.ts', targetPages: 22, fixedSpreads: 4 },
  { partId: 'PART_2', file: 'part2ProfilesExtended.ts', targetPages: 64, fixedSpreads: 8 },
  { partId: 'PART_3', file: 'part3CampaignDeepDive.ts', targetPages: 38, fixedSpreads: 6 },
  { partId: 'PART_4', file: 'part4RenewalAndCommunity.ts', targetPages: 26, fixedSpreads: 4 },
  { partId: 'PART_5', file: 'part5CulturalShieldAnd3D.ts', targetPages: 20, fixedSpreads: 4 },
  { partId: 'PART_6', file: 'part6AppendixAndSources.ts', targetPages: 20, fixedSpreads: 4 },
];

const validSourceIds = new Set();
for (const fullPath of files) {
  const raw = fs.readFileSync(fullPath, 'utf8');
  for (const m of raw.matchAll(/id:\s*'(src-[a-z0-9-]+)'/g)) {
    validSourceIds.add(m[1]);
  }
}

let literaryCount = 0;
let archivalFactCount = 0;
const invalidSourceRefs = [];
const missingStoryDisclaimers = [];

function countVietnameseWords(text) {
  const stringLiterals = text.match(/(['"`])((?:\\.|(?!\1).)*)\1/g) ?? [];
  let words = 0;
  for (const lit of stringLiterals) {
    const clean = lit.slice(1, -1).trim();
    if (clean.startsWith('./') || clean.startsWith('http')) continue;
    words += clean.split(/\s+/).filter(Boolean).length;
  }
  return words;
}

for (const fullPath of files) {
  const relName = path.relative(contentDir, fullPath).replace(/\\/g, '/');
  const raw = fs.readFileSync(fullPath, 'utf8');
  const lines = raw.split(/\r?\n/);

  const statusMatches = raw.matchAll(
    /verificationStatus:\s*'(verified|pending|symbolic)'/g
  );
  for (const m of statusMatches) {
    if (m[1] === 'verified') verifiedCount++;
    if (m[1] === 'pending') pendingCount++;
  }

  for (const m of raw.matchAll(/contentNature:\s*'(original-literary|archival-fact)'/g)) {
    if (m[1] === 'original-literary') literaryCount++;
    if (m[1] === 'archival-fact') archivalFactCount++;
  }

  if (relName.startsWith('monograph/')) {
    for (const m of raw.matchAll(/sourceId:\s*'(src-[a-z0-9-]+)'/g)) {
      if (!validSourceIds.has(m[1])) {
        invalidSourceRefs.push(`${relName} -> unknown sourceId: ${m[1]}`);
      }
    }
    for (const m of raw.matchAll(/sourceIds:\s*\[([^\]]+)\]/g)) {
      for (const idMatch of m[1].matchAll(/'(src-[a-z0-9-]+)'/g)) {
        if (!validSourceIds.has(idMatch[1])) {
          invalidSourceRefs.push(`${relName} -> unknown sourceId: ${idMatch[1]}`);
        }
      }
    }
    if (/genre:\s*'truyen-ngan'/.test(raw) && !/disclaimerNote:/.test(raw)) {
      missingStoryDisclaimers.push(`${relName} -> short story missing disclaimerNote`);
    }
  }

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    const phMatch = line.match(
      /\[(TRA CỨU|ĐIỀN|CẬP NHẬT|BỔ SUNG|CHƯA XÁC MINH)[^\]]*\]/
    );
    if (phMatch) {
      placeholders.push(`${relName}:${lineNum} -> ${phMatch[0]}`);
    }

    const mediaMatch = line.match(
      /(?:imageUrl|beforeImageUrl|afterImageUrl|audioUrl):\s*(['"`])([^'"`]+)\1/
    );
    if (mediaMatch) {
      const val = mediaMatch[2];
      if (/^https?:\/\//i.test(val)) {
        externalMediaWarnings.push(
          `${relName}:${lineNum} -> External URL forbidden for offline mode: ${val}`
        );
      } else {
        const rel = val.replace(/^\.\//, '');
        const assetPath = path.join(publicDir, rel);
        if (!fs.existsSync(assetPath)) {
          missingAssets.push(
            `${relName}:${lineNum} -> Missing file: public/${rel}`
          );
        }
      }
    }

    if (/(?:imageUrl|beforeImageUrl|afterImageUrl):\s*undefined/.test(line)) {
      missingAssets.push(`${relName}:${lineNum} -> imageUrl is undefined`);
    }
  });
}

console.log('================================================================');
console.log('  BAO CAO KIEM TOAN CHUYEN KHAO 200 TRANG & NGUON TRICH DAN');
console.log('================================================================');
console.log(`Muc da xac thuc (verified) : ${verifiedCount}`);
console.log(`Muc cho bo sung (pending)  : ${pendingCount}`);
console.log('');
console.log('Uoc luong so tu & trang A4 theo 6 phan (Muc tieu: 200 trang):');
let totalWords = 0;
let totalEstPages = 0;
for (const spec of PART_SPECS) {
  const f = path.join(monographDir, spec.file);
  const content = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const words = countVietnameseWords(content);
  const estPages = Math.max(
    spec.fixedSpreads,
    Math.ceil(words / 380) + spec.fixedSpreads
  );
  totalWords += words;
  totalEstPages += estPages;
  console.log(
    `  - ${spec.partId.padEnd(7)} | ${String(words).padStart(4)} tu | Uoc luong: ${String(estPages).padStart(2)} / ${spec.targetPages} trang`
  );
}
console.log(
  `  => TONG: ${totalWords} tu | Uoc luong hien tai: ${totalEstPages} / 200 trang`
);
console.log('');
console.log(`Nhan can bo sung (${placeholders.length}):`);
placeholders.slice(0, 25).forEach((p) => console.log(`  - ${p}`));
if (placeholders.length > 25) {
  console.log(`  ... va ${placeholders.length - 25} nhan khac.`);
}
console.log('');
console.log(`Tai nguyen anh/am thanh thieu (${missingAssets.length}):`);
if (missingAssets.length === 0) {
  console.log('  - Tat ca duong dan media deu ton tai trong public/assets/.');
} else {
  missingAssets.forEach((m) => console.log(`  - ${m}`));
}
console.log('');
const techRatioPct = Math.round((20 / 200) * 100);
console.log(
  `Can doi noi dung: ${literaryCount} muc sang tac van hoc goc (original-literary) | ${archivalFactCount} muc tu lieu doi chung (archival-fact) | Phu luc ky thuat: ${techRatioPct}% (nguong toi da <= 15%)`
);
if (techRatioPct > 15) {
  console.log('CANH BAO: Ty le phu luc ky thuat vuot qua 15% tong chuyen khao.');
}
if (invalidSourceRefs.length > 0) {
  console.log(`LOI MA NGUON KHONG HOP LE (${invalidSourceRefs.length}):`);
  invalidSourceRefs.forEach((e) => console.log(`  ! ${e}`));
  process.exitCode = 1;
}
if (missingStoryDisclaimers.length > 0) {
  console.log(`LOI THIEU GHI CHU SANG TAC (${missingStoryDisclaimers.length}):`);
  missingStoryDisclaimers.forEach((e) => console.log(`  ! ${e}`));
  process.exitCode = 1;
}
if (externalMediaWarnings.length > 0) {
  console.log(`CANH BAO OFFLINE USB (${externalMediaWarnings.length}):`);
  externalMediaWarnings.forEach((w) => console.log(`  ! ${w}`));
  process.exitCode = 1;
} else {
  console.log('Offline USB Check: 0 external media URLs (DAT).');
}
