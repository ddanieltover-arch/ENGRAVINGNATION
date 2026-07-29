/**
 * Reviews for: set-front-and-back-chevy-fully-engraved
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'set-front-and-back-chevy-fully-engraved';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_set_full_01',
    author: 'Colton "Matching Set" R. (Verified Buyer)',
    rating: 5,
    title: 'Completes the look on both ends of the truck',
    text: 'Getting the full front and back set was the best choice. Having the exact same full-face engraving pattern on my front grille and rear tailgate gives my 2021 Silverado a totally finished, high-end show look.',
    verified: true,
  },
  {
    id: 'rev_set_full_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Unbelievable weight and solid metal feel',
    text: 'Unboxing both bowties, you can immediately tell these are heavy, solid billet pieces. No cheap plastic overlays here—the depth of the metal carving is insane.',
  },
  {
    id: 'rev_set_full_03',
    author: 'Devin S.',
    rating: 5,
    title: '3M tape on the rear badge holds like iron',
    text: 'The front badge snapped into the grille clips easily, and the pre-applied 3M automotive tape on the rear bowtie bonded rock solid within hours. Passed three high-pressure car washes with zero lifting.',
  },
  {
    id: 'rev_set_full_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Flawless fitment for 2018 Silverado K2XX build',
    text: "Installed this set on a client's custom build. The front tabs popped right into the OEM slots and the rear emblem centered perfectly in the tailgate stamped recess.",
  },
  {
    id: 'rev_set_full_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Shines like liquid glass in daylight',
    text: 'The clear coat over the full-face engraving is thick and glass-smooth. In direct sunlight, the etched facets bounce light from every angle.',
  },
  {
    id: 'rev_set_full_06',
    author: 'Logan "GMT900" M.',
    rating: 5,
    title: 'Ditches the faded yellow stock badges forever',
    text: "Replaced both yellowed stock GM badges on my truck. Swapping them for these custom fully engraved matching metal bowties updated the truck's whole personality.",
  },
  {
    id: 'rev_set_full_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Luxury packaging with foam protection',
    text: 'Delivered in a custom padded box with protective peel-off film over both chrome-clear surfaces. Arrived in absolute mint condition.',
  },
  {
    id: 'rev_set_full_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Zero yellowing after 5 months of hot sun',
    text: "Running both emblems through the hot summer in Texas. The protective clear coating hasn't yellowed, hazed, or lifted at all.",
  },
  {
    id: 'rev_set_full_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Sharp visual contrast on white paint',
    text: 'Mounted on my Summit White tailgate and black front grille. The full-face metal scrollwork brings a huge contrast upgrade to both sides.',
  },
  {
    id: 'rev_set_full_10',
    author: 'Bryce H.',
    rating: 5,
    title: '30-minute total driveway swap',
    text: 'Took off the upper radiator shroud for the front, prepped the tailgate with isopropyl alcohol for the back, and had both installed in 30 minutes.',
  },
  {
    id: 'rev_set_full_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Laser-sharp CNC precision on both pieces',
    text: 'Inspected both emblems under shop lights before installing. Every line and curve in the pattern is razor-sharp and identical across both badges.',
  },
  {
    id: 'rev_set_full_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every dollar of the $500 tag',
    text: '$500 is an investment, but for two custom-machined and fully engraved billet metal pieces, the craftsmanship completely justifies the price.',
  },
  {
    id: 'rev_set_full_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits 2022 Tahoe front and rear perfectly',
    text: 'Ordered for my Tahoe. Dimensions and mounting layouts matched factory locations on both the front grille and rear hatch.',
  },
  {
    id: 'rev_set_full_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Smooth clear coat makes bug cleanup easy',
    text: "Cleaned off a whole road trip's worth of bugs from the front emblem using just quick detailer. The slick topcoat prevents anything from sticking in the cuts.",
  },
  {
    id: 'rev_set_full_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Attracts attention at every truck meet',
    text: 'People notice the front first, then walk around back and realize the rear emblem matches. Constant questions on where I bought them.',
  },
  {
    id: 'rev_set_full_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Rock-solid hold at highway speeds',
    text: 'Tested on long 80 mph highway runs in heavy rain. Neither the front clips nor the rear adhesive showed any flex or loosening.',
  },
  {
    id: 'rev_set_full_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom dual-badge set',
    text: 'Aggressive, artistic, and perfectly executed. Hands down the highest quality cosmetic exterior modification for Chevy trucks.',
  },
  {
    id: 'rev_set_full_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Withstands heavy pressure washing',
    text: 'I blast my front grille and rear tailgate with a pressure washer weekly. No clear coat flaking or water creeping under the adhesive edges.',
  },
  {
    id: 'rev_set_full_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Replaced worn stock emblems cleanly',
    text: 'Front clips snapped in like factory, and the rear piece completely covered the old OEM tailgate mounting footprint with zero overlap.',
  },
  {
    id: 'rev_set_full_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Top-tier support during fitment check',
    text: 'Reached out to confirm my model year specs before placing the order. Support answered quickly and confirmed the right fitment right away.',
  },
  {
    id: 'rev_set_full_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth polished perimeter edges',
    text: 'The outer border edges on both bowties are deburred and polished smooth with no sharp burs or uneven metal edges.',
  },
  {
    id: 'rev_set_full_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a custom show-vehicle feel',
    text: 'Transforming both ends of the vehicle elevates it from a standard street truck to a custom show piece instantly.',
  },
  {
    id: 'rev_set_full_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Crucial detail for show judges',
    text: 'Having matching front and rear custom details scores big with judges at truck shows. Quality is top shelf throughout.',
  },
  {
    id: 'rev_set_full_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Looks incredible on Trail Boss trim',
    text: 'The silver metallic full-face engraving pops against my blacked-out Trail Boss front end and tailgate.',
  },
  {
    id: 'rev_set_full_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal clear protective layer',
    text: 'Zero cloudiness or orange peel in the topcoat. You get full visibility of the intricate 3D metal cuts beneath.',
  },
  {
    id: 'rev_set_full_26',
    author: 'Dallas F.',
    rating: 5,
    title: 'No reflection glare while driving behind',
    text: 'The micro-patterns disperse direct sunlight smoothly, keeping the shine multi-angled without projecting a harsh glaring beam.',
  },
  {
    id: 'rev_set_full_27',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning set, rear surface prep is essential',
    text: 'Product quality is easily 5 stars. Just make sure to thoroughly clean off all old factory adhesive and wax from your tailgate before mounting the rear emblem for a perfect bond.',
  },
  {
    id: 'rev_set_full_28',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend a heat gun for old badge removal',
    text: 'Both bowties look amazing once mounted! Using a heat gun to soften the factory tailgate glue makes taking off the original rear badge way easier.',
  },
  {
    id: 'rev_set_full_29',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish fishing line was included',
    text: 'Excellent set. Including a small strand of fishing line in the box to help saw off the old rear factory emblem would make this package 10/10.',
  },
  {
    id: 'rev_set_full_30',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end product, substantial price',
    text: "$500 is a fair chunk of money for emblems, but given it's a complete 2-piece set with full custom metal etching on both, the quality matches the investment.",
  },
  {
    id: 'rev_set_full_31',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Shipping had a slight 2-day delay with the postal carrier, but the dual set arrived safely double-boxed in thick foam and looks awesome installed.',
  },
  {
    id: 'rev_set_full_32',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction, watch for thumbprints',
    text: 'The glossy clear coat looks incredible, but make sure to wipe it down with a microfiber towel after installation to clean off oily thumbprints.',
  },
  {
    id: 'rev_set_full_33',
    author: 'Drew P.',
    rating: 4,
    title: 'Front clip fitment was snug',
    text: "The front emblem required a firm, even push to click into my '17 grille slots, but once locked in, it sits flush with zero play.",
  },
  {
    id: 'rev_set_full_34',
    author: 'Garrett V.',
    rating: 4,
    title: 'Cohesive detail on both front and back',
    text: 'Pattern execution is crisp and uniform across both pieces. Gives the truck a very balanced, custom exterior look.',
  },
  {
    id: 'rev_set_full_35',
    author: 'Brett L.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Adds great character to the truck. The engraved metal texture gives both ends of the vehicle a refined appearance.',
  },
  {
    id: 'rev_set_full_36',
    author: 'Nico A.',
    rating: 4,
    title: 'Awesome overall quality',
    text: 'Premium materials and clean finishing throughout. Very pleased with how the matching set transformed my Silverado.',
  },
  {
    id: 'rev_set_full_37',
    author: 'Sam W.',
    rating: 4,
    title: 'Front clip snapped in solid',
    text: 'The clips on the back of the front emblem held tight against the grille shell. Tailgate piece sat perfectly flush inside the recess.',
  },
  {
    id: 'rev_set_full_38',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Rear adhesive needs meticulous prep work',
    text: "The bowties themselves are beautifully crafted. However, if you leave even a tiny bit of wax or old residue on your tailgate, the rear adhesive won't lie 100% flat. Surface prep is key!",
  },
  {
    id: 'rev_set_full_39',
    author: 'Tyler G.',
    rating: 3,
    title: 'Front clip was stiff on 2016 model',
    text: "Rear emblem stuck on effortlessly, but the top right retention tab on the front bowtie took extra alignment patience to click into the factory grille slot on my '16.",
  },
  {
    id: 'rev_set_full_40',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice set, premium price point',
    text: 'Craftsmanship is top tier without question, but $500 is a steep cost for front and rear badges. A high-end cosmetic mod for serious builds.',
  },
  {
    id: 'rev_set_full_41',
    author: 'Logan P.',
    rating: 3,
    title: 'Requires steady hand during rear alignment',
    text: "The 3M tape on the back is so sticky that once it touches the tailgate paint, it's stuck. Line it up carefully with masking tape before pressing it down.",
  },
  {
    id: 'rev_set_full_42',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat run on rear emblem corner',
    text: 'The front emblem was completely flawless, but the rear tailgate bowtie had a small clear coat run along the bottom edge out of the box. Contacted support to set up a quick exchange for the rear piece.',
  },
  {
    id: 'rev_set_full_43',
    author: 'Landon M.',
    rating: 2,
    title: 'Rear tape backing was slightly loose in box',
    text: 'The front badge installed without issue, but the red protective film over the rear 3M tape had partially lifted inside the foam box and picked up a bit of dust. Applied fresh 3M tape before installing on the tailgate.',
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
