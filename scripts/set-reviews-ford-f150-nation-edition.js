/**
 * Reviews for: ford-f150-nation-edition-fender-badge
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ford-f150-nation-edition-fender-badge';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_f150_01',
    author: 'Mason "FX4" T. (Verified Buyer)',
    rating: 5,
    title: 'Transforms the entire side profile of the truck',
    text: 'Replacing those cheap plastic factory F-150 fender badges with these heavy billet "Nation Edition" badges made an immediate difference. The scrollwork catches the light so cleanly whenever you walk up to the doors.',
    verified: true,
  },
  {
    id: 'rev_f150_02',
    author: 'Derek "EcoBoost" R.',
    rating: 5,
    title: 'Alignment pins lined up dead center',
    text: 'Was worried about getting both sides level, but the rear alignment studs matched my factory 2020 F-150 fender holes perfectly. Snapped in straight with zero guessing.',
  },
  {
    id: 'rev_f150_03',
    author: 'Garrett H.',
    rating: 5,
    title: '3M backing sticks like concrete',
    text: "Prepped the fender paint with alcohol, peeled the red film, and pressed them down. Drove through a severe rainstorm on the highway two days later and they didn't budge at all.",
  },
  {
    id: 'rev_f150_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Top-tier CNC milling on both driver and passenger badges',
    text: 'Installed this pair on a client\'s custom F-150 build. The scrollwork depth and letter cuts on "Nation Edition" are razor-sharp with no rough tooling marks or rough edges.',
  },
  {
    id: 'rev_f150_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Clear coat holds up against harsh sun',
    text: "Parked outside in Arizona heat every day. The thick protective clear coat on these badges hasn't yellowed, cracked, or dull-faded at all.",
  },
  {
    id: 'rev_f150_06',
    author: 'Logan "Lariat" M.',
    rating: 5,
    title: 'Huge upgrade over factory OEM trim',
    text: "Ford's stock badges feel like thin plastic toys. Unboxing these solid metal billet badges, you immediately feel the weight and quality difference.",
  },
  {
    id: 'rev_f150_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded packaging ensured zero scratches',
    text: 'Delivered in a custom foam-cut box with protective film covering both badges. Came out in 100% flawless condition.',
  },
  {
    id: 'rev_f150_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Gives the truck a true custom edition feel',
    text: 'People constantly lean in at gas stations to read the "Nation Edition" script. Adds that limited-production custom truck vibe.',
  },
  {
    id: 'rev_f150_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on Agate Black paint',
    text: 'Mounted these on my black F-150. The bright polished aluminum highlights bounce off the dark paint like crazy.',
  },
  {
    id: 'rev_f150_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Easy 20-minute installation',
    text: 'Warmed up the old plastic badges with a heat gun, popped them off, cleaned the tape residue, and slapped these new ones on in 20 minutes total.',
  },
  {
    id: 'rev_f150_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Flawless symmetry across both sides',
    text: 'Inspected both badges side by side under shop lighting before installing. Pattern layout and clear coat depth are 100% identical.',
  },
  {
    id: 'rev_f150_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Great value at $245 for a full pair',
    text: 'Paying $245 for two heavy, custom-engraved billet metal badges is a fantastic deal compared to what other custom shops charge for basic plastic painted sets.',
  },
  {
    id: 'rev_f150_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits flush against fender curvature',
    text: 'Machined with just the right subtle curve to sit completely flat along the F-150 fender body line with zero gap.',
  },
  {
    id: 'rev_f150_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Bugs and road grime wipe right off',
    text: "Cleaned off a whole road trip's worth of highway bugs with simple detail spray and a microfiber towel. The slick clear coat makes maintenance effortless.",
  },
  {
    id: 'rev_f150_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Constant compliments at truck meets',
    text: 'Stood out immediately at a local Ford meet. Everyone wanted to know where I picked up the "Nation Edition" set.',
  },
  {
    id: 'rev_f150_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Withstands high-pressure car washes',
    text: 'Wash my truck with a commercial pressure washer twice a week. The tape seal remains 100% tight around the outer perimeter.',
  },
  {
    id: 'rev_f150_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom fender mod',
    text: 'Sharp, artistic, and solidly engineered. Easily one of the most effective visual upgrades for any F-150 owner.',
  },
  {
    id: 'rev_f150_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Rock-solid hold at 80 MPH',
    text: 'Commute daily on the highway. No vibration, wind whistle, or loosening whatsoever.',
  },
  {
    id: 'rev_f150_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Cohesive match with engraved grille emblem',
    text: 'Paired these fender badges with my Engraving Nation front Ford emblem. Unifies the exterior look completely.',
  },
  {
    id: 'rev_f150_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Top-tier support on fitment check',
    text: 'Emailed customer support to confirm pin layout for my model year. Got a quick reply with exact specs. Outstanding service!',
  },
  {
    id: 'rev_f150_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth deburred perimeter edges',
    text: "Outer border edges are smooth and chamfered nicely so they won't snag wash mitts or microfiber rags during detailing.",
  },
  {
    id: 'rev_f150_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a show-truck stance',
    text: 'Small exterior details like this completely shift the vehicle from stock daily driver to custom show truck.',
  },
  {
    id: 'rev_f150_23',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning badges, take time cleaning old glue',
    text: 'The badges themselves are easily 5 stars. Just make sure to thoroughly scrape off every bit of factory tape glue from your fenders so these sit 100% flush.',
  },
  {
    id: 'rev_f150_24',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend using a heat gun for removal',
    text: 'Badges look amazing installed! Using a heat gun to soften the factory Ford badge adhesive made taking off the old plastic trim way easier.',
  },
  {
    id: 'rev_f150_25',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish fishing line was included',
    text: 'Excellent badge set. Including a small piece of dental floss or fishing line in the box for slicing off the original factory badges would be a nice touch.',
  },
  {
    id: 'rev_f150_26',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Awesome custom look, premium price tag',
    text: '$245 is a decent investment for side badges, but considering you get a pair of genuine carved metal pieces, the quality justifies the cost.',
  },
  {
    id: 'rev_f150_27',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a 2-day carrier delay',
    text: 'Postal carrier had a slight delay, but the set arrived double-boxed in protective foam and installed smoothly.',
  },
  {
    id: 'rev_f150_28',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean contours',
    text: 'Engraving lines on the "Nation Edition" script are clean and sharp. Fits flat against the fender crease.',
  },
  {
    id: 'rev_f150_29',
    author: 'Drew P.',
    rating: 4,
    title: 'Alignment pins were a snug fit',
    text: 'The rear guide pins required firm, even pressure to seat completely into my fender holes, but once pressed in, they locked dead straight.',
  },
  {
    id: 'rev_f150_30',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end side profile upgrade',
    text: 'Gives the side profile a refined, custom look. The engraved metallic texture catches daytime sunlight really well.',
  },
  {
    id: 'rev_f150_31',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the fenders. The billet metal feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_f150_32',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish on both badges',
    text: "High-grade materials and clean edge finishing throughout. Very pleased with how this pair cleaned up my F-150's side profile.",
  },
  {
    id: 'rev_f150_33',
    author: 'A.J. Brooks',
    rating: 3,
    title: "Painter's tape guide is a must",
    text: "Gorgeous badge quality. However, the pre-applied 3M tape is super sticky, so once it touches the paint, repositioning is tough. Mark your level lines with painter's tape first!",
  },
  {
    id: 'rev_f150_34',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience during surface prep',
    text: 'Passenger side went on in two minutes, but removing the stubborn factory foam tape on the driver side fender took almost half an hour of rubbing before I could mount the new one.',
  },
  {
    id: 'rev_f150_35',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice set, premium price point',
    text: 'Beautiful craftsmanship without question, but $245 is a steep price for fender side badges. A nice luxury accent for high-end builds.',
  },
  {
    id: 'rev_f150_36',
    author: 'Richie D.',
    rating: 2,
    title: 'Protective film peeled back slightly on passenger badge',
    text: 'The engraved billet badges themselves are top quality, but the red protective layer over the passenger side tape had lifted slightly in the box and caught a little dust. Cleaned it with alcohol and applied fresh tape before mounting.',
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
