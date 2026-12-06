import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getProducts } from '@/lib/data';
import { SITE_URL } from '@/lib/seo/constants';
import {
  buildProductsItemListJsonLd,
  PRODUCTS_BREADCRUMB_JSON_LD,
} from '@/lib/catalog';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import ProductsPageShell from '@/components/ProductsPageShell';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Shop Custom Engraved Truck Emblems & Badges',
  description:
    'Browse hand-engraved emblems, badges, and mirror caps for Chevrolet, GMC, Ford, and RAM. Filter by make or confirm fitment in our Chevy and Silverado guides before you buy.',
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  robots: { index: true, follow: true },
  keywords: [
    'custom truck emblems',
    'engraved emblems',
    'automotive badges',
    'custom mirror caps',
    'hand engraved badges',
    'truck emblem shop',
  ],
  openGraph: {
    title: 'Shop Custom Engraved Truck Emblems',
    description:
      'Full catalog of hand-engraved emblems and badges for Chevy, GMC, Ford, and RAM — with fitment guides for sizing help.',
    url: `${SITE_URL}/products`,
  },
};

export default async function ProductsPage() {
  const allProducts = await getProducts();
  const itemListJsonLd = buildProductsItemListJsonLd(allProducts);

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
      <Suspense fallback={<ProductsPageShell products={allProducts} />}>
        <ProductsCatalogClient allProducts={allProducts} />
      </Suspense>
    </>
  );
}
