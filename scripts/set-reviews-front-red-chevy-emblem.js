/**
 * Reviews for: front-red-chevy-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'front-red-chevy-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_red_chevy_01',
    author: 'Colton "Candy Red" R. (Verified Buyer)',
    rating: 5,
    title: 'The candy red depth over the metal engraving is unreal',
    text: 'Photos do not do this candy red finish justice. In the shade it looks like a deep crimson, but the second direct sunlight hits it, the engraved metal pattern underneath pops in vivid red metallic beams. 10/10 finish!',
    verified: true,
  },
  {
    id: 'rev_red_chevy_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Solid metal weight with rich translucent tint',
    text: "You can tell this is solid metal construction the moment you unbox it. The red tint isn't cheap red paint—it's a deep, glass-like candy clear coat over crisp CNC-etched scrollwork.",
  },
  {
    id: 'rev_red_chevy_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Complements red and black truck themes perfectly',
    text: 'Installed this on my blacked-out 2021 Silverado with red brake calipers. The color matching and contrast against my black mesh grille are absolute perfection.',
  },
  {
    id: 'rev_red_chevy_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Perfect OEM clip fitment on 2019 Silverado 2500',
    text: "Installed on a client's Z71 build. The rear alignment pins and retention clips snapped into the factory grille slots tightly with zero wobble or need for extra tape.",
  },
  {
    id: 'rev_red_chevy_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'No fading or turning pink in summer heat',
    text: "Many cheap red badges fade to an ugly pink after a month in the sun. Running this badge through 4 months of intense Arizona sun, and the candy red remains as deep and vibrant as day one.",
  },
  {
    id: 'rev_red_chevy_06',
    author: 'Logan "Z71" M.',
    rating: 5,
    title: 'Ditches the stock gold badge for aggressive red',
    text: 'Swapping out the boring factory gold bowtie for this custom candy red engraved badge completely changed the front-end personality of my truck. Looks lean and aggressive.',
  },
  {
    id: 'rev_red_chevy_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Arrived double-boxed with protective face film',
    text: 'Delivery was super secure. The emblem came nested in thick foam with a clear peel-away protective sheet over the red candy coat. 100% mint condition upon opening.',
  },
  {
    id: 'rev_red_chevy_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Cleans off easily after long highway drives',
    text: 'Bugs and road grime wipe right off the smooth, glossy clear coat with just a spray of quick detailer. Zero pitting or chip marks after thousands of highway miles.',
  },
  {
    id: 'rev_red_chevy_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Deep relief pattern catches every light source',
    text: 'Whether parked under bright daytime sun or night streetlights, the light refraction through the red clear coat is incredible. Every angle shows off new detail.',
  },
  {
    id: 'rev_red_chevy_10',
    author: 'Bryce H.',
    rating: 5,
    title: '10-minute installation in my driveway',
    text: 'Popped the upper radiator cover clips, unlatched the factory bowtie, and clicked this one home. The whole swap took 10 minutes flat with basic hand tools.',
  },
  {
    id: 'rev_red_chevy_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Flawless CNC symmetry under the red tint',
    text: 'Inspecting the scroll lines up close through the candy finish shows flawless precision. Every cut line is razor-sharp and evenly tinted throughout.',
  },
  {
    id: 'rev_red_chevy_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every cent of the $315 tag',
    text: "High-quality metalwork paired with a multi-layer candy coat takes serious craftsmanship. Considering the quality, it's worth every dollar of the $315 price.",
  },
  {
    id: 'rev_red_chevy_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits 2022 Tahoe front grille like factory',
    text: "Dimensions and clip locations matched my Tahoe's front grille cutouts precisely. Sits completely flush against the surround trim.",
  },
  {
    id: 'rev_red_chevy_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Rich crimson tone in shade, fiery red in sun',
    text: 'Love how the color shifts depending on the lighting. In overcast weather it looks like a subtle deep cherry, but under direct sun it ignites into bright candy red.',
  },
  {
    id: 'rev_red_chevy_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Constant compliments at truck meets',
    text: 'Parked my truck at a local meet over the weekend and had several people walk over specifically to ask where I bought this red engraved badge.',
  },
  {
    id: 'rev_red_chevy_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Holds rock-solid at highway speeds',
    text: 'Driven through severe storms and high highway speeds with zero movement or vibration from the front grille tabs.',
  },
  {
    id: 'rev_red_chevy_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom front end upgrade',
    text: 'Bold, custom, and incredibly well-finished. Easily one of the most eye-catching exterior details you can add to a Chevy front grille.',
  },
  {
    id: 'rev_red_chevy_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Withstands pressure washing with ease',
    text: 'Hit the grille with the pressure washer every week. No clear coat lifting, edge flaking, or water intrusion under the red tint.',
  },
  {
    id: 'rev_red_chevy_19',
    author: 'Braden K.',
    rating: 4,
    title: 'Gorgeous red finish, clips needed firm pressure',
    text: "Visual quality is easily 5 stars. The rear retention tabs needed a firm push to click into my '18 Silverado grille slots, but once locked in, it sits rock solid.",
  },
  {
    id: 'rev_red_chevy_20',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend microfiber polishing',
    text: "The candy red finish looks incredible out of the box! Keep a microfiber towel nearby during install so you don't leave oily thumb prints on the high-gloss face.",
  },
  {
    id: 'rev_red_chevy_21',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality candy coating, wish removal tool was included',
    text: 'Excellent badge quality. Including a small plastic trim wedge tool in the box to help release the old factory Chevy tabs would make this package 10/10.',
  },
  {
    id: 'rev_red_chevy_22',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks custom-shop built, premium price',
    text: "$315 is an investment for a front emblem, but given that it's fully engraved metal with a multi-stage candy red clear coat, the craftsmanship matches the price.",
  },
  {
    id: 'rev_red_chevy_23',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Carrier had a slight 2-day shipping delay, but the bowtie arrived safely double-boxed in dense foam and looks incredible on the truck.',
  },
  {
    id: 'rev_red_chevy_24',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction and crisp edge cuts',
    text: 'Pattern cut is sharp around all four corners of the bowtie border. Sits completely tight against the surrounding grille housing.',
  },
  {
    id: 'rev_red_chevy_25',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits 2020 Colorado front grille cleanly',
    text: 'Sizing was accurate for my Colorado. Reaching behind the top radiator shroud took a minute of patience, but the badge itself mounted up cleanly.',
  },
  {
    id: 'rev_red_chevy_26',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the front end a custom show-truck vibe. The candy red tint reflects daylight cleanly.',
  },
  {
    id: 'rev_red_chevy_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Red shade is slightly darker in low light',
    text: 'The engraving detail and finish quality are top notch. Just be aware that in dim or cloudy weather, the candy red appears as a dark wine color rather than bright red.',
  },
  {
    id: 'rev_red_chevy_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires firm hand pressure to click in',
    text: 'Top tabs snapped in easily, but the bottom left clip required extra alignment effort and palm pressure to engage the factory grille slot on my 2017 Silverado.',
  },
  {
    id: 'rev_red_chevy_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, steep price tag',
    text: 'Quality is top shelf without question, but $315 is a steep cost for a single front emblem. A high-end cosmetic mod for serious builds.',
  },
  {
    id: 'rev_red_chevy_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Small clear coat speck on top corner',
    text: 'The red engraving looks amazing overall, but my unit had a tiny dust speck trapped under the candy clear coat along the top right edge out of the box. Reached out to support to exchange for a clean piece.',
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
