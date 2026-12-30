/**
 * Bộ lọc từ ngữ phản cảm, chuẩn hóa tiếng Việt & chống spam cho form Lưu bút tri ân.
 */

const BLOCKED_TERMS = [
  'dm',
  'dmm',
  'dcm',
  'vl',
  'vcl',
  'suc vat',
  'phan dong',
  'xuyen tac',
  'khung bo',
  'ban nuoc',
  'lua dao',
  'quang cao',
  'ca do',
  'danh bac',
  'http://',
  'https://',
];

const EXACT_DIACRITIC_BLOCKED = ['cặc', 'lồn', 'địt', 'buồi', 'đm', 'đcm'];

const CHAR_MAP: Record<string, string> = {
  à: 'a', á: 'a', ả: 'a', ã: 'a', ạ: 'a',
  ă: 'a', ằ: 'a', ắ: 'a', ẳ: 'a', ẵ: 'a', ặ: 'a',
  â: 'a', ầ: 'a', ấ: 'a', ẩ: 'a', ẫ: 'a', ậ: 'a',
  đ: 'd',
  è: 'e', é: 'e', ẻ: 'e', ẽ: 'e', ẹ: 'e',
  ê: 'e', ề: 'e', ế: 'e', ể: 'e', ễ: 'e', ệ: 'e',
  ì: 'i', í: 'i', ỉ: 'i', ĩ: 'i', ị: 'i',
  ò: 'o', ó: 'o', ỏ: 'o', õ: 'o', ọ: 'o',
  ô: 'o', ồ: 'o', ố: 'o', ổ: 'o', ỗ: 'o', ộ: 'o',
  ơ: 'o', ờ: 'o', ớ: 'o', ở: 'o', ỡ: 'o', ợ: 'o',
  ù: 'u', ú: 'u', ủ: 'u', ũ: 'u', ụ: 'u',
  ư: 'u', ừ: 'u', ứ: 'u', ử: 'u', ữ: 'u', ự: 'u',
  ỳ: 'y', ý: 'y', ỷ: 'y', ỹ: 'y', ỵ: 'y',
};

export function normalizeVietnameseForFilter(input: string): string {
  const lower = input.toLowerCase();
  let ascii = '';
  for (const ch of lower) {
    ascii += CHAR_MAP[ch] ?? ch;
  }
  // Rút gọn ký tự lặp liên tiếp (VD: "ngu u u" -> "ngu") và bỏ ký tự đặc biệt chèn giữa chữ
  const collapsedRepeats = ascii.replace(/(.)\1{2,}/g, '$1');
  return collapsedRepeats;
}

export function containsBlockedContent(input: string): boolean {
  const lowerCompact = input.toLowerCase().replace(/\s+/g, '');
  for (const exact of EXACT_DIACRITIC_BLOCKED) {
    if (lowerCompact.includes(exact)) return true;
  }

  const normalized = normalizeVietnameseForFilter(input);
  // Kiểm tra dạng tách từ chuẩn
  const wordTokens = normalized
    .replace(/[^a-z0-9\s:/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Kiểm tra dạng gộp bỏ khoảng trắng để bắt lách luật kiểu "d m", "p h a n d o n g"
  const compactNoSpaces = normalized.replace(/[^a-z0-9]/g, '');

  for (const term of BLOCKED_TERMS) {
    if (term.includes('://')) {
      if (normalized.includes(term)) return true;
      continue;
    }

    const escaped = term.replace(/\s+/g, '\\s+');
    const wordRegex = new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i');
    if (wordRegex.test(wordTokens)) {
      return true;
    }

    const compactTerm = term.replace(/\s+/g, '');
    if (compactTerm.length >= 4 && compactNoSpaces.includes(compactTerm)) {
      return true;
    }
  }

  return false;
}

export interface TributeValidationResult {
  valid: boolean;
  reason?: string;
  sanitizedAuthor: string;
  sanitizedUnit: string;
  sanitizedMessage: string;
}

export function validateTributeInput(params: {
  authorName: string;
  unitOrLocality: string;
  message: string;
}): TributeValidationResult {
  const sanitizedAuthor = params.authorName.trim().replace(/\s+/g, ' ');
  const sanitizedUnit = params.unitOrLocality.trim().replace(/\s+/g, ' ');
  const sanitizedMessage = params.message.trim().replace(/\s+/g, ' ');

  if (sanitizedAuthor.length < 2 || sanitizedAuthor.length > 60) {
    return {
      valid: false,
      reason: 'Vui lòng nhập họ và tên từ 2 đến 60 ký tự.',
      sanitizedAuthor,
      sanitizedUnit,
      sanitizedMessage,
    };
  }

  if (sanitizedUnit.length > 80) {
    return {
      valid: false,
      reason: 'Tên đơn vị hoặc địa phương tối đa 80 ký tự.',
      sanitizedAuthor,
      sanitizedUnit,
      sanitizedMessage,
    };
  }

  if (sanitizedMessage.length < 10 || sanitizedMessage.length > 280) {
    return {
      valid: false,
      reason: 'Lời tri ân cần từ 10 đến 280 ký tự.',
      sanitizedAuthor,
      sanitizedUnit,
      sanitizedMessage,
    };
  }

  if (
    containsBlockedContent(sanitizedAuthor) ||
    containsBlockedContent(sanitizedUnit) ||
    containsBlockedContent(sanitizedMessage)
  ) {
    return {
      valid: false,
      reason:
        'Nội dung chứa từ ngữ hoặc liên kết chưa phù hợp với không gian tưởng niệm. Xin vui lòng điều chỉnh lại.',
      sanitizedAuthor,
      sanitizedUnit,
      sanitizedMessage,
    };
  }

  return {
    valid: true,
    sanitizedAuthor,
    sanitizedUnit,
    sanitizedMessage,
  };
}
