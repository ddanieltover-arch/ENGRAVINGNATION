/**
 * Reviews for: ram-1500-tribal-engraved-door-badge
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ram-1500-tribal-engraved-door-badge';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_ram_door_01',
    author: 'Colton "Rebel" R. (Verified Buyer)',
    rating: 5,
    title: 'Aggressive tribal pattern gives the doors serious attitude',
    text: 'Replacing the plain stock "1500" badges with these tribal carved metal ones completely transformed my doors. The deep-milled line cuts catch light from every angle.',
    verified: true,
  },
  {
    id: 'rev_ram_door_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy billet aluminum quality',
    text: "You can feel the heavy metal quality right away. These aren't cheap plastic sticker overlays—they're real solid carved aluminum badges.",
  },
  {
    id: 'rev_ram_door_03',
    author: 'Devin S.',
    rating: 5,
    title: '3M adhesive backing bonds like iron',
    text: "Prepped the door paint with rubbing alcohol, peeled off the red tape layer, and pressed them firm. They haven't budged through weekly car washes and highway commutes.",
  },
  {
    id: 'rev_ram_door_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Flawless CNC precision with zero rough edges',
    text: "Installed a pair of these tribal badges on a client's Ram 1500 build. Inspecting the metalwork under shop lights revealed razor-sharp relief work and zero burrs.",
  },
  {
    id: 'rev_ram_door_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Clear coat holds up to blazing sun',
    text: "Installed on my truck in Nevada over three months ago. The protective high-gloss clear coat hasn't yellowed, hazed, or chipped in direct heat.",
  },
  {
    id: 'rev_ram_door_06',
    author: 'Logan "Bighorn" M.',
    rating: 5,
    title: 'Covers factory door badge footprint 100%',
    text: 'Removed my OEM plastic badges and these tribal badges lined up perfectly over the factory footprint. Sits 100% flush against the door metal.',
  },
  {
    id: 'rev_ram_door_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Delivered in thick protective foam packaging',
    text: 'Arrived quickly in custom-cut foam with a peel-off protective film on the engraved face. Came out in 100% mint condition.',
  },
  {
    id: 'rev_ram_door_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Shines brightly under direct sunlight',
    text: 'The way daylight reflects off the intricate tribal cuts as you drive down the road is awesome. Constant thumbs-up from other truck owners.',
  },
  {
    id: 'rev_ram_door_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on Hydro Blue paint',
    text: 'Mounted on my blue Ram 1500. The bright silver carved highlights jump right off the paint from down the driveway.',
  },
  {
    id: 'rev_ram_door_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Easy 15-minute driveway install',
    text: 'Used fishing line to pop off the old plastic factory numbers, cleaned off the old residue, and stuck these tribal badges down. Took 15 minutes total.',
  },
  {
    id: 'rev_ram_door_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Symmetrical tribal cuts on both numbers',
    text: 'The line geometry woven through the "1500" digits is completely symmetrical and balanced across both sides of the truck.',
  },
  {
    id: 'rev_ram_door_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Unbeatable value at $175',
    text: 'At $175 for custom engraved billet metal door badges, the price is extremely reasonable for the level of machining detail you receive.',
  },
  {
    id: 'rev_ram_door_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Sits flat with zero corner gaps',
    text: 'The back plate is machined completely flat, allowing the adhesive to make 100% flush contact against the door panel without edge gaps.',
  },
  {
    id: 'rev_ram_door_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Road grime wipes right off with detail spray',
    text: 'The slick UV clear coat prevents dirt and dust from getting trapped in the tribal grooves. Cleans off easily during regular washes.',
  },
  {
    id: 'rev_ram_door_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Attracts attention at truck meets',
    text: 'Parked at a local truck meet and had several people walk over to check out the custom tribal metal badges. Fantastic cosmetic upgrade.',
  },
  {
    id: 'rev_ram_door_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Holds firm through automatic car washes',
    text: 'Passed through high-pressure drive-thru car washes multiple times. Zero water penetration or tape loosening around the edges.',
  },
  {
    id: 'rev_ram_door_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom door accent',
    text: 'Modern, sharp, and ruggedly styled. Easily one of the cleanest door modifications available for Ram 1500 owners.',
  },
  {
    id: 'rev_ram_door_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Rock-solid hold at 80 MPH',
    text: 'Driven through severe highway rainstorms and high wind at speed. Badges stay firmly locked onto the doors with zero vibration.',
  },
  {
    id: 'rev_ram_door_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Gives the truck a custom show-vehicle edge',
    text: 'Upgrading from plain plastic chrome to these carved tribal billet badges elevates the entire side profile of the vehicle.',
  },
  {
    id: 'rev_ram_door_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Prompt shipping and helpful support',
    text: 'Order shipped fast and arrived in four days. Customer support confirmed fitment for my 2022 Ram 1500 door panel prior to purchase.',
  },
  {
    id: 'rev_ram_door_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered perimeter border',
    text: "Outer border is polished smooth with chamfered edges, so wash mitts don't catch or snag during detailing sessions.",
  },
  {
    id: 'rev_ram_door_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Complements other billet accents',
    text: 'Matches my custom tailgate emblem and hood badges seamlessly. Unifies the exterior metal theme across the truck.',
  },
  {
    id: 'rev_ram_door_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Eye-catcher for car show judging',
    text: 'Unique door badges score high points with judges at truck shows. Milled tribal lines look crisp and professional.',
  },
  {
    id: 'rev_ram_door_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Pops against Bright White paint',
    text: 'Mounted these on my white Ram 1500. The metallic silver tribal cuts create a bold, clean contrast against the door paint.',
  },
  {
    id: 'rev_ram_door_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal-clear high-gloss seal',
    text: 'The protective clear coat layer is smooth and crystal clear with no orange peel, highlighting every 3D metal facet underneath.',
  },
  {
    id: 'rev_ram_door_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning tribal badge, ensure paint prep is thorough',
    text: 'Quality is easily 5 stars. Just make sure to thoroughly strip off all old glue, wax, and grease from your door paint so the 3M backing bonds completely.',
  },
  {
    id: 'rev_ram_door_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber cloth handy',
    text: 'The high-gloss finish looks incredible! Keep a microfiber towel nearby during installation to wipe away thumbprints from handling the metal.',
  },
  {
    id: 'rev_ram_door_28',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, wish a alignment strip was included',
    text: "Excellent badge. Including a basic painter's tape guideline or alignment strip in the box to help level both sides quickly would make this 10/10.",
  },
  {
    id: 'rev_ram_door_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Great quality for $175',
    text: '$175 is a fair price for a custom engraved billet door badge. Solid construction and crisp CNC artwork throughout.',
  },
  {
    id: 'rev_ram_door_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Postal carrier had a slight 2-day delay, but the badge arrived safely packed in thick foam and installed easily.',
  },
  {
    id: 'rev_ram_door_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean contours',
    text: 'Tribal lines etched across the "1500" digits are cut clean without burs. Sits flat against the door panel.',
  },
  {
    id: 'rev_ram_door_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Adhesive grabs quickly',
    text: 'The pre-applied 3M backing tape grips instantly upon contact. Make sure your levelling is spot-on before letting the badge touch the door paint!',
  },
  {
    id: 'rev_ram_door_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the door panel a refined, show-truck look. The engraved tribal texture catches daylight really well.',
  },
  {
    id: 'rev_ram_door_34',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the side profile. The billet metal feels heavy-duty and built to handle harsh highway exposure.',
  },
  {
    id: 'rev_ram_door_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish on all edges',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this tribal badge updated my Ram 1500 doors.',
  },
  {
    id: 'rev_ram_door_36',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Tribal cuts are subtle in overcast light',
    text: 'Craftsmanship is top notch up close. Just note that under heavy shade or cloudy weather, the fine tribal cuts blend into a uniform chrome look from far away.',
  },
  {
    id: 'rev_ram_door_37',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience when removing factory glue',
    text: "Mounting the new tribal badge took two minutes, but getting the stubborn factory plastic badge glue off my '20 Ram door took 15 minutes of careful rubbing with adhesive remover.",
  },
  {
    id: 'rev_ram_door_38',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, verify sizing first',
    text: 'Beautifully engraved badge without question, but I expected it to be slightly larger on my door panel. Double-check dimensions before ordering.',
  },
  {
    id: 'rev_ram_door_39',
    author: 'Sergio L.',
    rating: 3,
    title: 'Take your time leveling both sides',
    text: "Badge quality is great, but getting both driver and passenger side badges perfectly level requires measuring tape and painter's tape alignment.",
  },
  {
    id: 'rev_ram_door_40',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat pinhole on lower digit edge',
    text: 'The tribal artwork is gorgeous overall, but my badge had a tiny pinhole bubble in the clear coat along the bottom edge out of the box. Contacted customer service to arrange a quick replacement.',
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
