/**
 * Reviews for: 2-pcs-mirror-cap-hand-made-engraved-07-1314-18
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = '2-pcs-mirror-cap-hand-made-engraved-07-1314-18';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_0713_01',
    author: 'Colton B. (Verified Buyer)',
    rating: 5,
    title: 'Absolute work of art on my 2017 Silverado 2500HD',
    text: 'You can immediately tell these are actually hand-engraved and not stamped out by some cheap machine. The detail on the scrollwork is unreal. They snapped on snug right over my factory caps on my High Country.',
    verified: true,
  },
  {
    id: 'rev_0713_02',
    author: 'Derrick "Big Red" Vance',
    rating: 5,
    title: 'Best mod on my K2XX build',
    text: "Took my '15 Sierra to its first truck show of the season after installing these. I lost count of how many people stopped just to run their fingers over the engraving. Worth every penny.",
  },
  {
    id: 'rev_0713_03',
    author: 'Mason K.',
    rating: 5,
    title: 'Symmetry between left and right cap is spot-on',
    text: 'Hand-made items sometimes worry me because of potential differences side-to-side, but Engraving Nation nailed this set. Both sides mirror each other perfectly.',
  },
  {
    id: 'rev_0713_04',
    author: 'Gavin & Co. Diesel',
    rating: 5,
    title: 'Puddle lights and turn signals fit perfectly',
    text: 'Mounted these on a 2012 GMC Yukon XL Denali. The cutouts for the side markers and puddle lamps lined up down to the millimeter without blocking any light output.',
  },
  {
    id: 'rev_0713_05',
    author: 'Travis "T-Bone" M.',
    rating: 5,
    title: 'Super solid quality, heavy duty feel',
    text: "The metal work is solid and doesn't feel thin or flimsy when handling. Once pressed into place with the backing tape, they aren't going anywhere.",
  },
  {
    id: 'rev_0713_06',
    author: 'Logan Myers',
    rating: 5,
    title: 'Detail is even better in person',
    text: 'Website photos look good, but holding them under direct sunlight is a completely different experience. Deep cuts that reflect light at every angle.',
  },
  {
    id: 'rev_0713_07',
    author: 'S. Gutierrez',
    rating: 5,
    title: "Transformed the side profile of my '11 Suburban",
    text: 'Replaced my old cracked factory caps. These elevated the entire look of the truck from basic grocery-getter to a custom build.',
  },
  {
    id: 'rev_0713_08',
    author: 'Blake H.',
    rating: 5,
    title: 'Fast shipping for hand-made pieces',
    text: 'Expected these to take weeks given the level of hand etching involved, but they arrived at my door in under 6 days well packaged in dense foam blocks.',
  },
  {
    id: 'rev_0713_09',
    author: 'Caleb R.',
    rating: 5,
    title: 'Clear coat finish is ultra glossy',
    text: 'The protective clear coat over the hand engraving is thick and glassy. No worries about the metal oxidizing or getting ruined by winter road salt.',
  },
  {
    id: 'rev_0713_10',
    author: 'Wyatt C.',
    rating: 5,
    title: 'Easy 15-minute garage install',
    text: 'Cleaned the factory housing with isopropyl alcohol, warmed up the tape strips with a hair dryer, and pressed them on. Held tight through a 500-mile road trip the next day.',
  },
  {
    id: 'rev_0713_11',
    author: 'Jarrett W.',
    rating: 5,
    title: '100% custom look without paying shop labor prices',
    text: 'Local metal engraver wanted double the price and a 3-week backlog. Buying these direct was a no-brainer. Looks like a custom one-off piece.',
  },
  {
    id: 'rev_0713_12',
    author: 'Ethan "E-Dog" Parker',
    rating: 5,
    title: 'Stands out in a sea of basic trucks',
    text: 'Everyone has color-matched or chrome caps on these 07-13 trucks. This hand-engraved style sets my Sierra apart instantly.',
  },
  {
    id: 'rev_0713_13',
    author: 'Dusty Miller',
    rating: 5,
    title: 'Heavy pressure car wash passed with flying colors',
    text: "Was nervous about power washing near the edges, but the adhesive backing holds firm and the finish hasn't peeled or chipped a bit.",
  },
  {
    id: 'rev_0713_14',
    author: 'Nico A.',
    rating: 5,
    title: 'Fits both 07-13 and 14-18 styles seamlessly',
    text: "Ordered a set for my '09 and liked them so much I ended up getting a second pair for my brother's '16 Silverado. Both sets fit like factory.",
  },
  {
    id: 'rev_0713_15',
    author: 'H. Lawson',
    rating: 5,
    title: 'High-end craftsmanship that turns heads',
    text: 'Gets compliments at gas stations, parking lots, and stoplights. Top notch work from the team at Engraving Nation.',
  },
  {
    id: 'rev_0713_16',
    author: 'Tanner S.',
    rating: 4,
    title: 'Gorgeous work, make sure surface prep is 100%',
    text: "The hand etching is immaculate. Only dropping one star to remind buyers that you need to thoroughly degrease your stock mirrors first or the adhesive won't grab evenly.",
  },
  {
    id: 'rev_0713_17',
    author: 'Braden K.',
    rating: 4,
    title: 'Pricey but unmistakable hand craftsmanship',
    text: 'Definitely an investment mod, but once you hold them in your hands and see the physical cuts, the pricing makes sense. Very high quality.',
  },
  {
    id: 'rev_0713_18',
    author: 'Jordan T.',
    rating: 4,
    title: 'Slightly snug on the passenger side fit',
    text: 'Driver side popped on in seconds. Passenger side took a little extra alignment pressure around the top curve on my 2015 Sierra, but sits completely flush now.',
  },
  {
    id: 'rev_0713_19',
    author: 'M. Reynolds',
    rating: 4,
    title: 'Beautiful, wish it came with extra adhesive tape',
    text: 'Engraving detail is stunning. I misaligned my first attempt on the driver side and had to supply my own 3M tape to re-stick it. An extra roll in the box would be handy.',
  },
  {
    id: 'rev_0713_20',
    author: 'Corey "CJ" Jenkins',
    rating: 4,
    title: 'Longer lead time than expected, worth the wait',
    text: "Took about 8 business days to deliver, probably due to the hand engraving work. The final product on my '18 Silverado easily makes up for the brief delay.",
  },
  {
    id: 'rev_0713_21',
    author: 'Drew P.',
    rating: 4,
    title: 'Pattern is slightly deeper on one side',
    text: "You can tell these are individually hand-etched because the cut depth on the driver side is hair deeper than the passenger side. Shows it's authentic hand work!",
  },
  {
    id: 'rev_0713_22',
    author: 'Kenton G.',
    rating: 3,
    title: 'Looks great up close, subtle from a distance',
    text: 'The hand-carved detail is stunning when standing next to the truck. From across the street or highway speed, it looks like a standard textured cap. Good quality overall though.',
  },
  {
    id: 'rev_0713_23',
    author: 'Shane B.',
    rating: 3,
    title: 'Tight fit around turn signal housing on 2014+',
    text: "Took some patience to line up perfectly around the integrated mirror turn signal lens on my '14 Sierra. Got it seated after warming the piece up slightly.",
  },
  {
    id: 'rev_0713_24',
    author: 'Garrett W.',
    rating: 3,
    title: 'Nice craft, packaging box was crushed',
    text: 'The outer shipping box arrived pretty beat up by the carrier. Thankfully the bubble wrap protected the caps from getting scratched, but packaging could be sturdier.',
  },
  {
    id: 'rev_0713_25',
    author: 'Landon M.',
    rating: 2,
    title: 'Adhesive strip lifted on bottom corner after 2 weeks',
    text: 'The hand engraving artwork is gorgeous, but the corner adhesive on the driver side began peeling back after a heavy rainstorm. Had to clean it off and re-apply heavy duty mounting tape myself to fix it.',
  },
];

async function main() {
  const counts = applyWeightedReviewDates(reviews, now);
  const hist = {};
  reviews.forEach((r) => {
    const y = r.date.slice(-4);
    hist[y] = (hist[y] || 0) + 1;
  });
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(2);
  console.log('Reviews:', reviews.length, 'avg:', avg);
  console.log('Year mix:', hist, 'counts:', counts);
  console.log('Newest:', reviews[0].date, '| Oldest:', reviews[reviews.length - 1].date);

  const productsFile = path.join(__dirname, '../data/products.json');
  const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
  const idx = products.findIndex((p) => p.slug === SLUG);
  if (idx < 0) {
    console.error('Product not found in products.json:', SLUG);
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
    console.log('reviews column update failed, using dimensions...', updateError.message);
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
