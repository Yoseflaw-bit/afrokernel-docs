// Cron expression engine (Vixie/cronie semantics). Plain JS so it runs in the browser and in tests.
export const FIELDS = [
  { key: 'minute', min: 0, max: 59, unit: 'minutes' },
  { key: 'hour', min: 0, max: 23, unit: 'hours' },
  { key: 'dom', min: 1, max: 31, unit: 'days' },
  { key: 'month', min: 1, max: 12, unit: 'months', names: ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'], offset: 1 },
  { key: 'dow', min: 0, max: 7, unit: 'days', names: ['SUN','MON','TUE','WED','THU','FRI','SAT'], offset: 0 },
];
export const MACROS = {
  '@yearly': '0 0 1 1 *', '@annually': '0 0 1 1 *', '@monthly': '0 0 1 * *',
  '@weekly': '0 0 * * 0', '@daily': '0 0 * * *', '@midnight': '0 0 * * *', '@hourly': '0 * * * *',
};
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const SD_DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

function toNum(tok, f) {
  const up = tok.toUpperCase();
  if (f.names && f.names.includes(up)) return f.names.indexOf(up) + f.offset;
  if (!/^\d+$/.test(tok)) throw new Error(`"${tok}" is not valid in the ${f.key} field`);
  const n = Number(tok);
  if (n < f.min || n > f.max) throw new Error(`${n} is out of range for ${f.key} (${f.min}-${f.max})`);
  return n;
}

export function parseField(raw, f) {
  const set = new Set();
  for (const part of raw.split(',')) {
    if (!part) throw new Error(`Empty item in the ${f.key} field`);
    let [range, stepStr] = part.split('/');
    let step = 1;
    if (stepStr !== undefined) {
      if (!/^\d+$/.test(stepStr) || Number(stepStr) < 1) throw new Error(`Bad step "/${stepStr}" in ${f.key}`);
      step = Number(stepStr);
    }
    let lo, hi;
    if (range === '*') { lo = f.min; hi = f.max; }
    else if (range.includes('-')) {
      const [a, b] = range.split('-');
      lo = toNum(a, f); hi = toNum(b, f);
      if (lo > hi) throw new Error(`Range ${range} in ${f.key} goes backwards`);
    } else {
      lo = toNum(range, f);
      hi = stepStr !== undefined ? f.max : lo; // "5/10" means 5-max/10
    }
    for (let v = lo; v <= hi; v += step) set.add(f.key === 'dow' && v === 7 ? 0 : v);
  }
  return set;
}

export function parse(expr) {
  let e = expr.trim().replace(/\s+/g, ' ');
  if (e.toLowerCase() === '@reboot') return { reboot: true, raw: ['@reboot'] };
  if (MACROS[e.toLowerCase()]) e = MACROS[e.toLowerCase()];
  const raw = e.split(' ');
  if (raw.length === 6) throw new Error('Linux cron uses 5 fields (no seconds field). Remove the first or last field.');
  if (raw.length !== 5) throw new Error(`Expected 5 fields (minute hour day-of-month month day-of-week), got ${raw.length}`);
  const sets = raw.map((r, i) => parseField(r, FIELDS[i]));
  return { raw, sets, domStar: raw[2].startsWith('*'), dowStar: raw[4].startsWith('*') };
}

function dayMatches(p, d) {
  const domOk = p.sets[2].has(d.getDate()), dowOk = p.sets[4].has(d.getDay());
  if (p.domStar && p.dowStar) return domOk && dowOk;
  if (p.domStar) return dowOk;
  if (p.dowStar) return domOk;
  return domOk || dowOk; // cron rule: if BOTH day fields are restricted, either may match
}

export function matches(p, d) {
  return p.sets[0].has(d.getMinutes()) && p.sets[1].has(d.getHours()) && p.sets[3].has(d.getMonth() + 1) && dayMatches(p, d);
}

export function nextRuns(p, count = 5, from = new Date()) {
  if (p.reboot) return [];
  const out = [];
  const d = new Date(from.getTime());
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);
  const limit = from.getTime() + 28 * 366 * 24 * 3600 * 1000; // long enough for Feb 29 on a given weekday
  while (out.length < count && d.getTime() < limit) {
    if (!p.sets[3].has(d.getMonth() + 1)) { d.setMonth(d.getMonth() + 1, 1); d.setHours(0, 0, 0, 0); continue; }
    if (!dayMatches(p, d)) { d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); continue; }
    if (!p.sets[1].has(d.getHours())) { d.setHours(d.getHours() + 1, 0, 0, 0); continue; }
    if (!p.sets[0].has(d.getMinutes())) { d.setMinutes(d.getMinutes() + 1, 0, 0); continue; }
    out.push(new Date(d));
    d.setMinutes(d.getMinutes() + 1, 0, 0);
  }
  return out;
}

