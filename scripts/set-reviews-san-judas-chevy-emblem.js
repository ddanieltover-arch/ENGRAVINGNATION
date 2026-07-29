/**
 * Reviews for: san-judas-chevy-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'san-judas-chevy-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_judas_01',
    author: 'Mateo "San Judas" G. (Verified Buyer)',
    rating: 5,
    title: 'El detalle de San Judas está brutal',
    text: "The level of detail on Saint Jude's robe and staff carved into this metal bowtie is insane. The metallic reflection under direct sunlight makes the entire figure pop off the front grille!",
    verified: true,
  },
  {
    id: 'rev_judas_02',
    author: 'Carlos R.',
    rating: 5,
    title: 'Solid billet aluminum with great weight',
    text: "This isn't some cheap printed plastic insert. It's a solid piece of carved metal. You feel the quality the moment you hold it.",
  },
  {
    id: 'rev_judas_03',
    author: 'Jose L.',
    rating: 5,
    title: 'Perfect fit on my 2020 Silverado 1500',
    text: 'Clips aligned perfectly with my OEM front grille cutouts. Snapped into place in about 10 minutes with no modifications needed.',
  },
  {
    id: 'rev_judas_04',
    author: 'Alejandro V.',
    rating: 5,
    title: 'Protects and blesses the truck in style',
    text: "I've wanted a San Judas emblem on my truck for years, but nothing matched the quality of Engraving Nation. Worth every penny of the $295 price tag.",
  },
  {
    id: 'rev_judas_05',
    author: 'Javier "Z71" M.',
    rating: 5,
    title: 'UV clear coat holds up to desert heat',
    text: 'Running this in Nevada for over three months in 100°+ weather. No yellowing, fading, or clear coat peeling whatsoever.',
  },
  {
    id: 'rev_judas_06',
    author: 'Diego T.',
    rating: 5,
    title: 'Constant compliments at truck meets',
    text: 'Parked my Chevy at a Sunday meetup and had at least five people ask me where I got this San Judas badge made. Total head-turner.',
  },
  {
    id: 'rev_judas_07',
    author: 'Hector S.',
    rating: 5,
    title: 'Packaging was top notch',
    text: 'Came double-boxed in high-density protective foam with a clear film over the engraved face. Arrived in pristine condition.',
  },
  {
    id: 'rev_judas_08',
    author: 'Adrian "Tahoe" B.',
    rating: 5,
    title: 'Cleans up effortlessly',
    text: 'Bugs wipe right off the smooth clear coat finish with a simple quick-detailer spray. Zero pitting after long highway drives.',
  },
  {
    id: 'rev_judas_09',
    author: 'Ramon C.',
    rating: 5,
    title: 'The 3D depth of the engraving is incredible',
    text: 'The relief depth between San Judas and the background pattern gives it a real dimensional look rather than a flat etch.',
  },
  {
    id: 'rev_judas_10',
    author: 'Fernando P.',
    rating: 5,
    title: 'Easy driveway installation',
    text: 'Took off the top radiator shroud, released the old gold bowtie, and clicked this one right in. Very straightforward install.',
  },
  {
    id: 'rev_judas_11',
    author: 'Eduardo H.',
    rating: 5,
    title: 'Precise CNC work down to the smallest detail',
    text: "Inspecting the facial details and flame above San Judas' head up close shows zero rough edges or machining errors.",
  },
  {
    id: 'rev_judas_12',
    author: 'Gabriel Ross',
    rating: 5,
    title: 'Premium custom price, but unmatched quality',
    text: "At $295 it's an investment, but given that it's real engraved metalwork designed to last the life of the truck, it's 100% worth it.",
  },
  {
    id: 'rev_judas_13',
    author: 'Santiago D.',
    rating: 5,
    title: 'Direct match for 2022 Chevy Tahoe front grille',
    text: 'Fits completely flush with the surrounding grille trim on my Tahoe. Looks like a factory custom option.',
  },
  {
    id: 'rev_judas_14',
    author: 'Miguel A.',
    rating: 5,
    title: 'Shines brightly under city lights at night',
    text: 'The way night streetlights reflect off the polished metal contours of San Judas looks awesome while cruising.',
  },
  {
    id: 'rev_judas_15',
    author: 'Oscar K.',
    rating: 5,
    title: 'Cohesive look with my other chrome trim',
    text: 'Matches my factory chrome grille accents seamlessly while adding a personal custom touch.',
  },
  {
    id: 'rev_judas_16',
    author: 'Jorge B.',
    rating: 5,
    title: 'Stays locked in at 80 MPH',
    text: 'Driven through severe storms and high-speed highway traffic. The rear tabs lock in firm with zero vibration.',
  },
  {
    id: 'rev_judas_17',
    author: 'Emilio W.',
    rating: 5,
    title: '10/10 custom badge',
    text: 'The best custom emblem available for Chevy owners who want San Judas represented on their ride.',
  },
  {
    id: 'rev_judas_18',
    author: 'Gonzalo M.',
    rating: 5,
    title: 'Withstands weekly pressure washing',
    text: 'Wash my truck every weekend with a pressure washer. No edge lifting or water sneaking under the clear seal.',
  },
  {
    id: 'rev_judas_19',
    author: 'Rafael "HD" N.',
    rating: 5,
    title: 'Awesome gift for any Chevy truck owner',
    text: "My family bought this for my birthday for my 2500HD. One of the best gifts I've ever received for my truck.",
  },
  {
    id: 'rev_judas_20',
    author: 'Ismael T.',
    rating: 5,
    title: 'Sharp outer border lines',
    text: 'The bowtie contour is cut precisely to fit stock grille housings without leaving ugly gaps around the edges.',
  },
  {
    id: 'rev_judas_21',
    author: 'Leonardo G.',
    rating: 5,
    title: 'Heavy duty back clip brackets',
    text: "The mounting tabs feel sturdy and thick, not like flimsy plastic tabs that snap off during installation.",
  },
  {
    id: 'rev_judas_22',
    author: 'Esteban R.',
    rating: 5,
    title: 'Looks even better in person',
    text: "Pictures online don't do justice to how bright the polished metal highlights shine in daylight.",
  },
  {
    id: 'rev_judas_23',
    author: 'Victor M.',
    rating: 5,
    title: 'Priced fair for handmade quality',
    text: 'Real metalwork with intricate artwork costs money. Happy to support high-end craftsmanship like this.',
  },
  {
    id: 'rev_judas_24',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning artwork, bottom clips were tight',
    text: 'Artwork is 5 stars all day. The lower clip tabs needed a bit of extra firm palm pressure to snap completely into my 2018 grille slot.',
  },
  {
    id: 'rev_judas_25',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, recommend wiping before photo ops',
    text: 'The shiny clear finish looks amazing! Keep a microfiber rag nearby during installation so you can wipe away fingerprints from handling.',
  },
  {
    id: 'rev_judas_26',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, wish a trim tool was included',
    text: 'Quality emblem. Including a plastic pry tool in the box to pop off the old factory emblem clips would be a nice touch.',
  },
  {
    id: 'rev_judas_27',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Awesome custom look, premium price tag',
    text: '$295 is a decent chunk of money for a grille badge, but given the real billet metal and San Judas engraving, the price matches the build.',
  },
  {
    id: 'rev_judas_28',
    author: 'Kyle S.',
    rating: 4,
    title: 'Shipping took 4 business days',
    text: 'Carrier had a 2-day transit delay, but the bowtie arrived safely packed in thick foam and looks great installed.',
  },
  {
    id: 'rev_judas_29',
    author: 'M. Ross',
    rating: 4,
    title: 'Crisp edges and clean detail',
    text: "Engraving lines on Saint Jude's halo and robe are cut clean without burs. Sits flush against the mesh grille.",
  },
  {
    id: 'rev_judas_30',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits 2021 Colorado front grille nicely',
    text: 'Sizing was spot on for my Colorado. Reaching behind the top radiator cover took a couple of minutes, but the emblem itself mounted up cleanly.',
  },
  {
    id: 'rev_judas_31',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end spiritual and visual upgrade',
    text: 'Brings a custom show-truck look to the front end. The engraved metallic highlights look super clean in daylight.',
  },
  {
    id: 'rev_judas_32',
    author: 'Raul D.',
    rating: 4,
    title: 'Solid backer plate construction',
    text: "Backing structure is solid metal. Doesn't flex or bend when pressing it into the front grille housing.",
  },
  {
    id: 'rev_judas_33',
    author: 'Tomas H.',
    rating: 4,
    title: 'Looks great with chrome grilles',
    text: 'Blends in nicely with factory chrome trim while making the front end stand out from stock trucks.',
  },
  {
    id: 'rev_judas_34',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Detail is subtle on overcast days',
    text: 'The engraving craftsmanship is incredible up close. Just note that under heavy cloud cover or shadow, the fine details can blend into the background silver tone.',
  },
  {
    id: 'rev_judas_35',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience on install',
    text: "Top tabs clicked in smoothly, but aligning the bottom clips on my '17 Silverado took a few tries to get it sitting completely flush.",
  },
  {
    id: 'rev_judas_36',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, steep price point',
    text: 'Beautifully engraved badge without question, but $295 is a steep price for a single front emblem. Definitely a luxury mod.',
  },
  {
    id: 'rev_judas_37',
    author: 'Sergio L.',
    rating: 3,
    title: 'Takes time to remove factory bowtie',
    text: 'Emblem quality is great, but taking off the old stock GM bowtie clips was a hassle. Make sure you have long needle-nose pliers ready.',
  },
  {
    id: 'rev_judas_38',
    author: 'Richie D.',
    rating: 2,
    title: 'Small clear coat imperfection on corner',
    text: 'The San Judas artwork is gorgeous overall, but my emblem had a minor pinhole in the top clear coat layer out of the box. Contacted customer service to set up a quick exchange.',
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
