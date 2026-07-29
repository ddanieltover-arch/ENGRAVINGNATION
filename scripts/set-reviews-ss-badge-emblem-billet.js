/**
 * Reviews for: ss-badge-emblem-billet
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ss-badge-emblem-billet';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_ss_01',
    author: 'Brandon "Super Sport" M. (Verified Buyer)',
    rating: 5,
    title: 'Gives the SS badge a whole new level of class',
    text: 'The stock plastic SS badges don\'t even compare. The detailed scrollwork carved around the bold "SS" letters turns an iconic muscle badge into an absolute work of art.',
    verified: true,
  },
  {
    id: 'rev_ss_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy billet aluminum with zero hollow feel',
    text: "Unboxing this emblem, you notice the weight instantly. It's a solid piece of carved metal with thick, smooth edges that sit dead flush against the panel.",
  },
  {
    id: 'rev_ss_03',
    author: 'Devin S.',
    rating: 5,
    title: '3M tape locked on like concrete',
    text: "Prepped my trunk lid with isopropyl alcohol, peeled the red backing off, and pressed it down. It's been through five car washes already and hasn't budged a millimeter.",
  },
  {
    id: 'rev_ss_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Flawless CNC precision on the lettering',
    text: 'Ordered a pair for a custom Camaro build in our shop. The letter outlines are sharp, straight, and beautifully accented by the background relief cuts. Zero tool marks.',
  },
  {
    id: 'rev_ss_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Gloss finish stands up to harsh sun',
    text: 'Had this mounted on my grille for three months in Florida weather. The clear coat layer is thick and clear—no yellowing, hazing, or water spotting underneath.',
  },
  {
    id: 'rev_ss_06',
    author: 'Logan "SS Sedan" M.',
    rating: 5,
    title: 'Replaced cheap plastic OEM badges cleanly',
    text: 'Took off the peeling factory plastic SS badge on my trunk. This billet replacement covers the stock footprint perfectly and completely elevates the rear end of the car.',
  },
  {
    id: 'rev_ss_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded jewelry-style packaging',
    text: 'Delivered in a custom foam-lined box with a protective clear peel-off layer. Came out of the box in 100% pristine, show-ready condition.',
  },
  {
    id: 'rev_ss_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches every bit of sunlight on the street',
    text: 'When the sun hits the engraved facets of the SS letters, it creates an awesome chrome-like sparkle. Get asked where I bought it constantly.',
  },
  {
    id: 'rev_ss_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Looks insane against dark metallic paint',
    text: "Mounted on my dark gray metallic fender. The polished metal contrast brings out the lines of the car without looking tacky or gaudy.",
  },
  {
    id: 'rev_ss_10',
    author: 'Bryce H.',
    rating: 5,
    title: '5-minute install on the front grille',
    text: 'Used the included mounting hardware for my mesh grille. Snugged it up behind the grille bars with a small wrench and had it finished in under five minutes.',
  },
  {
    id: 'rev_ss_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Seamless bevels on the letter edges',
    text: "Examining the edges under bright shop lighting shows perfect chamfered borders around each 'S'. High-end machining work through and through.",
  },
  {
    id: 'rev_ss_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Great price for true billet craftsmanship',
    text: '$185 is a steal for genuine, carved billet aluminum with custom engraving. Adds instant show-car quality to any SS vehicle.',
  },
  {
    id: 'rev_ss_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect scale for trunk or fender mounting',
    text: "Sizing matches factory SS proportions spot on. Doesn't look awkwardly big or tiny whether you stick it on the trunk lid, fender, or front grille.",
  },
  {
    id: 'rev_ss_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Cleans off easily with detail spray',
    text: 'Road dust and bug splatters wipe right off the smooth clear-coated face using a basic microfiber rag and quick detailer.',
  },
  {
    id: 'rev_ss_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Huge hit at the local muscle car meets',
    text: 'Everyone at the Friday night cruise-in noticed the custom scrollwork on the SS logo right away. Outstanding detail work.',
  },
  {
    id: 'rev_ss_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Holds firm at 85+ MPH highway speeds',
    text: 'Tested on multiple high-speed highway commutes in heavy rain. The mounting mechanism holds rock solid with zero flex or play.',
  },
  {
    id: 'rev_ss_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom badge upgrade',
    text: 'Crisp, classy, and extremely well manufactured. Easily one of the simplest ways to stand out from stock SS builds.',
  },
  {
    id: 'rev_ss_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No edge lifting after pressure washing',
    text: 'Pressure wash my car weekly. The seal around the emblem perimeter holds water out completely with no lifting at the corners.',
  },
  {
    id: 'rev_ss_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Subtle luxury feel for a performance badge',
    text: 'Keeps the aggressive heritage of the SS logo while giving it an artistic, high-end engraved finish. Perfect balance.',
  },
  {
    id: 'rev_ss_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Fast shipping and great communication',
    text: 'Ordered on Monday and had it delivered by Thursday afternoon. Packaged safely in thick foam with zero issues.',
  },
  {
    id: 'rev_ss_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth backing plate for flush stick-on',
    text: 'The back side of the emblem is machined flat, allowing the adhesive layer to contact the body panel uniformly with no gaps.',
  },
  {
    id: 'rev_ss_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Ties in great with other billet accessories',
    text: 'Paired this SS badge with engraved billet interior accents and it unifies the entire custom theme seamlessly.',
  },
  {
    id: 'rev_ss_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Must-have detail for car shows',
    text: 'Small details like custom engraved emblems earn extra points with judges. Quality is top-tier from every angle.',
  },
  {
    id: 'rev_ss_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Looks amazing on black paint',
    text: 'The polished metallic scrollwork against glossy black paint makes the SS letters pop off the rear tailgate like crazy.',
  },
  {
    id: 'rev_ss_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal clear protective top layer',
    text: 'The protective layer is crystal clear without any cloudiness, letting the intricate 3D metal cuts beneath reflect light cleanly.',
  },
  {
    id: 'rev_ss_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning badge, paint prep is critical',
    text: 'Product quality is easily 5 stars. Just make sure to thoroughly strip off any old wax or polish on your paint before applying the 3M tape to get maximum stickiness.',
  },
  {
    id: 'rev_ss_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber towel handy',
    text: 'The shiny clear coat looks incredible! Keep a soft cloth nearby during install so you can wipe off oily thumbprints from handling the metal.',
  },
  {
    id: 'rev_ss_28',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish masking tape was included',
    text: "Excellent badge. Including a small strip of painter's alignment tape in the package to help level it out before pressing would be a nice touch.",
  },
  {
    id: 'rev_ss_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end product, fair price for custom metal',
    text: "$185 is a solid chunk of cash for an emblem, but given that it's genuine carved billet metal with custom artwork, the price fits the quality.",
  },
  {
    id: 'rev_ss_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor delay',
    text: 'Transit was delayed by two days with the postal carrier, but the SS emblem arrived double-boxed in protective foam and looks great installed.',
  },
  {
    id: 'rev_ss_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean contours',
    text: 'Engraving lines inside the SS characters are cut clean without burs. Fits flat against the trunk lid panel.',
  },
  {
    id: 'rev_ss_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Mounted cleanly on front mesh grille',
    text: 'Mounting took a couple of extra minutes to line up behind the grille mesh, but once tightened down, it sits straight and secure.',
  },
  {
    id: 'rev_ss_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end cosmetic performance upgrade',
    text: 'Gives the front end a refined, aggressive look. The engraved metallic texture catches daytime light really well.',
  },
  {
    id: 'rev_ss_34',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom builds',
    text: 'Adds great personality to the rear decklid. The billet metal feels durable and built to handle weather exposure.',
  },
  {
    id: 'rev_ss_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Sharp letter edges',
    text: "High-grade materials and clean edge finishing throughout. Very pleased with how this upgraded my car's badging.",
  },
  {
    id: 'rev_ss_36',
    author: 'Sam W.',
    rating: 4,
    title: 'Adhesive bond feels solid',
    text: 'Adhesive pre-applied to the back covered full surface area. Pressed down firmly and felt it grip right away.',
  },
  {
    id: 'rev_ss_37',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires precise alignment on first try',
    text: "The emblem itself is gorgeous. However, the pre-applied 3M tape is so aggressive that once it touches the paint, you can't reposition it easily. Use painter's tape as a guide line first!",
  },
  {
    id: 'rev_ss_38',
    author: 'Tyler G.',
    rating: 3,
    title: 'Grille stud positioning took tweaking',
    text: 'Looked awesome on my front grille, but getting the backer washer lined up behind tight mesh openings required a bit of patience.',
  },
  {
    id: 'rev_ss_39',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, slightly expensive for a single badge',
    text: 'Impressive craftsmanship without question, but $185 is a bit steep for a single SS badge. Definitely a luxury accent for show cars.',
  },
  {
    id: 'rev_ss_40',
    author: 'Logan P.',
    rating: 3,
    title: 'Engraving detail is subtle in dim light',
    text: 'The scrollwork pops beautifully under direct sunlight, but in heavy shade or overcast weather, the details blend into a uniform chrome look from far away.',
  },
  {
    id: 'rev_ss_41',
    author: 'Richie D.',
    rating: 2,
    title: 'Slight tape backing peel inside package',
    text: 'The engraved metal SS emblem itself looks 10/10, but the red protective film over the rear 3M tape had peeled back slightly inside the box and gathered lint. Replaced the tape strip before mounting.',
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
