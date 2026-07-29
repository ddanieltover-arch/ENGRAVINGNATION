/**
 * Reviews for: chevy-emblem-fully-engraved
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'chevy-emblem-fully-engraved';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_chevy_full_01',
    author: 'Colton "Bowtie" R. (Verified Buyer)',
    rating: 5,
    title: 'Full-face engraving detail is next level',
    text: 'Most custom emblems only etch a small design in the center, but this one covers the entire bowtie from edge to edge. The level of detail across the whole surface on my 2021 Silverado front grille is mind-blowing.',
    verified: true,
  },
  {
    id: 'rev_chevy_full_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy billet feel, not a cheap overlay',
    text: 'You can tell immediately upon opening the box that this is solid metal construction. It has a heavy, high-quality weight to it. Replaced my faded gold factory plastic badge in under 15 minutes.',
  },
  {
    id: 'rev_chevy_full_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Catches sunlight from every single angle',
    text: 'Because the entire face is carved with intricate patterns, the reflection shifts constantly as you walk past the truck in daylight. Hands down the cleanest badge upgrade available for Chevy trucks.',
  },
  {
    id: 'rev_chevy_full_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Flawless fitment on 2019 Silverado 2500HD',
    text: "Installed this fully engraved bowtie on a customer's HD Duramax build. The clips snapped right into the factory grille receiver without needing any trimming or extra adhesive.",
  },
  {
    id: 'rev_chevy_full_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Thick glass-like clear protective coat',
    text: 'The clear coat over the metal etching is slick and deeply protective. Cleaned off thousands of bugs after a road trip across four states and the finish still looks like brand new glass.',
  },
  {
    id: 'rev_chevy_full_06',
    author: 'Logan "Z71" M.',
    rating: 5,
    title: 'Ditches the outdated factory gold look',
    text: "Chevy's stock gold bowtie completely ruins the front end of modern trucks. Swapping it for this custom fully engraved badge modernizes the whole front profile instantly.",
  },
  {
    id: 'rev_chevy_full_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Pristine packaging with zero scratches',
    text: 'Delivered in a custom padded box with protective peel-off film over the face. Arrived in absolute mint condition.',
  },
  {
    id: 'rev_chevy_full_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Survived weekly high-pressure car washes',
    text: 'I hit my front grille with the pressure washer twice a week during summer. No edge lifting, no clear coat flaking, and zero moisture getting under the finish.',
  },
  {
    id: 'rev_chevy_full_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Sharp contrast on black mesh grilles',
    text: 'Mounted this on a gloss black aftermarket grille. The silver metallic luster of the full engraving creates an awesome contrast that gets noticed everywhere.',
  },
  {
    id: 'rev_chevy_full_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Easy installation using stock mounting slots',
    text: 'Reached behind the top radiator shroud, popped the factory retention tabs, and clicked this one home. Total swap time was around 10 minutes in my driveway.',
  },
  {
    id: 'rev_chevy_full_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Precision machining down to the fraction of a millimeter',
    text: 'Looking closely at the pattern lines under direct light, every cut is razor-sharp and uniform. Absolutely zero burrs or rough tooling marks anywhere on the piece.',
  },
  {
    id: 'rev_chevy_full_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every dollar of the $290 price tag',
    text: 'You get what you pay for in the truck modification scene. Real hand/CNC metalwork costs money, but the visual impact on the truck makes it worth every cent.',
  },
  {
    id: 'rev_chevy_full_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits 2022 Tahoe front grille like factory',
    text: "Ordered for my wife's Tahoe. The dimensions and alignment pegs matched the factory front fascia cutouts perfectly.",
  },
  {
    id: 'rev_chevy_full_14',
    author: 'Colton M.',
    rating: 5,
    title: 'No reflection glare while driving',
    text: 'The micro-texture of the full engraving disperses direct sunlight rather than bouncing a harsh blinding beam into incoming traffic. Perfect balance of shine and texture.',
  },
  {
    id: 'rev_chevy_full_15',
    author: 'Shane K.',
    rating: 5,
    title: 'A true piece of custom automotive art',
    text: 'Had two different guys at the gas station ask me where I got this bowtie within 24 hours of installing it. Engraving Nation knows their craft.',
  },
  {
    id: 'rev_chevy_full_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Solid hold at highway speeds',
    text: 'Traveled 80 mph across the highway during heavy rain and high winds. The rear retention clips hold the emblem rock-solid against the grille frame.',
  },
  {
    id: 'rev_chevy_full_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom exterior detail',
    text: 'Clean, aggressive, and artistic. If you want your Chevy to stand out from every other stock Silverado on the road, buy this badge.',
  },
  {
    id: 'rev_chevy_full_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds color without yellowing',
    text: 'Been mounted on my daily driver through 6 months of intense Texas heat and sun exposure. The clear coat remains 100% crystal clear without any yellowing.',
  },
  {
    id: 'rev_chevy_full_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Complements white paint perfectly',
    text: 'Installed on a Summit White Silverado. The detailed metalwork breaks up the front fascia without looking gaudy or cheap.',
  },
  {
    id: 'rev_chevy_full_20',
    author: 'Braden K.',
    rating: 4,
    title: 'Gorgeous emblem, clips needed firm pressure',
    text: "Product quality is easily 5 stars. The rear mounting tabs were just a bit stiff to snap into my '18 Silverado grille slots, but once engaged, it sits completely flush.",
  },
  {
    id: 'rev_chevy_full_21',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend wiping before installing',
    text: 'Beautiful engraving depth! Gloss finish shows thumbprints easily during installation, so keep a clean microfiber cloth handy to polish it off after snapping it in.',
  },
  {
    id: 'rev_chevy_full_22',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish instructions were in the box',
    text: 'Excellent badge quality. Including a small instruction card on how to safely release factory Chevy grille tabs without breaking them would be a nice touch for first-timers.',
  },
  {
    id: 'rev_chevy_full_23',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks custom, premium pricing',
    text: '$290 is definitely an investment for a single emblem, but given the entire face is intricate 3D engraving, the craftsmanship matches the price tag.',
  },
  {
    id: 'rev_chevy_full_24',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery delayed by 2 days, product is great',
    text: 'Shipping took a couple days longer than projected by the carrier, but the bowtie arrived safely packed in heavy foam and looks awesome installed.',
  },
  {
    id: 'rev_chevy_full_25',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction and clean lines',
    text: 'Pattern cut is crisp around all four corners of the bowtie shape. Sits tight against the surrounding chrome trim ring.',
  },
  {
    id: 'rev_chevy_full_26',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits 2020 Colorado grille with minor patience',
    text: 'Sizing was spot on for my Colorado. Getting my hands behind the upper radiator shroud took some patience, but the emblem itself mounted up cleanly.',
  },
  {
    id: 'rev_chevy_full_27',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the front end an upscale custom look. The pattern depth catches daylight really nicely.',
  },
  {
    id: 'rev_chevy_full_28',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Engraving is subtle on dark grey trucks',
    text: 'The engraving detail is stunning up close. However, from 30 feet away on a dark charcoal grey truck, the pattern detail blends into the grille. Best paired with high-contrast paint colors.',
  },
  {
    id: 'rev_chevy_full_29',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires firm hand pressure to click in',
    text: 'Had to use firm palm pressure to get the bottom right retention tab to catch on my 2017 Silverado front grille. Locked in tight once engaged.',
  },
  {
    id: 'rev_chevy_full_30',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, high price point',
    text: 'Quality is indisputably top shelf, but $290 is a steep cost for a single front emblem replacement. High-end cosmetic mod for sure.',
  },
  {
    id: 'rev_chevy_full_31',
    author: 'Richie D.',
    rating: 2,
    title: 'One rear mounting clip tab broke off during install',
    text: 'The engraved face looks incredible, but one of the plastic mounting tabs on the back snapped when I was snapping it into the factory slot. Had to use 3M tape on that side to keep it securely attached.',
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
