import { INITIAL_CANDLE_COUNT, SEED_TRIBUTES } from '../content/chapter3Memorial';
import type { TributeMessage } from '../types/content';
import { validateTributeInput } from './tributeFilter';

const STORAGE_TRIBUTES_KEY = 't07_memorial_tributes_v1';
const STORAGE_CANDLES_KEY = 't07_memorial_candles_v1';
const STORAGE_COOLDOWN_KEY = 't07_memorial_last_submit_ms';
const COOLDOWN_MS = 30_000;

export interface SubmitTributeOutcome {
  ok: boolean;
  error?: string;
  item?: TributeMessage;
}

export interface TributeRepository {
  isOnlineMode: boolean;
  getCandleCount(): Promise<number>;
  incrementCandle(): Promise<number>;
  listTributes(): Promise<TributeMessage[]>;
  submitTribute(input: {
    authorName: string;
    unitOrLocality: string;
    message: string;
  }): Promise<SubmitTributeOutcome>;
}

export class LocalTributeAdapter implements TributeRepository {
  readonly isOnlineMode = false;

  async getCandleCount(): Promise<number> {
    try {
      const raw = window.localStorage.getItem(STORAGE_CANDLES_KEY);
      if (!raw) return INITIAL_CANDLE_COUNT;
      const parsed = Number.parseInt(raw, 10);
      return Number.isFinite(parsed) && parsed >= INITIAL_CANDLE_COUNT
        ? parsed
        : INITIAL_CANDLE_COUNT;
    } catch {
      return INITIAL_CANDLE_COUNT;
    }
  }

  async incrementCandle(): Promise<number> {
    const current = await this.getCandleCount();
    const next = current + 1;
    try {
      window.localStorage.setItem(STORAGE_CANDLES_KEY, String(next));
    } catch {
      // Bỏ qua nếu localStorage bị giới hạn
    }
    return next;
  }

  async listTributes(): Promise<TributeMessage[]> {
    try {
      const raw = window.localStorage.getItem(STORAGE_TRIBUTES_KEY);
      if (!raw) return SEED_TRIBUTES;
      const parsed = JSON.parse(raw) as TributeMessage[];
      if (!Array.isArray(parsed)) return SEED_TRIBUTES;
      return [...parsed, ...SEED_TRIBUTES];
    } catch {
      return SEED_TRIBUTES;
    }
  }

  async submitTribute(input: {
    authorName: string;
    unitOrLocality: string;
    message: string;
  }): Promise<SubmitTributeOutcome> {
    const check = validateTributeInput(input);
    if (!check.valid) {
      return { ok: false, error: check.reason };
    }

    try {
      const lastMsRaw = window.localStorage.getItem(STORAGE_COOLDOWN_KEY);
      const lastMs = lastMsRaw ? Number.parseInt(lastMsRaw, 10) : 0;
      const now = Date.now();
      if (Number.isFinite(lastMs) && now - lastMs < COOLDOWN_MS) {
        const waitSec = Math.ceil((COOLDOWN_MS - (now - lastMs)) / 1000);
        return {
          ok: false,
          error: `Xin vui lòng chờ ${waitSec} giây trước khi gửi lời tri ân tiếp theo.`,
        };
      }

      const item: TributeMessage = {
        id: `local-${now}`,
        authorName: check.sanitizedAuthor,
        unitOrLocality: check.sanitizedUnit || 'Độc giả',
        message: check.sanitizedMessage,
        createdAtIso: new Date(now).toISOString(),
        status: 'approved',
      };

      const existingRaw = window.localStorage.getItem(STORAGE_TRIBUTES_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as TributeMessage[]) : [];
      const updated = [item, ...(Array.isArray(existing) ? existing : [])];

      window.localStorage.setItem(STORAGE_TRIBUTES_KEY, JSON.stringify(updated));
      window.localStorage.setItem(STORAGE_COOLDOWN_KEY, String(now));

      return { ok: true, item };
    } catch {
      return {
        ok: false,
        error: 'Không thể lưu trữ cục bộ trên trình duyệt này.',
      };
    }
  }
}

export class HttpTributeAdapter implements TributeRepository {
  readonly isOnlineMode = true;
  private readonly baseUrl: string;
  private readonly fallbackLocal = new LocalTributeAdapter();

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  async getCandleCount(): Promise<number> {
    try {
      const res = await fetch(`${this.baseUrl}/candles`);
      if (!res.ok) throw new Error('HTTP error');
      const data = (await res.json()) as { count?: number };
      return typeof data.count === 'number'
        ? data.count
        : this.fallbackLocal.getCandleCount();
    } catch {
      return this.fallbackLocal.getCandleCount();
    }
  }

  async incrementCandle(): Promise<number> {
    try {
      const res = await fetch(`${this.baseUrl}/candles`, { method: 'POST' });
      if (!res.ok) throw new Error('HTTP error');
      const data = (await res.json()) as { count?: number };
      return typeof data.count === 'number'
        ? data.count
        : this.fallbackLocal.incrementCandle();
    } catch {
      return this.fallbackLocal.incrementCandle();
    }
  }

  async listTributes(): Promise<TributeMessage[]> {
    try {
      const res = await fetch(`${this.baseUrl}/tributes?status=approved`);
      if (!res.ok) throw new Error('HTTP error');
      const data = (await res.json()) as TributeMessage[];
      return Array.isArray(data) ? data : SEED_TRIBUTES;
    } catch {
      return this.fallbackLocal.listTributes();
    }
  }

  async submitTribute(input: {
    authorName: string;
    unitOrLocality: string;
    message: string;
  }): Promise<SubmitTributeOutcome> {
    const check = validateTributeInput(input);
    if (!check.valid) {
      return { ok: false, error: check.reason };
    }

    try {
      const res = await fetch(`${this.baseUrl}/tributes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: check.sanitizedAuthor,
          unitOrLocality: check.sanitizedUnit || 'Độc giả',
          message: check.sanitizedMessage,
          status: 'pending',
        }),
      });
      if (!res.ok) throw new Error('HTTP error');
      const created = (await res.json()) as TributeMessage;
      return { ok: true, item: created };
    } catch {
      return this.fallbackLocal.submitTribute(input);
    }
  }
}

export function createTributeRepository(): TributeRepository {
  const apiBase = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (apiBase && apiBase.trim().length > 0) {
    return new HttpTributeAdapter(apiBase.trim());
  }
  return new LocalTributeAdapter();
}

export const tributeRepository = createTributeRepository();
