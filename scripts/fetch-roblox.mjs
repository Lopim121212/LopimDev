/**
 * Pobiera prawdziwe dane z publicznych API Roblox i zapisuje je do
 * `.cache/roblox.json` + sciaga miniatury do `public/media/`.
 *
 *   node scripts/fetch-roblox.mjs
 *
 * Odpal ponownie, gdy chcesz odswiezyc liczbe odwiedzin albo dodac nowy item
 * UGC. Zadne z tych API nie wymaga klucza ani logowania.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const GROUP_ID = 667436398;

/** placeId -> slug uzywany w sciezkach mediow */
const GAMES = [
  { placeId: 78300346546581, slug: 'tap-breakers' },
  { placeId: 96252844893484, slug: 'penguin-chaos' },
  { placeId: 103650144079057, slug: 'would-you-rather' },
  { placeId: 76394629357174, slug: 'defend-a-baby-penguin' },
  { placeId: 123886295162700, slug: 'merge-ur-nuke' },
];

/** AssetTypeId -> czytelna nazwa kategorii (tylko te, ktore realnie wystepuja) */
const ASSET_TYPES = {
  8: 'Hat',
  11: 'Shirt',
  12: 'Pants',
  41: 'Hair',
  42: 'Face',
  43: 'Neck',
  44: 'Shoulder',
  45: 'Front',
  46: 'Back',
  47: 'Waist',
  61: 'Animation',
  62: 'Jacket',
  64: 'Pants',
  65: 'Shirt',
  66: 'Sweater',
  67: 'Shorts',
  68: 'Shoes',
  69: 'Shoes',
  72: 'Dress',
};

const json = async (url, init) => {
  const r = await fetch(url, init);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(url, path) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, Buffer.from(await r.arrayBuffer()));
}

/** "[ 🚀 SPACE] Tap Breakers " -> "Tap Breakers" */
function cleanTitle(name) {
  return name
    .replace(/\[[^\]]*\]/g, '') // prefiksy w nawiasach kwadratowych
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '') // emoji
    .replace(/\s+/g, ' ')
    .trim();
}

/** 169376 -> "169K", 1240000 -> "1.2M" */
function shortNumber(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

/* ------------------------------------------------------------------ GRY -- */

for (const g of GAMES) {
  const u = await json(`https://apis.roblox.com/universes/v1/places/${g.placeId}/universe`);
  g.universeId = u.universeId;
}

const details = await json(
  `https://games.roblox.com/v1/games?universeIds=${GAMES.map((g) => g.universeId).join(',')}`,
);

const thumbs = await json(
  `https://thumbnails.roblox.com/v1/games/multiget/thumbnails?${GAMES.map(
    (g) => `universeIds=${g.universeId}`,
  ).join('&')}&size=768x432&format=Jpeg&countPerUniverse=10&isCircular=false`,
);
// Jpeg zamiast Png: te miniatury to renderowane sceny, w PNG waza ~6x wiecej,
// a Lighthouse od razu placze o transfer. UGC zostaje w PNG - ma przezroczystosc.

const games = [];
for (const g of GAMES) {
  const d = details.data.find((x) => x.id === g.universeId);
  const t = thumbs.data.find((x) => x.universeId === g.universeId);
  const urls = (t?.thumbnails ?? [])
    .filter((x) => x.state === 'Completed')
    .map((x) => x.imageUrl)
    .slice(0, 5);

  await download(urls[0], `public/media/games/${g.slug}/cover.jpg`);
  const gallery = [];
  for (let i = 0; i < urls.length; i++) {
    const p = `public/media/games/${g.slug}/gallery/${i + 1}.jpg`;
    await download(urls[i], p);
    gallery.push(`/${p.replace('public/', '')}`);
  }

  games.push({
    slug: g.slug,
    title: cleanTitle(d.name),
    rawTitle: d.name,
    studio: d.creator.name,
    visits: d.visits,
    visitsShort: shortNumber(d.visits),
    favorites: d.favoritedCount,
    link: `https://www.roblox.com/games/${g.placeId}`,
    cover: `/media/games/${g.slug}/cover.jpg`,
    gallery,
  });
  console.log(`gra: ${cleanTitle(d.name)} - ${shortNumber(d.visits)} visits, ${urls.length} obrazkow`);
}

/* ------------------------------------------------------------------ UGC -- */

const list = await json(
  `https://catalog.roblox.com/v1/search/items?category=All&creatorTargetId=${GROUP_ID}&creatorType=Group&limit=30&sortType=3`,
);
const ids = list.data.map((x) => x.id);

const assets = [];
for (const id of ids) {
  const a = await json(`https://economy.roblox.com/v2/assets/${id}/details`);
  assets.push(a);
  await sleep(250); // grzecznie wzgledem API
}

const assetThumbs = await json(
  `https://thumbnails.roblox.com/v1/assets?assetIds=${ids.join(',')}&size=420x420&format=Png&isCircular=false`,
);

const ugc = [];
for (const a of assets) {
  const title = cleanTitle(a.Name);
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const url = assetThumbs.data.find((t) => t.targetId === a.AssetId)?.imageUrl;
  if (!url) {
    console.log(`brak miniatury: ${a.Name}`);
    continue;
  }
  await download(url, `public/media/ugc/${slug}/cover.png`);
  ugc.push({
    slug,
    title,
    rawTitle: a.Name,
    type: ASSET_TYPES[a.AssetTypeId] ?? 'Accessory',
    assetTypeId: a.AssetTypeId,
    price: a.PriceInRobux,
    link: `https://www.roblox.com/catalog/${a.AssetId}`,
    cover: `/media/ugc/${slug}/cover.png`,
  });
}
console.log(`UGC: ${ugc.length} itemow`);

/* --------------------------------------------------------------- PODSUMY -- */

const group = await json(`https://groups.roblox.com/v1/groups/${GROUP_ID}`);
const totalVisits = games.reduce((s, g) => s + g.visits, 0);

const out = {
  fetchedAt: new Date().toISOString(),
  group: {
    id: group.id,
    name: group.name,
    members: group.memberCount,
    owner: group.owner,
    link: `https://www.roblox.com/communities/${group.id}/${group.name.replace(/\s+/g, '-')}#!/store`,
  },
  totals: { visits: totalVisits, visitsShort: shortNumber(totalVisits), games: games.length, ugc: ugc.length },
  games,
  ugc,
};

mkdirSync('.cache', { recursive: true });
writeFileSync('.cache/roblox.json', JSON.stringify(out, null, 2));

console.log(`\nlacznie odwiedzin: ${totalVisits} (${shortNumber(totalVisits)})`);
console.log(`czlonkow grupy: ${group.memberCount}`);
console.log('zapisano .cache/roblox.json');
