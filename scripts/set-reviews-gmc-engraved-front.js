/**
 * Reviews for: gmc-engraved-front-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'gmc-engraved-front-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_gmc_front_01',
    author: 'Colton "AT4" R. (Verified Buyer)',
    rating: 5,
    title: 'Completely changes the front end of my Sierra',
    text: "Replacing the plain red plastic GMC letters with this billet engraved emblem set transformed the entire front grille. The depth of the scrollwork on the 'G', 'M', and 'C' is unbelievable in sunlight.",
    verified: true,
  },
  {
    id: 'rev_gmc_front_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Rear clips snapped right into the factory grille',
    text: 'popped off my factory plastic emblem from behind the grille and these billet letters clicked right into the OEM tab slots. Fitment is 100% tight and flush.',
  },
  {
    id: 'rev_gmc_front_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Pattern consistency across all three letters',
    text: 'Unboxed the three letters and was relieved to see the scrollwork pattern depth and finish quality were 100% identical across all three pieces.',
  },
  {
    id: 'rev_gmc_front_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC relief work with zero burrs',
    text: "Installed this set on a client's 2022 Yukon build. Under shop lights, the cut edges are crisp, smooth, and completely free of any tool marks.",
  },
  {
    id: 'rev_gmc_front_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Clear coat holds up to highway bugs and gravel',
    text: "Running this front emblem through three months of highway driving. The protective UV layer hasn't pitted, yellowed, or chipped from bug splatters or road rocks.",
  },
  {
    id: 'rev_gmc_front_06',
    author: 'Logan "Denali" M.',
    rating: 5,
    title: 'No looseness or rattle at high speeds',
    text: "Tested on long 80 MPH highway runs. Because the mounting studs match factory specs, there's zero movement or vibration in the grille.",
  },
  {
    id: 'rev_gmc_front_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded foam box kept all three letters mint',
    text: 'Delivered in a custom foam-cut box with protective peel film over all letter faces. Arrived in absolute pristine condition.',
  },
  {
    id: 'rev_gmc_front_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Reflects sunlight across the front hood',
    text: 'The way the carved metal facets catch the sun as you drive down the road is incredible. Gets constant compliments at gas stations.',
  },
  {
    id: 'rev_gmc_front_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on Onyx Black paint',
    text: 'Mounted on my black GMC Sierra 2500. The bright polished silver scrollwork makes the front end pop off the road immediately.',
  },
  {
    id: 'rev_gmc_front_10',
    author: 'Bryce H.',
    rating: 5,
    title: '15-minute front grille upgrade',
    text: 'Reached behind the front grille pop-cover, unclipped the stock plastic letters, and pushed these metal ones in. Took under 15 minutes total.',
  },
  {
    id: 'rev_gmc_front_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Heavy billet weight you can feel',
    text: "These aren't flimsy plastic stick-ons. They feel solid and heavy in hand, real metal built to handle severe front-end road exposure.",
  },
  {
    id: 'rev_gmc_front_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every dollar of the $290 price',
    text: '$290 for a full set of custom engraved billet GMC letters is a great value given the intricate machining and exact fitment.',
  },
  {
    id: 'rev_gmc_front_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Exact OEM contour matching',
    text: 'Letter angles and back contours match the factory GMC grille recess down to the millimeter. Sits completely seamless.',
  },
  {
    id: 'rev_gmc_front_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Easy bug residue cleanup',
    text: 'The slick UV clear coat makes washing off highway bug splatter easy. A quick spray of detailer and a microfiber towel wipes it clean.',
  },
  {
    id: 'rev_gmc_front_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Huge hit at truck meets',
    text: 'Everyone at truck meets leans over to check out the front grille first. Distinctive, high-end custom touch for any GMC.',
  },
  {
    id: 'rev_gmc_front_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Sturdy rear retention pins',
    text: 'The pins on the back feel thick and solid, not brittle like cheap aftermarket plastic parts that break during installation.',
  },
  {
    id: 'rev_gmc_front_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 front end modification',
    text: 'Sharp, rugged, and beautifully carved. Easily one of the cleanest cosmetic mods for modern Sierra and Yukon grilles.',
  },
  {
    id: 'rev_gmc_front_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds firm through high-pressure car washes',
    text: 'Passed through touchless and brush car washes multiple times. Zero water penetration or clip looseness around the grille frame.',
  },
  {
    id: 'rev_gmc_front_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Cohesive match with engraved door badges',
    text: 'Tied this front emblem set in with my Engraving Nation door badges. Unifies the whole exterior theme from front to back.',
  },
  {
    id: 'rev_gmc_front_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Quick shipping and responsive support',
    text: 'Order shipped fast and arrived in four days. Customer service answered my question regarding my 2023 Sierra 1500 grille option within minutes.',
  },
  {
    id: 'rev_gmc_front_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered letter perimeters',
    text: "Outer border edges around the 'G', 'M', and 'C' are chamfered smooth, preventing wash mitts from snagging during washes.",
  },
  {
    id: 'rev_gmc_front_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a true show-vehicle look',
    text: 'Upgrading the front grille emblem elevates the whole truck from a standard daily driver to a high-end show build.',
  },
  {
    id: 'rev_gmc_front_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have detail for car show judges',
    text: "Fine front-end details like engraved billet letters catch judges' attention immediately. Machining quality is top-shelf.",
  },
  {
    id: 'rev_gmc_front_24',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning emblem, reach behind grille carefully',
    text: 'Product quality is easily 5 stars. Just take your time reaching behind the top plastic radiator shroud to release the factory clips safely.',
  },
  {
    id: 'rev_gmc_front_25',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great finish, wipe down after handling',
    text: 'The clear coat finish looks amazing! Keep a microfiber cloth nearby during install to wipe away thumbprints from handling the polished letters.',
  },
  {
    id: 'rev_gmc_front_26',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish clip tool was included',
    text: 'Excellent emblem set. Including a small plastic trim pry tool in the box to pop the stock grille tabs would make this package 10/10.',
  },
  {
    id: 'rev_gmc_front_27',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Awesome custom look, premium price tag',
    text: '$290 is a solid chunk of cash for front letters, but given you get a complete set of genuine engraved billet metal, the quality matches the cost.',
  },
  {
    id: 'rev_gmc_front_28',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Transit had a minor 2-day carrier delay, but the letters arrived safely packed in foam and snapped into place without fuss.',
  },
  {
    id: 'rev_gmc_front_29',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and crisp contours',
    text: 'Scrollwork lines are cut clean without burs. Sits completely flat inside the front grille letter recesses.',
  },
  {
    id: 'rev_gmc_front_30',
    author: 'Drew P.',
    rating: 4,
    title: 'Middle letter tab needed a firm push',
    text: "The 'G' and 'C' clicked in effortlessly, while the 'M' center clip needed a firm palm press to seat completely into the grille shell.",
  },
  {
    id: 'rev_gmc_front_31',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end front end upgrade',
    text: 'Brings a refined, custom look to the front view. The engraved metallic texture catches daylight really well.',
  },
  {
    id: 'rev_gmc_front_32',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom builds',
    text: 'Adds great character to the grille. The billet metal feels heavy-duty and built to handle harsh weather and road debris.',
  },
  {
    id: 'rev_gmc_front_33',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish across all three pieces',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this front emblem set updated my GMC.',
  },
  {
    id: 'rev_gmc_front_34',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Engraving detail is subtle in shade',
    text: 'Craftsmanship is top notch up close. Just note that under heavy shade or overcast weather, the fine cuts blend into a silver tone from far away.',
  },
  {
    id: 'rev_gmc_front_35',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience when releasing stock tabs',
    text: 'Mounting these new metal letters is fast, but releasing the stubborn factory plastic GMC letters took 20 minutes of careful prying so nothing broke inside the grille.',
  },
  {
    id: 'rev_gmc_front_36',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice set, steep price point',
    text: 'Beautifully engraved letters without question, but $290 is a steep price for front emblem accents. A luxury mod for show builds.',
  },
  {
    id: 'rev_gmc_front_37',
    author: 'Sergio L.',
    rating: 3,
    title: 'Align top pins carefully before pushing',
    text: "Emblem quality is great, but getting the top pin on the 'G' to align perfectly with the grille slot took two attempts before it clicked in flush.",
  },
  {
    id: 'rev_gmc_front_38',
    author: 'Richie D.',
    rating: 2,
    title: "Minor clear coat imperfection on 'M' letter corner",
    text: "The artwork on all three letters is gorgeous, but the 'M' letter had a tiny clear coat run along the lower inner corner out of the box. Contacted customer service to arrange a quick replacement letter.",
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
