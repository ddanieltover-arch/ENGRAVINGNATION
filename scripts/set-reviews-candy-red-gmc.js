/**
 * Reviews for: candy-red-gmc-front-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'candy-red-gmc-front-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_candy_01',
    author: 'Colton "Denali" R. (Verified Buyer)',
    rating: 5,
    title: 'The Candy Red glow on a black Denali grille is unmatched',
    text: 'Photos do not do this red justice. The translucent candy finish lets the metal etching underneath shine right through. Upgraded my 2021 Sierra 1500 Denali front grille and it completely changed the attitude of the truck.',
    verified: true,
  },
  {
    id: 'rev_candy_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Precision across all three letters',
    text: "Getting three separate letters to look completely identical in etching depth and color tint is tough, but Engraving Nation pulled it off flawlessly. The 'G', 'M', and 'C' match 100%.",
  },
  {
    id: 'rev_candy_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Deep glass-like clear coat finish',
    text: "The clear coat over the candy red is thick, smooth, and super reflective. Cleaned all the dead summer bugs off after a 600-mile road trip and there isn't a single scratch or dull spot.",
  },
  {
    id: 'rev_candy_04',
    author: 'Gavin & Sons Diesel',
    rating: 5,
    title: 'Red accents match factory red tow hooks',
    text: 'Installed these on an AT4 Sierra. The Candy Red finish coordinates exceptionally well with the factory red recovery hooks in the lower bumper. Outstanding build quality.',
  },
  {
    id: 'rev_candy_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Looks like a custom 1-off paint job',
    text: 'Local body shop quoted me double this price to strip, etch, and candy-coat my stock GMC letters. Save yourself the hassle and grab this set instead.',
  },
  {
    id: 'rev_candy_06',
    author: 'Logan "AT4" M.',
    rating: 5,
    title: 'Snapped into the front grille without play',
    text: "Alignment pins and rear mounting tabs lined up right into the factory positions on my '20 Yukon. Clicked into place firmly with zero rattle or wobble.",
  },
  {
    id: 'rev_candy_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Intricate texture that catches every ray of sun',
    text: 'Under direct sunlight, the red takes on a liquid, metallic appearance due to the physical grooves in the metal face. Hands down the coolest exterior mod on my rig.',
  },
  {
    id: 'rev_candy_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Fast processing and pristine packaging',
    text: 'Arrived within 4 business days. Each letter was individually wrapped in protective foam within a heavy-duty box. Arrived ready to install with zero smudges.',
  },
  {
    id: 'rev_candy_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'No signs of rock chipping on the highway',
    text: "Been running this emblem on my daily driver F250/GMC work route for three months. Highway gravel and road grime haven't pitted or chipped the top clear layer at all.",
  },
  {
    id: 'rev_candy_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Ditches the plain flat red factory plastic',
    text: 'Stock GMC red badges look flat and plasticky. Swapping to this candy red engraved set adds incredible dimension to the front end.',
  },
  {
    id: 'rev_candy_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Simple 20-minute driveway install',
    text: 'Popped off the plastic top shroud over the radiator, reached behind the grille with a trim tool to release the old clips, and pressed these new letters in. Easiest project of the weekend.',
  },
  {
    id: 'rev_candy_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Gives the truck an aggressive front-end posture',
    text: 'Tied in with my dark aftermarket headlights and gloss black grille surround, these red letters serve as the ultimate focal point on the front fascia.',
  },
  {
    id: 'rev_candy_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Thick metal core feel',
    text: "Heavy, dense quality. These aren't cheap flimsy overlays glued onto plastic—they feel substantial and built for long-term road use.",
  },
  {
    id: 'rev_candy_14',
    author: 'Colton M.',
    rating: 5,
    title: 'High color contrast in bright light',
    text: 'In low light it looks like a deep ruby red, but when sunlight hits the engraved pattern, the red turns bright metallic cherry. Unreal visual effect!',
  },
  {
    id: 'rev_candy_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Worth every penny of the $290 price tag',
    text: "You get what you pay for in the truck world. This isn't a cheap sticker or dip; it's high-end custom metalwork that elevates your whole truck.",
  },
  {
    id: 'rev_candy_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Flawless fitment on 2022 Sierra 2500HD',
    text: 'Ordered for my HD Duramax build. The scale and mounting clip positions matched the factory grille surround cutout precisely.',
  },
  {
    id: 'rev_candy_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 finish depth',
    text: 'The candy tint layer has zero orange peel or cloudiness. The underlying etching shines right through with crystal clarity.',
  },
  {
    id: 'rev_candy_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds up against commercial car washes',
    text: 'Passed multiple high-pressure touchless washes without any clear coat delamination or edge peeling. Super resilient finish.',
  },
  {
    id: 'rev_candy_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Complements white and grey paint beautifully',
    text: 'Installed on a Summit White Sierra. The red emblem provides just enough color pop without overwhelming the front profile.',
  },
  {
    id: 'rev_candy_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Top-tier customer communication',
    text: 'Had a question regarding year model crossover on my 2018/2019 Sierra trim. Customer support confirmed the right part number within an hour.',
  },
  {
    id: 'rev_candy_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'The engraving pattern is super clean',
    text: 'Looking closely at the etching inside the letter borders, every cut line is laser-precise. Zero rough burrs or paint pooling in the corners.',
  },
  {
    id: 'rev_candy_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Stealthy blood red in the shade',
    text: 'Gives off a sinister deep blood-red tone when parked in the garage or under dusk light. Absolutely love the dual personality of this color.',
  },
  {
    id: 'rev_candy_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Show-truck ready straight out of the box',
    text: "If you compete at regional truck shows, small details like this engraved candy emblem will set your build apart on the judge's sheet.",
  },
  {
    id: 'rev_candy_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Fits 2019 Yukon XL front mesh perfectly',
    text: "Upgraded my wife's Yukon front grille. She was amazed at how much cleaner and sleeker the front end looks compared to factory stock plastic.",
  },
  {
    id: 'rev_candy_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Smooth glass texture makes bug cleanup a breeze',
    text: 'Because the physical etching is sealed under a heavy clear coat, dead insects wipe off easily with a microfiber towel and quick detail spray.',
  },
  {
    id: 'rev_candy_26',
    author: 'Eli W.',
    rating: 5,
    title: 'Will recommend to all my truck buddies',
    text: 'Already had two neighbors ask where I got this front set. Quality is undeniable. Will definitely be back for more custom trim pieces!',
  },
  {
    id: 'rev_candy_27',
    author: 'Dalton K.',
    rating: 5,
    title: 'Reflects light like a polished jewel',
    text: 'At night under streetlights, the candy clear coat catches ambient light beautifully. Gives the front end a luxury custom feel.',
  },
  {
    id: 'rev_candy_28',
    author: 'Wyatt C.',
    rating: 5,
    title: 'Solid retention clips on the back',
    text: "The plastic mounting prongs on the back of the letters are sturdy and didn't feel brittle during installation. Locked into place securely.",
  },
  {
    id: 'rev_candy_29',
    author: 'Nico A.',
    rating: 5,
    title: 'Transformed my stock GMC front end',
    text: 'Best single visual mod you can do to a GMC truck. Replaces the plain red factory badge with something truly artistic.',
  },
  {
    id: 'rev_candy_30',
    author: 'Braden K.',
    rating: 4,
    title: 'Beautiful red tint, removing old factory clips took patience',
    text: "The product quality is a 5/5 easily. I'm dropping one star solely because GMC's factory clips behind the front grille mesh are stubborn to release. Take your time during removal!",
  },
  {
    id: 'rev_candy_31',
    author: 'Jordan T.',
    rating: 4,
    title: 'Slightly darker in low light than expect, pops bright in sun',
    text: 'In shadowed areas or on overcast days, the candy red appears as a dark burgundy/maroon. Once the sun shines directly on it, the bright candy red pops out.',
  },
  {
    id: 'rev_candy_32',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, wish a trim wedge was included',
    text: 'Gorgeous metalwork and candy tint! Including a cheap plastic prying wedge in the box to help pop the original letters off would make this a 10/10 package.',
  },
  {
    id: 'rev_candy_33',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Looks incredible, make sure your grille recess is wiped clean',
    text: 'The depth in the red coat is stunning. Just make sure to thoroughly clean out dirt buildup from the factory letter cutouts before snapping these new ones in.',
  },
  {
    id: 'rev_candy_34',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 6 business days',
    text: 'Transit time was slightly longer than estimated, likely due to carrier delays, but the product arrived safely packed and looks amazing on my Sierra AT4.',
  },
  {
    id: 'rev_candy_35',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid construction, watch out for fingerprints during install',
    text: 'Glossy candy finishes show smudges easily during installation. Wipe the letters down with a clean microfiber cloth right after mounting for max shine.',
  },
  {
    id: 'rev_candy_36',
    author: 'Drew P.',
    rating: 4,
    title: 'Sharp detail across all 3 letters',
    text: 'Etching is crisp and uniform. Color is slightly deeper than my factory red bed decals, but looks like an intentional custom contrast.',
  },
  {
    id: 'rev_candy_37',
    author: 'Garrett V.',
    rating: 4,
    title: 'Tight fit on 2019+ Sierra HD grilles',
    text: "Took a firm press with the palm of my hand to click the center 'M' letter completely flush into the grille, but once seated, it's locked down solid.",
  },
  {
    id: 'rev_candy_38',
    author: 'Brett L.',
    rating: 4,
    title: 'High-end aesthetic upgrade',
    text: 'Adds great character to the truck. The candy red has a rich metallic shimmer under direct sunlight.',
  },
  {
    id: 'rev_candy_39',
    author: 'Nico "GMC" V.',
    rating: 4,
    title: 'Great depth in the etching',
    text: 'You can easily see the physical depth of the custom cuts underneath the red tinted gloss coat. Really cool craftmanship.',
  },
  {
    id: 'rev_candy_40',
    author: 'T. Jenkins',
    rating: 4,
    title: 'Very pleased with the build quality',
    text: 'Solid materials and clean edges throughout. Gives my GMC a distinctive presence on the road.',
  },
  {
    id: 'rev_candy_41',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Color tint is dark maroon in shadowed garages',
    text: 'Under fluorescent garage lights or shade, the red tint looks quite dark maroon. Outdoors in daylight it lights up bright candy red, but keep lighting conditions in mind.',
  },
  {
    id: 'rev_candy_42',
    author: 'Tyler G.',
    rating: 3,
    title: "Required firm pressure on the 'G' letter clip",
    text: "The 'M' and 'C' clicked in effortlessly, but the top tab on the 'G' required extra alignment effort to catch the factory clip slot on my 2017 Sierra grille.",
  },
  {
    id: 'rev_candy_43',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice emblem set, premium price point',
    text: "Craftsmanship is top tier, but $290 is a steep investment for front grille lettering. It's a high-end cosmetic mod for sure.",
  },
  {
    id: 'rev_candy_44',
    author: 'Justin W.',
    rating: 3,
    title: 'Matches red truck paint closely',
    text: 'If your GMC is painted Cayenne Red or Cardinal Red, this candy emblem tint will blend in slightly with the body paint. Better suited for Black, White, or Grey trucks for max contrast.',
  },
  {
    id: 'rev_candy_45',
    author: 'B. Vance',
    rating: 3,
    title: 'Good quality, box arrived slightly squashed',
    text: 'The shipping box got crushed on one corner during transit by the carrier. Thankfully the interior foam protected the candy letters from getting scratched.',
  },
  {
    id: 'rev_candy_46',
    author: 'Richie D.',
    rating: 2,
    title: "Middle tab on the 'M' letter snapped during install",
    text: "The front candy finish and engraving look stunning, but one of the plastic retention prongs on the back of the 'M' letter snapped off when I was pressing it into the factory grille slot. Had to use automotive tape backing to keep it secure.",
  },
  {
    id: 'rev_candy_47',
    author: 'Landon M.',
    rating: 2,
    title: "Tiny clear coat dip line on outer border of 'C'",
    text: "The 'G' and 'M' letters were completely perfect, but the outer bottom curve of the 'C' had a small clear coat run line along the lip. Contacted customer support to arrange a single letter replacement.",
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
