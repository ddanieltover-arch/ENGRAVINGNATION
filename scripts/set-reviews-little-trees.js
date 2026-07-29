/**
 * Reviews for: little-trees
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'little-trees';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_trees_01',
    author: 'Colton "Pine Tree" R. (Verified Buyer)',
    rating: 5,
    title: 'The ultimate permanent upgrade from disposable paper trees',
    text: 'I got tired of buying cheap paper trees every month. This billet engraved version looks insane hanging from my mirror! The level of scrollwork detail carved into the tree silhouette is unbelievable.',
    verified: true,
  },
  {
    id: 'rev_trees_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy billet feel that catches sunlight cleanly',
    text: 'You can immediately feel the heavy metal quality when you unbox it. The way sunlight reflects off the carved metal branches as you drive creates an awesome shimmer across the cabin.',
  },
  {
    id: 'rev_trees_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Spray your favorite cologne on the back',
    text: 'Pro tip: I spray my favorite cologne on the back fabric strip, and it holds the scent for days while looking like a $1,000 custom art piece on the mirror.',
  },
  {
    id: 'rev_trees_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Precision CNC relief work on both sides',
    text: "Ordered this for a customer's custom interior build. The scrollwork depth and edge cuts around the branches are razor-sharp with zero tooling marks or rough burrs.",
  },
  {
    id: 'rev_trees_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Durable clear coat protects against UV fading',
    text: 'Been hanging in direct Texas heat for three months right behind my windshield. No yellowing, clouding, or oxidation on the polished metal finish whatsoever.',
  },
  {
    id: 'rev_trees_06',
    author: 'Logan "Detailer" M.',
    rating: 5,
    title: 'Iconic shape with a high-end luxury twist',
    text: 'Everyone recognizes the classic tree shape, but when passengers look closer and see deep 3D metal engraving, it blows their minds. Best cabin accessory I\'ve bought.',
  },
  {
    id: 'rev_trees_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Delivered in a padded jewelry-style box',
    text: 'Arrived nested in custom foam inside a sleek black box. Came out in 100% mint condition with protective film covering the metal face.',
  },
  {
    id: 'rev_trees_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Hangs steady without aggressive mirror slap',
    text: "The string cord length is perfectly balanced. It stays centered while driving and doesn't swing violently around corners or slap against the glass.",
  },
  {
    id: 'rev_trees_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Awesome contrast on dark interiors',
    text: 'Mounted this against a black headliner and tint. The polished metal highlights leap out at you from outside the truck.',
  },
  {
    id: 'rev_trees_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Takes 10 seconds to hang up',
    text: 'Came pre-threaded with a durable cord. Looped it over my rearview mirror arm in 10 seconds flat and adjusted the hanging height easily.',
  },
  {
    id: 'rev_trees_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Flawless symmetry across the branches',
    text: 'Looking close under shop lights, the geometric scroll lines flow seamlessly down to the trunk of the tree. True craftsmanship.',
  },
  {
    id: 'rev_trees_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Great value at $185 for real metalwork',
    text: '$185 for a solid piece of custom engraved billet metal is an awesome deal. Adds a tons of personality to any truck interior.',
  },
  {
    id: 'rev_trees_13',
    author: 'Nate D.',
    rating: 5,
    title: "Perfect size—doesn't block windshield view",
    text: "Dimensions match the classic paper tree size closely enough that it doesn't obstruct your forward visibility while driving.",
  },
  {
    id: 'rev_trees_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Cohesive match with engraved exterior badges',
    text: 'Pairs perfectly with my Engraving Nation front bowtie. Ties the whole custom theme together from exterior to cabin interior.',
  },
  {
    id: 'rev_trees_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Constant chatter at truck meets',
    text: 'Everyone who leans into my window at truck meets points at this tree and asks where I got it. Total home run product.',
  },
  {
    id: 'rev_trees_16',
    author: 'Hunter B.',
    rating: 5,
    title: "Heavy-duty cord won't snap",
    text: 'The hanging cord and mounting eyelet are thick and sturdy. No worries about it fraying or snapping from cabin vibrations over time.',
  },
  {
    id: 'rev_trees_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom interior accessory',
    text: 'Stylish, funny, and beautifully built. Easily one of the most fun and unique interior details available for car guys.',
  },
  {
    id: 'rev_trees_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Holds up against windshield heat',
    text: "Survived an entire summer hanging in direct sunlight. Metal hasn't discolored and the clear protective layer remains crystal clear.",
  },
  {
    id: 'rev_trees_19',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning tree, recommend shortening string slightly',
    text: 'Product quality is easily 5 stars. I tied a small knot in the hanging cord to pull it an inch higher up toward the mirror stem, which prevented it from swinging as much on rough roads.',
  },
  {
    id: 'rev_trees_20',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber cloth in the glovebox',
    text: 'The polished metal surface looks amazing! It can pick up thumb prints when you hang it, so give it a quick wipe down with a microfiber towel after placing it.',
  },
  {
    id: 'rev_trees_21',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality metalwork, wish scent pads were included',
    text: 'Excellent engraved piece. Including a tiny clip-on felt pad on the back for essential oils or cologne would make this 10/10.',
  },
  {
    id: 'rev_trees_22',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Awesome custom piece, premium price',
    text: "$185 is a good chunk of change for a mirror pendant, but given that it's real carved billet aluminum, the quality matches the price.",
  },
  {
    id: 'rev_trees_23',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Shipping had a slight 2-day delay with the carrier, but the pendant arrived securely packed in a foam box and looks great installed.',
  },
  {
    id: 'rev_trees_24',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean lines',
    text: 'Pattern cut is sharp along the outer branch points. Sits straight and flat when suspended.',
  },
  {
    id: 'rev_trees_25',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits mirror stem cleanly',
    text: 'Cord loop slid over my rear-view mirror housing easily. Looks very clean hanging down in the cabin center.',
  },
  {
    id: 'rev_trees_26',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Gives the cabin an upscale custom feel. The engraved metal texture catches daylight through the front glass nicely.',
  },
  {
    id: 'rev_trees_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Pendant has noticeable weight on bumps',
    text: "The engraving detail is gorgeous, but because it's real metal, it has some weight to it. On severe potholes, it can tap against your plastic mirror stem if not adjusted high enough.",
  },
  {
    id: 'rev_trees_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires tying a short knot for stability',
    text: 'Beautiful design, but the included string loop was a bit long out of the box for my truck mirror setup. Tied a quick loop knot to shorten it up.',
  },
  {
    id: 'rev_trees_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, high cost for a pendant',
    text: 'Impressive detail work without question, but $185 is a steep price point for an interior hanging pendant. A cool luxury item for show builds.',
  },
  {
    id: 'rev_trees_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Hanging cord had a small fray on arrival',
    text: 'The engraved metal tree itself is 10/10, but the braided hanging string had a small fray near the eyelet knot out of the box. Contacted customer service to get a replacement cord sent out.',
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
