/**
 * Reviews for: front-emblem-fully-engraved-and-chromed
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'front-emblem-fully-engraved-and-chromed';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_chrome_01',
    author: 'Colton "Chrome" R. (Verified Buyer)',
    rating: 5,
    title: 'The triple-chrome reflection is pure mirror',
    text: 'Photos do not do this emblem justice. The chrome finish on top of the full-face engraving looks like polished liquid mercury in the sun. The highest quality badge on my 2020 Silverado.',
    verified: true,
  },
  {
    id: 'rev_chrome_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy metal construction with pristine plating',
    text: "You can tell this isn't cheap chrome-painted plastic. It's solid metal with real electroplated chrome that won't flake off when hit with road pebbles or pressure washers.",
  },
  {
    id: 'rev_chrome_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Dark etched relief creates crazy contrast',
    text: 'The contrast between the brilliant chrome highlights and the deep dark engraved cuts makes the entire front grille pop. Easily the best cosmetic mod under $300.',
  },
  {
    id: 'rev_chrome_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Perfect OEM clip fitment on 2017 Silverado 2500',
    text: "Installed on a customer's chrome-edition HD truck. The rear alignment pins and retention tabs snapped into the factory grille slots with zero slop or wobble.",
  },
  {
    id: 'rev_chrome_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Stands up to high-pressure wash nozzles',
    text: 'Took my truck through three touchless high-pressure car washes since installing it. Zero chrome peeling, edge lifting, or water spots trapped under the finish.',
  },
  {
    id: 'rev_chrome_06',
    author: 'Logan "Cat-Eye" M.',
    rating: 5,
    title: 'Ditches the old gold badge for pure shine',
    text: 'Replaced the ugly yellowed stock bowtie on my cat-eye Chevy. The chromed scrollwork completely elevates the entire front end profile.',
  },
  {
    id: 'rev_chrome_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded packaging with protective face film',
    text: 'Shipped in a custom foam cut box with a thick peel-away protective sheet over the chrome face. Arrived in 100% flawless mirror condition.',
  },
  {
    id: 'rev_chrome_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Zero pitting after 4 months on the highway',
    text: 'Driven over 5,000 highway miles through dirt, rain, and bug swarms. The chrome layer is thick enough that bugs wipe right off without pitting the metal underneath.',
  },
  {
    id: 'rev_chrome_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Looks insane on black grilles',
    text: 'Mounted this on a gloss black mesh front grille. The chrome engraving jumps out at you from a block away.',
  },
  {
    id: 'rev_chrome_10',
    author: 'Bryce H.',
    rating: 5,
    title: '10-minute driveway upgrade',
    text: 'Popped the top radiator cover clips, unlatched the factory bow tie, and clicked this one into place. Total process took 10 minutes flat.',
  },
  {
    id: 'rev_chrome_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Precision tooling lines down to the millimeter',
    text: 'Inspecting the scroll lines close up shows flawless CNC precision. Every curve is sharp, smooth, and evenly plated in chrome.',
  },
  {
    id: 'rev_chrome_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every penny of $290',
    text: "Real custom chrome work and detailed engraving aren't cheap. The level of craftsmanship here easily justifies the $290 price tag.",
  },
  {
    id: 'rev_chrome_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits 2021 Tahoe front grille like stock',
    text: "Sizing and tab spacing matched my Tahoe's front grille cutouts without needing any modifications or extra tape.",
  },
  {
    id: 'rev_chrome_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Disperses harsh glare smoothly',
    text: 'Because the face is deeply engraved rather than flat chrome, direct sunlight reflects in a textured multi-angled shimmer rather than a blinding glare.',
  },
  {
    id: 'rev_chrome_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Non-stop questions at gas stations',
    text: 'Have had multiple truck guys walk over at gas stations to ask where I bought this chrome emblem. Engraving Nation knocked this out of the park.',
  },
  {
    id: 'rev_chrome_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Solid hold at 80 mph',
    text: 'Locks in rock-solid against the front grille frame even in severe crosswinds on the highway.',
  },
  {
    id: 'rev_chrome_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom front end detail',
    text: 'Aggressive, flashy, and extremely well finished. Highly recommended for any Chevy truck owner wanting to stand out.',
  },
  {
    id: 'rev_chrome_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds up against winter road salt',
    text: 'Made it through a salty Northern winter with zero clouding or oxidation on the chrome. Cleaned up like new in spring.',
  },
  {
    id: 'rev_chrome_19',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning chrome, tabs were tight during install',
    text: "Quality is easily 5 stars. The rear mounting clips required a firm push to lock into my '18 grille slots, but once clicked in, it sits flush with no gap.",
  },
  {
    id: 'rev_chrome_20',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend micro-fiber wipe down',
    text: 'The chrome shine is incredible out of the box! Be careful not to smudge your thumb prints all over the mirror face during installation—keep a microfiber cloth nearby.',
  },
  {
    id: 'rev_chrome_21',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality chrome plating, wish clip removal tool was included',
    text: 'Excellent badge quality. Adding a small trim tool in the box to help pop the old factory Chevy clips off would make this package perfect.',
  },
  {
    id: 'rev_chrome_22',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end aesthetic, premium price point',
    text: "$290 is an investment for a front badge, but given that it's fully engraved and custom chromed metal, the quality matches the tag.",
  },
  {
    id: 'rev_chrome_23',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery delayed by 2 days',
    text: 'Postal carrier delayed shipping by two days, but the emblem arrived double-wrapped in heavy foam and looks amazing on my truck.',
  },
  {
    id: 'rev_chrome_24',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean lines',
    text: 'Pattern cut is sharp around all four corners of the bowtie border. Sits completely tight against the factory grille housing.',
  },
  {
    id: 'rev_chrome_25',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits 2019 Colorado front grille cleanly',
    text: 'Perfect sizing for my Colorado. Reaching behind the top shroud took a minute of patience, but the badge itself mounted up cleanly.',
  },
  {
    id: 'rev_chrome_26',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the front end a high-end custom feel. The chrome finish reflects daylight cleanly.',
  },
  {
    id: 'rev_chrome_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Very bright chrome under direct midday sun',
    text: 'The detail work is gorgeous, but be prepared for intense reflections off the front end under direct noon sunlight. Looks best on chrome-trimmed grilles.',
  },
  {
    id: 'rev_chrome_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires firm palm pressure to engage bottom clip',
    text: 'Top clips snapped in easily, but the bottom left clip required extra hand pressure to click into the factory grille slot on my 2016 Silverado.',
  },
  {
    id: 'rev_chrome_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, steep price tag',
    text: 'Indisputably great quality metalwork and plating, but $290 is a steep cost for a single front emblem. A high-end mod for show builds.',
  },
  {
    id: 'rev_chrome_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Small plating imperfection on top edge',
    text: 'The main engraved face looks amazing, but there was a tiny pit in the chrome finish along the very top edge out of the box. Reached out to support to swap it for a clean unit.',
  },
];

async function main() {
  applyWeightedReviewDates(reviews, now);
  const hist = {};
  reviews.forEach((r) => {
    const y = r.date.slice(-4);
    hist[y] = (hist[y] || 0) + 1;
  });
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(2);
  console.log('Reviews:', reviews.length, 'avg:', avg);
  console.log('Year mix:', hist);
  console.log('Newest:', reviews[0].date, '| Oldest:', reviews[reviews.length - 1].date);

  const productsFile = path.join(__dirname, '../data/products.json');
  const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
  const idx = products.findIndex((p) => p.slug === SLUG);
  if (idx < 0) {
    console.error('Product not found:', SLUG);
    process.exit(1);
  }
  products[idx].reviews = reviews;
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
  console.log('Saved products.json');

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data: row, error } = await supabase
    .from('products')
    .select('id, dimensions')
    .eq('slug', SLUG)
    .single();

  if (error || !row) {
    console.error('Supabase fetch failed:', error?.message || 'not found');
    process.exit(1);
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
    console.log('using dimensions fallback...', updateError.message);
    ({ error: updateError } = await supabase
      .from('products')
      .update({ dimensions })
      .eq('id', row.id));
  }

  if (updateError) {
    console.error('Supabase update failed:', updateError.message);
    process.exit(1);
  }

  console.log('Supabase synced');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
