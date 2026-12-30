import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '..', 'public', 'assets', 'audio');

fs.mkdirSync(outDir, { recursive: true });

const SAMPLE_RATE = 16000;

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // Linear PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  fs.writeFileSync(path.join(outDir, filename), buffer);
}

/**
 * Tạo vòng lặp nhạc nền trang nghiêm (ambient pad) dài 12 giây, liền mạch (seamless loop).
 */
function generateAmbientPad(filename, freqs) {
  const durationSec = 12;
  const total = SAMPLE_RATE * durationSec;
  const samples = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    // LFO thở chậm (chu kỳ đúng 12 giây để loop không bị khựng)
    const breath = 0.65 + 0.35 * Math.sin((2 * Math.PI * t) / durationSec);
    let val = 0;
    for (let k = 0; k < freqs.length; k++) {
      const f = freqs[k];
      // Dùng số nguyên chu kỳ trên durationSec để pha đầu và cuối khớp 100%
      const exactFreq = Math.round(f * durationSec) / durationSec;
      const weight = 1 / (k + 1.2);
      val += Math.sin(2 * Math.PI * exactFreq * t) * weight;
      // Thêm hài âm bậc 2 cực nhẹ tạo độ ấm
      val += Math.sin(2 * Math.PI * (exactFreq * 2) * t) * weight * 0.08;
    }
    samples[i] = (val / freqs.length) * 0.32 * breath;
  }

  writeWav(filename, samples);
}

function generateFoleyPage() {
  const durationSec = 0.14;
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(total);
  let last = 0;
  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.sin((Math.PI * i) / total);
    const white = Math.random() * 2 - 1;
    // Lọc thông thấp nhẹ mô phỏng tiếng lật giấy
    last = last * 0.72 + white * 0.28;
    samples[i] = last * env * 0.25 * Math.exp(-t * 8);
  }
  writeWav('foley-page.wav', samples);
}

function generateFoleyTick() {
  const durationSec = 0.045;
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 85);
    samples[i] = Math.sin(2 * Math.PI * 740 * t) * env * 0.22;
  }
  writeWav('foley-tick.wav', samples);
}

function generateFoleyCandle() {
  const durationSec = 1.4;
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.04);
    const decay = Math.exp(-t * 2.6);
    const bell =
      Math.sin(2 * Math.PI * 440 * t) * 0.55 +
      Math.sin(2 * Math.PI * 659.25 * t) * 0.3 +
      Math.sin(2 * Math.PI * 880 * t) * 0.15;
    samples[i] = bell * attack * decay * 0.35;
  }
  writeWav('foley-candle.wav', samples);
}

// 4 bản ambient theo từng chương (hòa âm D minor / A minor trang nghiêm)
generateAmbientPad('prologue-ambient.wav', [146.83, 220.0, 261.63, 329.63]); // Dm9
generateAmbientPad('ch1-ambient.wav', [130.81, 196.0, 246.94, 293.66]);      // Cmaj9 ấm áp
generateAmbientPad('ch2-ambient.wav', [110.0, 164.81, 220.0, 261.63]);       // Am trầm lắng
generateAmbientPad('ch3-ambient.wav', [146.83, 220.0, 293.66, 349.23]);      // Dm trang nghiêm

generateFoleyPage();
generateFoleyTick();
generateFoleyCandle();

console.log('[generate-audio] Đã tạo 7 tệp âm thanh .wav chuẩn trong public/assets/audio/.');
