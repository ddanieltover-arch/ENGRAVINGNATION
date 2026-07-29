/**
 * Reviews for: black-front-emblem-fully-engraved
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'black-front-emblem-fully-engraved';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_bfe_01',
    author: 'Mason "Trail Boss" R. (Verified Buyer)',
    rating: 5,
    title: 'Full surface coverage is worth the money',
    text: 'I was deciding between the partially engraved options and this fully engraved black front emblem. So glad I went full-face! The pattern goes edge-to-edge without any awkward blank spots. Installed on my 2021 Silverado ZR2 front grille.',
    verified: true,
  },
  {
    id: 'rev_bfe_02',
    author: 'Gavin T.',
    rating: 5,
    title: 'The centerpiece of my front bumper setup',
    text: "When people walk up to my truck, this is the very first thing they comment on. The deep 3D-etched texture catches daylight in a way flat gloss black badges just can't replicate.",
  },
  {
    id: 'rev_bfe_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Replaced my faded factory gold bowtie',
    text: 'My OEM Chevy gold badge was fading and cracking from the hot Texas sun. Dropped this on in under 15 minutes. It transformed my front end from stock to custom instantly.',
  },
  {
    id: 'rev_bfe_04',
    author: 'Cole W. (Custom Off-Road Builds)',
    rating: 5,
    title: 'Stands up to serious off-road mud and debris',
    text: "We took the truck out on a weekend trail ride through heavy mud and gravel. Pressure washed the front grille when we got back, and the engraving texture didn't trap grime or lose its finish.",
  },
  {
    id: 'rev_bfe_05',
    author: 'Jake M.',
    rating: 5,
    title: 'Crisp hand-etched craftsmanship',
    text: 'The precision on the geometry is top shelf. Every cut across the emblem face is sharp, clear, and uniform. You definitely get what you pay for with Engraving Nation.',
  },
  {
    id: 'rev_bfe_06',
    author: 'Cody "Blackout" L.',
    rating: 5,
    title: 'Completely completes the front chrome delete',
    text: "If you're doing a total chrome delete on your Silverado or Tahoe, don't leave the front gold bowtie stock. This blacked-out full emblem ties the whole front fascia together seamlessly.",
  },
  {
    id: 'rev_bfe_07',
    author: 'Austin K.',
    rating: 5,
    title: 'Ultra-strong adhesive & alignment pegs',
    text: 'Popped off the old unit and lined up the mounting pins. Once pressed into place, it sat completely flush against the grille mesh. Zero movement or wobble.',
  },
  {
    id: 'rev_bfe_08',
    author: 'Dustin B.',
    rating: 5,
    title: 'Looks like a SEMA show piece',
    text: 'My buddy builds high-end show trucks and recommended this brand. Quality is indistinguishable from a $1,000 custom billet shop job. Highly impressed!',
  },
  {
    id: 'rev_bfe_09',
    author: 'Robby H.',
    rating: 5,
    title: 'Packaging was bulletproof',
    text: 'Arrived in a custom foam-padded box with protective film covering the emblem face. Arrived without a single fingerprint or smudge.',
  },
  {
    id: 'rev_bfe_10',
    author: 'Tanner Vance',
    rating: 5,
    title: 'Heavy-duty construction, not flimsy plastic',
    text: 'Has a dense, substantial feel in your hand. Clear coat feels thick enough to resist rock strikes at highway speed.',
  },
  {
    id: 'rev_bfe_11',
    author: 'Gage M.',
    rating: 5,
    title: 'Stealthy look in low light, brilliant in the sun',
    text: 'At dusk, it looks like a sleek blacked-out emblem, but under direct sunlight the intricate full-surface etching pops like crazy.',
  },
  {
    id: 'rev_bfe_12',
    author: 'Caleb "ZR2" P.',
    rating: 5,
    title: 'Super easy weekend project',
    text: "Spent maybe 20 minutes in the driveway swapping it out. Easiest exterior appearance modification I've done on my truck so far.",
  },
  {
    id: 'rev_bfe_13',
    author: 'Logan D.',
    rating: 5,
    title: 'No reflection glare, pure aggressive style',
    text: 'Swapped out a chrome overlay that used to blind oncoming traffic when sun hit it. This black textured surface looks far more aggressive and refined.',
  },
  {
    id: 'rev_bfe_14',
    author: 'Bryce T.',
    rating: 5,
    title: 'Fits 2022+ refreshed Silverado grilles perfectly',
    text: 'Double checked compatibility with my refreshed front grille before ordering. Mounted right into the factory location with no trimming needed.',
  },
  {
    id: 'rev_bfe_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Worth the $290 investment',
    text: "It's a bit of a premium price tag for a single emblem, but considering it's fully etched across the face and built to last the life of the vehicle, it's worth every dollar.",
  },
  {
    id: 'rev_bfe_16',
    author: 'Nate Jennings',
    rating: 5,
    title: 'Best gift my wife ever got me for my truck',
    text: "Received this for my birthday. Unboxing it was awesome. I couldn't wait to get out to the garage and install it right away.",
  },
  {
    id: 'rev_bfe_17',
    author: 'Derek "High Country" W.',
    rating: 5,
    title: 'Complements my aftermarket bumper perfectly',
    text: 'Mounted on my High Country with a steel front bumper. The full black engraving matches the powder-coated steel theme flawlessy.',
  },
  {
    id: 'rev_bfe_18',
    author: 'Garrett H.',
    rating: 5,
    title: 'Zero fading after 6 months in Arizona heat',
    text: 'Sun exposure ruins cheap plastic trim out here, but the protective coating on this badge has stayed dark glossy black through 100+ degree summer days.',
  },
  {
    id: 'rev_bfe_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Precision edge work',
    text: 'Even around the outer gold-trim border area of the bowtie shape, the engraving cuts remain uniform and tight. True craftmanship.',
  },
  {
    id: 'rev_bfe_20',
    author: 'Colton M.',
    rating: 5,
    title: 'Shipped faster than expected',
    text: 'Ordered on Tuesday afternoon, received it by Friday. Great customer communication from the seller with tracking info right away.',
  },
  {
    id: 'rev_bfe_21',
    author: 'Hunter B.',
    rating: 5,
    title: 'A must-have for blacked-out front ends',
    text: "Gives the front grille a menacing posture. Photos online don't do justice to how deep the texture actually is.",
  },
  {
    id: 'rev_bfe_22',
    author: 'Travis "Rally" P.',
    rating: 5,
    title: 'Car wash durable',
    text: 'Gone through multiple touchless and brush car washes over the past two months. The adhesive backing holds like concrete and no finish chipping.',
  },
  {
    id: 'rev_bfe_23',
    author: 'Eli W.',
    rating: 5,
    title: '10 out of 10 recommendation',
    text: 'If you want your Chevy to stand out at truck meets without looking tacky, this fully engraved front emblem is the move.',
  },
  {
    id: 'rev_bfe_24',
    author: 'Braden K.',
    rating: 4,
    title: 'Awesome emblem, removing old factory clips was annoying',
    text: "The emblem itself is a masterpiece. Giving 4 stars only because Chevy's stock emblem retainers are a hassle to unclip from behind the grille mesh. Once off, this new one snapped right in.",
  },
  {
    id: 'rev_bfe_25',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great texture, wish it came with a trim removal tool',
    text: 'High quality material and beautiful etching. It would be awesome if they threw in a $2 plastic prying tool in the package to assist with getting the factory badge off.',
  },
  {
    id: 'rev_bfe_26',
    author: 'Corey M.',
    rating: 4,
    title: 'Slightly pricey, but quality speaks for itself',
    text: 'Spending $290 on a single front emblem gave me pause at first, but after unboxing and feeling the weight/depth, I have zero regrets.',
  },
  {
    id: 'rev_bfe_27',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks killer, make sure your grille surface is 100% clean',
    text: 'The engraving detail is top notch. Just make sure to thoroughly prep and degrease the mounting recess before installing to ensure max adhesive grip.',
  },
  {
    id: 'rev_bfe_28',
    author: 'Kyle S.',
    rating: 4,
    title: 'Very dark black finish, hard to see detail at night',
    text: 'In daytime sunlight it looks incredible. At night or under dim streetlights it looks like a flat black emblem unless light hits it at a specific angle. Still super clean.',
  },
  {
    id: 'rev_bfe_29',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid product, took 6 business days to arrive',
    text: 'Delivery took a little longer than expected due to carrier delays, but the item arrived in pristine condition and looks great on my Tahoe front grille.',
  },
  {
    id: 'rev_bfe_30',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits tight on 2019 Silverado 1500',
    text: "Took a little bit of firm hand pressure to seat the bottom tabs completely into the stock grille slots, but once clicked in, it's rock solid.",
  },
  {
    id: 'rev_bfe_31',
    author: 'Garrett V.',
    rating: 4,
    title: 'Minor fingerprint marks out of the box',
    text: 'Beautiful engraving work! Mine had a few smudges from packing that needed a quick wipe down with a microfiber cloth before installation.',
  },
  {
    id: 'rev_bfe_32',
    author: 'Brett L.',
    rating: 4,
    title: 'High quality, wish instructions had diagram',
    text: 'The front emblem looks amazing. A quick illustrated paper guide in the box showing tab release locations on OEM grilles would be a nice bonus for DIYers.',
  },
  {
    id: 'rev_bfe_33',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Looks good, but pattern is very subtle on gloss black grilles',
    text: "If you have an all-black gloss front grille, the black full engraving blends in quite a bit. It's a very stealth look, but I was hoping for slightly more visual separation from a distance.",
  },
  {
    id: 'rev_bfe_34',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience during installation',
    text: 'Emblem quality is good and heavy, but getting behind the upper grille shroud to push out the stock clips took longer than expected. Product itself is decent though.',
  },
  {
    id: 'rev_bfe_35',
    author: 'D. Miller',
    rating: 3,
    title: 'Good quality, high price tag',
    text: "\$290 is steep for an emblem upgrade. The hand/CNC etching detail is definitely clean, but it's a steep investment for a cosmetic front badge.",
  },
  {
    id: 'rev_bfe_36',
    author: 'Justin W.',
    rating: 3,
    title: 'Front camera clearance was snug',
    text: "If your truck has the front grille surround camera right near the bowtie area, take your time during installation so you don't scratch the camera housing lens.",
  },
  {
    id: 'rev_bfe_37',
    author: 'Richie D.',
    rating: 2,
    title: 'Top mounting tab chipped during install',
    text: 'The front engraving detail looks great, but one of the plastic mounting tabs on the rear side snapped off while I was trying to align it into the stock grille clip slot. Had to rely on extra 3M tape to keep it secure.',
  },
  {
    id: 'rev_bfe_38',
    author: 'Landon M.',
    rating: 2,
    title: 'Small clear coat run on lower corner',
    text: 'The main etching pattern is gorgeous, but the bottom left edge had a slight clear coat drip line that hardened. Reached out to support to see about getting a replacement front piece.',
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
