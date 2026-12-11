// Usage: node scripts/check-feeds.mjs   -- tests every news feed and prints the first headline.
import { FEEDS, fetchFeed } from '../src/lib/feeds.mjs';
let ok = 0;
for (const f of FEEDS) {
  const r = await fetchFeed(f, 1);
  if (r.items.length) { ok++; console.log(`OK    ${f.name}: ${r.items[0].title} (${r.items[0].date || 'no date'})`); }
  else console.log(`FAIL  ${f.name}: ${r.error}  <- ${f.url}`);
}
console.log(`\n${ok}/${FEEDS.length} feeds working`);
