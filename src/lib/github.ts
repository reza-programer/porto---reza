import snapshot from '@/data/github.json';

export type Calendar = typeof snapshot;

// GitHub renders seven weekday rows, with the counts in separate tooltips.
export function parseCalendar(html: string): Calendar {
  const totals = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)) {
    totals.set(id, count.toLowerCase() === 'no' ? 0 : Number(count.replaceAll(',', '')));
  }
  const days = Array.from(html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d\d-\d\d)"[^>]*>/g), ([tag, date]) => {
    const count = totals.get(tag.match(/\bid="([^"]+)"/)?.[1] ?? '');
    const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
    if (count === undefined || !Number.isFinite(count) || !level) throw new Error('Missing contribution data');
    return { date, count, level };
  }).sort((a, b) => a.date.localeCompare(b.date));

  const start = days[0]?.date;
  if (days.length < 365 || days.length > 371 || days.some((day, i) =>
    Date.parse(day.date) !== Date.parse(start) + i * 86400000
  )) throw new Error('Incomplete GitHub calendar');

  return { start, counts: days.map(d => d.count), levels: days.map(d => d.level).join('') };
}

// Share a request between visitors, retaining the last complete calendar on errors.
let latest: Calendar = snapshot;
let refreshAfter = 0;
let pending: Promise<Calendar> | undefined;

async function refresh() {
  try {
    const response = await fetch('https://github.com/users/reza-programer/contributions', {
      headers: { 'Accept-Language': 'en' },
      signal: AbortSignal.timeout(3500),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('GitHub unavailable');
    latest = parseCalendar(await response.text());
    refreshAfter = Date.now() + 3600000;
  } catch {
    refreshAfter = Date.now() + 300000;
  }
  return latest;
}

export function getCalendar() {
  if (Date.now() < refreshAfter) return latest;
  pending ??= refresh().finally(() => { pending = undefined; });
  return pending;
}
