export function formatSize(bytes: number, locale: string) {
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'];
  const index = bytes === 0 ? 0 : Math.min(units.length - 1, Math.max(0, Math.floor(Math.log(Math.abs(bytes)) / Math.log(1024))));
  const amount = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(bytes / 1024 ** index);
  return `${amount} ${units[index]}`;
}

export function formatPercent(value: number, locale: string, signed = false) {
  return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1,
    signDisplay: signed ? 'exceptZero' : 'auto' }).format(value / 100);
}
