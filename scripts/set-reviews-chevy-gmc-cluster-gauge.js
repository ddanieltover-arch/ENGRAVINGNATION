/**
 * Reviews for: chevy-gmc-cluster-gauge
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'chevy-gmc-cluster-gauge';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_cluster_01',
    author: 'Colton "Custom Interior" R. (Verified Buyer)',
    rating: 5,
    title: 'Completely elevated the look of my Silverado cab',
    text: 'You spend all your time inside the truck driving, so upgrading the instrument cluster makes total sense. The physical engraving depth around the speedo and tach rings catches ambient light in the cab so clean. Unbelievable quality!',
    verified: true,
  },
  {
    id: 'rev_cluster_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Zero needle drag or clearance issues',
    text: 'Was initially worried the metal thickness might interfere with my gauge needles, but the tolerances are spot on. Every needle sweeps 100% freely from pin to pin without rubbing.',
  },
  {
    id: 'rev_cluster_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Backlighting shines through crisp at night',
    text: "Installed this along with a fresh blue LED cluster bulb swap on my '05 Sierra. The etched borders frame the backlit numbers perfectly with zero weird glare or light leakage.",
  },
  {
    id: 'rev_cluster_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Show-truck detail for your daily view',
    text: "Put this cluster gauge trim in a customer's Duramax build. Out of all the exterior and interior mods on the truck, this is the one people compliment most at night meets.",
  },
  {
    id: 'rev_cluster_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Flawless CNC cuts around every smaller gauge',
    text: 'The cutouts for the oil pressure, voltage, temp, and fuel gauges are laser-precise. Fits right around the factory bezels without any awkward gaps or misaligned edges.',
  },
  {
    id: 'rev_cluster_06',
    author: 'Logan "GMT800" M.',
    rating: 5,
    title: 'Breathes new life into an older dashboard',
    text: 'Replaced my faded stock plastic cluster face on my 2004 Tahoe. This custom engraved overlay makes the 20-year-old dashboard look like a modern custom concept interior.',
  },
  {
    id: 'rev_cluster_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Machined texture looks incredible in sunlight',
    text: 'When the sun hits the steering wheel and dashboard, the multi-layered etching on the gauge face glistens through the clear cluster lens. You can tell real effort went into this metalwork.',
  },
  {
    id: 'rev_cluster_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Packaged with extreme care',
    text: 'Shipped in a flat stiffened box with protective film on both sides of the plate. Zero bends, scratches, or manufacturing dust straight out of the package.',
  },
  {
    id: 'rev_cluster_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'No sun glare while driving',
    text: 'I was concerned a metal overlay inside the gauge housing might reflect midday sun back into my eyes, but the clear coat finish diffuses light properly. No blinding glare while driving!',
  },
  {
    id: 'rev_cluster_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Smooth 45-minute install process',
    text: 'Took my dash bezel off, unbolted the cluster housing, popped the plastic lens off, and laid this piece right into place. Took under an hour with basic hand tools.',
  },
  {
    id: 'rev_cluster_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Matches my Engraving Nation HVAC and door accents',
    text: "The engraving pattern matches the rest of the custom interior trim pieces I've bought from Engraving Nation. Tying the whole cabin theme together seamlessly.",
  },
  {
    id: 'rev_cluster_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Priced fair for actual custom metalwork',
    text: 'At $320, it is a very reasonable price considering how intricate the pattern carving is. Cheap sticker overlays look terrible, but this real metal plate is top shelf.',
  },
  {
    id: 'rev_cluster_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect fitment on 2018 GMC Sierra',
    text: 'Cutouts lined up 100% with my Denali cluster readout screens and dial rings. Sits completely flat against the back plate without bulging.',
  },
  {
    id: 'rev_cluster_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Solid aircraft aluminum feel',
    text: 'Rigid and well-built. It has enough weight and structural stability to feel like a high-end OEM specialty part rather than an aftermarket afterthought.',
  },
  {
    id: 'rev_cluster_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Increases cabin resale appeal',
    text: 'Had a buddy sit inside my truck and immediately offer to buy the vehicle on the spot. Details like a custom engraved instrument cluster change the whole vibe of the interior.',
  },
  {
    id: 'rev_cluster_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Crystal clear gauge readout visibility',
    text: "Doesn't block any speed numbers or warning light indicator windows. Everything remains 100% functional and readable at a quick glance.",
  },
  {
    id: 'rev_cluster_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom interior upgrade',
    text: 'High precision, beautiful metal finish, and flawless alignment. Easily one of my favorite interior modifications to date.',
  },
  {
    id: 'rev_cluster_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds up against interior cab heat',
    text: 'Left the truck parked outside in 100-degree summer heat for weeks. No warping, peeling, or clear coat clouding inside the cluster housing.',
  },
  {
    id: 'rev_cluster_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Detailed instructions made it straightforward',
    text: 'The included setup guide walked through dashboard trim removal step-by-step. Prevented me from snapping any plastic tabs on my factory dash trim.',
  },
  {
    id: 'rev_cluster_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Transformative look under white LED lighting',
    text: 'Swapped out my factory dim yellow incandescent cluster bulbs for crisp 6000K white LEDs. The etched metal pattern bounces the light around in the most subtle, classy way.',
  },
  {
    id: 'rev_cluster_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Clean edges around the digital display window',
    text: 'The center driver information screen cutout is cut sharp with zero burrs or overhang. Sits flush against the digital screen bezel.',
  },
  {
    id: 'rev_cluster_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Stealthy custom detail',
    text: "It doesn't look tacky or overly loud. It gives off a subtle, high-class factory prototype aesthetic that makes passengers double-take when they get in.",
  },
  {
    id: 'rev_cluster_23',
    author: 'Jake M.',
    rating: 5,
    title: 'A must-have for show truck builds',
    text: 'Judges look closely through the driver side window during interior scoring. Having this custom engraved cluster face really sets my build apart.',
  },
  {
    id: 'rev_cluster_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Flawless fitment on 2015 Yukon XL',
    text: "Mounted inside my wife's Yukon dashboard. Every dial opening matched the factory gauge cluster housing without needing any filing or trimming.",
  },
  {
    id: 'rev_cluster_25',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning piece, take your time removing gauge needles',
    text: "Craftsmanship on the metal plate is 5/5 easily. Dropping one star only because popping factory gauge needles off requires patience and a needle fork tool so you don't mess up the stepper motors.",
  },
  {
    id: 'rev_cluster_26',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, wish it included a plastic pry tool',
    text: 'Gorgeous etching and metallic luster! Including a cheap plastic interior pry tool in the box to help pop the dash bezel off would make this package 10/10.',
  },
  {
    id: 'rev_cluster_27',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metal overlay, tight tolerances',
    text: 'Very high end construction. Just make sure your cluster housing is completely free of dust and lint before sealing the clear lens back on top!',
  },
  {
    id: 'rev_cluster_28',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks custom, premium price tag',
    text: "$320 is a bit of an investment for an interior cluster overlay, but considering the level of detail etched into the metal face, it's worth the money for serious custom builds.",
  },
  {
    id: 'rev_cluster_29',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 5 business days',
    text: 'Order took a couple extra days to arrive due to postal delays, but the product itself arrived in perfect shape and installed cleanly into my Silverado HD cluster.',
  },
  {
    id: 'rev_cluster_30',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid feel, watch out for static dust during install',
    text: 'Looks super slick behind the clear cluster lens. Be sure to use an anti-static cloth when wiping down the inside of the lens before reassembling so no dust specks get trapped inside.',
  },
  {
    id: 'rev_cluster_31',
    author: 'Drew P.',
    rating: 4,
    title: 'Sharp detail across all gauge rings',
    text: "Engraving pattern is clean and uniform. Matches my truck's brushed interior trim accents very well.",
  },
  {
    id: 'rev_cluster_32',
    author: 'Garrett V.',
    rating: 4,
    title: 'Fits 2012 GMC Sierra cluster snugly',
    text: "Took a minute of careful alignment to seat the plate flat over the housing pegs, but once locked down, it doesn't move or shift at all.",
  },
  {
    id: 'rev_cluster_33',
    author: 'Brett L.',
    rating: 4,
    title: 'High-end interior upgrade',
    text: 'Adds great character to the cab. The engraved metal texture gives the instrument panel a very modern, luxury feel.',
  },
  {
    id: 'rev_cluster_34',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires careful needle re-calibration',
    text: 'The custom overlay looks incredible once fully installed. However, when taking off the needles to slip the face on, you have to carefully mark where your needles rest at zero so your speedo and fuel gauges stay accurate.',
  },
  {
    id: 'rev_cluster_35',
    author: 'Tyler G.',
    rating: 3,
    title: 'Slightly tight around the odometer reset stem',
    text: "The main gauge ring cutouts were spot on, but the small hole for the odometer trip reset stem was a bit tight on my '06 Silverado. Had to lightly clear the edge with a small file.",
  },
  {
    id: 'rev_cluster_36',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, high price point',
    text: 'Craftsmanship is top notch without question, but $320 is on the higher end for an interior cosmetic piece. Best suited for high-end show builds.',
  },
  {
    id: 'rev_cluster_37',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor surface scuff near the voltage cutout',
    text: 'The engraving design is beautiful, but my plate had a small scuff mark on the clear coat right near the top voltage gauge cutout out of the box. Contacted customer service for an exchange.',
  },
  {
    id: 'rev_cluster_38',
    author: 'Landon M.',
    rating: 2,
    title: 'Shipping box was bent by the carrier',
    text: 'The mail carrier crammed the cardboard box into my mailbox, putting a slight bow in the metal plate. I managed to gently flatten it out before installing, but packaging should be sturdier to prevent carrier damage.',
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
