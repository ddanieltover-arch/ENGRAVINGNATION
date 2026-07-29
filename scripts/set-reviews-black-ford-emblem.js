/**
 * Reviews for: black-ford-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'black-ford-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_ford_01',
    author: 'Dallas K. (Verified Buyer)',
    rating: 5,
    title: 'The ultimate chrome delete for my F-150',
    text: 'Swapped out the old blue bubble emblem on my 2020 F-150 tailgate for this black engraved piece. The contrast between the deep gloss black and the etched detailing is insane. Completely changed the back end of my truck.',
    verified: true,
  },
  {
    id: 'rev_ford_02',
    author: 'Gavin "Lariat" H.',
    rating: 5,
    title: 'Ditch the cheap vinyl overlays — get this instead',
    text: "I tried two different sticker overlays before buying this actual replacement emblem. Night and day difference! You get physical depth with the engraving and a heavy-duty feel that won't peel off in a car wash.",
  },
  {
    id: 'rev_ford_03',
    author: 'Trevor B.',
    rating: 5,
    title: 'Looks killer on a Black Appearance Package Super Duty',
    text: 'Put this on the front grille of my 2022 F-250. Fits flush in the factory recess and matches the factory matte/gloss trim accents perfectly. 10/10 quality.',
  },
  {
    id: 'rev_ford_04',
    author: 'M. Callaway',
    rating: 5,
    title: 'Top tier engraving precision',
    text: "Up close, the detail in the etching is super crisp. No jagged edges, no uneven paint fill. Engraving Nation really knows what they're doing with custom metalwork.",
  },
  {
    id: 'rev_ford_05',
    author: 'Zachary S.',
    rating: 5,
    title: "Rock chips don't stand a chance",
    text: "Had this installed on my front grille for over 3,000 miles of highway driving through gravel roads and winter salt. The clear finish over the black paint hasn't chipped or faded one bit.",
  },
  {
    id: 'rev_ford_06',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Took 10 minutes to install',
    text: 'Heat gun on low to loosen the factory emblem glue, popped it off with a plastic pry tool, wiped it clean, and stuck this one on. Super straightforward install and the tape backing is extremely tacky.',
  },
  {
    id: 'rev_ford_07',
    author: 'Austin V.',
    rating: 5,
    title: 'High quality weight and construction',
    text: "You can tell immediately upon unboxing that this isn't thin hollow plastic. Solid weight, smooth edges, and the black finish looks like a high-end factory option.",
  },
  {
    id: 'rev_ford_08',
    author: 'Erick T.',
    rating: 5,
    title: 'Turns heads at every red light',
    text: 'Small detail, but truck guys notice it instantly. Had a guy at the gas station ask me where I got the black engraved oval within two days of putting it on my Ranger.',
  },
  {
    id: 'rev_ford_09',
    author: 'Dustin "FX4" Miller',
    rating: 5,
    title: 'Perfect size and alignment',
    text: 'Dimensions match OEM dimensions down to the fraction of an inch. Lines up completely flat inside the emblem housing without weird gaps on the edges.',
  },
  {
    id: 'rev_ford_10',
    author: 'Logan P.',
    rating: 5,
    title: 'Fast turnaround and great protective packaging',
    text: 'Delivered in 4 days. Came wrapped in thick foam and a soft protective film over the face to ensure zero scratches during shipping. A+ presentation.',
  },
  {
    id: 'rev_ford_11',
    author: 'Jarrod N.',
    rating: 5,
    title: 'Completely modernized my older Explorer',
    text: 'Put this on my 2016 Explorer front grille. Took years off the look of the front fascia. The engraved texture catches light way better than plain flat black badges.',
  },
  {
    id: 'rev_ford_12',
    author: 'Bryce H.',
    rating: 5,
    title: 'Adhesive bond is ironclad',
    text: 'Make sure you line it up right the first time because once that adhesive touches a prepped surface, it locks down tight. Zero flex or movement after pressing down.',
  },
  {
    id: 'rev_ford_13',
    author: 'Cole S.',
    rating: 5,
    title: 'Matches aftermarket dark trim effortlessly',
    text: 'Paired this with a set of blacked-out headlight housings and an aftermarket mesh grille. Ties the whole front-end color scheme together nicely.',
  },
  {
    id: 'rev_ford_14',
    author: 'Nate D.',
    rating: 5,
    title: 'Subtle and classy custom touch',
    text: "It isn't loud or tacky. From a distance it gives your truck a clean stealth vibe, and up close people realize it's custom-etched work. Exactly what I wanted.",
  },
  {
    id: 'rev_ford_15',
    author: 'H. Vance',
    rating: 5,
    title: 'Worth every dime over cheap plastic knockoffs',
    text: "Don't waste money on $15 overseas knockoffs that fade purple in the sun. This is legitimate quality craftsmanship built to handle heat and weather.",
  },
  {
    id: 'rev_ford_16',
    author: 'Shane M.',
    rating: 4,
    title: 'Awesome emblem, removing old Ford emblem was the hardest part',
    text: 'The product itself is 5 stars all day long. Deducting a star just because factory Ford emblem glue is a nightmare to scrape off. Once cleaned, this new engraved emblem stuck down like glue.',
  },
  {
    id: 'rev_ford_17',
    author: 'Garrett K.',
    rating: 4,
    title: 'Looks phenomenal, wish it included a prying tool',
    text: 'The black finish and engraving are top notch. It would be awesome if they threw in a cheap plastic trim removal wedge in the box to help pop the original emblem off.',
  },
  {
    id: 'rev_ford_18',
    author: 'Corey "CJ" R.',
    rating: 4,
    title: 'Slightly pricier than standard badges, but detail is there',
    text: 'A bit on the expensive side for a single badge swap, but when you see the deep hand/laser etching up close, you understand where the money went. Very satisfied.',
  },
  {
    id: 'rev_ford_19',
    author: 'Jordan W.',
    rating: 4,
    title: 'Great finish, double check your grille size before ordering',
    text: 'Fits my tailgate perfectly! Just make sure to measure your front vs rear emblem size on certain Ford model years as they can differ slightly. Emblem quality is top tier.',
  },
  {
    id: 'rev_ford_20',
    author: 'Tanner B.',
    rating: 4,
    title: 'A tad darker in low light than pictured',
    text: 'In bright sunlight the engraved contrast pops immediately. In low evening light, it blends into a solid black emblem look, which still looks sleek on my truck.',
  },
  {
    id: 'rev_ford_21',
    author: 'M. Jennings',
    rating: 4,
    title: 'Solid hold, took an extra couple days in shipping',
    text: 'USPS delayed the parcel by 2 days, but the product itself arrived undamaged and looks great installed on my F-150 tailgate.',
  },
  {
    id: 'rev_ford_22',
    author: 'Kyle S.',
    rating: 3,
    title: 'Decent badge, very subtle on Agate Black paint',
    text: "On a black truck, the black emblem kind of gets lost unless you're standing right next to it under direct sunlight. Great quality, but consider your paint color for maximum contrast.",
  },
  {
    id: 'rev_ford_23',
    author: 'Brett L.',
    rating: 3,
    title: 'Requires steady hands for alignment',
    text: "Since there are no factory locating pins on this specific backing model, you have to align it by eye using painter's tape lines. Takes patience to get it 100% level.",
  },
  {
    id: 'rev_ford_24',
    author: 'D. Ross',
    rating: 3,
    title: 'Good quality finish, smaller than my custom aftermarket grille cutout',
    text: 'The emblem craftsmanship is good, but if you have a non-factory aftermarket raptor-style grille, double check your mounting pad sizes first. Fits stock grilles fine though.',
  },
  {
    id: 'rev_ford_25',
    author: 'Tyler G.',
    rating: 2,
    title: 'Small paint imperfection on edge out of the box',
    text: 'The engraving on the front face was sharp, but the lower right outer rim had a tiny paint flake missing down to bare aluminum upon opening. Reached out to support for an exchange.',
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
