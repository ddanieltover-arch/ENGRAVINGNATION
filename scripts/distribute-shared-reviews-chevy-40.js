/**
 * Distribute 40 shared Chevy-themed reviews evenly across all 30 products.
 * Each review used once: 10 products get 2, 20 products get 1.
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const now = new Date('2026-07-29T12:00:00');

const sharedReviews = [
  {
    id: 'rev_chevy_pool_01',
    author: 'Mason "Duramax" K. (Verified Buyer)',
    rating: 5,
    title: 'Best custom chevy emblem on the market',
    text: 'Ordered a custom chevy emblem set for my 2500HD. The 3D carved depth inside the bowtie is incredible. Way better quality than painted plastic stock emblems.',
    verified: true,
  },
  {
    id: 'rev_chevy_pool_02',
    author: 'Colton "HighCountry" R.',
    rating: 5,
    title: 'Replaced factory High Country badges with real billet',
    text: "Upgraded my truck's stock high country badges to these engraved aluminum replacements. The crisp machine cuts make the side profile look like a custom show build.",
  },
  {
    id: 'rev_chevy_pool_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Exact chevy bowtie measurements and flawless fit',
    text: 'Was worried about sizing, but the chevy bowtie measurements matched my front grille cutout perfectly down to the millimeter. Sits 100% flush.',
  },
  {
    id: 'rev_chevy_pool_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Top-tier engraved chevy bowtie artwork',
    text: "Installed an engraved chevy bowtie on a client's Silverado build. Zero tool marks or burrs inside the filigree cuts. Pure CNC precision.",
  },
  {
    id: 'rev_chevy_pool_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Silverado badges that hold up to road salt and winter',
    text: "Put these silverado badges on my daily driver last autumn. After a full northern winter with road salt and slush, the protective clear coat hasn't pitted at all.",
  },
  {
    id: 'rev_chevy_pool_06',
    author: 'Logan "SS" M.',
    rating: 5,
    title: 'Killer Chevy SS with Holden badges look',
    text: "Built out my Chevy SS with Holden badges combined with Engraving Nation's custom metalwork. Hands down the cleanest setup at local track days.",
  },
  {
    id: 'rev_chevy_pool_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Pre-applied 3M tape holds tight on my Chevy truck emblems',
    text: 'Mounted these chevy truck emblems in 15 minutes. The pre-applied 3M VHB backing locked onto the tailgate paint instantly with zero flex.',
  },
  {
    id: 'rev_chevy_pool_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Custom chevy symbol catches light everywhere',
    text: 'Replacing the gold plastic factory piece with this custom chevy symbol transformed the front end. The carved aluminum facets catch daylight from every angle.',
  },
  {
    id: 'rev_chevy_pool_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Classic chevy emblems with modern billet craftsmanship',
    text: 'Gives that classic chevy emblems feel but executed with heavy billet aluminum precision. Perfect contrast on a clean truck build.',
  },
  {
    id: 'rev_chevy_pool_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Huge upgrade over cheap chevy decal emblems',
    text: "Don't waste money on vinyl chevy decal emblems that peel off after two car washes. These solid engraved aluminum badges are built to last forever.",
  },
  {
    id: 'rev_chevy_pool_11',
    author: 'Erick T.',
    rating: 5,
    title: '2500HD badges built heavy and tough',
    text: 'Solid, heavy billet weight in hand. Mounted these 2500hd badges on my door panels and they make the truck look twice as aggressive.',
  },
  {
    id: 'rev_chevy_pool_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Crisp detail on custom chevrolet bowtie emblem',
    text: 'The relief depth on this custom chevrolet bowtie emblem is unreal. You can feel the quality the second you unbox it. Worth every penny.',
  },
  {
    id: 'rev_chevy_pool_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect fit for Chevy Silverado emblems',
    text: 'Swapped out my worn factory badges for these chevy silverado emblems. Alignment studs aligned directly into OEM panel slots.',
  },
  {
    id: 'rev_chevy_pool_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Vortec Max badge looks factory custom',
    text: 'Hard to find high-end vortec max badge options, but Engraving Nation nailed this design. Sleek, sharp, and rock-solid mounting.',
  },
  {
    id: 'rev_chevy_pool_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Custom chevy logos that turn heads',
    text: 'Every time I park at truck meets, people walk up to check out these custom chevy logos. The 3D carved texture really sets it apart.',
  },
  {
    id: 'rev_chevy_pool_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Pressure-wash proof chevy badge replacement',
    text: 'Upgraded my front grille with this chevy badge replacement. Has gone through high-pressure touchless washes repeatedly with zero edge lifting.',
  },
  {
    id: 'rev_chevy_pool_17',
    author: 'Derek W.',
    rating: 5,
    title: 'Authentic Cheyenne emblem aesthetic',
    text: 'Added this custom cheyenne emblem to my tailgate setup. Captures that retro truck vibe with modern CNC carved perfection.',
  },
  {
    id: 'rev_chevy_pool_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No corrosion or tarnishing on custom chevy symbol',
    text: '6061 billet aluminum construction sealed under a tough UV coat means zero rust or tarnish on your paintwork down the road.',
  },
  {
    id: 'rev_chevy_pool_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'V8 emblem chevy detail is razor sharp',
    text: 'Mounted this v8 emblem chevy accent badge on the fender. Clean chamfered edges and beautiful mirror-like clear coat finish.',
  },
  {
    id: 'rev_chevy_pool_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Vintage chevrolet emblems done right',
    text: 'If you want vintage chevrolet emblems with modern durability, this is it. Shipping was fast and packaging kept the metal flawless.',
  },
  {
    id: 'rev_chevy_pool_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth edges make washing around silverado emblems easy',
    text: "Perimeter cuts on these silverado emblems are chamfered smooth, so microfiber wash mitts don't catch on corners when detailing.",
  },
  {
    id: 'rev_chevy_pool_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Standout black white ford emblem contrast',
    text: 'Also picked up a black white ford emblem set for my shop truck. Clean dual-tone engraving that pops off dark paint finishes.',
  },
  {
    id: 'rev_chevy_pool_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Show-car finish for chevy silverado badges',
    text: 'Car show judges immediately pointed out the custom chevy silverado badges on my build. The machining quality easily scores top marks.',
  },
  {
    id: 'rev_chevy_pool_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Gives new life to old chevy truck emblems',
    text: 'Replaced pitted old chevy truck emblems with these fresh billet pieces. The transformation on the front grille is night and day.',
  },
  {
    id: 'rev_chevy_pool_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Flawless engraved chevy logo',
    text: 'The crystal-clear protective seal protects every fine line of the engraved chevy logo artwork underneath. Extremely happy with this shop!',
  },
  {
    id: 'rev_chevy_pool_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Awesome custom chevy emblem, prep your paint well',
    text: 'Quality on this custom chevy emblem is 5 stars all day. Just ensure you strip off all old wax with alcohol so the adhesive locks down tight.',
  },
  {
    id: 'rev_chevy_pool_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great finish on silverado badges, wipe off thumbprints',
    text: 'The polished surface on these silverado badges looks awesome! Keep a microfiber towel nearby during install to wipe away oil prints from pressing them on.',
  },
  {
    id: 'rev_chevy_pool_28',
    author: 'Corey M.',
    rating: 4,
    title: 'Solid engraved chevy bowtie, wish positioning template was included',
    text: 'Excellent metalwork on the engraved chevy bowtie. A simple paper template in the box for alignment would make installation even easier.',
  },
  {
    id: 'rev_chevy_pool_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end price for custom chevy badges, but worth it',
    text: 'Real carved aluminum custom chevy badges are an investment, but given the heavy material and detailed machining, the cost matches the quality.',
  },
  {
    id: 'rev_chevy_pool_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Quick install for chevy truck emblem replacement',
    text: 'Carrier had a minor 1-day delivery delay, but the chevy truck emblem arrived safely packed in custom foam and installed in under 15 minutes.',
  },
  {
    id: 'rev_chevy_pool_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Heavy billet weight on silverado ss badges',
    text: 'Engraving lines on these silverado ss badges are cut clean with zero burrs. Fits flush along tailgate panels.',
  },
  {
    id: 'rev_chevy_pool_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Firm pressure needed during chevy logo replacement',
    text: 'During my chevy logo replacement, I held firm thumb pressure along the edges for 60 seconds to ensure full tape adhesion. Rock solid now.',
  },
  {
    id: 'rev_chevy_pool_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'Sharp aesthetic for custom chevrolet emblems',
    text: 'Elevates the whole front profile. The engraved metallic texture on these custom chevrolet emblems reflects daylight really well.',
  },
  {
    id: 'rev_chevy_pool_34',
    author: 'Brett L.',
    rating: 4,
    title: 'Rugged look for 2500hd badges',
    text: 'Gives my heavy-duty truck great character. The metalwork on these 2500hd badges feels solid and built to handle weather exposure.',
  },
  {
    id: 'rev_chevy_pool_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean chamfers across chevy custom bowtie',
    text: 'Premium materials and smooth edge finishing throughout my chevy custom bowtie order. Very pleased with the outcome.',
  },
  {
    id: 'rev_chevy_pool_36',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Detail on custom chevy symbol is subtle in deep shade',
    text: 'Workmanship on the custom chevy symbol is top-notch up close. Just note that under heavy shadow or dark overcast, fine cuts can blend together from a distance.',
  },
  {
    id: 'rev_chevy_pool_37',
    author: 'Tyler G.',
    rating: 3,
    title: 'Removing OEM glue before installing chevy silverado emblems takes time',
    text: 'Mounting the new chevy silverado emblems is fast, but removing stubborn factory adhesive from the paint took 20 minutes with an eraser wheel.',
  },
  {
    id: 'rev_chevy_pool_38',
    author: 'D. Miller',
    rating: 3,
    title: 'Beautiful high country badges, luxury price tag',
    text: 'Exceptionally carved high country badges without question, but sit at a luxury price point. Great choice if you want custom show details.',
  },
  {
    id: 'rev_chevy_pool_39',
    author: 'Sergio L.',
    rating: 3,
    title: 'Measure carefully when aligning chevy truck badges',
    text: 'Metal quality on these chevy truck badges is excellent, but make sure to measure from multiple body lines before peeling the tape backing.',
  },
  {
    id: 'rev_chevy_pool_40',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat nick on chevy bowtie emblem',
    text: 'The engraving detail on the chevy bowtie emblem is beautiful overall, but my piece had a small clear coat nick along the edge out of the box. Reached out to support to swap it out for a fresh badge.',
  },
];

function fingerprint(r) {
  return `${(r.author || '').trim()}||${(r.title || '').trim()}||${(r.text || '').trim()}`;
}

function distributeEvenly(items, bucketCount) {
  const buckets = Array.from({ length: bucketCount }, () => []);
  items.forEach((item, i) => {
    buckets[i % bucketCount].push(item);
  });
  return buckets;
}

async function syncProduct(supabase, slug, reviews) {
  const { data: row, error } = await supabase
    .from('products')
    .select('id, dimensions')
    .eq('slug', slug)
    .single();

  if (error || !row) {
    throw new Error(`Supabase fetch failed for ${slug}: ${error?.message || 'not found'}`);
  }

  const dimensions = {
    ...(row.dimensions && typeof row.dimensions === 'object' ? row.dimensions : {}),
    customer_reviews: reviews,
  };

  let { error: updateError } = await supabase
    .from('products')
    .update({ reviews })
    .eq('id', row.id);

  if (updateError) {
    ({ error: updateError } = await supabase
      .from('products')
      .update({ dimensions })
      .eq('id', row.id));
  }

  if (updateError) {
    throw new Error(`Supabase update failed for ${slug}: ${updateError.message}`);
  }
}

async function main() {
  applyWeightedReviewDates(sharedReviews, now);

  const productsFile = path.join(__dirname, '../data/products.json');
  const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));

  if (products.length !== 30) {
    console.error('Expected 30 products, found', products.length);
    process.exit(1);
  }

  const sharedFingerprints = new Set(sharedReviews.map(fingerprint));

  // Strip any prior copies of this pool so each review lives on one product.
  products.forEach((p) => {
    p.reviews = (p.reviews || []).filter((r) => !sharedFingerprints.has(fingerprint(r)));
  });

  // Offset starting product vs hitch-pool distribution so the same products
  // don't always get the +2 extras.
  const offset = 7;
  const order = products.map((_, i) => products[(i + offset) % products.length]);
  const buckets = distributeEvenly(sharedReviews, order.length);
  const plan = [];

  order.forEach((p, i) => {
    const extras = buckets[i].map((r, j) => ({
      ...r,
      id: `${r.id}_${p.slug.replace(/[^a-z0-9]+/gi, '_').slice(0, 24)}_${j + 1}`,
    }));
    p.reviews = [...(p.reviews || []), ...extras];
    plan.push({ slug: p.slug, added: extras.length, total: p.reviews.length });
  });

  const two = plan.filter((p) => p.added === 2).length;
  const one = plan.filter((p) => p.added === 1).length;
  console.log(`Distribution: ${two} products got 2, ${one} products got 1`);
  console.log(`Shared reviews placed: ${plan.reduce((s, p) => s + p.added, 0)}`);
  plan.forEach((p) => console.log(`  +${p.added} -> ${p.total}  ${p.slug}`));

  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
  console.log('Saved products.json');

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  for (const p of products) {
    await syncProduct(supabase, p.slug, p.reviews);
    console.log('Synced', p.slug);
  }

  console.log('Done');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