function name(f, v) {
  if (f.key === 'month') return MONTHS[v - 1];
  if (f.key === 'dow') return DAYS[v];
  return String(v);
}
function tokenText(tok, f) {
  const [range, step] = tok.split('/');
  const val = (t) => name(f, toNum(t, f));
  if (step) {
    if (range === '*') return `every ${step} ${f.unit}`;
    if (range.includes('-')) { const [a, b] = range.split('-'); return `every ${step} ${f.unit} from ${val(a)} through ${val(b)}`; }
    return `every ${step} ${f.unit} starting at ${val(range)}`;
  }
  if (range === '*') return 'every';
  if (range.includes('-')) { const [a, b] = range.split('-'); return `${val(a)} through ${val(b)}`; }
  return val(range);
}
function listText(raw, f) {
  const parts = raw.split(',').map((t) => tokenText(t, f));
  return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
}
const pad = (n) => String(n).padStart(2, '0');
const isNum = (s) => /^\d+$/.test(s);

export function describe(p) {
  if (p.reboot) return 'Once, every time the system boots.';
  const [mi, h, dom, mo, dow] = p.raw;
  let time;
  if (mi === '*' && h === '*') time = 'Every minute';
  else if (/^\*\/\d+$/.test(mi) && h === '*') time = `Every ${mi.split('/')[1]} minutes`;
  else if (isNum(mi) && h === '*') time = `At minute ${mi} of every hour`;
  else if (isNum(mi) && /^\*\/\d+$/.test(h)) time = `At minute ${mi} of every ${h.split('/')[1]} hours`;
  else if (isNum(mi) && h.split(',').every(isNum)) time = 'At ' + h.split(',').map((x) => `${pad(x)}:${pad(mi)}`).join(', ');
  else time = `Minute: ${listText(mi, FIELDS[0])}; hour: ${listText(h, FIELDS[1])}`;

  let day;
  if (p.domStar && p.dowStar) day = dom === '*' && dow === '*' ? 'every day' : `${dom !== '*' ? listText(dom, FIELDS[2]) + ' (day of month)' : ''}${dow !== '*' ? ' ' + listText(dow, FIELDS[4]) + ' (day of week)' : ''}`.trim();
  else if (p.domStar) day = `on ${listText(dow, FIELDS[4])}`;
  else if (p.dowStar) day = `on day ${listText(dom, FIELDS[2])} of the month`;
  else day = `on day ${listText(dom, FIELDS[2])} of the month OR on ${listText(dow, FIELDS[4])}`;
  const month = mo === '*' ? '' : `, in ${listText(mo, FIELDS[3])}`;
  return `${time}, ${day}${month}.`;
}

// Best-effort conversion to a systemd timer OnCalendar= value.
export function toOnCalendar(p) {
  if (p.reboot) return { value: null, note: 'Use OnBootSec= in a timer instead of OnCalendar= for "at boot" jobs.' };
  const [mi, h, dom, mo, dow] = p.raw;
  if (!p.domStar && !p.dowStar) return { value: null, note: 'cron treats day-of-month and day-of-week as OR; systemd treats them as AND, so this one cannot be converted directly.' };
  const conv = (raw, f) => raw.split(',').map((tok) => {
    const [range, step] = tok.split('/');
    if (step && range.includes('-')) throw new Error('range-with-step');
    const n = (t) => pad(toNum(t, f));
    if (step) return `${range === '*' ? pad(f.min) : n(range)}/${step}`;
    if (range === '*') return '*';
    if (range.includes('-')) { const [a, b] = range.split('-'); return `${n(a)}..${n(b)}`; }
    return n(range);
  }).join(',');
  try {
    let dowPart = '';
    if (!p.dowStar) {
      dowPart = dow.split(',').map((tok) => {
        if (tok.includes('/')) throw new Error('dow-step');
        if (tok.includes('-')) { const [a, b] = tok.split('-'); return `${SD_DAYS[toNum(a, FIELDS[4])]}..${SD_DAYS[toNum(b, FIELDS[4])]}`; }
        return SD_DAYS[toNum(tok, FIELDS[4])];
      }).join(',') + ' ';
    }
    const date = `*-${conv(mo, FIELDS[3])}-${p.domStar && dom === '*' ? '*' : conv(dom, FIELDS[2])}`;
    return { value: `${dowPart}${date} ${conv(h, FIELDS[1])}:${conv(mi, FIELDS[0])}:00`, note: '' };
  } catch {
    return { value: null, note: 'This schedule uses a step inside a range or on weekdays, which has no direct OnCalendar equivalent.' };
  }
}
