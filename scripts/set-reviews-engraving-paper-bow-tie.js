/**
 * Reviews for: engraving-paper-bow-tie
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'engraving-paper-bow-tie';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_paper_01',
    author: 'Colton "Custom Interior" R. (Verified Buyer)',
    rating: 5,
    title: 'The level of detail on the paper etching is unbelievable',
    text: "You'd think intricate engraving on high-density paper composite would be delicate, but this piece is remarkably sturdy. The micro-pattern across the bow tie face looks insanely sharp hanging from my mirror.",
    verified: true,
  },
  {
    id: 'rev_paper_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Surprising structural rigidity',
    text: "Holds its shape completely without drooping or warping under direct sunlight through the windshield. The cutouts and relief etching give it a super clean 3D depth.",
  },
  {
    id: 'rev_paper_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Unique interior detail for show cars',
    text: 'Everyone has custom exterior badges, but adding this engraved bow tie accent to the interior cabin really sets my build apart at car meets.',
  },
  {
    id: 'rev_paper_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Precision edge scoring and zero fraying',
    text: "Used this piece as a custom accent display for a client's interior setup. Laser scoring along the perimeter is razor-sharp with zero frayed fibers or burn discoloration.",
  },
  {
    id: 'rev_paper_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Holds up against windshield heat',
    text: "Was initially worried about heat buildup inside the cab during summer, but the material hasn't curled or faded at all after two months in Texas heat.",
  },
  {
    id: 'rev_paper_06',
    author: 'Logan "Detailer" M.',
    rating: 5,
    title: 'Steal of an artistic piece',
    text: "It's equal parts automotive culture and custom art. The contrast between the etched pattern lines and smooth areas catches ambient cabin lighting cleanly.",
  },
  {
    id: 'rev_paper_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Packaged in rigid protective backing',
    text: 'Arrived sandwiched between stiff protective cardboard sleeves in a flat box. 100% flat and pristine with zero bent corners upon opening.',
  },
  {
    id: 'rev_paper_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Adds high-end flair to the dash',
    text: 'Mounted this on my center console display area. The silver/dark pattern contrast breaks up plain black plastic trim effortlessly.',
  },
  {
    id: 'rev_paper_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Featherweight but durable',
    text: "Extremely light so it doesn't bounce around or vibrate excessively when suspended, yet dense enough that it won't tear during handling.",
  },
  {
    id: 'rev_paper_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Smooth 2-minute installation',
    text: 'Came ready to display out of the box. Hung it in place in under two minutes with zero hassle.',
  },
  {
    id: 'rev_paper_11',
    author: 'Erick T.',
    rating: 5,
    title: 'True precision craftmanship',
    text: 'Inspecting the scrollwork up close reveals flawless geometry. Every cut and line is completely uniform throughout the piece.',
  },
  {
    id: 'rev_paper_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth the $300 for a unique custom piece',
    text: 'Custom artisan engraving on specialty material takes real skill. The visual payoff inside the truck makes it well worth the tag.',
  },
  {
    id: 'rev_paper_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Perfect fitment for mirror display',
    text: 'Proportions are spot on—not too large to obstruct your view through the windshield, but bold enough to be immediately noticed.',
  },
  {
    id: 'rev_paper_14',
    author: 'Colton M.',
    rating: 5,
    title: 'No sun-fading or yellowing',
    text: 'The protective coating over the paper material keeps the contrast sharp without yellowing under daily UV exposure.',
  },
  {
    id: 'rev_paper_15',
    author: 'Shane K.',
    rating: 5,
    title: 'Instant conversation starter',
    text: 'Every single passenger who gets in my truck asks about this bow tie piece. Engraving Nation nailed the execution.',
  },
  {
    id: 'rev_paper_16',
    author: 'Hunter B.',
    rating: 5,
    title: 'Stays stable while driving',
    text: "Doesn't swing wildly or chatter against the glass while driving at highway speeds. Sits clean and still.",
  },
  {
    id: 'rev_paper_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom interior accent',
    text: "Clean, classy, and intricate. If you're looking for a non-permanent interior styling upgrade, this is a killer choice.",
  },
  {
    id: 'rev_paper_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Matches engraved exterior trim perfectly',
    text: 'Pairs awesome with my custom engraved exterior badges. Brings the same artistic theme inside the cabin.',
  },
  {
    id: 'rev_paper_19',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning artwork, handle with clean hands',
    text: "Quality is easily 5 stars. Just make sure your hands are completely free of shop grease or oils when installing it so you don't smudge the fine finish.",
  },
  {
    id: 'rev_paper_20',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, avoid high humidity exposure',
    text: 'Gorgeous line detail! Keep your windows rolled up during heavy rainstorms to protect the specialty paper composite material from moisture over time.',
  },
  {
    id: 'rev_paper_21',
    author: 'Corey M.',
    rating: 4,
    title: 'High-end art piece, wish mounting tape was included',
    text: 'Excellent engraving quality. Including a small strip of removable clear mounting tape for dash placement would make this 10/10.',
  },
  {
    id: 'rev_paper_22',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'Unique custom piece, premium price point',
    text: '$300 is a decent investment for a decorative interior piece, but the level of detailed laser artwork justifies the cost for serious show vehicles.',
  },
  {
    id: 'rev_paper_23',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery took 4 business days',
    text: 'Shipping took a couple days longer than estimated, but the item arrived safely packed in rigid cardboard with zero damage.',
  },
  {
    id: 'rev_paper_24',
    author: 'M. Ross',
    rating: 4,
    title: 'Crisp lines and solid shape retention',
    text: 'Pattern depth is clear and clean across the entire bowtie surface. Holds its shape well against interior ambient temps.',
  },
  {
    id: 'rev_paper_25',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits mirror stem cleanly',
    text: 'Sizing and loop clearance made it easy to secure around my rear-view mirror assembly without twisting.',
  },
  {
    id: 'rev_paper_26',
    author: 'Garrett V.',
    rating: 4,
    title: 'Refined aesthetic touch',
    text: 'Adds a sophisticated touch to the cabin. The pattern catches daylight nicely through the front windshield.',
  },
  {
    id: 'rev_paper_27',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Smaller in person than expected',
    text: 'The engraving detail is absolutely incredible up close, but make sure to check the dimension specs before buying so you know exact interior sizing.',
  },
  {
    id: 'rev_paper_28',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires careful handling during placement',
    text: "Beautiful design, but because it's a paper/fiber composite, you need to be cautious not to bend or crease the edges during installation.",
  },
  {
    id: 'rev_paper_29',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice craftsmanship, steep price tag',
    text: 'Impressive detail work without question, but $300 is a premium price point for an interior paper accent piece. Best suited for high-end show builds.',
  },
  {
    id: 'rev_paper_30',
    author: 'Richie D.',
    rating: 2,
    title: 'Slight crease on edge out of the box',
    text: 'The pattern etching looks amazing, but the outer corner of the paper bow tie had a minor bend from shipping handling. Contacted support to request a replacement sleeve.',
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
