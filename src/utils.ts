export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Formats an ISO date string (YYYY-MM-DD) as "December 18, 2026" without
 * local-timezone off-by-one shifts.
 */
export function formatDate(isoDate: string): string {
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return isoDate;
  }
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = MONTHS[monthIndex];
  if (!monthName || day < 1 || day > 31) {
    return isoDate;
  }
  return `${monthName} ${day}, ${year}`;
}

/** Render a song's credits as `<span>` parts, e.g. "Lyrics: Banjo Paterson". */
export function creditSpans(credits: { label: string; value: string }[]): string[] {
  return credits.map(({ label, value }) =>
    `<span class="credit">${label ? `<span class="credit-label">${escapeHtml(label)}${label === '©' || / by$/.test(label) ? '' : ':'}</span> ` : ''}${escapeHtml(value)}</span>`,
  );
}

/** Instrument -> player, e.g. `{ "guitar": "Quinn" }`. An empty name drops that instrument. */
export type Band = Record<string, string>;

/** The song's band: program defaults first, then the song's own players (which win per instrument). */
export function songBand(defaults: Band | undefined, own: Band | undefined): [string, string][] {
  const merged: Band = { ...defaults, ...own };
  return Object.entries(merged).filter(([, name]) => name.trim() !== '');
}

/** "Quinn (guitar), Mauricio (piano)" */
export function formatBand(band: [string, string][]): string {
  return band.map(([instrument, name]) => `${name} (${instrument})`).join(', ');
}
