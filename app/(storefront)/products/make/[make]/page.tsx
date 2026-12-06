import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/data';
import HubProductPicks from '@/components/HubProductPicks';
import ProductsPageShell from '@/components/ProductsPageShell';
import {
  CANONICAL_MAKES,
  buildProductsItemListJsonLd,
  filterCatalogProducts,
  getMakeMeta,
  normalizeMakeKey,
  PRODUCTS_BREADCRUMB_JSON_LD,
} from '@/lib/catalog';

export const revalidate = 3600;

export function generateStaticParams() {
  return CANONICAL_MAKES.map((make) => ({ make }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ make: string }>;
}): Promise<Metadata> {
  const { make } = await params;
  const normalizedMake = normalizeMakeKey(make);
  const meta = getMakeMeta(normalizedMake);

  if (!meta || !normalizedMake) {
    return { title: 'Shop Custom Engraved Truck Emblems & Badges' };
  }

  const canonical = `https://engravingnation.store/products?make=${encodeURIComponent(normalizedMake)}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    keywords: [
      'custom chevy emblems',
      'custom chevy badges',
      'chevrolet custom emblems',
      'chevy emblems for sale',
      'chevy truck badges',
      'emblems chevy',
    ],
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
    },
  };
}

export default async function ProductsByMakePage({
  params,
}: {
  params: Promise<{ make: string }>;
}) {
  const { make } = await params;
  const normalizedMake = normalizeMakeKey(make);
  const meta = getMakeMeta(normalizedMake);

  if (!meta || !normalizedMake) {
    notFound();
  }

  const allProducts = await getProducts();
  const products = filterCatalogProducts(allProducts, { makeFilter: normalizedMake });
  const itemListJsonLd = buildProductsItemListJsonLd(allProducts, normalizedMake);

  const hubPicksSlot =
    normalizedMake === 'GMC' ? (
      <HubProductPicks hub="products-gmc" title="Engraved GMC Emblem & High Country Badge SKUs" />
    ) : normalizedMake === 'Ford' ? (
      <HubProductPicks hub="ford" title="Ford Emblem SKUs — Product Intent Matches" />
    ) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCTS_BREADCRUMB_JSON_LD) }}
      />
      <ProductsPageShell
        products={products}
        makeFilter={normalizedMake}
        hubPicksSlot={hubPicksSlot}
      />
    </>
  );
}
