export function formatIntegerVi(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value);
}

export function formatIsoDateVi(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date);
  } catch {
    return iso;
  }
}
