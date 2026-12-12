export function toBanglaNumber(value: number | string): string {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
}

export function formatBDTPlain(amount: number): string {
  const formatted = amount.toLocaleString('en-IN');
  return `${toBanglaNumber(formatted)}/-`;
}
