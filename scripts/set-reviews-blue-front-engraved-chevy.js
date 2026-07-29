/**
 * Reviews for: blue-front-engraved-chevy
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'blue-front-engraved-chevy';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_blue_01',
    author: 'Colton "Blue Flame" R. (Verified Buyer)',
    rating: 5,
    title: 'The electric blue pop against my black grille is unreal',
    text: 'Mounted this on my 2022 Midnight Edition Silverado. The cobalt blue tone paired with the physical engraving cuts gives the front end an unbelievable custom look. It pops so hard in direct sunlight!',
    verified: true,
  },
  {
    id: 'rev_blue_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Not your average factory blue badge',
    text: "Chevy's old stock blue was dull and flat. This custom blue metallic finish has actual depth and shimmer. You can tell a lot of care went into the engraving and color fill.",
  },
  {
    id: 'rev_blue_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Pristine clear coat protection',
    text: 'Was worried the blue tint might fade under the brutal Florida sun, but after four months of constant heat, it looks as vibrant as the day I unboxed it. Gloss coat is thick and smooth.',
  },
  {
    id: 'rev_blue_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Instant head-turner at the truck meets',
    text: "Installed this on a customer's blue-accented ZR2 build. Everyone at the weekend meet was asking whether it was hand-carved or CNC etched. High-end craftsmanship all around.",
  },
  {
    id: 'rev_blue_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Matches my custom brake calipers perfectly',
    text: 'Tied my entire color theme together. The shade of blue on this emblem matched my powder-coated blue calipers and tow hooks down to a tee.',
  },
  {
    id: 'rev_blue_06',
    author: 'Logan "Z71" M.',
    rating: 5,
    title: 'Snapped into OEM grille clips smoothly',
    text: 'The rear tabs line up exactly with the stock Chevy grille receiver slots. Clicked right in without any wiggle or gap around the outer rim.',
  },
  {
    id: 'rev_blue_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Deep engraving texture you can actually feel',
    text: "Running your hand over this piece, you feel real depth in the pattern cuts. It's not just a printed graphic or cheap vinyl sticker under clear coat.",
  },
  {
    id: 'rev_blue_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Looks incredible on Summit White paint',
    text: 'The contrast between a bright white Silverado front fascia and this vibrant blue emblem is sharp. Absolutely modernized the whole front end.',
  },
  {
    id: 'rev_blue_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Arrived early and safely packaged',
    text: 'Shipped inside a dense foam cutout box with protective film across the face. Zero scratches or smudges upon delivery.',
  },
  {
    id: 'rev_blue_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Survived heavy highway rock spray',
    text: 'Already put about 3,000 highway miles on it behind gravel trucks. No chips in the blue coat and no cracking on the emblem body.',
  },
  {
    id: 'rev_blue_11',
    author: 'Erick T.',
    rating: 5,
    title: '15-minute install in the garage',
    text: 'Reached behind the upper grille cover with a small flathead to release the factory clips, popped the old gold badge off, and snapped this blue one in. Super simple.',
  },
  {
    id: 'rev_blue_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Saves paying thousands for a full custom front bumper',
    text: "Giving your truck a unique look doesn't always require replacing huge body parts. This blue badge gives the front end character for a fraction of shop prices.",
  },
  {
    id: 'rev_blue_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Metallic flake in the blue is top notch',
    text: 'The blue paint has subtle metallic flake embedded in it. Under streetlights at night or bright midday sun, the light play across the cuts is gorgeous.',
  },
  {
    id: 'rev_blue_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Solid, heavy construction',
    text: "It doesn't feel like flimsy recycled plastic. Has a reassuring density and weight in your hands out of the box.",
  },
  {
    id: 'rev_blue_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Worth the premium cost for custom metal work',
    text: "I was hesitant spending $290 on a front bowtie, but once you hold it and see the precision of the engraving, you realize it's a piece of custom auto art.",
  },
  {
    id: 'rev_blue_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Perfect fitment on 2021 Colorado',
    text: 'Dimensions were 100% accurate for my Colorado front grille housing. Sits flush against the surrounding trim.',
  },
  {
    id: 'rev_blue_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom detail',
    text: "Sharp cuts, rich royal/cobalt blue finish, and crystal clear gloss overlay. Couldn't ask for a better upgrade for my daily driver.",
  },
  {
    id: 'rev_blue_18',
    author: 'Gage M.',
    rating: 5,
    title: 'No water spotting or fading after wash',
    text: 'Power washed the truck three times since installing it. Water beads right off the clear coat without leaving dull residue in the pattern grooves.',
  },
  {
    id: 'rev_blue_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Stands out from the sea of blacked-out trucks',
    text: 'Everyone goes for all-black badges these days. Adding this custom engraved blue badge gave my build a distinct identity while keeping it tasteful.',
  },
  {
    id: 'rev_blue_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Awesome customer support',
    text: 'Messaged Engraving Nation prior to ordering to verify fitment for my specific trim package. They responded in under an hour with complete confirmation.',
  },
  {
    id: 'rev_blue_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Gives the truck an aggressive stance',
    text: 'Combined with my dark mesh aftermarket grille, this blue bowtie makes the front fascia look wide and aggressive.',
  },
  {
    id: 'rev_blue_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Flawless edge contours',
    text: 'The outer chrome/blue border interface is super clean. No sloppy paint overrun or fuzzy lines along the outer shape of the bowtie.',
  },
  {
    id: 'rev_blue_23',
    author: 'Jake M.',
    rating: 5,
    title: 'A true high-end accent piece',
    text: 'The blue hue is deep and rich, not neon or cheap looking. It looks like a high-dollar factory concept option.',
  },
  {
    id: 'rev_blue_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Fits 2020 Tahoe front grille like OEM',
    text: "Installed on my wife's Tahoe. Took 10 minutes total and she loves the subtle pop of color against the dark metallic paint.",
  },
  {
    id: 'rev_blue_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Clear coat finish is glassy',
    text: 'Reflection across the face is glass-smooth. Smooth texture that makes bug removal easy during summer washing.',
  },
  {
    id: 'rev_blue_26',
    author: 'Eli W.',
    rating: 5,
    title: 'Will definitely buy from them again',
    text: "Quality exceeded my expectations. I'm already eyeing up the matching door trim accents next!",
  },
  {
    id: 'rev_blue_27',
    author: 'Braden K.',
    rating: 4,
    title: 'Gorgeous blue, front clips were a bit rigid',
    text: "Color and engraving are easily 5-star quality. The mounting clips on the back were stiff and required a bit of firm pressure to seat into the stock grille, but once in, they aren't going anywhere.",
  },
  {
    id: 'rev_blue_28',
    author: 'Jordan T.',
    rating: 4,
    title: 'Slightly darker blue in shade, pops bright in sun',
    text: 'Under cloudy skies or in garage lighting, the blue appears as a dark navy tone. Once step into direct sunlight, the vibrant electric blue metallic pops out. Still love it!',
  },
  {
    id: 'rev_blue_29',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality, wish it included installation tips',
    text: 'Stunning badge upgrade. A small card in the box detailing how to release OEM grille clips without breaking them would be a helpful addition for beginners.',
  },
  {
    id: 'rev_blue_30',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Great accent piece, premium pricing',
    text: '$290 is a decent investment for a front badge, but the level of detailed hand/CNC engraving and custom blue finish makes up for the price tag.',
  },
  {
    id: 'rev_blue_31',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery delayed by 2 days, product is great',
    text: 'Package got held up at the regional postal facility for an extra two days, but the emblem arrived in perfect condition and looks fantastic on my Silverado.',
  },
  {
    id: 'rev_blue_32',
    author: 'M. Ross',
    rating: 4,
    title: 'Looks amazing, handle with microfiber only',
    text: 'The gloss coat is super clean, but like any high-gloss dark/colored finish, fingerprints show easily when installing. Keep a microfiber cloth handy to wipe it down!',
  },
  {
    id: 'rev_blue_33',
    author: 'Drew P.',
    rating: 4,
    title: 'Sharp detail, matches blue exterior decals',
    text: 'Engraving is sharp down to the millimeter. Color is slightly richer than my vinyl bed decals, but close enough to look like a cohesive theme.',
  },
  {
    id: 'rev_blue_34',
    author: 'Garrett V.',
    rating: 4,
    title: 'Fits good, takes patience on 2019+ grilles',
    text: 'Getting behind the upper radiator shroud on 2019+ trucks takes a minute, but once you reach the emblem housing, this replacement snaps in securely.',
  },
  {
    id: 'rev_blue_35',
    author: 'Brett L.',
    rating: 4,
    title: 'Nice custom touch',
    text: 'Adds personality to the truck without looking over-the-top. The blue color has a great metallic sheen to it.',
  },
  {
    id: 'rev_blue_36',
    author: 'Nico A.',
    rating: 4,
    title: 'Awesome build quality',
    text: "High end materials used. The engraving isn't shallow—it has substantial physical depth across the whole face.",
  },
  {
    id: 'rev_blue_37',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Color is navy under indoor light',
    text: 'The blue tint is a lot darker inside my garage than what showed on my monitor screen. It looks electric outdoors, but indoors it looks almost dark royal/navy. Still decent quality.',
  },
  {
    id: 'rev_blue_38',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires firm pressure to click into place',
    text: "Took a bit of effort to snap the top right retention tab into my '18 Silverado grille slot. Once forced in, it sat flat, but took more effort than expected.",
  },
  {
    id: 'rev_blue_39',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice badge, high price tag',
    text: 'Quality craftsmanship is undeniable, but $290 for a single front emblem is on the high end of exterior mod pricing.',
  },
  {
    id: 'rev_blue_40',
    author: 'Justin W.',
    rating: 3,
    title: 'Engraving is a bit subtle on darker blue paint',
    text: 'If your truck body is dark blue, the blue emblem kind of blends into the paint from a distance. Best suited for black, white, silver, or grey trucks for maximum contrast.',
  },
  {
    id: 'rev_blue_41',
    author: 'Richie D.',
    rating: 2,
    title: 'One clip tab arrived bent in the box',
    text: 'The face and blue engraving looked gorgeous, but the bottom left mounting tab on the back was bent inward during transit. Had to carefully heat and bend it straight so it would clip into my grille properly.',
  },
  {
    id: 'rev_blue_42',
    author: 'Landon M.',
    rating: 2,
    title: 'Small speck under clear coat near border',
    text: 'The blue metallic paint and etching look great overall, but mine had a small dust speck trapped under the final clear coat near the right point of the bowtie. Contacted customer service for an exchange.',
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
