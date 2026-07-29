/**
 * Reviews for: bullets-antenna
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'bullets-antenna';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_bullet_ant_01',
    author: 'Colton "TRX" R. (Verified Buyer)',
    rating: 5,
    title: 'Best short antenna upgrade on the market',
    text: 'Replaced my ridiculously long factory whip antenna with this engraved bullet. The weight of the billet metal and the scrollwork on the shell casing make it look like a custom piece of art.',
    verified: true,
  },
  {
    id: 'rev_bullet_ant_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'AM/FM radio signal stayed crystal clear',
    text: 'I was worried about losing local FM radio stations moving to a stubby bullet antenna, but reception is just as strong as stock around town!',
  },
  {
    id: 'rev_bullet_ant_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Solid brass adapter threaded in smoothly',
    text: 'Included thread adapters made mounting on my 2022 Ram 1500 effortless. Screwed in tight and flush to the fender base with zero thread wobble.',
  },
  {
    id: 'rev_bullet_ant_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC lathe work with zero tool marks',
    text: "Installed this bullet antenna on a client's custom show build. Inspecting the metalwork revealed razor-sharp relief cuts and a perfectly balanced tip.",
  },
  {
    id: 'rev_bullet_ant_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Survives high-speed automatic car washes',
    text: "Gone through brush and touchless car washes at least a dozen times. The solid billet construction doesn't bend, snap, or loosen at all.",
  },
  {
    id: 'rev_bullet_ant_06',
    author: 'Logan "EcoBoost" M.',
    rating: 5,
    title: 'No more hitting garage doors',
    text: 'The stock whip antenna hit my low garage door opening every single day. This 50 cal bullet solves that annoyance while looking 100x better.',
  },
  {
    id: 'rev_bullet_ant_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Includes thread-locker for peace of mind',
    text: "Used a drop of blue thread locker on the adapter screw so nobody can easily unscrew it off my fender at a parking lot.",
  },
  {
    id: 'rev_bullet_ant_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches the eye on the fender',
    text: 'Small detail, but everyone notices it when standing near the front hood. The engraved scrollwork reflects daylight beautifully.',
  },
  {
    id: 'rev_bullet_ant_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on dark metallic paint',
    text: 'Mounted on my Agate Black F-150. The polished metal casing pops against the dark fender paint immediately.',
  },
  {
    id: 'rev_bullet_ant_10',
    author: 'Bryce H.',
    rating: 5,
    title: '2-minute installation process',
    text: 'Unscrewed the stock whip antenna by hand, picked the right adapter stud, and hand-tightened this bullet down. Took under 2 minutes total.',
  },
  {
    id: 'rev_bullet_ant_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Heavy billet weight in hand',
    text: "This is not cheap hollow aluminum or cheap plastic. It's a solid piece of carved billet metal that feels indestructible.",
  },
  {
    id: 'rev_bullet_ant_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every penny of $215',
    text: '$215 is a fair price considering the intricate engraving work and multi-fit adapter hardware provided. A genuine luxury truck accessory.',
  },
  {
    id: 'rev_bullet_ant_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Fits flush against OEM antenna base',
    text: 'Bottom circumference of the bullet matches the factory rubber antenna bezel on my GMC Sierra down to the millimeter.',
  },
  {
    id: 'rev_bullet_ant_14',
    author: 'Colton M.',
    rating: 5,
    title: 'UV clear coat holds up to desert heat',
    text: "Running this antenna through severe summer heat in Texas. The protective clear coating hasn't yellowed, pitted, or faded.",
  },
  {
    id: 'rev_bullet_ant_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Constant conversation starter at gas stations',
    text: 'Had multiple people ask about the engraved bullet antenna while pumping gas. Very cool, unique piece of gear.',
  },
  {
    id: 'rev_bullet_ant_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'No wind whistle at highway speeds',
    text: 'Tested on long 85 MPH highway stretches. Unlike flexy stock antennas, this short bullet causes zero wind noise or drag vibration.',
  },
  {
    id: 'rev_bullet_ant_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 cosmetic fender upgrade',
    text: 'Rugged, tactical, and artistic all in one. Easily the best aftermarket antenna replacement on the market.',
  },
  {
    id: 'rev_bullet_ant_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Multi-vehicle adapter hardware pack',
    text: 'Came with several threaded stud options. Swapped my truck last month and was able to move this antenna straight over to my new Ram.',
  },
  {
    id: 'rev_bullet_ant_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Matches my engraved door handles and emblems',
    text: 'Ties in directly with the rest of my Engraving Nation billet parts. Creates a completely unified custom theme across the vehicle.',
  },
  {
    id: 'rev_bullet_ant_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Fast shipping and secure packaging',
    text: 'Delivered in 3 business days in a padded box with zero damage. Great experience overall.',
  },
  {
    id: 'rev_bullet_ant_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered primer base detail',
    text: 'The primer cap detailing on the bottom of the bullet casing is machined clean without rough edges or burs.',
  },
  {
    id: 'rev_bullet_ant_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Tactical look with artistic craftsmanship',
    text: 'Combines the bold 50 cal bullet shape with elegant scrollwork. Strikes the perfect balance between aggressive and refined.',
  },
  {
    id: 'rev_bullet_ant_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Saves car wash hassles',
    text: 'No longer need to unscrew my long antenna every time I drive into an automated car wash bay. Worth buying for that reason alone!',
  },
  {
    id: 'rev_bullet_ant_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Looks killer on Jeep Wrangler fenders',
    text: 'Installed this on my JL Wrangler. Fits the rugged off-road aesthetic far better than the factory bendy antenna.',
  },
  {
    id: 'rev_bullet_ant_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Glass-like high-gloss seal',
    text: 'Protective clear finish is smooth and crystal clear, preserving the bright aluminum shine through weather changes.',
  },
  {
    id: 'rev_bullet_ant_26',
    author: 'Grant P.',
    rating: 5,
    title: 'Sturdy thread engagement',
    text: 'Thread stud screws deep into both the antenna body and the vehicle base, giving it a rock-solid mechanical connection.',
  },
  {
    id: 'rev_bullet_ant_27',
    author: 'Sean L.',
    rating: 5,
    title: 'Great gift for truck enthusiasts',
    text: "Received this as a birthday gift for my Chevy Silverado. Couldn't be happier with the build quality and look.",
  },
  {
    id: 'rev_bullet_ant_28',
    author: 'Braden K.',
    rating: 4,
    title: 'Awesome antenna, slight signal drop in rural valleys',
    text: 'Looks incredible on the truck! Urban FM radio reception is 100% fine, though you might notice a slight drop in static-free signal when driving deep in rural valleys.',
  },
  {
    id: 'rev_bullet_ant_29',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great finish, keep a wrench handy for install',
    text: "The polished metal finish looks fantastic. Use a small cloth-wrapped wrench to snug it down firmly so it can't be easily spun off by hand.",
  },
  {
    id: 'rev_bullet_ant_30',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality bullet, wish thread locker was in the box',
    text: 'Top-notch machining. Including a small single-use tube of thread-locking fluid in the package for anti-theft installation would make this set 10/10.',
  },
  {
    id: 'rev_bullet_ant_31',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Premium price, premium billet construction',
    text: "$215 is a bit steep for an antenna, but given that it's real carved 6061 billet aluminum with custom engraving, the build quality justifies it.",
  },
  {
    id: 'rev_bullet_ant_32',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Postal carrier had a 2-day transit delay, but the antenna arrived safely packed in foam and mounted in seconds.',
  },
  {
    id: 'rev_bullet_ant_33',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid weight and clean machining',
    text: 'Engraving lines around the bullet casing are cut crisp without burs. Threads directly into factory housing.',
  },
  {
    id: 'rev_bullet_ant_34',
    author: 'Drew P.',
    rating: 4,
    title: 'Pick the right adapter stud carefully',
    text: "Comes with multiple threaded studs in the bag. Test fit them by hand against your truck's fender base before screwing in the antenna body.",
  },
  {
    id: 'rev_bullet_ant_35',
    author: 'Garrett V.',
    rating: 4,
    title: 'Refined front fender accent',
    text: 'Brings a custom show-truck detail to the front fender area. The engraved metallic texture catches daylight really well.',
  },
  {
    id: 'rev_bullet_ant_36',
    author: 'Brett L.',
    rating: 4,
    title: 'Rugged aesthetic for daily drivers',
    text: 'Adds great character to the fender line. The billet metal feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_bullet_ant_37',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish across the casing',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this bullet antenna looks on my truck.',
  },
  {
    id: 'rev_bullet_ant_38',
    author: 'Sam W.',
    rating: 4,
    title: 'Rock solid at highway speeds',
    text: 'Holds firm against high-speed wind resistance without flexing or vibrating against the fender.',
  },
  {
    id: 'rev_bullet_ant_39',
    author: 'Vic M.',
    rating: 4,
    title: 'Sleek stubby profile',
    text: 'Eliminates the ugly factory whip antenna while adding a clean custom touch to the passenger side fender.',
  },
  {
    id: 'rev_bullet_ant_40',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'AM radio stations have occasional static',
    text: 'The metalwork is gorgeous and FM radio plays great. However, if you rely heavily on distant AM talk radio stations, you will notice weaker signal strength compared to a full-length whip antenna.',
  },
  {
    id: 'rev_bullet_ant_41',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires wrench tightening to feel secure',
    text: 'Hand tightening leaves it vulnerable to quick theft. Make sure to use pliers with a rag wrapped around the bullet to snug it down firmly without scratching the finish.',
  },
  {
    id: 'rev_bullet_ant_42',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, luxury price point',
    text: 'Beautifully engraved bullet without question, but $215 is a high price for an antenna. Recommended if you want a top-tier show truck detail.',
  },
  {
    id: 'rev_bullet_ant_43',
    author: 'Sergio L.',
    rating: 3,
    title: 'Find the correct adapter screw first',
    text: "Antenna build quality is great, but sorting through the bag of adapter brass screws to find the specific thread pitch for my truck took a few tries.",
  },
  {
    id: 'rev_bullet_ant_44',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat nick near top tip',
    text: 'The engraved artwork on the bullet shell casing is impressive, but my antenna had a tiny nick in the clear coat right near the point out of the box. Reached out to customer support to swap it for a fresh one.',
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
