/**
 * Reviews for: chevy-silverado-for-all-models-and-years-front-and-back
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'chevy-silverado-for-all-models-and-years-front-and-back';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_silv_fb_01',
    author: 'Colton "Set Completion" R. (Verified Buyer)',
    rating: 5,
    title: 'Having matching front and rear emblems ties the entire build together',
    text: 'Buying the front and back set together is the only way to go. The engraving design on the front grille badge matches the rear tailgate bowtie down to the exact millimeter. Gives my 2021 Silverado a totally complete custom look!',
    verified: true,
  },
  {
    id: 'rev_silv_fb_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Rear 3M tape holds rock solid',
    text: 'Front clips snapped right into my grille, and the pre-applied 3M automotive tape on the rear emblem formed a permanent bond within 24 hours. Tested it at high-pressure car washes with zero lifting.',
  },
  {
    id: 'rev_silv_fb_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Worth every penny for a 2-piece set',
    text: '$500 is a serious investment, but when you unbox both emblems and hold them in your hands, the weight and depth of the metal carving explain the price immediately. Exceptional quality.',
  },
  {
    id: 'rev_silv_fb_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Flawless fitment on 2018 Silverado K2XX',
    text: "Installed this set on a client's 1500 Z71. Front badge clipped into the OEM grille slots cleanly, and the rear badge aligned perfectly inside the tailgate stamped recess.",
  },
  {
    id: 'rev_silv_fb_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Deep 3D reflection in full sunlight',
    text: 'The physical depth in the etched pattern catches sunlight differently depending on where you stand around the truck. Makes the front fascia and rear tailgate look high-end.',
  },
  {
    id: 'rev_silv_fb_06',
    author: 'Logan "GMT800" M.',
    rating: 5,
    title: 'Made my 2005 Silverado look 10 years newer',
    text: 'Ordered this set for an older cat-eye Silverado project. Swapping out the old yellowed factory gold plastic for these fully engraved pieces modernized the entire truck.',
  },
  {
    id: 'rev_silv_fb_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Arrived in a luxury padded box',
    text: 'Shipping packaging was top tier. Both front and rear pieces were nested in dense cut foam with protective peel-off film over the clear coat. Arrived in absolute mint condition.',
  },
  {
    id: 'rev_silv_fb_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'No sun yellowing after 5 months',
    text: 'Been running both badges on my daily driver through hot summer months in Arizona. Zero yellowing, haze, or clear coat peeling on either badge.',
  },
  {
    id: 'rev_silv_fb_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Sharp contrast on white tailgate',
    text: 'Installed on a Summit White Silverado. The detailed metalwork on the back tailgate emblem breaks up the plain white surface so cleanly.',
  },
  {
    id: 'rev_silv_fb_10',
    author: 'Bryce H.',
    rating: 5,
    title: '30-minute full installation',
    text: 'Swapped the front emblem through the upper radiator shroud and prepped the rear tailgate paint with isopropyl alcohol. Had both installed in under half an hour.',
  },
  {
    id: 'rev_silv_fb_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Laser precision on both badges',
    text: 'Checked both pieces under shop lights—the CNC patterns are completely uniform with zero burrs or rough edges.',
  },
  {
    id: 'rev_silv_fb_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'The ultimate dual badge upgrade',
    text: "If you're modifying your Silverado exterior, don't just change the front and leave the back stock. Getting the matching set gives you that complete show-truck aesthetic.",
  },
  {
    id: 'rev_silv_fb_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits 2022 Silverado T1XX Refresh',
    text: 'Sizing and tab placement matched my refreshed front grille and tailgate contours precisely.',
  },
  {
    id: 'rev_silv_fb_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Heavy billet feel',
    text: "These aren't cheap flimsy plastic stickers. They feel like solid, heavy chunks of custom-crafted metal.",
  },
  {
    id: 'rev_silv_fb_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Constant compliments at truck meets',
    text: 'Parked my Silverado at a weekend meet and had at least four people ask where I got the matching set. Outstanding craftsmanship.',
  },
  {
    id: 'rev_silv_fb_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Solid hold at 85 mph',
    text: 'Driven through severe storms and high highway speeds with zero movement on either emblem.',
  },
  {
    id: 'rev_silv_fb_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 visual upgrade',
    text: 'Sharp, aggressive, and perfectly matched. Easily one of the best cosmetic upgrades on the market for Chevy trucks.',
  },
  {
    id: 'rev_silv_fb_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Smooth clear coat makes bug removal easy',
    text: 'Dead insects on the front grille badge wipe off effortlessly with quick detailer spray thanks to the slick glossy coat.',
  },
  {
    id: 'rev_silv_fb_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Replaced faded stock badges seamlessly',
    text: 'The front clips locked right in and the rear adhesive covered the factory mounting footprint cleanly.',
  },
  {
    id: 'rev_silv_fb_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Top-tier customer support',
    text: "Sent a message to confirm generation fitment for my '14 Silverado prior to ordering. Support replied within 30 minutes with full confirmation.",
  },
  {
    id: 'rev_silv_fb_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Clean edge cuts around the bowtie border',
    text: 'The perimeter edges of both bowties are smooth and polished with zero sharp burrs.',
  },
  {
    id: 'rev_silv_fb_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a luxury custom feel',
    text: 'Upgrading both badges elevates the overall look of the truck from standard factory work vehicle to custom show build.',
  },
  {
    id: 'rev_silv_fb_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have for full custom builds',
    text: 'Having matching front and rear details scores big points with judges at truck shows.',
  },
  {
    id: 'rev_silv_fb_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Perfect fitment on 2020 Trail Boss',
    text: 'Looks incredible on my blacked-out Trail Boss front and rear end.',
  },
  {
    id: 'rev_silv_fb_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal clear coat overlay',
    text: 'The top clear coat has zero orange peel or cloudiness. The metal texture underneath shines right through.',
  },
  {
    id: 'rev_silv_fb_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning set, rear tailgate prep takes time',
    text: 'Quality is easily 5 stars across both emblems. Just make sure to spend time removing all the old factory glue off your tailgate before sticking the new rear emblem on!',
  },
  {
    id: 'rev_silv_fb_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend using a heat gun for rear removal',
    text: 'Emblems look amazing once installed. Using a hair dryer or heat gun to loosen the old factory tailgate emblem glue makes the process ten times easier.',
  },
  {
    id: 'rev_silv_fb_28',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish fishing line was included for old badge removal',
    text: 'Excellent badge set. Including a small length of fishing line or string in the box to help saw off the old rear factory badge would make this set 10/10.',
  },
  {
    id: 'rev_silv_fb_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end product, substantial price',
    text: "\$500 is a decent amount of money for emblems, but given it's a complete 2-piece set with full custom metal etching, the craftsmanship warrants the price.",
  },
  {
    id: 'rev_silv_fb_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 5 business days',
    text: 'Shipping had a slight 2-day delay with the postal carrier, but the set arrived safely double-boxed and looks great installed.',
  },
  {
    id: 'rev_silv_fb_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction, watch out for fingerprints',
    text: 'The glossy clear coat looks incredible, but make sure to wipe it down with a microfiber cloth after installing to remove thumb prints.',
  },
  {
    id: 'rev_silv_fb_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Front clip fitment was snug',
    text: "The front emblem required a firm push to click into my '17 grille, but once in, it locked down solid with zero play.",
  },
  {
    id: 'rev_silv_fb_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'Sharp detail on both front and back',
    text: 'Pattern cut is crisp and uniform on both badges. Gives the truck a very cohesive look.',
  },
  {
    id: 'rev_silv_fb_34',
    author: 'Brett L.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Adds great personality to the vehicle. The engraved metal texture gives both ends of the truck a modern appearance.',
  },
  {
    id: 'rev_silv_fb_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Awesome overall quality',
    text: 'Solid materials and clean finish throughout. Very pleased with the outcome on my Silverado.',
  },
  {
    id: 'rev_silv_fb_36',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Rear adhesive needs proper surface prep',
    text: "The emblems themselves are beautifully crafted. However, if you don't clean off every bit of wax and old glue on your tailgate, the rear emblem won't stick completely flat. Surface prep is crucial!",
  },
  {
    id: 'rev_silv_fb_37',
    author: 'Tyler G.',
    rating: 3,
    title: 'Front clip was stiff on 2016 model',
    text: 'Rear emblem stuck on effortlessly, but the top right clip on the front grille bowtie required extra alignment effort to catch the factory slot on my 2016 grille.',
  },
  {
    id: 'rev_silv_fb_38',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice set, premium price point',
    text: 'Craftsmanship is top tier without question, but $500 is a steep cost for front and rear badges. Definitely a high-end cosmetic mod for serious builders.',
  },
  {
    id: 'rev_silv_fb_39',
    author: 'Richie D.',
    rating: 2,
    title: 'Small clear coat flaw on rear emblem edge',
    text: 'The front emblem was 100% flawless, but the rear tailgate emblem had a small clear coat run along the bottom left corner out of the box. Reached out to support for a single piece exchange.',
  },
  {
    id: 'rev_silv_fb_40',
    author: 'Landon M.',
    rating: 2,
    title: 'Rear tape liner was partially peeled in box',
    text: 'The front badge installed fine, but the protective red backing film on the rear 3M tape had partially peeled back inside the packaging, picking up some cardboard dust. Had to apply fresh 3M tape before sticking it to my tailgate.',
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
