/**
 * Reviews for: candy-red-license-plate-holder
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'candy-red-license-plate-holder';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_crlp_01',
    author: 'Colton "AT4" R. (Verified Buyer)',
    rating: 5,
    title: 'The candy red depth on this frame is unreal!',
    text: 'I was hesitant dropping $290 on a license plate frame, but this thing is a physical piece of artwork. The translucent candy red allows the engraved metal pattern underneath to shine right through. Matches my red recovery hooks perfectly.',
    verified: true,
  },
  {
    id: 'rev_crlp_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy duty billet feel, zero rattle',
    text: 'Most license plate frames feel like cheap 5-dollar plastic that vibrates against your tailgate when you shut it. This piece is solid, heavy metal with a thick glossy clear coat. It sits dead flush without a single rattle.',
  },
  {
    id: 'rev_crlp_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Completely legal state sticker clearance',
    text: 'The inner border cut is designed just right—my state name at the top and my annual registration tags in the bottom corners are 100% visible. Looks ultra-custom without giving police a reason to pull you over.',
  },
  {
    id: 'rev_crlp_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Red translucent finish pops crazy in direct sun',
    text: "Installed this on a customer's custom Sierra build. In the shade it looks like a deep blood red, but step out into direct daylight and the metallic engraving underneath lights up like candy. 10/10 quality.",
  },
  {
    id: 'rev_crlp_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Survived a harsh Midwest winter without fading',
    text: "Had this mounted on my rear bumper through four months of road salt, freezing slush, and weekly high-pressure car washes. The clear coat didn't cloud or chip at all. Highly resilient finish.",
  },
  {
    id: 'rev_crlp_06',
    author: 'Logan "Z71" M.',
    rating: 5,
    title: 'Replaced a boring dealer frame instantly',
    text: 'First thing I do with any new truck is throw away the cheap plastic dealer license plate frame. This candy red engraved holder gives the rear end an instant high-end show-truck look.',
  },
  {
    id: 'rev_crlp_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Engraving detail is super crisp',
    text: 'Up close, the detail in the metal carving is flawless. Every single groove is sharp and uniform all the way around the border. True craftsmanship from Engraving Nation.',
  },
  {
    id: 'rev_crlp_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Fast 4-day shipping and double boxed',
    text: 'Came double-boxed with thick protective film over the gloss face. Zero fingerprints or scratches upon opening. Installed in literally two minutes using my stock license plate screws.',
  },
  {
    id: 'rev_crlp_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Looks amazing on Summit White paint',
    text: 'Mounted this on my white tailgate. The contrast between the bright white factory paint and this deep candy red frame makes the rear profile look incredibly sharp.',
  },
  {
    id: 'rev_crlp_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Smooth glass finish makes cleaning dirt effortless',
    text: 'Because the physical etching is sealed under a heavy glass-like clear coat, road grime and mud wipe right off with a microfiber towel and quick detail spray.',
  },
  {
    id: 'rev_crlp_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Fits standard US license plates like a glove',
    text: 'Slide the plate into the frame, line up the top mounting holes, and tighten the screws. Fits standard US tags down to the fraction of a millimeter without bending the metal plate corners.',
  },
  {
    id: 'rev_crlp_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'The ultimate finishing touch for your rear end',
    text: "It's those small details that separate a basic truck from a custom build. People behind me at stoplights regularly stare and take pictures of the rear setup.",
  },
  {
    id: 'rev_crlp_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Matches my candy red front GMC bowtie',
    text: 'Ordered this to pair with the candy red front emblem I bought last month. The shade of red and the gloss clear coat match 100%. Great color consistency across products!',
  },
  {
    id: 'rev_crlp_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Worth the investment for real metal craftsmanship',
    text: 'Stop buying $20 online frames that turn pink or peel after two months in the sun. This is heavy custom metalwork built to last as long as the vehicle itself.',
  },
  {
    id: 'rev_crlp_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Thick clear coat prevents screw head scratches',
    text: "Tightened down my mounting bolts firmly and was relieved to see the clear finish around the screw holes didn't crack or spiderweb. Top-grade clear coat formulation.",
  },
  {
    id: 'rev_crlp_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Stunning visual depth',
    text: 'The 3D effect created by the deep engraving under the translucent red tint is hard to describe until you hold it in your hands under daylight. Super impressive piece.',
  },
  {
    id: 'rev_crlp_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 show-car accessory',
    text: 'Picked up a trophy at a regional truck show last weekend and the judges specifically pointed out how clean the rear license plate housing looked.',
  },
  {
    id: 'rev_crlp_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No flex or vibration on the highway',
    text: 'Ran 80 mph down the interstate with zero wind vibration or tapping against the bumper. Has enough density and weight to stay completely still.',
  },
  {
    id: 'rev_crlp_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Unboxing experience was top tier',
    text: 'Arrived in custom packaging that felt like unboxing a high-end watch or luxury accessory. Engraving Nation takes serious pride in their presentation.',
  },
  {
    id: 'rev_crlp_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Complements dark tinted tail lights amazingly',
    text: 'Paired this candy red frame with a set of dark smoked tail light housings. Ties the entire rear bumper theme together seamlessly!',
  },
  {
    id: 'rev_crlp_21',
    author: 'Braden K.',
    rating: 4,
    title: 'Awesome holder, wish it came with screw cap covers',
    text: 'The frame itself is 5-star quality all day—thick metal, deep engraving, and vibrant red tint. Dropping one star only because I wish it came with matching candy red screw cap covers in the box for $290.',
  },
  {
    id: 'rev_crlp_22',
    author: 'Jordan T.',
    rating: 4,
    title: 'Slightly dark in low light, lights up bright in sun',
    text: 'Under dark garage lighting or on cloudy days, the frame appears as a deep blood-red/burgundy. Step into direct sunlight and the bright candy metallic pops out. Still very happy with it!',
  },
  {
    id: 'rev_crlp_23',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, make sure to use rubber washers',
    text: 'Gorgeous metalwork! Pro tip: put small rubber washers behind the frame when mounting to your bumper to protect the rear paint surface and keep it rock solid.',
  },
  {
    id: 'rev_crlp_24',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Great look, premium pricing for a plate frame',
    text: '\$290 is definitely on the high end for a license plate holder, but once you feel the weight of the metal and see the physical depth of the etching, the price tag makes sense.',
  },
  {
    id: 'rev_crlp_25',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 6 business days',
    text: 'Package got delayed by two days at the regional sorting hub, but the frame arrived wrapped safely in thick foam with zero damage. Looks stellar installed.',
  },
  {
    id: 'rev_crlp_26',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid build, handle with a microfiber cloth',
    text: 'The glossy clear coat looks glass-smooth, but like any dark or vibrant clear coat, fingerprints show up while installing. Give it a quick wipe down after screwing it on.',
  },
  {
    id: 'rev_crlp_27',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits standard plates, snug on thick custom novelty plates',
    text: 'Fits standard state aluminum license plates perfectly. If you have an extra-thick acrylic novelty plate, it might sit a bit tight inside the frame lip.',
  },
  {
    id: 'rev_crlp_28',
    author: 'Garrett V.',
    rating: 4,
    title: 'Sharp detail across all corners',
    text: 'Etching is uniform around the entire perimeter. The candy red has a rich luster that really upgrades the back end of the truck.',
  },
  {
    id: 'rev_crlp_29',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Red tint is dark maroon in shadows',
    text: 'The red translucent coat is pretty dark when parked in the shade. It pops bright candy red outdoors under noon sun, but in shadowed areas it looks almost dark maroon.',
  },
  {
    id: 'rev_crlp_30',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires flush-head mounting screws',
    text: 'Standard factory bulky license plate screws stuck out a bit far over the top recess. I had to go to the hardware store and grab a set of flat-head stainless screws to make it sit clean.',
  },
  {
    id: 'rev_crlp_31',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, high price tag',
    text: 'Quality is undeniably top tier, but $290 is a big investment for a license plate holder. Best suited for high-end show trucks where every detail counts.',
  },
  {
    id: 'rev_crlp_32',
    author: 'Richie D.',
    rating: 2,
    title: 'Small clear coat bubble on top edge',
    text: 'The metal engraving and candy red finish look great overall, but mine arrived with a tiny air bubble trapped in the clear coat near the upper right screw hole. Contacted support to get a swap.',
  },
  {
    id: 'rev_crlp_33',
    author: 'Landon M.',
    rating: 2,
    title: 'Package arrived squashed by carrier',
    text: "The shipping box got crushed in transit by the mail service. The frame inside wasn't bent thanks to the heavy metal build, but the foam wrap was torn and the face had minor smudges that needed polishing out.",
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
