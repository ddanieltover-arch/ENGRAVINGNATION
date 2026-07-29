/**
 * Reviews for: ford-f150-hand-engraved-mirror-caps
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ford-f150-hand-engraved-mirror-caps';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_f150_mc_01',
    author: 'Colton "FX4" R. (Verified Buyer)',
    rating: 5,
    title: 'Completely changes the side profile of the F-150',
    text: 'Replacing the painted plastic mirror caps with these hand-engraved metal ones transformed the side view of my truck. The depth of the scrollwork on both sides is stunning in daylight.',
    verified: true,
  },
  {
    id: 'rev_f150_mc_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Precision clips popped right into place',
    text: 'popped off my factory plastic caps with a trim tool and these snapped directly into the OEM clip slots. Fitment is completely flush along the entire mirror edge.',
  },
  {
    id: 'rev_f150_mc_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Matching pattern execution across both caps',
    text: 'Unboxed both driver and passenger caps and was relieved to see the pattern flow and engraving depth were 100% consistent across both sides.',
  },
  {
    id: 'rev_f150_mc_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC/hand relief work with zero burrs',
    text: "Installed this set on a client's 2021 F-150 build. Under shop lights, the cut edges are crisp, smooth, and free of any machine marks or sharp burs.",
  },
  {
    id: 'rev_f150_mc_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'UV clear layer holds up to desert driving',
    text: "Running these caps through three months of direct summer heat in Arizona. The protective coat hasn't yellowed, pitted, or peeled in the slightest.",
  },
  {
    id: 'rev_f150_mc_06',
    author: 'Logan "EcoBoost" M.',
    rating: 5,
    title: 'No wind whistle at high speeds',
    text: "Tested on long 80 MPH highway runs. Because they sit flush against the mirror housing, there's zero wind noise or vibration.",
  },
  {
    id: 'rev_f150_mc_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded packaging kept both pieces spotless',
    text: 'Delivered in a custom foam-cut box with protective film over both metallic faces. Came out in 100% mint condition.',
  },
  {
    id: 'rev_f150_mc_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches sunlight from every angle',
    text: 'The way the engraved cuts catch and reflect the sun as you pass by is incredible. Constant compliments at fuel stops.',
  },
  {
    id: 'rev_f150_mc_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on dark metallic paint',
    text: 'Mounted on my Agate Black F-150. The bright carved metal highlights make the mirrors pop off the doors immediately.',
  },
  {
    id: 'rev_f150_mc_10',
    author: 'Bryce H.',
    rating: 5,
    title: '15-minute driveway install',
    text: 'Used a plastic pry tool to release the stock cap tabs and clicked these in. Whole job took under 15 minutes for both sides.',
  },
  {
    id: 'rev_f150_mc_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Heavy metal quality you can feel',
    text: "These aren't thin plastic stick-ons. They feel substantial and heavy in hand, real metal built to handle road abuse.",
  },
  {
    id: 'rev_f150_mc_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every dollar of the $325 tag',
    text: '$325 for a full set of custom engraved billet mirror caps is an awesome price given the labor and machining involved.',
  },
  {
    id: 'rev_f150_mc_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Exact OEM contour matching',
    text: 'Curves match the factory Ford tow/street mirror housings down to the millimeter. Sits completely seamless.',
  },
  {
    id: 'rev_f150_mc_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Easy bug residue removal',
    text: 'The slick UV clear coat makes bug splatter cleanups easy. A quick spray of detailer and a microfiber rag wipes everything clean.',
  },
  {
    id: 'rev_f150_mc_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Huge hit at truck meets',
    text: 'Everyone who leans over to check out my interior notices these mirror caps first. Distinctive custom touch.',
  },
  {
    id: 'rev_f150_mc_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Sturdy back clip brackets',
    text: 'The clips on the back feel thick and resilient, not brittle like cheap plastic aftermarket parts that snap during install.',
  },
  {
    id: 'rev_f150_mc_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 exterior upgrade',
    text: 'Unique, stylish, and extremely well made. Easily one of the cleanest cosmetic mods for modern F-150s.',
  },
  {
    id: 'rev_f150_mc_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds firm through automatic car washes',
    text: 'Passed through touchless and brush car washes multiple times. Zero water penetration or clip looseness.',
  },
  {
    id: 'rev_f150_mc_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Cohesive match with engraved door handles',
    text: 'Tied these mirror caps in with my Engraving Nation door handle set. Unifies the entire side profile of the cab.',
  },
  {
    id: 'rev_f150_mc_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Quick shipping and great support',
    text: 'Shipped out promptly and arrived in four days. Support verified my F-150 mirror style beforehand to ensure exact fitment.',
  },
  {
    id: 'rev_f150_mc_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered perimeter edges',
    text: 'Outer border edges are smooth and chamfered nicely, preventing wash mitts from snagging during maintenance washes.',
  },
  {
    id: 'rev_f150_mc_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Gives the truck a show-vehicle feel',
    text: 'Small exterior details like this elevate the entire vehicle from a standard daily driver to a high-end show truck.',
  },
  {
    id: 'rev_f150_mc_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have detail for car show judges',
    text: "Fine details like engraved mirror caps grab judges' attention right away. Machining execution is top-shelf.",
  },
  {
    id: 'rev_f150_mc_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Looks amazing on Oxford White',
    text: 'The silver metallic scrollwork creates a clean, elegant contrast against bright white truck paint.',
  },
  {
    id: 'rev_f150_mc_25',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning caps, take your time unclipping factory set',
    text: "Product quality is easily 5 stars. Just take your time releasing the stock Ford plastic mirror tabs so you don't snap the plastic internal housing clips.",
  },
  {
    id: 'rev_f150_mc_26',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great finish, wipe down after handling',
    text: 'The clear coat finish looks amazing! Keep a microfiber towel nearby during install to wipe off oily thumbprints from handling the metal.',
  },
  {
    id: 'rev_f150_mc_27',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish a pry tool was included',
    text: 'Excellent caps. Including a basic plastic trim removal tool in the box to pop off the stock covers would make this package 10/10.',
  },
  {
    id: 'rev_f150_mc_28',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Awesome custom look, premium price',
    text: '$325 is a solid chunk of cash for mirror caps, but given you get a matching pair of genuine engraved billet metal covers, it matches the price.',
  },
  {
    id: 'rev_f150_mc_29',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Transit had a minor 2-day carrier delay, but the caps arrived safely packed in foam and installed seamlessly.',
  },
  {
    id: 'rev_f150_mc_30',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean contours',
    text: 'Scrollwork lines are cut clean without burs. Fits flat against the mirror frame edge.',
  },
  {
    id: 'rev_f150_mc_31',
    author: 'Drew P.',
    rating: 4,
    title: 'Passenger side clip needed a firm push',
    text: 'Driver side clicked in effortlessly, while the passenger side middle clip needed a firm palm press to seat completely into the housing.',
  },
  {
    id: 'rev_f150_mc_32',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end side profile upgrade',
    text: 'Brings a custom show-truck look to the side view. The engraved metallic texture catches daylight really well.',
  },
  {
    id: 'rev_f150_mc_33',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom builds',
    text: 'Adds great character to the doors. The billet metal feels heavy-duty and built to handle harsh highway conditions.',
  },
  {
    id: 'rev_f150_mc_34',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish on both caps',
    text: "High-grade materials and clean edge finishing throughout. Very pleased with how this pair upgraded my F-150's exterior.",
  },
  {
    id: 'rev_f150_mc_35',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Engraving detail is subtle in dim light',
    text: 'Craftsmanship is top notch up close. Just note that under heavy shade or overcast weather, the fine cuts blend into a silver tone from far away.',
  },
  {
    id: 'rev_f150_mc_36',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience when releasing factory caps',
    text: 'Mounting these new caps is fast, but removing the stubborn factory Ford plastic caps took 20 minutes of careful prying so nothing broke inside the mirror.',
  },
  {
    id: 'rev_f150_mc_37',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice pair, steep price point',
    text: 'Beautifully engraved caps without question, but $325 is a steep price for side mirror accents. A luxury mod for show builds.',
  },
  {
    id: 'rev_f150_mc_38',
    author: 'Sergio L.',
    rating: 3,
    title: 'Takes time to align bottom tabs',
    text: 'Cap quality is great, but getting the bottom alignment tab on the driver side cap to align took three attempts before it clicked in flush.',
  },
  {
    id: 'rev_f150_mc_39',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat imperfection on driver side corner',
    text: 'The artwork on both caps is gorgeous, but the driver side cap had a tiny clear coat run along the lower inner corner out of the box. Contacted customer service to arrange a quick replacement.',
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
