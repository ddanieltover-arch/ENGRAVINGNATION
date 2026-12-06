export type MakeMeta = {
  title: string;
  description: string;
  h1: string;
  h1Accent: string;
  intro: string;
};

export const MAKE_META: Record<string, MakeMeta> = {
  Chevrolet: {
    title: 'Shop Custom Chevy Emblems & Badges for Sale',
    description:
      'Buy custom Chevy emblems and Chevrolet custom badges with verified year-range fitment. Hand-etched replacements for Silverado, Tahoe, and truck builds — order after confirming size in our fitment guides.',
    h1: 'Shop Custom Chevy',
    h1Accent: 'Emblems',
    intro:
      'This is the commercial collection for custom Chevy emblems and Chevrolet custom badges. Every listing is hand-etched—not a vinyl overlay—with fitment notes on each product page. For sizing, styles, and symbol vs emblem questions, use our dedicated guides first; then return here to purchase.',
  },
  GMC: {
    title: 'Engraved GMC Emblems & High Country Badges',
    description:
      'Shop engraved GMC emblems for Sierra, Yukon, and High Country builds. Hand-etched front badges with trim-specific fitment — SKU EN-XY3C3W and more.',
    h1: 'Engraved GMC',
    h1Accent: 'Emblems',
    intro:
      'Commercial home for engraved gmc emblem and high country badges searches. Hand-etched GMC front badges for Sierra and Yukon — confirm year and trim before ordering.',
  },
  Ford: {
    title: 'Custom Ford Emblems & Engraved Badges',
    description:
      'Shop custom Ford emblems and engraved F-150 badges. Hand-etched automotive upgrades with fitment guidance for Ford truck builds.',
    h1: 'Custom Ford',
    h1Accent: 'Emblems',
    intro:
      'Browse engraved Ford emblems and custom badges for F-150 and Ford truck builds. Precision-etched detail, durable finishes, and fitment notes on every product page.',
  },
  RAM: {
    title: 'Custom RAM Emblems & Engraved Truck Badges',
    description:
      'Shop custom RAM emblems and engraved truck badges. Hand-etched upgrades for RAM 1500 and HD builds with durable OEM-style fitment.',
    h1: 'Custom RAM',
    h1Accent: 'Emblems',
    intro:
      'Discover engraved RAM emblems and custom truck badges with hand-etched depth and long-lasting finishes. Built for RAM 1500 and heavy-duty platform upgrades.',
  },
};

export const CANONICAL_MAKES = ['Chevrolet', 'GMC', 'Ford', 'RAM', 'Ram'] as const;

const MAKE_CANONICAL_KEY: Record<string, string> = {
  chevrolet: 'Chevrolet',
  chevy: 'Chevrolet',
  gmc: 'GMC',
  ford: 'Ford',
  ram: 'RAM',
};

export function normalizeMakeKey(make?: string): string | undefined {
  if (!make) return undefined;
  return MAKE_CANONICAL_KEY[make.toLowerCase()] ?? make;
}

export function getMakeMeta(make?: string): MakeMeta | null {
  const key = normalizeMakeKey(make);
  return key && MAKE_META[key] ? MAKE_META[key] : null;
}

const MAKE_ALIASES: Record<string, string[]> = {
  chevrolet: ['chevy'],
  chevy: ['chevrolet'],
  gmc: ['gmc'],
  ford: ['ford'],
  ram: ['ram', 'dodge'],
  dodge: ['dodge', 'ram'],
};

export type CatalogFilters = {
  categoryFilter?: string;
  makeFilter?: string;
  modelFilter?: string;
  yearFilter?: string;
  searchFilter?: string;
};

export function filterCatalogProducts<T extends Record<string, any>>(
  allProducts: T[],
  { categoryFilter, makeFilter, modelFilter, yearFilter, searchFilter }: CatalogFilters
): T[] {
  if (!categoryFilter && !makeFilter && !modelFilter && !yearFilter && !searchFilter) {
    return allProducts;
  }

  return allProducts.filter((p) => {
    let matches = true;
    const pCategories: string[] = p.categories || [];
    const pFitments: any[] = p.vehicle_fitment || [];

    if (categoryFilter) {
      const catLower = categoryFilter.toLowerCase();
      matches = matches && pCategories.some((c) => c.toLowerCase().includes(catLower));
    }

    if (makeFilter) {
      const filterLower = makeFilter.toLowerCase();
      const aliases = MAKE_ALIASES[filterLower] || [];
      const allTerms = [filterLower, ...aliases];

      matches =
        matches &&
        (allTerms.some((term) => pCategories.some((c) => c.toLowerCase().includes(term))) ||
          pFitments.some((f) => f?.make && allTerms.includes(String(f.make).toLowerCase())));
    }

    if (modelFilter) {
      const modelLower = modelFilter.toLowerCase();
      matches =
        matches &&
        (String(p.name || '').toLowerCase().includes(modelLower) ||
          pFitments.some((f) => f?.model && String(f.model).toLowerCase() === modelLower));
    }

    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      matches =
        matches &&
        (String(p.name || '').toLowerCase().includes(q) ||
          String(p.description || '').toLowerCase().includes(q) ||
          String(p.sku || '').toLowerCase().includes(q));
    }

    return matches;
  });
}

export function buildProductsItemListJsonLd(allProducts: any[], makeFilter?: string) {
  const normalizedMake = normalizeMakeKey(makeFilter);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: normalizedMake === 'Chevrolet' ? 'Custom Chevy Emblems for Sale' : 'Custom Engraved Automotive Emblems',
    description:
      normalizedMake === 'Chevrolet'
        ? 'Commercial catalog of custom Chevy emblems and Chevrolet badges. Sizing guides live at /chevy-emblem, /chevy-bowtie, and /fitment.'
        : 'Hand-engraved emblems and mirror caps for Chevy, GMC, Ford, and RAM trucks.',
    numberOfItems: allProducts.length,
    itemListElement: allProducts.slice(0, 20).map((product: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://engravingnation.store/products/${product.slug}`,
      name: product.name,
    })),
  };
}

export const PRODUCTS_BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://engravingnation.store' },
    { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://engravingnation.store/products' },
  ],
};
