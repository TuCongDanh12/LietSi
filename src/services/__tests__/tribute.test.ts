import { describe, it, expect, beforeEach } from 'vitest';
import {
  containsBlockedContent,
  normalizeVietnameseForFilter,
  validateTributeInput,
} from '../tributeFilter';
import { LocalTributeAdapter } from '../tributeRepository';

describe('tributeFilter', () => {
  it('chuẩn hóa tiếng Việt có dấu sang không dấu để kiểm tra', () => {
    expect(normalizeVietnameseForFilter('Phản Động')).toBe('phan dong');
  });

  it('chặn từ khóa cấm kể cả khi viết hoa/thường hoặc chèn khoảng trắng', () => {
    expect(containsBlockedContent('Nội dung phản động')).toBe(true);
    expect(containsBlockedContent('NỘI DUNG P H A N   D O N G')).toBe(true);
    expect(containsBlockedContent('Xem link https://spam.example.com')).toBe(true);
  });

  it('cho phép lời tri ân trang trọng hợp lệ', () => {
    const res = validateTributeInput({
      authorName: 'Nguyễn Văn An',
      unitOrLocality: 'Học viện T07',
      message: 'Xin kính cẩn nghiêng mình trước sự hy sinh của các anh hùng liệt sĩ.',
    });
    expect(res.valid).toBe(true);
  });

  it('từ chối lời tri ân quá ngắn hoặc vượt quá 280 ký tự', () => {
    const tooShort = validateTributeInput({
      authorName: 'An',
      unitOrLocality: '',
      message: 'Tri ân',
    });
    expect(tooShort.valid).toBe(false);

    const tooLong = validateTributeInput({
      authorName: 'An',
      unitOrLocality: '',
      message: 'a'.repeat(281),
    });
    expect(tooLong.valid).toBe(false);
  });
});

describe('LocalTributeAdapter', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(globalThis, 'window', {
      value: {
        localStorage: {
          getItem: (k: string) => store.get(k) ?? null,
          setItem: (k: string, v: string) => store.set(k, v),
        },
      },
      configurable: true,
    });
  });

  it('tăng bộ đếm nến và lưu bền vững vào localStorage', async () => {
    const repo = new LocalTributeAdapter();
    const initial = await repo.getCandleCount();
    const next = await repo.incrementCandle();
    expect(next).toBe(initial + 1);
    expect(await repo.getCandleCount()).toBe(initial + 1);
  });

  it('lưu lưu bút hợp lệ và chặn spam trong vòng 30 giây', async () => {
    const repo = new LocalTributeAdapter();
    const first = await repo.submitTribute({
      authorName: 'Trần Minh',
      unitOrLocality: 'Khóa D50 - T07',
      message: 'Thế hệ trẻ luôn khắc ghi công ơn các anh hùng liệt sĩ.',
    });
    expect(first.ok).toBe(true);

    const list = await repo.listTributes();
    expect(list.some((item) => item.authorName === 'Trần Minh')).toBe(true);

    const secondImmediate = await repo.submitTribute({
      authorName: 'Trần Minh',
      unitOrLocality: 'Khóa D50 - T07',
      message: 'Gửi thêm một lời tri ân nữa ngay lập tức.',
    });
    expect(secondImmediate.ok).toBe(false);
  });
});
