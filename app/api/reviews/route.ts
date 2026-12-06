import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);

function getEmbeddedReviews(dimensions: unknown): any[] {
  if (!dimensions || typeof dimensions !== 'object' || Array.isArray(dimensions)) return [];
  const reviews = (dimensions as Record<string, unknown>).customer_reviews;
  return Array.isArray(reviews) ? reviews : [];
}

export async function POST(request: Request) {
  try {
    const { productId, productSlug, author, rating, comment, images } = await request.json();

    if (!(productId || productSlug) || !author || !rating || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Reviews are stored in dimensions.customer_reviews (products.reviews column
    // was never migrated). Prefer slug — stable across environments.
    let query = supabaseAdmin.from('products').select('id, name, slug, dimensions');
    query = productSlug ? query.eq('slug', productSlug) : query.eq('id', productId);

    const { data: product, error: fetchError } = await query.maybeSingle();

    if (fetchError || !product) {
      console.error('Review product lookup failed:', fetchError);
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const dimensions =
      product.dimensions && typeof product.dimensions === 'object' && !Array.isArray(product.dimensions)
        ? { ...(product.dimensions as Record<string, unknown>) }
        : {};

    const currentReviews = getEmbeddedReviews(dimensions);

    const newReview = {
      id: `rev_${Date.now()}`,
      author,
      rating,
      comment,
      images: images || [],
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      imageAlts: images?.map(() => `Custom ${product.name || 'Engraving Nation'} emblem review photo by ${author}`) || []
    };

    const { error: updateError } = await supabaseAdmin
      .from('products')
      .update({
        dimensions: {
          ...dimensions,
          customer_reviews: [newReview, ...currentReviews],
        },
      })
      .eq('id', product.id);

    if (updateError) {
      console.error('Review update failed:', updateError);
      return NextResponse.json({ error: 'Failed to update reviews' }, { status: 500 });
    }

    if (product.slug) {
      revalidatePath(`/products/${product.slug}`);
    }

    return NextResponse.json({ success: true, review: newReview });
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
