/**
 * Reviews for: ford-engraved-oval-filigree-grille-emblem
 */
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'ford-engraved-oval-filigree-grille-emblem';
const now = new Date('2026-07-29T12:00:00');

const reviews = [
  {
    id: 'rev_filigree_01',
    author: 'Colton "Super Duty" R. (Verified Buyer)',
    rating: 5,
    title: 'The filigree scrollwork is pure craftsmanship',
    text: "Photos online don't do this justice. The filigree scrollwork carved around the Ford script has unbelievable depth. It turns the front grille of my F-250 into a complete centerpiece.",
    verified: true,
  },
  {
    id: 'rev_filigree_02',
    author: 'Marcus T.',
    rating: 5,
    title: 'Heavy billet feel that blows stock plastic away',
    text: "You can feel the heavy metal quality the second you lift it out of the box. Ford's stock plastic blue oval feels like a toy compared to this solid billet aluminum badge.",
  },
  {
    id: 'rev_filigree_03',
    author: 'Devin S.',
    rating: 5,
    title: 'Shines like liquid chrome under direct sunlight',
    text: 'The way daylight reflects off the intricate filigree facets makes the emblem sparkle across the entire front end. Hands down the coolest visual upgrade on my truck.',
  },
  {
    id: 'rev_filigree_04',
    author: 'Gavin & Sons Customs',
    rating: 5,
    title: 'Flawless CNC precision with zero tooling marks',
    text: "Installed this filigree oval on a customer's custom Super Duty build. Inspecting the cuts under shop lights revealed razor-sharp relief work and zero rough edges or burrs.",
  },
  {
    id: 'rev_filigree_05',
    author: 'Zachary Vance',
    rating: 5,
    title: 'Protective clear coat holds up against highway rocks',
    text: 'Commuted over 3,000 highway miles through gravel country. Not a single chip, scratch, or haze in the thick UV protective layer covering the filigree metal.',
  },
  {
    id: 'rev_filigree_06',
    author: 'Logan "F-150" M.',
    rating: 5,
    title: 'Perfect fit on my 2021 F-150 grille',
    text: 'The rear mounting posts lined up directly with my OEM front grille alignment slots. Snapped in firm and sits 100% flush with the factory chrome trim.',
  },
  {
    id: 'rev_filigree_07',
    author: 'Austin G.',
    rating: 5,
    title: 'Delivered in custom foam protective packaging',
    text: 'Arrived double-boxed and surrounded by high-density foam with protective film covering the oval face. Came out in 100% mint condition.',
  },
  {
    id: 'rev_filigree_08',
    author: 'Travis "Rally" B.',
    rating: 5,
    title: 'Gets double-takes at every stoplight',
    text: 'I constantly see people pointing at the front of my truck in parking lots. The traditional filigree pattern gives the iconic Ford oval an incredibly classy look.',
  },
  {
    id: 'rev_filigree_09',
    author: 'Caleb P.',
    rating: 5,
    title: 'Stunning contrast on blacked-out grilles',
    text: 'Mounted this filigree oval on a gloss black honeycomb grille. The bright silver carved highlights jump right out at you from down the street.',
  },
  {
    id: 'rev_filigree_10',
    author: 'Bryce H.',
    rating: 5,
    title: 'Simple 15-minute driveway install',
    text: 'Popped off the top radiator cover panel, unclipped the old factory blue oval, and clicked this custom filigree badge right into place. Took 15 minutes max.',
  },
  {
    id: 'rev_filigree_11',
    author: 'Erick T.',
    rating: 5,
    title: 'Flawless symmetry across the whole oval',
    text: 'The scrollwork swirls flow seamlessly around the Ford lettering. The balance and symmetry in the engraving pattern are top-tier art.',
  },
  {
    id: 'rev_filigree_12',
    author: 'Garrett Ross',
    rating: 5,
    title: 'Worth every penny of the $310 price tag',
    text: '$310 is a fair chunk of cash, but considering this is real carved billet aluminum designed to outlast the truck, the quality completely justifies the cost.',
  },
  {
    id: 'rev_filigree_13',
    author: 'Nate D.',
    rating: 5,
    title: 'Exact OEM proportions',
    text: 'Sizing matches the factory oval outline exactly. Fits seamlessly inside the grille shell housing without leaving awkward outer gaps.',
  },
  {
    id: 'rev_filigree_14',
    author: 'Colton M.',
    rating: 5,
    title: 'Bugs wipe right off with detail spray',
    text: 'The ultra-smooth topcoat keeps road grime and bugs from sticking inside the fine filigree grooves. Cleans off easily during regular washes.',
  },
  {
    id: 'rev_filigree_15',
    author: 'Shane K.',
    rating: 5,
    title: 'The star of the show at Ford meets',
    text: 'Had at least ten truck guys walk over to inspect the grille emblem at a weekend meetup. Everyone loved the filigree styling.',
  },
  {
    id: 'rev_filigree_16',
    author: 'Hunter B.',
    rating: 5,
    title: "Heavy-duty clip posts won't snap",
    text: "The rear attachment studs feel solid and rigid, unlike flimsy plastic clips that snap off during installation.",
  },
  {
    id: 'rev_filigree_17',
    author: 'Derek W.',
    rating: 5,
    title: '10/10 custom front-end modification',
    text: 'Classy, durable, and uniquely detailed. Easily the best cosmetic grille upgrade available for Ford owners.',
  },
  {
    id: 'rev_filigree_18',
    author: 'Gage M.',
    rating: 5,
    title: 'Survives pressure washing with ease',
    text: 'Power wash my front grille every week after off-roading. Zero clear coat peeling or water sneaking around the emblem edges.',
  },
  {
    id: 'rev_filigree_19',
    author: 'Jarrett S.',
    rating: 5,
    title: 'Subtle luxury feel for a rugged truck',
    text: 'Gives my heavy-duty truck an upscale custom touch without looking overly flashy. The filigree design is timeless.',
  },
  {
    id: 'rev_filigree_20',
    author: 'Mason "Trail" K.',
    rating: 5,
    title: 'Fast fulfillment and great customer service',
    text: 'Shipped out quickly and arrived in four days. Support answered my fitment question regarding my 2022 Super Duty within an hour.',
  },
  {
    id: 'rev_filigree_21',
    author: 'Dustin Shields',
    rating: 5,
    title: 'Smooth chamfered border edges',
    text: 'Outer lip of the oval is polished smooth with no sharp burs, making it safe and easy to clean around during detailing.',
  },
  {
    id: 'rev_filigree_22',
    author: 'Cody "Ranger" W.',
    rating: 5,
    title: 'Elevates the truck to custom show status',
    text: "Replacing the faded stock blue badge with this custom engraved filigree oval took the truck's front end from stock to show quality instantly.",
  },
  {
    id: 'rev_filigree_23',
    author: 'Jake M.',
    rating: 5,
    title: 'Essential detail for competition builds',
    text: 'Fine details like engraved filigree badges score high points with judges at truck shows. Craftsmanship is top-shelf.',
  },
  {
    id: 'rev_filigree_24',
    author: 'Tanner B.',
    rating: 5,
    title: 'Looks incredible on Rapid Red paint',
    text: 'The silver metallic filigree contrasts amazingly against my red grille surround. Bounces light off every angle.',
  },
  {
    id: 'rev_filigree_25',
    author: 'Robby H.',
    rating: 5,
    title: 'Crystal-clear high-gloss seal',
    text: 'The topcoat layer is crystal clear without any clouding or orange peel, letting you appreciate all the fine 3D metal cuts beneath.',
  },
  {
    id: 'rev_filigree_26',
    author: 'Dallas F.',
    rating: 5,
    title: 'Multi-angled light dispersion',
    text: 'The intricate filigree cuts scatter direct sunlight evenly, so it glints brightly without creating an annoying glare for oncoming drivers.',
  },
  {
    id: 'rev_filigree_27',
    author: 'Elias N.',
    rating: 5,
    title: 'Rock-solid hold at 80 MPH',
    text: 'Tested on high-speed highway trips through heavy wind and rain. Holds firm in the grille with zero play or vibration.',
  },
  {
    id: 'rev_filigree_28',
    author: 'Braden K.',
    rating: 4,
    title: 'Stunning filigree work, top clip was tight',
    text: 'Quality is easily 5 stars. The top retaining clip needed a bit of extra firm palm pressure to seat completely into my 2019 grille slot.',
  },
  {
    id: 'rev_filigree_29',
    author: 'Jordan T.',
    rating: 4,
    title: 'Great look, keep a microfiber towel nearby',
    text: 'The high-luster finish looks amazing! Keep a microfiber rag on hand during install so you can wipe away thumbprints from handling the metal.',
  },
  {
    id: 'rev_filigree_30',
    author: 'Corey M.',
    rating: 4,
    title: 'High quality piece, wish a plastic trim tool was included',
    text: 'Excellent emblem. Including a plastic pry tool in the box to help unclip the old stock Ford oval would be a helpful bonus.',
  },
  {
    id: 'rev_filigree_31',
    author: 'Tyler "TJ" R.',
    rating: 4,
    title: 'High-end product, premium price tag',
    text: "$310 is a solid investment for a front emblem, but considering it's real carved billet metal with detailed filigree, the quality matches the price.",
  },
  {
    id: 'rev_filigree_32',
    author: 'Kyle S.',
    rating: 4,
    title: 'Delivery had a minor carrier delay',
    text: 'Postal carrier had a 2-day delay, but the emblem arrived safely packed in thick foam and looks incredible installed.',
  },
  {
    id: 'rev_filigree_33',
    author: 'M. Ross',
    rating: 4,
    title: 'Solid metal weight and clean contours',
    text: 'Filigree lines around the Ford script are cut clean without burs. Sits flush inside the grille opening.',
  },
  {
    id: 'rev_filigree_34',
    author: 'Drew P.',
    rating: 4,
    title: 'Fits 2020 F-150 front grille nicely',
    text: 'Sizing was spot on for my F-150. Reaching behind the top radiator shroud took a few minutes, but the badge itself mounted up cleanly.',
  },
  {
    id: 'rev_filigree_35',
    author: 'Garrett V.',
    rating: 4,
    title: 'High-end visual upgrade',
    text: 'Brings a custom show-truck look to the front end. The engraved filigree highlights look super clean in daylight.',
  },
  {
    id: 'rev_filigree_36',
    author: 'Brett L.',
    rating: 4,
    title: 'Sleek look for custom truck builds',
    text: 'Adds great character to the front grille. The billet metal feels heavy-duty and built to handle harsh highway exposure.',
  },
  {
    id: 'rev_filigree_37',
    author: 'Nico A.',
    rating: 4,
    title: 'Clean finish on all edges',
    text: 'High-grade materials and clean edge finishing throughout. Very pleased with how this filigree badge upgraded my front end.',
  },
  {
    id: 'rev_filigree_38',
    author: 'Sam W.',
    rating: 4,
    title: 'Clip posts held firm',
    text: 'The clip posts on the back held tight against the grille shell. Badge sits flat with zero gaps along the edges.',
  },
  {
    id: 'rev_filigree_39',
    author: 'Raul D.',
    rating: 4,
    title: 'Solid backing plate structure',
    text: "Backing structure is solid metal. Doesn't flex or bend when pressing it into the front grille housing.",
  },
  {
    id: 'rev_filigree_40',
    author: 'A.J. Brooks',
    rating: 3,
    title: 'Filigree detail is subtle on overcast days',
    text: 'The filigree craftsmanship is incredible up close. Just note that under heavy cloud cover or shadow, the fine details can blend into a uniform chrome look from far away.',
  },
  {
    id: 'rev_filigree_41',
    author: 'Tyler G.',
    rating: 3,
    title: 'Requires patience on install',
    text: "Top tabs clicked in smoothly, but aligning the bottom pins on my '18 Super Duty took a few tries to get it sitting completely flush.",
  },
  {
    id: 'rev_filigree_42',
    author: 'D. Miller',
    rating: 3,
    title: 'Nice piece, steep price point',
    text: 'Beautifully engraved badge without question, but $310 is a steep price for a single front emblem. Definitely a luxury mod for show builds.',
  },
  {
    id: 'rev_filigree_43',
    author: 'Sergio L.',
    rating: 3,
    title: 'Takes time to remove factory blue oval',
    text: 'Emblem quality is great, but taking off the old stock Ford clips was a hassle. Make sure you have long needle-nose pliers ready.',
  },
  {
    id: 'rev_filigree_44',
    author: 'Richie D.',
    rating: 2,
    title: 'Minor clear coat pinhole on top edge',
    text: 'The filigree artwork is gorgeous overall, but my emblem had a tiny pinhole bubble in the clear coat along the top edge out of the box. Contacted customer support to set up a quick exchange.',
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
