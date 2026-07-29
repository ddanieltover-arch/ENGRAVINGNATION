require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { applyWeightedReviewDates } = require('./review-date-distribution');

const SLUG = 'black-ford-emblem';
const now = new Date('2026-07-29T12:00:00');

const review = {
  id: 'rev_chevy_pool_22_black_ford_emblem_1',
  author: 'Cody "Ranger" W.',
  rating: 5,
  title: 'Standout black white ford emblem contrast',
  text: 'Also picked up a black white ford emblem set for my shop truck. Clean dual-tone engraving that pops off dark paint finishes.',
};

applyWeightedReviewDates([review], now);

const productsFile = path.join(__dirname, '../data/products.json');
const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
const idx = products.findIndex((p) => p.slug === SLUG);
if (idx < 0) {
  console.error('Product not found');
  process.exit(1);
}

const exists = (products[idx].reviews || []).some(
  (r) => r.title === review.title && r.author === review.author
);
if (exists) {
  console.log('Already present');
  process.exit(0);
}

products[idx].reviews = [...(products[idx].reviews || []), review];
products[idx].reviews.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
console.log('Added to', SLUG, 'date', review.date, 'total', products[idx].reviews.length);

async function main() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data: row, error } = await supabase
    .from('products')
    .select('id, dimensions')
    .eq('slug', SLUG)
    .single();
  if (error) throw error;

  const dimensions = {
    ...(row.dimensions && typeof row.dimensions === 'object' ? row.dimensions : {}),
    customer_reviews: products[idx].reviews,
  };

  let { error: updateError } = await supabase
    .from('products')
    .update({ reviews: products[idx].reviews })
    .eq('id', row.id);

  if (updateError) {
    ({ error: updateError } = await supabase
      .from('products')
      .update({ dimensions })
      .eq('id', row.id));
  }

  if (updateError) throw updateError;
  console.log('Supabase synced');

  const n = products.reduce(
    (s, p) => s + (p.reviews || []).filter((r) => String(r.id || '').includes('chevy_pool')).length,
    0
  );
  console.log('Total chevy_pool reviews:', n);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
