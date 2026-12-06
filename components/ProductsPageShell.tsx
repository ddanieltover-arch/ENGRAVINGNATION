import Link from 'next/link';
import type { ReactNode } from 'react';
import VehicleSelector from '@/components/VehicleSelector';
import ProductCard from '@/components/ProductCard';
import CannibalizationHubBanner from '@/components/CannibalizationHubBanner';
import { getMakeMeta, normalizeMakeKey } from '@/lib/catalog';

type Props = {
  products: any[];
  categoryFilter?: string;
  makeFilter?: string;
  modelFilter?: string;
  yearFilter?: string;
  hubPicksSlot?: ReactNode;
};

export default function ProductsPageShell({
  products,
  categoryFilter,
  makeFilter,
  modelFilter,
  yearFilter,
  hubPicksSlot,
}: Props) {
  const normalizedMake = normalizeMakeKey(makeFilter);
  const makeMeta = getMakeMeta(makeFilter);
  const showCannibalizationBanner = !categoryFilter && !modelFilter && !yearFilter;

  return (
    <div className="min-h-screen bg-brand-bg text-black/90 pt-24 pb-12">
      {/* Page Header */}
      <div className="border-b border-brand-border/30 bg-black/5 py-20 mb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase italic leading-none mb-6">
              {categoryFilter ? (
                <>{categoryFilter} <span className="text-brand-gold">Collection</span></>
              ) : makeMeta ? (
                <>{makeMeta.h1} <span className="text-brand-gold">{makeMeta.h1Accent}</span></>
              ) : makeFilter ? (
                <>Looking for Custom <span className="text-brand-gold">{makeFilter} Emblems?</span></>
              ) : (
                <>What Custom Emblem Are You <span className="text-brand-gold">Looking For?</span></>
              )}
            </h1>
            <div className="w-32 h-1 bg-brand-gold mb-8"></div>
            {makeMeta ? (
              <div className="max-w-3xl space-y-6">
                <p className="text-white text-xl font-light leading-relaxed">{makeMeta.intro}</p>
                {normalizedMake === 'Chevrolet' && (
                  <p className="text-white/60 text-base font-light leading-relaxed">
                    Need fitment help first? Read our{' '}
                    <Link href="/chevy-emblem" className="text-brand-gold hover:underline">Chevy emblem fitment guide</Link>,{' '}
                    <Link href="/chevy-bowtie" className="text-brand-gold hover:underline">Chevy bowtie size chart</Link>, or{' '}
                    <Link href="/fitment" className="text-brand-gold hover:underline">Silverado emblem size database</Link>{' '}
                    before choosing your custom chevy emblems.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-white max-w-2xl text-xl font-light leading-relaxed">
                Browse our full catalog of precision hand-engraved emblems, badges, and mirror caps for Chevy, GMC, Ford, and RAM trucks.{' '}
                <Link href="/fitment" className="text-brand-gold hover:underline">Not sure on emblem size?</Link>{' '}
                Start with the fitment guide, then filter by make below.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="mb-20 animate-slide-up">
          <VehicleSelector />
        </div>

        {showCannibalizationBanner && (
          <CannibalizationHubBanner make={normalizedMake} />
        )}

        {normalizedMake === 'Chevrolet' && !categoryFilter && (
          <section
            id="custom-chevy-emblems-shop"
            aria-label="Custom Chevy emblems and badges"
            className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-8"
          >
            <h2 className="text-2xl font-heading font-black uppercase italic text-white mb-4">
              Custom Chevy Emblems &amp; Chevrolet Custom Emblems
            </h2>
            <p className="text-white/70 leading-relaxed mb-6 max-w-3xl">
              This page is the commercial home for <strong className="text-white">custom chevy emblems</strong> and{' '}
              <strong className="text-white">chevrolet custom emblems</strong> — hand-etched replacements with fitment
              notes on every SKU. Sizing and style questions belong on our guides first:{' '}
              <Link href="/chevy-emblem" className="text-brand-gold hover:underline">Chevy emblem hub</Link>,{' '}
              <Link href="/chevy-bowtie" className="text-brand-gold hover:underline">bowtie guide</Link>,{' '}
              <Link href="/fitment" className="text-brand-gold hover:underline">Silverado fitment</Link>.
            </p>
            <h3 className="text-lg font-heading font-black uppercase italic text-brand-gold mb-3">
              Custom Chevy Badges for Truck Builds
            </h3>
            <p className="text-white/60 leading-relaxed max-w-3xl">
              <strong className="text-white/80">Custom chevy badges</strong> include bowties, tailgate centers, and trim
              scripts. Filter the grid below or use the vehicle selector — then verify generation on the product page
              before checkout.
            </p>
            <h3 className="text-lg font-heading font-black uppercase italic text-brand-gold mb-3 mt-8">
              Chevy Truck Emblems &amp; Chevrolet Emblems for Sale
            </h3>
            <p className="text-white/60 leading-relaxed max-w-3xl mb-4">
              Shopping <strong className="text-white/80">chevy truck emblems</strong>,{' '}
              <strong className="text-white/80">chevrolet truck emblems</strong>, or{' '}
              <strong className="text-white/80">chevrolet emblems for sale</strong>? Every listing here is hand-etched
              with platform fitment notes — not generic marketplace SKUs. Also covers{' '}
              <strong className="text-white/80">emblems chevy</strong> and{' '}
              <strong className="text-white/80">chevy decals emblems</strong> searches when buyers want permanent
              engraving instead of peel-and-stick decals.
            </p>
            <p className="text-white/50 text-sm">
              Style guide:{' '}
              <Link href="/articles/custom-chevy-badges-style-guide" className="text-brand-gold hover:underline">
                Custom Chevy badges style guide
              </Link>
            </p>
          </section>
        )}

        {hubPicksSlot}

        {products.length === 0 ? (
          <div className="text-center py-32 glass-card">
            <h3 className="text-2xl font-heading font-bold mb-2 text-white">No Parts Found</h3>
            <p className="text-white/40">Try adjusting your filters or contact us for custom requests.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
            {products.map((product: any) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
