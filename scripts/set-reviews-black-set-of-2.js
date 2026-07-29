/**
 * Reviews for: black-set-of-2-emblems-for-front-and-back
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'black-set-of-2-emblems-for-front-and-back';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_set2_01',
    author: 'Clayton R. (Verified Buyer)',
    rating: 5,
    title: 'Complete front and back transformation in one box',
    text: 'Buying the front and rear as a set saved me time and made sure both badges matched 100%. The black finish and engraving depth on both bowties are identical. My 2021 Silverado looks completely mean now.',
    verified: true,
  },
  {
    id: 'rev_set2_02',
    author: 'Marcus "High Country" T.',
    rating: 5,
    title: 'Zero regrets on getting the pair',
    text: "If you're going to do a chrome delete on your bowtie badges, do both! Having the front match the tailgate makes the truck look factory-custom. Super crisp etching on both.",
  },
  {
    id: 'rev_set2_03',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Front clipped right in, rear stuck like glue',
    text: 'The front emblem snapped into the grille clips without any play, and the 3M tape on the rear tailgate badge grabbed instantly after cleaning the tailgate with rubbing alcohol. Took 30 mins total.',
  },
  {
    id: 'rev_set2_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Top quality set for customer builds',
    text: "We installed this 2-piece black engraved set on a customer's 2022 Tahoe. The contrast against the pearl white paint is wild. The client was blown away when they picked up the keys.",
  },
  {
    id: 'rev_set2_05',
    author: 'Zachary V.',
    rating: 5,
    title: 'Consistent pattern across both pieces',
    text: 'Sometimes when you order sets, one piece looks slightly different than the other. Not here. The line work and gloss clear coat are completely identical on both the front and back emblems.',
  },
  {
    id: 'rev_set2_06',
    author: 'Logan "Z71" M.',
    rating: 5,
    title: "Best $290 I've spent on my truck so far",
    text: "Replacing both the faded front gold badge and the boring rear tailgate emblem at once completely elevated my Z71's profile. Extremely solid metal feel on both.",
  },
  {
    id: 'rev_set2_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Handled winter salt and road grime with zero pitting',
    text: 'Put these on right before a Midwest winter. Between road salt, freezing slush, and weekly power washes, the engraved finish on both badges still looks fresh out of the package.',
  },
  {
    id: 'rev_set2_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Looks like a limited edition factory trim option',
    text: 'People at work thought my truck came from the dealership this way. The subtle 3D texture in the black bowtie gives it a high-end luxury truck vibe.',
  },
  {
    id: 'rev_set2_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Fast shipping & double-wrapped packaging',
    text: 'Both emblems came in a padded box, each wrapped in its own protective film. Delivered in under 5 business days to my door.',
  },
  {
    id: 'rev_set2_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Durable clear coat finish',
    text: 'Was worried about the front badge taking rock hits on the highway, but the clear coat protective layer is thick and tough. No chips after 2,000 miles.',
  },
  {
    id: 'rev_set2_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Easy weekend garage project',
    text: 'Used a hair dryer and dental floss to pop the old rear emblem off, wiped it clean, and pressed the new one on. Front took 5 minutes to clip in. Super easy swap.',
  },
  {
    id: 'rev_set2_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'The ultimate badge upgrade',
    text: 'Ditch the vinyl sticker overlays! This set replaces the full emblems with real physical etching and heavy materials. Worth every penny for the two-piece set.',
  },
  {
    id: 'rev_set2_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect fitment on 2020 Suburban',
    text: "Both pieces matched the exact contours of my Suburban's front grille and rear liftgate recess. Zero gaps around the edges.",
  },
  {
    id: 'rev_set2_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Stealthy look in shadows, pops in sunlight',
    text: 'Under direct sun, the engraving cuts reflect light super cleanly. At night, it blends into a slick dark appearance package look.',
  },
  {
    id: 'rev_set2_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Saved money buying as a set',
    text: "Glad Engraving Nation offers the matching pair together. It's way more convenient than buying the front and rear separately and hoping the finishes match.",
  },
  {
    id: 'rev_set2_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Gets compliments at every truck meet',
    text: 'Had multiple people ask if these were custom one-off CNC milled pieces. Detail is sharp enough to turn heads wherever I park.',
  },
  {
    id: 'rev_set2_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 craftsmanship',
    text: 'Smooth edges, deep pattern grooves, and ultra-glossy black finish. You can tell real attention to detail went into making both badges.',
  },
  {
    id: 'rev_set2_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Replaced ugly gold bowties instantly',
    text: 'Stock Chevy gold badges really dated my truck. Swapping both front and back to these black engraved ones made the truck look five years newer.',
  },
  {
    id: 'rev_set2_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Rock solid adhesive tape included',
    text: 'The pre-cut adhesive on the back emblem is legit 3M grade. Once pressed onto the tailgate, it locked in tight without any edge lift.',
  },
  {
    id: 'rev_set2_20',
    author: 'Braden K.',
    rating: 4,
    title: 'Great set, taking off old tailgate glue takes patience',
    text: 'The new emblems are 5-star quality all day long. Just be prepared to spend 15 minutes scraping old OEM tape residue off your tailgate before applying the new rear badge.',
  },
  {
    id: 'rev_set2_21',
    author: 'Jordan T.',
    rating: 4,
    title: 'Awesome matching pair, wish adhesive eraser wheel was included',
    text: 'Both black badges look incredible installed! An optional adhesive removal pad in the kit would make prepping the rear tailgate even easier.',
  },
  {
    id: 'rev_set2_22',
    author: 'Corey M.',
    rating: 4,
    title: 'Solid product, front clip needed a firm push',
    text: 'Rear badge stuck on in seconds. Front grille emblem required a decent amount of palm pressure to click into the factory grille slots, but fits flush now.',
  },
  {
    id: 'rev_set2_23',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks amazing, slightly dark in low light',
    text: 'Detail on the engraving is pristine. On a black truck, both emblems give a very stealthy appearance unless direct light hits the cuts.',
  },
  {
    id: 'rev_set2_24',
    author: 'Kyle S.',
    rating: 4,
    title: 'High quality set, delivery took 6 days',
    text: 'The set arrived in great shape and well protected. Shipping took a couple days longer than estimated, but the product quality makes up for it.',
  },
  {
    id: 'rev_set2_25',
    author: 'M. Ross',
    rating: 4,
    title: 'Matches my blacked-out wheels nicely',
    text: 'Tied my entire blackout aesthetic together. Front and rear emblems match my dark rims and tinted windows perfectly.',
  },
  {
    id: 'rev_set2_26',
    author: 'Drew P.',
    rating: 4,
    title: 'Very high-end look, set price is a bit steep',
    text: '$290 is an investment for two badges, but given that both are fully engraved custom pieces rather than cheap plastic, the quality justifies the cost.',
  },
  {
    id: 'rev_set2_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Nice badges, rear emblem took careful alignment',
    text: "Front emblem snaps into fixed factory slots, but the rear relies entirely on how straight you tape it onto the tailgate. Use painter's tape as a level guide before pressing down!",
  },
  {
    id: 'rev_set2_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Good quality, front clips required slight trimming on my aftermarket grille',
    text: 'Fits stock OEM grilles perfectly, but if you have an aftermarket front grille like mine, you might need to trim the alignment plastic slightly for a 100% flush fit.',
  },
  {
    id: 'rev_set2_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Decent set, wish rear came with extra tape strip',
    text: 'Etching detail is very cool. I misaligned my first stick attempt on the tailgate and had to go buy extra double-sided mounting tape to re-apply it centered.',
  },
  {
    id: 'rev_set2_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Rear badge tape backing peeled unevenly',
    text: 'Both emblems look high quality, but the red protective film over the rear badge adhesive tore off in pieces and pulled a section of the glue strip with it. Had to replace the tape before mounting.',
  },
  {
    id: 'rev_set2_31',
    author: 'Landon M.',
    rating: 2,
    title: 'Front emblem had small clear coat bubble',
    text: 'The rear tailgate badge was flawless, but the front grille piece had a small air bubble embedded in the glossy clear coat near the center cut. Reached out to support for a replacement front piece.',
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
