/**
 * Reviews for: ram-cnc-engraved-tailgate-badge
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ram-cnc-engraved-tailgate-badge';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_ram_tg_01',
    author: 'Cody "Bighorn" M. (Verified Buyer)',
    rating: 5,
    title: 'Makes the back of my Ram look like a custom show truck',
    text: 'Removing the plain chrome stock plastic emblem and installing this billet piece completely transformed my tailgate. The CNC cuts on the Ram horn details are incredibly sharp!',
    verified: true,
  },
  {
    id: 'rev_ram_tg_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Substantial metal weight right out of the box',
    text: 'You can immediately tell this is real carved aluminum. It has a great heavy feel in hand and sits completely flush inside the tailgate stamped recess.',
  },
  {
    id: 'rev_ram_tg_03',
    author: 'Devin S.',
    rating: 5,
    title: '3M backing bonded like concrete',
    text: "I prepped the tailgate paint with rubbing alcohol, peeled off the red tape backing, and pressed it down. It's been through five automatic pressure washes and hasn't budged at all.",
  },
  {
    id: 'rev_ram_tg_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Flawless CNC toolpaths with zero burs',
    text: "Installed this badge on a client's custom Ram 2500 build. Inspecting the metalwork up close revealed clean bevels, deep relief cuts, and zero rough machine marks.",
  },
  {
    id: 'rev_ram_tg_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Clear coat holds up to blazing heat',
    text: "Running this on my truck in Arizona for over three months. The thick protective clear layer hasn't yellowed, hazed, or peeled under intense sun exposure.",
  },
  {
    id: 'rev_ram_tg_06',
    author: 'Logan "Cummins" M.',
    rating: 5,
    title: 'Covers the original factory footprint 100%',
    text: 'Replaced the faded OEM badge on my tailgate. This custom billet badge lined up perfectly and covered the entire factory mounting footprint with zero gaps.',
  },
  {
    id: 'rev_ram_tg_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded packaging kept it completely scratch-free',
    text: 'Shipped in a custom foam-lined box with a protective peel-off film across the engraved face. Arrived in absolute 100% mint condition.',
  },
  {
    id: 'rev_ram_tg_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Reflects sunlight cleanly on the highway',
    text: 'The way sunlight hits the carved Ram horns while driving creates an awesome metallic shimmer. Drivers behind me always take a second look.',
  },
  {
    id: 'rev_ram_tg_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Pop of detail against Granite Crystal metallic paint',
    text: 'Mounted this on my dark gray metallic tailgate. The bright polished silver scrollwork gives the tailgate a huge visual boost.',
  },
  {
    id: 'rev_ram_tg_10',
    author: 'Bryce H.',
    rating: 5,
    title: '10-minute tailgate installation',
    text: 'Warmed up the old plastic badge with a hair dryer, sawed off the old glue with fishing line, cleaned the area, and stuck this new metal badge right on. Took 10 minutes flat.',
  },
  {
    id: 'rev_ram_tg_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Symmetrical horn detailing on both sides',
    text: 'Looking close under shop lights, the horn spirals and facial relief lines are completely symmetrical and crisp across the whole emblem.',
  },
  {
    id: 'rev_ram_tg_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Fair price for genuine billet metalwork',
    text: '$285 is a fair price considering this is real carved metal designed to last as long as the truck itself. Great value for high-end customization.',
  },
  {
    id: 'rev_ram_tg_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Sits completely flush with tailgate body lines',
    text: 'The back plate is machined flat with zero warp, allowing it to rest completely flat against the tailgate metal without leaving ugly side gaps.',
  },
  {
    id: 'rev_ram_tg_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Cleans off effortlessly with detail spray',
    text: 'Dust and bug splatter wipe right off the high-gloss protective topcoat using just a microfiber towel and quick detailer.',
  },
  {
    id: 'rev_ram_tg_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Big talker at truck meets',
    text: 'Parked my Ram at a meetup and had several guys walk over to ask where I got the custom 3D engraved tailgate badge. Total home run.',
  },
  {
    id: 'rev_ram_tg_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Handles heavy highway winds without flex',
    text: 'Commute daily on the highway at 80 MPH in severe rain. The adhesive and heavy metal body remain rock-solid without any loosening.',
  },
  {
    id: 'rev_ram_tg_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom tailgate emblem',
    text: 'Artistic, rugged, and beautifully manufactured. Easily the best rear-end cosmetic upgrade available for Ram owners.',
  },
  {
    id: 'rev_ram_tg_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Resists high-pressure water jets',
    text: 'Wash my truck with a commercial pressure washer every weekend. No water creeps under the adhesive edges and the clear coat remains flawless.',
  },
  {
    id: 'rev_ram_tg_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Aggressive look with a touch of elegance',
    text: 'Maintains the bold, aggressive identity of the Ram emblem while adding an artistic engraved scroll pattern that elevates the whole truck.',
  },
  {
    id: 'rev_ram_tg_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Super fast shipping and great support',
    text: 'Order processed quickly and arrived in four days. Support answered my fitment question regarding my 2022 Ram 1500 within an hour.',
  },
  {
    id: 'rev_ram_tg_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered perimeter edge',
    text: 'The outer edge around the Ram head silhouette is smooth and chamfered, making it safe and easy to wash around without catching towels.',
  },
  {
    id: 'rev_ram_tg_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Instantly lifts truck aesthetic',
    text: 'Replaced my scratched stock emblem and it instantly made the back of the truck look newer and far more customized.',
  },
  {
    id: 'rev_ram_tg_23',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning badge, ensure paint prep is thorough',
    text: 'Product quality is easily 5 stars. Just make sure to thoroughly strip all old glue and wax off your tailgate paint so the 3M tape gets 100% adhesion.',
  },
  {
    id: 'rev_ram_tg_24',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber cloth handy',
    text: 'The glossy clear finish looks awesome! Keep a microfiber towel nearby during install to wipe off thumbprints from handling the metal piece.',
  },
  {
    id: 'rev_ram_tg_25',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, wish dental floss was included',
    text: 'Excellent emblem. Including a small strand of fishing line in the box to help saw off the stock factory plastic badge would be a great addition.',
  },
  {
    id: 'rev_ram_tg_26',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end product, fair price for custom metal',
    text: "$285 is a solid chunk of cash for a tailgate badge, but considering it's real carved billet metal with custom artwork, the price fits the quality.",
  },
  {
    id: 'rev_ram_tg_27',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Postal carrier had a slight 2-day delay, but the Ram badge arrived safely packed in thick foam and installed seamlessly.',
  },
  {
    id: 'rev_ram_tg_28',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and crisp contours',
    text: 'Engraving lines on the Ram face and horns are cut clean without burs. Fits flat inside the stamped tailgate recess.',
  },
  {
    id: 'rev_ram_tg_29',
    author: 'Drew P.',
    rating: 4,
    title: 'Alignment took steady hands',
    text: "The adhesive on the back grips instantly. Use painter's tape on the tailgate as an alignment guide before letting the tape touch the paint!",
  },
  {
    id: 'rev_ram_tg_30',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the tailgate a refined, show-truck look. The engraved metallic texture catches daylight really well.',
  },
  {
    id: 'rev_ram_tg_31',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the rear end. The billet metal feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_ram_tg_32',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish throughout',
    text: "High-grade materials and clean edge finishing. Very pleased with how this badge updated my Ram's tailgate.",
  },
  {
    id: 'rev_ram_tg_33',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires careful tape positioning',
    text: 'The emblem itself is beautifully crafted. However, because the pre-applied 3M tape is so strong, if you set it down slightly crooked, pulling it back up to re-align takes serious effort.',
  },
  {
    id: 'rev_ram_tg_34',
    author: 'Tyler G.',
    rating: 3,
    title: 'Removing OEM glue took some work',
    text: "Mounting the new billet badge took two minutes, but getting the stubborn factory glue off my '19 Ram tailgate took almost 20 minutes of rubbing with adhesive remover.",
  },
  {
    id: 'rev_ram_tg_35',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, steep price point',
    text: 'Impressive detail work without question, but $285 is a steep price for a tailgate badge. A luxury mod for show builds.',
  },
  {
    id: 'rev_ram_tg_36',
    author: 'Logan P.',
    rating: 3,
    title: 'Detail is subtle on overcast days',
    text: 'The engraving detail looks amazing in direct sunlight, but under heavy overcast skies or shadow, the fine cuts blend into a uniform chrome look from far away.',
  },
  {
    id: 'rev_ram_tg_37',
    author: 'Richie D.',
    rating: 2,
    title: 'Small peel on tape film inside box',
    text: 'The engraved metal Ram badge itself is top quality, but the red protective backing film over the rear tape had peeled back slightly inside the box and gathered a bit of dust. Cleaned it with alcohol and applied fresh tape before mounting.',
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
