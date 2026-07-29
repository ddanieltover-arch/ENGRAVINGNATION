/**
 * Reviews for: ram-nation-power-custom-hood-emblems
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ram-nation-power-custom-hood-emblems';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_ram_hood_01',
    author: 'Colton "TRX" R. (Verified Buyer)',
    rating: 5,
    title: 'Sets the hood off completely',
    text: 'Adding this pair of custom badges to the hood cowl gives my Ram a aggressive, high-end look. The depth of the lettering and filigree detail is unreal.',
    verified: true,
  },
  {
    id: 'rev_ram_hood_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Substantial billet quality on both sides',
    text: 'You can feel the heavy metal quality as soon as you unbox them. Driver and passenger emblems match 100% in engraving depth and finish.',
  },
  {
    id: 'rev_ram_hood_03',
    author: 'Devin S.',
    rating: 5,
    title: '3M adhesive holds tight against engine heat',
    text: "Was curious how the adhesive would handle engine heat near the hood cowl. After two months of daily driving in summer heat, they haven't budged a millimeter.",
  },
  {
    id: 'rev_ram_hood_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Clean CNC depth with zero machine burrs',
    text: "Installed this emblem pair on a customer's custom Ram 2500 build. Under shop lights, the relief cuts are super sharp and clean across both badges.",
  },
  {
    id: 'rev_ram_hood_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'UV clear coat handles highway rock chips',
    text: "Driven over 2,500 highway miles through construction zones. The thick UV protective topcoat hasn't chipped, pitted, or yellowed.",
  },
  {
    id: 'rev_ram_hood_06',
    author: 'Logan "Cummins" M.',
    rating: 5,
    title: 'Covers factory hood cowl recessed space perfectly',
    text: 'Replaced the plain plastic stock emblems on my hood bulge. Sizing and curvature match the factory mounting spot seamlessly.',
  },
  {
    id: 'rev_ram_hood_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Delivered in thick protective foam packaging',
    text: 'Both hood emblems arrived packaged in custom-cut foam with peel-off film on the front surfaces. Zero scratches out of the box.',
  },
  {
    id: 'rev_ram_hood_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Catches the light as you drive down the road',
    text: 'The way daylight bounces off the "Ram Nation Power" carved lettering is awesome. Constant thumbs-up from other Ram drivers.',
  },
  {
    id: 'rev_ram_hood_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome metallic contrast on Granite Crystal paint',
    text: 'Mounted these on my dark gray hood cowl. The bright polished carved metal lettering pops off the paint instantly.',
  },
  {
    id: 'rev_ram_hood_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Simple 10-minute install for the pair',
    text: "Cleaned the hood cowl area with alcohol, pulled off the red adhesive backing, used painter's tape to align, and pressed them down. Took 10 minutes total.",
  },
  {
    id: 'rev_ram_hood_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Razor-sharp typography execution',
    text: 'The "RAM NATION POWER" lettering is crisp and legible even from 20 feet away, surrounded by intricate scrollwork.',
  },
  {
    id: 'rev_ram_hood_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Awesome value at $195 for a pair',
    text: 'Getting two custom engraved billet metal hood emblems for $195 is a steal compared to other custom badge shops. Quality is top notch.',
  },
  {
    id: 'rev_ram_hood_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Sits flat against the hood bulge contour',
    text: 'Machined with the proper slight curve so it sits 100% flush against the Ram hood bulge without leaving gaps at the corners.',
  },
  {
    id: 'rev_ram_hood_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Bugs and dirt wipe off effortlessly',
    text: 'The high-gloss clear seal prevents bug splatter and road dirt from settling inside the carved letters. Quick wipe with detailer clears it right up.',
  },
  {
    id: 'rev_ram_hood_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Attracts attention at every truck meet',
    text: "Had multiple guys walk over to inspect the hood badges at a weekend event. Unique design you don't see on every other truck.",
  },
  {
    id: 'rev_ram_hood_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Survives pressure washer blasts',
    text: 'Pressure wash my hood cowl every week after off-roading. The tape seal holds firm and no water creeps under the metal edges.',
  },
  {
    id: 'rev_ram_hood_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom hood modification',
    text: 'High quality, durable, and stylish. Hands down one of the best front-end detail mods available for Ram owners.',
  },
  {
    id: 'rev_ram_hood_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds firm at 80 MPH highway speeds',
    text: 'Tested across long highway road trips with heavy crosswinds and rain. Zero movement or corner lifting.',
  },
  {
    id: 'rev_ram_hood_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Subtle custom touch for a heavy-duty truck',
    text: 'Gives the hood an upscale custom look without looking overly loud or tacky. Craftsmanship speaks for itself.',
  },
  {
    id: 'rev_ram_hood_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Fast fulfillment and great customer service',
    text: 'Shipped out fast and arrived in four days. Support confirmed fitment for my 2023 Ram 1500 Sport hood beforehand.',
  },
  {
    id: 'rev_ram_hood_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered border edges',
    text: 'Border around the emblems is chamfered smooth, making it easy to wash and wax around without snagging microfiber towels.',
  },
  {
    id: 'rev_ram_hood_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Complements other billet accents perfectly',
    text: 'Matches my engraved tailgate badge and door handles seamlessly. Ties the whole exterior theme together.',
  },
  {
    id: 'rev_ram_hood_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Top-tier score booster for car shows',
    text: 'Car show judges always look at hood details. These engraved emblems add serious detail points to the engine bay/hood area.',
  },
  {
    id: 'rev_ram_hood_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Pops on Flame Red paint',
    text: 'Installed on my red Ram hood cowl. The polished silver scrollwork creates an incredible contrast against bright red paint.',
  },
  {
    id: 'rev_ram_hood_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal clear protective topcoat',
    text: 'Protective layer is smooth and crystal clear with zero orange peel, showing off all the 3D metal facets underneath.',
  },
  {
    id: 'rev_ram_hood_26',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning emblems, take time aligning both sides',
    text: "Product quality is 5 stars all day. Just use painter's tape and a tape measure so you get both driver and passenger emblems mounted at the exact same angle.",
  },
  {
    id: 'rev_ram_hood_27',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, wipe down after handling',
    text: 'The polished metal finish looks fantastic! Keep a microfiber cloth handy during install to wipe off oily thumbprints.',
  },
  {
    id: 'rev_ram_hood_28',
    author: 'Corey M.',
    rating: 4,
    title: "High quality set, wish painter's tape guide was included",
    text: "Awesome badges. Including a simple paper template or tape guide in the box to align both hood cowls quickly would make this 10/10.",
  },
  {
    id: 'rev_ram_hood_29',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Great quality for under $200',
    text: '$195 is a very fair price for a pair of custom engraved billet badges. High quality craftsmanship throughout.',
  },
  {
    id: 'rev_ram_hood_30',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Shipping had a 2-day carrier delay, but the product arrived safely packaged in thick foam and installed easily.',
  },
  {
    id: 'rev_ram_hood_31',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and crisp contours',
    text: 'Engraving lines on "RAM NATION POWER" are cut clean without burs. Sits flush against the hood metal.',
  },
  {
    id: 'rev_ram_hood_32',
    author: 'Drew P.',
    rating: 4,
    title: 'Adhesive grabs quickly',
    text: 'The pre-applied 3M backing tape grips instantly upon contact. Make sure your positioning is exact before letting the badge touch the paint!',
  },
  {
    id: 'rev_ram_hood_33',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the hood bulge a refined, show-truck look. The engraved metallic texture catches daylight really well.',
  },
  {
    id: 'rev_ram_hood_34',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the hood profile. The billet metal feels heavy-duty and built to handle harsh weather exposure.',
  },
  {
    id: 'rev_ram_hood_35',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish on both emblems',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this pair updated my hood cowl.',
  },
  {
    id: 'rev_ram_hood_36',
    author: 'Sam W.',
    rating: 4,
    title: 'Held firm through high-speed drive',
    text: 'Backing tape bonded tightly to the paint after curing for 24 hours. No movement or lifting along the edges.',
  },
  {
    id: 'rev_ram_hood_37',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Requires careful paint prep',
    text: "Beautifully crafted badges. Just make sure you thoroughly strip off all wax and grease from your hood paint with rubbing alcohol first, or the tape won't grab completely.",
  },
  {
    id: 'rev_ram_hood_38',
    author: 'Tyler G.',
    rating: 3,
    title: 'Detail is subtle under cloud cover',
    text: 'Engraving detail looks incredible in direct sunlight, but under heavy overcast weather, the fine scrollwork cuts blend into a silver tone from far away.',
  },
  {
    id: 'rev_ram_hood_39',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice pair, modest size',
    text: 'Impressive detail work without question, but I expected them to be slightly larger on my 2500 hood bulge. Double-check measurements before ordering.',
  },
  {
    id: 'rev_ram_hood_40',
    author: 'Sergio L.',
    rating: 3,
    title: 'Removing factory hood badges took effort',
    text: 'Emblem quality is great, but getting the stubborn factory plastic badge glue off my hood took 20 minutes of careful rubbing with adhesive remover.',
  },
  {
    id: 'rev_ram_hood_41',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat smudge on passenger emblem edge',
    text: 'The driver side emblem was 100% flawless, but the passenger side badge had a small clear coat smudge along the outer tip out of the box. Contacted customer service to arrange a quick replacement emblem.',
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
