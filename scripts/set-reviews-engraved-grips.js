/**
 * Reviews for: engraved-grips-please-specify-the-exact-model-of-the-firearm
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'engraved-grips-please-specify-the-exact-model-of-the-firearm';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_grips_01',
    author: 'Colton "1911" R. (Verified Buyer)',
    rating: 5,
    title: 'Fitment on my Full-Size 1911 was 100% drop-in perfection',
    text: 'Specified a full-size 1911 frame when ordering. The grip screw bushings lined up down to the exact fraction of a millimeter without needing any fitting or filing. Absolutely stunning scrollwork.',
    verified: true,
  },
  {
    id: 'rev_grips_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Surprising amount of tactile grip',
    text: 'Was slightly worried that deep metallic engraving would feel slippery during range sessions, but the relief cuts give your hands plenty of bite and purchase under recoil. Function meets art.',
  },
  {
    id: 'rev_grips_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Transformed my Beretta 92FS',
    text: 'Ordered these for my Beretta 92FS. The magazine release cutout and safety lever clearance were sculpted perfectly into the engraved pattern. Outstanding craftsmanship.',
  },
  {
    id: 'rev_grips_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Precision machining around safety cutouts',
    text: "Installed this set on a customer's custom Sig P226 build. The ambidextrous safety notch and mainspring housing contouring were spot on. No binding anywhere.",
  },
  {
    id: 'rev_grips_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Impervious to gun oil and solvents',
    text: 'Put these through a 300-round range trip and a heavy cleaning with CLP solvent afterward. The protective finish wiped completely clean with zero hazing or degradation.',
  },
  {
    id: 'rev_grips_06',
    author: 'Logan "P226" M.',
    rating: 5,
    title: 'Made a standard pistol look like a heirloom custom',
    text: 'Replaced stock rubber panels with these custom engraved metal grips. It instantly took my handgun from a plain black tool to a barbecue-gun showpiece.',
  },
  {
    id: 'rev_grips_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Padded jewel box packaging',
    text: 'Arrived in a dense foam-padded box with protective film on both left and right grip panels. Arrived in absolute mint condition without a single flaw.',
  },
  {
    id: 'rev_grips_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Deep relief scrollwork catches light nicely',
    text: "The depth in the carving creates great contrast between the polished highlights and dark etched background. Photos online don't do it justice.",
  },
  {
    id: 'rev_grips_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'No frame wobble once torqued down',
    text: 'Torqued the grip screws down using O-rings. The backing sits completely flush against the steel frame with zero flex or play.',
  },
  {
    id: 'rev_grips_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Smooth customer support model verification',
    text: 'Noted my specific frame variant in the order box. Support emailed within two hours just to double-check my ambidextrous safety specs before cutting the metal. Top-tier service.',
  },
  {
    id: 'rev_grips_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Handmade artistic quality',
    text: 'Looking close at the scroll pattern under shop lighting reveals incredible detail. Crisp lines, smooth edges, and flawless symmetry between both sides.',
  },
  {
    id: 'rev_grips_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every dollar for custom metalwork',
    text: '$295 is an incredible value for custom-tailored metal grip panels of this caliber. Elevates the overall feel of the firearm immediately.',
  },
  {
    id: 'rev_grips_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect fit on CZ-75 SP-01',
    text: 'Sized specifically for my CZ-75. Palm swell and screw hole locations matched the frame cutouts cleanly without modifying my stock screws.',
  },
  {
    id: 'rev_grips_14',
    author: 'Colton M.',
    rating: 5,
    title: 'No sharp edges against palms',
    text: "The perimeter edges and engraving relief lines are deburred smoothly so they don't dig uncomfortably into your palm during extended range days.",
  },
  {
    id: 'rev_grips_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Everyone asks about them at the range',
    text: 'Took my 1911 out to the range over the weekend and had three different shooters ask where I bought these grips. Engraving Nation hit a home run.',
  },
  {
    id: 'rev_grips_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Holds tight under recoil',
    text: "Ran through heavy 230gr .45 ACP loads. The grips stayed completely secure and didn't loosen up on the frame bushings.",
  },
  {
    id: 'rev_grips_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom aesthetic',
    text: 'Clean, detailed, and feels great in hand. Easily one of the best aesthetic upgrades you can add to a handgun.',
  },
  {
    id: 'rev_grips_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Fits leather and kydex holsters',
    text: "The profile remains sleek enough that it doesn't cause any snagging or clearance issues when drawing from my custom leather holster.",
  },
  {
    id: 'rev_grips_19',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning grips, use grip screw O-rings',
    text: 'Quality is easily 5 stars. I recommend using rubber O-rings on your grip screws during install to prevent the screws from backing out against metal panels under recoil.',
  },
  {
    id: 'rev_grips_20',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, double check your frame size',
    text: 'Beautiful engraving depth! Just ensure you know whether your 1911 is Full Size or Compact/Officer before submitting your model info so you get the right screw spacing.',
  },
  {
    id: 'rev_grips_21',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish grip screws were included',
    text: 'Excellent metal grips. Including a matching set of engraved or polished grip screws in the box would make this package 10/10.',
  },
  {
    id: 'rev_grips_22',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks heirloom grade, premium price',
    text: '$295 is an investment for grips, but given that they are custom-machined and deeply engraved to your firearm spec, the quality matches the tag.',
  },
  {
    id: 'rev_grips_23',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Shipping took a couple days longer than projected by the carrier due to custom processing, but the grips arrived well packed and look great installed.',
  },
  {
    id: 'rev_grips_24',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction and clean lines',
    text: 'Engraving depth is uniform across both panels. Fits tight against the mainspring housing and frame contours.',
  },
  {
    id: 'rev_grips_25',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits Sig P229 frame after careful alignment',
    text: 'Sizing was accurate for my P229. Getting the rear pin alignment right took a minute of patience, but once torqued, they look fantastic.',
  },
  {
    id: 'rev_grips_26',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the handgun a very refined, custom-shop look. The pattern depth catches ambient lighting cleanly.',
  },
  {
    id: 'rev_grips_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires careful model selection',
    text: 'The grips are beautifully detailed. However, make sure you explicitly list your exact frame variant (e.g., magwell vs standard bevel, ambidextrous safety) in the order notes or you might need minor fitting.',
  },
  {
    id: 'rev_grips_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Aggressive texture for bare hands',
    text: "The engraved cuts look amazing, but the texture can feel a little bitey during long 200+ round range sessions if you aren't wearing shooting gloves.",
  },
  {
    id: 'rev_grips_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, premium cost',
    text: 'Top-shelf metalwork without a doubt, but $295 is a high price point for grip panels. Great for dedicated show builds.',
  },
  {
    id: 'rev_grips_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Slightly tight around mag release button',
    text: "The engraving detail is incredible, but the left panel's mag release bevel was slightly tight on my CZ-75, causing the button to stick. Had to lightly hone the inner edge of the cutout with a micro file to clear it.",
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
