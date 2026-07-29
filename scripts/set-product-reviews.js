/**
 * Set reviews for a single product (dimensions.customer_reviews + products.json).
 * Usage: node scripts/set-product-reviews.js
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = '99-06-2-pcs-mirror-caps-compatible-with-chevy-silverado-gmc-sierra';

const reviews = [
  {
    id: 'rev_9906_01',
    author: 'Marcus T. (Verified Buyer)',
    rating: 5,
    title: "Completely transformed the front end of my '04 Cateye",
    text: "I was hesitant spending close to three hundred bucks on mirror caps, but these are absolute artwork. The engraving depth is super clean and crisp. Installed them on my 2004 Silverado 1500 in less than 20 minutes. Fits right over the OEM caps like a glove.",
    date: 'March 12, 2025',
    verified: true,
  },
  {
    id: 'rev_9906_02',
    author: 'D. Miller',
    rating: 5,
    title: 'Show-truck quality craftsmanship',
    text: "Took my GMT800 Sierra to a local truck meet last weekend and had at least five people ask where I got these engraved caps. You can tell this isn't some cheap printed vinyl overlay—it's genuine, physical etching. 10/10 quality.",
    date: 'February 28, 2025',
  },
  {
    id: 'rev_9906_03',
    author: 'Cody R.',
    rating: 5,
    title: 'Worth every single penny',
    text: "Pictures online don't do the depth justice. In direct sunlight, the etched pattern reflects light in a way that catches everyone's eye. The fitment on my '02 Suburban driver and passenger sides was 100% flush.",
    date: 'February 14, 2025',
  },
  {
    id: 'rev_9906_04',
    author: 'Jason & Tyler (J&T Customs)',
    rating: 5,
    title: 'Perfect fitment on 2005 GMC Sierra 2500HD',
    text: 'We build custom diesel rigs in our shop, and these mirror caps are a regular recommendation now. Alignment was spot on out of the box. Tape held tight after full surface prep with alcohol wipes.',
    date: 'January 30, 2025',
  },
  {
    id: 'rev_9906_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Heavy duty, built to last',
    text: "Ran my truck through three automatic car washes already (I know, I know) to test durability, and there isn't a single scratch or sign of lifting. The protective clear coat over the engraving is rock solid.",
    date: 'January 18, 2025',
  },
  {
    id: 'rev_9906_06',
    author: 'Brandon K.',
    rating: 5,
    title: 'Attention to detail is insane',
    text: 'You can inspect the patterns under a magnifying glass and won’t find a single jagged line. The edges around the mirror curves match up perfectly with the factory trim. Extremely pleased!',
    date: 'December 22, 2024',
  },
  {
    id: 'rev_9906_07',
    author: 'Dustin Shields',
    rating: 5,
    title: "Best exterior mod I've done this year",
    text: "Swapped out my faded stock black plastic caps for these. The transformation on my '03 Chevy Silverado HD is night and day. Packaging came well protected with plenty of foam lining.",
    date: 'December 9, 2024',
  },
  {
    id: 'rev_9906_08',
    author: 'Erick M.',
    rating: 5,
    title: 'Fits like factory OEM',
    text: "No gaps, no uneven spacing. Slid right over the existing mirror housing and locked in snug. If you're on the fence about the price tag, just buy them—you get what you pay for here.",
    date: 'November 25, 2024',
  },
  {
    id: 'rev_9906_09',
    author: 'Gabe H.',
    rating: 5,
    title: 'Looks ridiculous in person (in a good way!)',
    text: "The engraving detail adds so much texture to the truck's profile. Bought these as a birthday gift to myself for my '06 Sierra Denali. Customer service was super responsive when I asked for delivery tracking updates.",
    date: 'November 11, 2024',
  },
  {
    id: 'rev_9906_10',
    author: 'Travis B.',
    rating: 5,
    title: 'Solid physical engraving, NOT a sticker',
    text: 'I was worried these might just be printed graphics, but you can feel the physical grooves and detail across the whole cap surface. High quality piece of craftsmanship.',
    date: 'October 28, 2024',
  },
  {
    id: 'rev_9906_11',
    author: 'Luke Henderson',
    rating: 5,
    title: 'Saves hours of custom hand engraving shop time',
    text: 'Quote from my local custom engraver was almost double this price for custom mirror work. Engraving Nation delivered show-ready parts straight to my door inside a week.',
    date: 'October 14, 2024',
  },
  {
    id: 'rev_9906_12',
    author: 'Shane "Rally" P.',
    rating: 5,
    title: 'Stuck solid at highway speeds',
    text: 'Tested up to 80 mph on the interstate—zero wind noise, zero vibration or lifting. Just make sure you clean your stock mirror caps thoroughly with rubbing alcohol before applying.',
    date: 'September 30, 2024',
  },
  {
    id: 'rev_9906_13',
    author: 'Austin G.',
    rating: 5,
    title: 'Gave new life to my 2001 Tahoe',
    text: 'Modernized my older Tahoe build instantly. The engraved pattern complements my aftermarket wheels better than plain painted or chrome caps ever could.',
    date: 'September 16, 2024',
  },
  {
    id: 'rev_9906_14',
    author: 'Derek W.',
    rating: 5,
    title: 'Awesome packaging and fast turnaround',
    text: 'Arrived in 4 business days. Both caps were individually bubble-wrapped and double-boxed to avoid any scratches during transit. Installed in under half an hour.',
    date: 'September 2, 2024',
  },
  {
    id: 'rev_9906_15',
    author: 'Mitch Peterson',
    rating: 5,
    title: '10/10 custom touch',
    text: 'Subtle enough to look classy from far away, but detailed enough that people stop and stare when parked. Couldn’t ask for a better product.',
    date: 'August 19, 2024',
  },
  {
    id: 'rev_9906_16',
    author: 'Nate S.',
    rating: 4,
    title: 'Great product, wish instructions were included',
    text: 'The caps themselves are 5-star quality without a doubt—engraving is sharp and exact. Deducting 1 star only because there were no step-by-step mounting instructions in the box. Pretty self-explanatory installation, but a quick guide or prep card would be nice.',
    date: 'August 5, 2024',
  },
  {
    id: 'rev_9906_17',
    author: 'Kyle Vance',
    rating: 4,
    title: 'Awesome etching, took a little force to snap in',
    text: "The passenger side fit perfectly right off the bat, but the driver side cap required a bit of pressure and alignment effort to fit 100% flush over my '05 Silverado housing. Once in place, it looks phenomenal.",
    date: 'July 22, 2024',
  },
  {
    id: 'rev_9906_18',
    author: 'Corey M.',
    rating: 4,
    title: 'Pricey, but the quality justifies it',
    text: 'Almost $300 is steep for mirror covers, but considering these are actual custom-etched pieces and not cheap mass-produced plastic, it makes sense. Beautiful finish on my GMC Sierra.',
    date: 'July 8, 2024',
  },
  {
    id: 'rev_9906_19',
    author: 'Brett L.',
    rating: 4,
    title: 'Shipping took longer than expected, but product is legit',
    text: "Shipping took about 7 business days instead of the estimated 3-5, likely due to order processing times. However, once they arrived, I couldn't be happier with the build quality and finish.",
    date: 'June 24, 2024',
  },
  {
    id: 'rev_9906_20',
    author: 'Chris K.',
    rating: 4,
    title: 'Looks great, add extra double-sided tape just in case',
    text: 'The engraving detail on these is phenomenal. The included adhesive works fine, but I added an extra strip of heavy-duty 3M automotive tape along the top lip just for my own peace of mind on the highway.',
    date: 'June 10, 2024',
  },
  {
    id: 'rev_9906_21',
    author: 'Garrett Ross',
    rating: 4,
    title: 'Slightly darker in person than photo, still awesome',
    text: 'The contrast in the engraving cuts appears a bit darker in person compared to the studio lighting photos on the site. Still looks super slick on my black 2004 Chevy.',
    date: 'May 27, 2024',
  },
  {
    id: 'rev_9906_22',
    author: 'Tyler J.',
    rating: 3,
    title: 'Looks good, but hard to see detail from far away',
    text: "Up close, the craftsmanship is undeniable. However, from more than 10-15 feet away, the engraving blends into the finish and just looks like a textured silver/grey cap. Decent mod, but depends on what look you're going for.",
    date: 'May 13, 2024',
  },
  {
    id: 'rev_9906_23',
    author: 'Justin W.',
    rating: 3,
    title: "Tight fit on my '99 Silverado",
    text: 'Had a bit of trouble getting the bottom corners to lay completely flat over my factory 1999 mirror trim. Had to use a heat gun on low for a couple of seconds to get the shell to contour properly before sticking.',
    date: 'April 29, 2024',
  },
  {
    id: 'rev_9906_24',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Good quality, but premium price',
    text: 'Quality is good and engraving is deep, but at $290 I expected slightly thicker material. Serves its purpose as an exterior aesthetic upgrade for my show truck.',
    date: 'April 15, 2024',
  },
  {
    id: 'rev_9906_25',
    author: 'Richie D.',
    rating: 2,
    title: 'Slight alignment issue on my driver side cap',
    text: "The passenger cap fit smoothly, but my driver side piece had a slight 1-2mm gap along the outer bottom edge where it wouldn't seat flush against the mirror body. Reached out to customer support to swap for a replacement driver cap.",
    date: 'April 1, 2024',
  },
];

async function main() {
  applyWeightedReviewDates(reviews);
  console.log('Applied weighted dates. Sample:', reviews[0].date, '→', reviews[reviews.length - 1].date);

  const productsFile = path.join(__dirname, '../data/products.json');
  const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
  const idx = products.findIndex((p) => p.slug === SLUG);
  if (idx === -1) {
    console.error('Product not found in products.json:', SLUG);
    process.exit(1);
  }
  products[idx].reviews = reviews;
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
  console.log('Updated products.json with', reviews.length, 'reviews');

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data: product, error: fetchError } = await supabase
    .from('products')
    .select('id, dimensions')
    .eq('slug', SLUG)
    .single();

  if (fetchError || !product) {
    console.error('Supabase fetch failed:', fetchError?.message || 'not found');
    process.exit(1);
  }

  const dimensions =
    product.dimensions && typeof product.dimensions === 'object' && !Array.isArray(product.dimensions)
      ? { ...product.dimensions }
      : {};
  dimensions.customer_reviews = reviews;

  // Prefer dedicated reviews column; fall back to dimensions.customer_reviews
  let { error: updateError } = await supabase
    .from('products')
    .update({ reviews })
    .eq('id', product.id);

  if (updateError) {
    console.log('reviews column update failed (' + updateError.message + '), using dimensions...');
    ({ error: updateError } = await supabase
      .from('products')
      .update({ dimensions })
      .eq('id', product.id));
  }

  if (updateError) {
    console.error('Supabase update failed:', updateError.message);
    process.exit(1);
  }

  // Verify
  const { data: verify } = await supabase
    .from('products')
    .select('dimensions')
    .eq('slug', SLUG)
    .single();
  const count = verify?.dimensions?.customer_reviews?.length
    ?? (Array.isArray(verify?.reviews) ? verify.reviews.length : 0);
  console.log('Supabase verified review count:', count);
  console.log('Done.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
