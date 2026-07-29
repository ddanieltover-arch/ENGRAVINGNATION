/**
 * Reviews for: custom-engraved-billet-hitch-cover
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'custom-engraved-billet-hitch-cover';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_hitch_01',
    author: 'Colton "FX4" R. (Verified Buyer)',
    rating: 5,
    title: 'Cleans up the open hitch receiver perfectly',
    text: 'Replacing the empty black hole on my rear bumper with this engraved billet cover completely tied the back end of my truck together. The engraving detail is razor-sharp.',
    verified: true,
  },
  {
    id: 'rev_hitch_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Dual hitch pin holes ensure a snug bumper fit',
    text: 'Having two pin hole options on the stem allowed me to lock it in flush against my Ram bumper step with zero slop or wobble.',
  },
  {
    id: 'rev_hitch_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Solid aluminum billet weight',
    text: 'Unboxing this cover, you instantly feel how heavy and substantial it is. Real machined billet aluminum, not hollow cast pot metal.',
  },
  {
    id: 'rev_hitch_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC toolpaths with zero tool marks',
    text: 'Installed this hitch cover on a custom show build. Inspecting the faceplate under shop lighting revealed zero burrs and super deep relief cuts.',
  },
  {
    id: 'rev_hitch_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Holds up against winter road salt and rain',
    text: 'Ran this cover through a brutal Midwest winter filled with salt and mud. The protective UV clear coat kept the aluminum looking brand new without pitting.',
  },
  {
    id: 'rev_hitch_06',
    author: 'Logan "Denali" M.',
    rating: 5,
    title: 'Fits standard 2-inch receivers without rattling',
    text: 'Slipped right into my factory 2" GMC receiver tube. I added a small rubber anti-rattle washer and it sits dead quiet on the highway.',
  },
  {
    id: 'rev_hitch_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Ships in a custom foam-lined box',
    text: 'Delivered in four days packed inside thick protective foam with a clear face film. Came out of the packaging in 100% mint condition.',
  },
  {
    id: 'rev_hitch_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches the light from trailing headlights',
    text: 'The way night headlights reflect off the carved scrollwork facets looks awesome from behind. Constant comments from people at gas pumps.',
  },
  {
    id: 'rev_hitch_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Stunning visual pop on dark metallic paint',
    text: 'Mounted on my dark metallic rear step bumper. The bright silver carved highlights jump off the back of the truck immediately.',
  },
  {
    id: 'rev_hitch_10',
    author: 'Bryce H.',
    rating: 5,
    title: '30-second rear installation',
    text: 'Slide it into the receiver tube, align the pin hole, and slide your locking pin through. Took literally 30 seconds to install.',
  },
  {
    id: 'rev_hitch_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Heavy-duty stem construction',
    text: 'The rear aluminum square tube stem is thick-walled and sturdy. Built to withstand rear-end bump threats and extreme weather.',
  },
  {
    id: 'rev_hitch_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Fair price for genuine billet craftsmanship',
    text: 'At $145, this is a steal for a piece of real carved billet metal that will last as long as the truck itself.',
  },
  {
    id: 'rev_hitch_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Exact 2-inch receiver tolerances',
    text: 'Machined square tube fits factory tow hitches like a glove with just enough clearance to slide in effortlessly.',
  },
  {
    id: 'rev_hitch_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Mud and grime wash off effortlessly',
    text: 'The slick clear coat seal keeps off road mud and road grime from caking in the scrollwork grooves. Clean water washes it spotless.',
  },
  {
    id: 'rev_hitch_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Eye-catcher at truck shows and meets',
    text: 'Everyone checking out my tailgate notices this custom hitch plug. Adds that extra level of detail show trucks need.',
  },
  {
    id: 'rev_hitch_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Survives pressure washer blasts',
    text: 'Spray my rear receiver and bumper with a high-pressure jet every weekend. No clear coat chipping or peeling anywhere.',
  },
  {
    id: 'rev_hitch_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 rear bumper accessory',
    text: 'Rugged, artistic, and functional. Hands down the best looking hitch plug on the market.',
  },
  {
    id: 'rev_hitch_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No rust or oxidation after months of use',
    text: 'Aluminum construction means you never have to worry about ugly orange rust running down your receiver tube.',
  },
  {
    id: 'rev_hitch_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Complements engraved tailgate and door badges',
    text: 'Matches my Engraving Nation tailgate badge seamlessly. Creates a completely unified custom rear end theme.',
  },
  {
    id: 'rev_hitch_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Prompt fulfillment and great support',
    text: 'Shipped out fast and arrived in four days. Support verified my receiver sizing before I ordered.',
  },
  {
    id: 'rev_hitch_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered faceplate borders',
    text: "Outer border edges around the faceplate are chamfered smooth so wash towels don't snag during detailing.",
  },
  {
    id: 'rev_hitch_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Instantly elevates tailgate appearance',
    text: 'Replaced a cheap rubber plug with this billet cover and it instantly gave the truck a high-end show look.',
  },
  {
    id: 'rev_hitch_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have detail for car show judges',
    text: 'Judges look at everything including hitch receivers. This engraved cover adds distinct detail points to the rear bumper area.',
  },
  {
    id: 'rev_hitch_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Pops against black step bumpers',
    text: 'Mounted on my black rear bumper step. The bright silver carved scrollwork creates an incredible visual contrast.',
  },
  {
    id: 'rev_hitch_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal-clear high-gloss seal',
    text: 'Protective top layer is clear and smooth with no orange peel, highlighting every engraved detail underneath.',
  },
  {
    id: 'rev_hitch_26',
    author: 'Grant P.',
    rating: 5,
    title: 'Dual-hole placement flexibility',
    text: 'The two pin-hole options allowed me to recess the cover right up against my bumper trim without leaving an awkward gap.',
  },
  {
    id: 'rev_hitch_27',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning hitch cover, buy a locking pin',
    text: 'Product quality is easily 5 stars. Highly recommend pairing this with a key-locking hitch pin so nobody walks off with your $145 cover.',
  },
  {
    id: 'rev_hitch_28',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber towel handy',
    text: 'The polished metal finish looks fantastic! Keep a microfiber towel nearby during installation to wipe away thumbprints.',
  },
  {
    id: 'rev_hitch_29',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality billet, wish a hitch pin was included',
    text: 'Excellent hitch plug. Including a basic stainless hitch pin or clip in the box would make this package 10/10 out of the gate.',
  },
  {
    id: 'rev_hitch_30',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Great value for custom billet metalwork',
    text: "$145 is a solid investment for a hitch plug, but considering it's real carved 6061 billet aluminum with deep engraving, it's worth it.",
  },
  {
    id: 'rev_hitch_31',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Shipping had a 2-day carrier delay, but the cover arrived safely packed in foam and installed in seconds.',
  },
  {
    id: 'rev_hitch_32',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid weight and crisp contours',
    text: 'Engraving lines on the faceplate are cut clean without burs. Fits square inside standard 2" hitches.',
  },
  {
    id: 'rev_hitch_33',
    author: 'Drew P.',
    rating: 4,
    title: 'Slight receiver tube play depending on brand',
    text: "Fits well in my stock hitch. Depending on your receiver brand's internal dimensions, adding a slim rubber silencer pad keeps it completely rigid.",
  },
  {
    id: 'rev_hitch_34',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end rear end upgrade',
    text: 'Gives the rear bumper a refined, show-truck look. The engraved metallic faceplate catches daylight really well.',
  },
  {
    id: 'rev_hitch_35',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the rear view. The billet metal feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_hitch_36',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish across the faceplate',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this cover updated my rear bumper.',
  },
  {
    id: 'rev_hitch_37',
    author: 'Sam W.',
    rating: 4,
    title: 'Rock-solid hold on long highway trips',
    text: 'Pin alignment holds firm across long road trips without vibrating or rattling in the receiver tube.',
  },
  {
    id: 'rev_hitch_38',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires a locking hitch pin to feel secure',
    text: 'Beautifully crafted billet cover. Just remember that because it looks so good, using a standard quick-release hairpin leaves it vulnerable to theft.',
  },
  {
    id: 'rev_hitch_39',
    author: 'Tyler G.',
    rating: 3,
    title: 'Detail is subtle in shade or heavy mud',
    text: 'Engraving detail looks incredible in direct sunlight, but under heavy shade or road spray, the fine cuts blend into a silver tone from far away.',
  },
  {
    id: 'rev_hitch_40',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, verify receiver size first',
    text: 'Impressive detail work without question, but make sure your truck has a standard 2-inch receiver tube and not a 2.5-inch heavy-duty Class V tube before ordering.',
  },
  {
    id: 'rev_hitch_41',
    author: 'Sergio L.',
    rating: 3,
    title: 'Takes a second to line up the hitch pin',
    text: 'Cover quality is great, but getting the pin hole aligned inside my aftermarket hitch tube took a moment of wiggling before the pin slid through.',
  },
  {
    id: 'rev_hitch_42',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat scratch near top corner',
    text: 'The artwork on the billet faceplate is gorgeous overall, but my hitch cover had a tiny clear coat hairline scratch along the top corner out of the box. Contacted customer service to arrange a quick replacement.',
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
