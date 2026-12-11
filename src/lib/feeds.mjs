// Linux news sources shown on /news/. Headlines and links only: readers go to the original site.
export const FEEDS = [
  { name: 'LWN.net', site: 'https://lwn.net', url: 'https://lwn.net/headlines/rss', about: 'In-depth Linux and open source news.' },
  { name: 'Linux kernel releases', site: 'https://www.kernel.org', url: 'https://www.kernel.org/feeds/kdist.xml', about: 'New mainline, stable and long-term kernels.' },
  { name: 'Red Hat Blog', site: 'https://www.redhat.com/en/blog', url: 'https://www.redhat.com/en/rss/blog', about: 'RHEL, OpenShift and Ansible news.' },
  { name: 'Fedora Magazine', site: 'https://fedoramagazine.org', url: 'https://fedoramagazine.org/feed/', about: 'Fedora releases and how-tos.' },
  { name: 'Ubuntu Blog', site: 'https://ubuntu.com/blog', url: 'https://ubuntu.com/blog/feed', about: 'Ubuntu and Canonical news.' },
  { name: 'Phoronix', site: 'https://www.phoronix.com', url: 'https://www.phoronix.com/rss.php', about: 'Kernel, hardware and performance news.' },
];

function decode(s = '') {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, '') // strip HTML tags after decoding
    .replace(/\s+/g, ' ')
    .trim();
}

function pick(block, re) {
  const m = block.match(re);
  return m ? m[m.length - 1] : '';
}

// Parses RSS 2.0, RSS 1.0 (RDF) and Atom.
export function parseFeed(xml) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/g) || [];
  return blocks.map((b) => {
    const title = decode(pick(b, /<title[^>]*>([\s\S]*?)<\/title>/));
    let link = decode(pick(b, /<link>([\s\S]*?)<\/link>/));
    if (!link) link = pick(b, /<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || pick(b, /<link[^>]*href="([^"]+)"/);
    if (!link) link = decode(pick(b, /<guid[^>]*>([\s\S]*?)<\/guid>/));
    link = link.replace(/&amp;/g, '&').trim();
    const rawDate = decode(pick(b, /<(pubDate|dc:date|published|updated)>([\s\S]*?)<\/\1>/));
    const d = rawDate ? new Date(rawDate) : null;
    const date = d && !isNaN(d) ? d.toISOString().slice(0, 10) : '';
    return { title, link, date };
  }).filter((i) => i.title && /^https?:\/\//.test(i.link)); // only safe, absolute web links
}

export async function fetchFeed(feed, limit = 5) {
  try {
    const res = await fetch(feed.url, {
      headers: { 'User-Agent': 'AfroKernel-News/1.0 (+https://afrokernel.com/news/)' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = parseFeed(await res.text()).slice(0, limit);
    if (!items.length) throw new Error('no items found');
    return { ...feed, items, error: '' };
  } catch (e) {
    console.warn(`[news] ${feed.name}: ${e.message}`); // never fail the build because a feed is down
    return { ...feed, items: [], error: e.message };
  }
}
