'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductsPageShell from '@/components/ProductsPageShell';
import { filterCatalogProducts } from '@/lib/catalog';

export default function ProductsCatalogClient({ allProducts }: { allProducts: any[] }) {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category') || undefined;
  const makeFilter = searchParams.get('make') || undefined;
  const modelFilter = searchParams.get('model') || undefined;
  const yearFilter = searchParams.get('year') || undefined;
  const searchFilter = searchParams.get('search') || undefined;

  const filteredProducts = useMemo(
    () =>
      filterCatalogProducts(allProducts, {
        categoryFilter,
        makeFilter,
        modelFilter,
        yearFilter,
        searchFilter,
      }),
    [allProducts, categoryFilter, makeFilter, modelFilter, yearFilter, searchFilter]
  );

  return (
    <ProductsPageShell
      products={filteredProducts}
      categoryFilter={categoryFilter}
      makeFilter={makeFilter}
      modelFilter={modelFilter}
      yearFilter={yearFilter}
    />
  );
}
