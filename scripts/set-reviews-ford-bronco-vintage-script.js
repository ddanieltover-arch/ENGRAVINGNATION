/**
 * Reviews for: ford-bronco-vintage-script-fender-badges
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ford-bronco-vintage-script-fender-badges';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_bronco_01',
    author: 'Colton "Wildtrak" R. (Verified Buyer)',
    rating: 5,
    title: 'Brings back that true classic Bronco retro vibe',
    text: 'Replacing the boring factory vinyl fender sticker on my 6th Gen Wildtrak with these vintage script billet badges instantly changed the whole side profile. The scrollwork inside the cursive script is insane.',
    verified: true,
  },
  {
    id: 'rev_bronco_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Pre-applied 3M tape holds tight as iron',
    text: 'Cleaned the fender paint with alcohol, peeled the backing, and pressed them on. The 3M VHB tape locked down immediately with zero play or edge lifting.',
  },
  {
    id: 'rev_bronco_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Perfect driver and passenger side symmetry',
    text: 'Both badges in the set matched 100% in engraving depth, script angle, and mirror-like clear coat luster. Exceptional attention to detail.',
  },
  {
    id: 'rev_bronco_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC toolpaths with smooth chamfered script edges',
    text: "Installed this set on a client's 2023 Badlands build. The cut edges along the script loops are smooth and free of burrs or tool marks under shop lights.",
  },
  {
    id: 'rev_bronco_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'UV clear coat holds up against trail dust and gravel',
    text: "Took these out on dusty off-road trails and gravel roads. The UV protective layer hasn't pitted, chipped, or dulled from flying grit or trail debris.",
  },
  {
    id: 'rev_bronco_06',
    author: 'Logan "First Ed" M.',
    rating: 5,
    title: 'Fits the modern Bronco fender curve seamless',
    text: 'Contour on the back of the script follows the slight curvature of the front fender panel perfectly. Sits completely flush without gaps.',
  },
  {
    id: 'rev_bronco_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded box protected every script loop',
    text: 'Delivered in a custom foam-cut box with peel-off protective film on both badges. Came out of the box in 100% flawless condition.',
  },
  {
    id: 'rev_bronco_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches the light across the cursive lettering',
    text: 'The way daylight reflects off the carved facets in the vintage script is incredible as you walk up to the truck. Gets non-stop compliments.',
  },
  {
    id: 'rev_bronco_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Pop off Area 51 paint like crazy',
    text: 'Mounted on my Area 51 blue Bronco. The bright polished silver scrollwork inside the script pops off the paint tone immediately.',
  },
  {
    id: 'rev_bronco_10',
    author: 'Bryce H.',
    rating: 5,
    title: '10-minute install per side',
    text: "Used painter's tape to mark a level guide line, prepped the area, and pressed them into place. Takes 10 minutes total per side.",
  },
  {
    id: 'rev_bronco_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Heavy billet weight you can feel',
    text: "These aren't cheap stamped tin or plastic stick-ons. They feel solid and heavy in hand—real machined aluminum built to last.",
  },
  {
    id: 'rev_bronco_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every penny of the $285 price',
    text: '$285 for a pair of custom engraved billet retro script badges is a great value given the intricate machining and perfect adhesion.',
  },
  {
    id: 'rev_bronco_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Retro font with modern billet execution',
    text: 'Captures the 1st Gen Bronco nostalgia while bringing a modern billet feel that fits 2021+ body lines flawlessly.',
  },
  {
    id: 'rev_bronco_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Mud and trail dirt wash right off',
    text: 'The slick clear coat seal keeps off trail mud from sticking inside the fine cursive cuts. A pressure washer blast cleans it right up.',
  },
  {
    id: 'rev_bronco_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Massive hit at Bronco owner meetups',
    text: 'Everyone at Bronco meets gathers around to check out the fender badges first. Easily the coolest detail upgrade on the truck.',
  },
  {
    id: 'rev_bronco_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Survives touchless car wash pressure',
    text: 'Passed through high-pressure touchless washes repeatedly. Zero edge lifting or adhesive separation around the script loops.',
  },
  {
    id: 'rev_bronco_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 exterior mod for 6th Gen Broncos',
    text: 'Rugged, nostalgic, and beautifully carved. Hands down the cleanest badge replacement option available.',
  },
  {
    id: 'rev_bronco_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No tarnish or oxidation after months',
    text: 'Aluminum construction and sealed coating mean no oxidation or rust staining on your fender paint ever.',
  },
  {
    id: 'rev_bronco_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Complements matching rear tailgate badges',
    text: "Paired these script fender badges with Engraving Nation's rear badge. Gives the entire vehicle a unified custom theme.",
  },
  {
    id: 'rev_bronco_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Fast shipping and great customer communication',
    text: 'Order shipped fast and arrived in four days. Support was super helpful confirming fender template measurements before buying.',
  },
  {
    id: 'rev_bronco_21',
    author: 'Dustin Shields',
    rating: 5,
    title: "Smooth edges won't catch wash mitts",
    text: 'The script loops and outer border edges are rounded smooth so microfiber detailing towels slide over without snagging.',
  },
  {
    id: 'rev_bronco_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a high-end custom feel',
    text: 'Upgrading from factory stickers to these raised script metal badges makes the Bronco look like a custom shop build.',
  },
  {
    id: 'rev_bronco_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have detail for car show judges',
    text: "Fine side-profile details like engraved script badges catch judges' eyes immediately. Machining quality is top-tier.",
  },
  {
    id: 'rev_bronco_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Stunning contrast on Cactus Gray paint',
    text: 'Applied to my Cactus Gray 2-door. The bright silver carved scrollwork jumps off the gray paint color beautifully.',
  },
  {
    id: 'rev_bronco_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal-clear glossy protective seal',
    text: 'UV clear coat layer is thick and glass-smooth, protecting every fine carved line inside the cursive script.',
  },
  {
    id: 'rev_bronco_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning badges, measure twice before sticking',
    text: 'Product quality is 5 stars all day. Just make sure to tape out a level guide line before mounting, because that 3M tape grabs instantly!',
  },
  {
    id: 'rev_bronco_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, wipe down after installing',
    text: 'The script metalwork looks amazing! Keep a microfiber cloth nearby during install to wipe off thumbprints from pressing them on.',
  },
  {
    id: 'rev_bronco_28',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish positioning templates were in box',
    text: 'Excellent badges. Including a simple paper positioning template in the box to align with fender body lines would make this 10/10.',
  },
  {
    id: 'rev_bronco_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Nostalgic look with premium pricing',
    text: '$285 is a solid chunk of cash for fender badges, but given you get a pair of genuine carved billet aluminum scripts, the quality justifies the cost.',
  },
  {
    id: 'rev_bronco_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Shipping had a 2-day carrier delay, but the badges arrived safely packed in foam and installed in under 20 minutes.',
  },
  {
    id: 'rev_bronco_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid weight and crisp script loops',
    text: 'Scrollwork lines are cut clean without burs. Sits flush along front fender body lines without gaps.',
  },
  {
    id: 'rev_bronco_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Need firm pressure along cursive loops during mount',
    text: 'Applied firm thumb pressure along each script loop for 60 seconds to ensure total 3M tape contact. Sits rock solid now.',
  },
  {
    id: 'rev_bronco_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end side profile upgrade',
    text: 'Brings a refined retro touch to the side profile. The engraved metallic script catches daylight really well.',
  },
  {
    id: 'rev_bronco_34',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for retro Bronco builds',
    text: 'Adds great character to the fenders. The billet aluminum feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_bronco_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish across both badges',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this script set updated my Bronco.',
  },
  {
    id: 'rev_bronco_36',
    author: 'Sam W.',
    rating: 4,
    title: 'Rock-solid hold on long highway drives',
    text: '3M tape bond holds firm across long 80 MPH highway trips without any vibration or edge lifting along the script ends.',
  },
  {
    id: 'rev_bronco_37',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Detail is subtle under heavy overcast',
    text: 'Craftsmanship is top-notch up close. Just note that under heavy shade or cloudy weather, the fine cuts blend into a silver tone from far away.',
  },
  {
    id: 'rev_bronco_38',
    author: 'Tyler G.',
    rating: 3,
    title: 'Removing factory stickers takes time',
    text: 'Installing these metal badges is fast, but removing the factory sticker glue on modern Broncos took 20 minutes with Goo Gone and an eraser wheel.',
  },
  {
    id: 'rev_bronco_39',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice set, steep price tag',
    text: 'Beautifully engraved script badges without question, but $285 is a steep price for fender accents. A luxury mod for show builds.',
  },
  {
    id: 'rev_bronco_40',
    author: 'Sergio L.',
    rating: 3,
    title: 'Take extra care lining up driver vs passenger angles',
    text: 'Badge quality is great, but getting both sides perfectly level requires measuring from multiple fender points before peeling the tape.',
  },
  {
    id: 'rev_bronco_41',
    author: 'Richie D.',
    rating: 2,
    title: "Minor clear coat imperfection on 'B' loop",
    text: "The script artwork on both badges is gorgeous overall, but the passenger side 'B' loop had a tiny clear coat run out of the box. Contacted customer service to arrange a quick replacement badge.",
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
