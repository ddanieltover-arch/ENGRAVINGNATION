import Link from 'next/link';
import { getJsonData, PRODUCTS_FILE } from '@/lib/data';

import Hero from '@/components/Hero';
import VehicleSelector from '@/components/VehicleSelector';
import ProductCard from '@/components/ProductCard';
import VIPNewsletter from '@/components/VIPNewsletter';
import { getProducts } from '@/lib/data';
import type { Metadata } from 'next';
import TikTokFeed from '@/components/TikTokFeed';
import LatestJournals from '@/components/LatestJournals';
import CraftsmanshipSection from '@/components/CraftsmanshipSection';
import { QualityIcon, CustomIcon, DurabilityIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Custom Chevy Emblems & Silverado Badges',
  description: 'Shop premium engraved Chevy emblems, custom Silverado badges, and Chevrolet truck emblems. Hand-etched Chevy badges and logos, custom silverado badges, and engraved car parts for the elite truck enthusiast.',
  alternates: {
    canonical: 'https://engravingnation.store',
  },
  keywords: ['silverado emblem', 'silverado badges', 'silverado badge', 'engraved chevy emblem', 'chevrolet truck emblems', 'custom chevy badges', 'chevy silverado emblem', 'chevy silverado badges', 'engraved chevy logo', 'chevy truck badges', 'chevy badges and emblems', 'custom silverado badges', 'engraved car parts', 'silverado logos', 'custom forged chevy emblem', 'black ford fusion emblem', 'engraved mirror caps', 'oem silverado emblems', 'chevy texas edition badge'],
};

export const revalidate = 3600;

export default async function HomePage() {
  const allProducts = await getProducts();
  const featuredProducts = allProducts.slice(0, 8);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What makes custom engraved emblems better than stickers or overlays?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Custom engravings are permanently etched into the automotive part, meaning they will never peel, fade, or bubble like vinyl overlays. They provide a high-end 3D depth and are durable enough for off-road use and frequent car washes.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do these custom emblems fit specific truck models like the Silverado and Sierra?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We specialize in fitment for Chevy Silverado, GMC Sierra, Ford F-150, and RAM trucks. Each part is cross-referenced with vehicle year and trim levels to ensure a perfect OEM-style replacement.'
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white/90 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      
      {/* GEO Answer Capsule */}
      <section id="answer" aria-label="Quick Answer" className="container mx-auto px-4 pt-12 -mb-12 relative z-20">
        <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-brand-gold/[0.03] border border-brand-gold/20 backdrop-blur-sm">
          <p className="text-white/80 text-lg leading-relaxed">
            <strong className="text-brand-gold uppercase tracking-widest text-xs block mb-2">Quick Answer:</strong>
            Engraving Nation specializes in <strong>custom automotive engravings</strong>, offering precision hand-etched Chevy emblems, Silverado badges, and G-series mirror caps. Unlike vinyl overlays, our permanent engravings provide superior durability and a premium aesthetic depth designed to withstand all road conditions while elevating your vehicle&apos;s custom identity.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-24">
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <VehicleSelector />
        </div>

        {/* SEO hub links — Week 1 internal linking */}
        <section className="mt-20 animate-slide-up" aria-label="Fitment and emblem guides">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/chevy-emblem" className="glass-card p-8 hover:border-brand-gold/40 transition-colors group">
              <h2 className="text-lg font-heading font-black uppercase italic text-white group-hover:text-brand-gold mb-3">
                Chevy Emblem Fitment Guide
              </h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Chevrolet emblem and chevy symbol sizing, styles, and install paths for every platform.
              </p>
            </Link>
            <Link href="/chevy-bowtie" className="glass-card p-8 hover:border-brand-gold/40 transition-colors group">
              <h2 className="text-lg font-heading font-black uppercase italic text-white group-hover:text-brand-gold mb-3">
                Engraved Chevy Bowtie Guide
              </h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Engraved chevy bowtie dimensions, mount types, and platform fitment tables.
              </p>
            </Link>
            <Link href="/fitment" className="glass-card p-8 hover:border-brand-gold/40 transition-colors group">
              <h2 className="text-lg font-heading font-black uppercase italic text-white group-hover:text-brand-gold mb-3">
                Silverado Emblem Size Guide
              </h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Silverado badges and emblem dimensions by generation — measure before you buy.
              </p>
            </Link>
          </div>
        </section>
        
        {/* Browse by Make Section */}
        <section className="mt-32 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tighter uppercase italic leading-none mb-4">
              Looking for Custom Emblems for Your <span className="text-brand-gold">Specific Brand?</span>
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: 'Chevrolet', label: 'Chevy', count: '12+ Parts', color: 'from-blue-600/20 to-blue-900/40' },
              { name: 'GMC', label: 'GMC', count: '8+ Parts', color: 'from-red-600/20 to-red-900/40' },
              { name: 'Ford', label: 'Ford', count: '6+ Parts', color: 'from-indigo-600/20 to-indigo-900/40' },
              { name: 'RAM', label: 'RAM', count: '4+ Parts', color: 'from-orange-600/20 to-orange-900/40' },
            ].map((make) => (
              <Link 
                key={make.name}
                href={`/products?make=${make.name}`}
                className={`group relative overflow-hidden rounded-3xl aspect-[16/10] flex items-center justify-center bg-linear-to-br ${make.color} border border-white/5 hover:border-brand-gold/50 transition-all duration-500`}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl md:text-3xl font-heading font-black uppercase italic text-white group-hover:scale-110 transition-transform duration-500">
                    {make.label}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-brand-gold font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2">
                    {make.count}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-40 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 px-2">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter uppercase italic leading-none mb-4">
                Featured <span className="text-brand-gold">Collection</span>
              </h2>
              <div className="w-24 h-1 bg-brand-gold mb-6"></div>
              <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
                Our most sought-after custom engraved automotive parts. Precision crafted to define your vehicle's identity.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product: any) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <div className="mt-20 text-center space-y-4">
            <Link 
              href="/products?make=Chevrolet" 
              className="px-12 py-4 rounded-full bg-brand-gold text-black font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(212,160,23,0.4)] transition-all duration-300 inline-block italic"
            >
              Shop Custom Chevy Emblems
            </Link>
            <p className="text-white/40 text-sm">
              Or browse all{' '}
              <Link href="/products" className="text-brand-gold hover:underline">engraved emblems &amp; badges</Link>
            </p>
          </div>
        </section>

        {/* Brand Promise Section - Animated Cards */}
        <section className="mt-40 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-10 rounded-3xl bg-white/3 border border-white/5 hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand-gold/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-8 group-hover:scale-110 transition-transform">
                  <QualityIcon />
                </div>
                <h3 className="text-xl font-heading font-black uppercase italic tracking-tight text-white mb-4">Quality</h3>
                <p className="text-white/50 text-base font-light leading-relaxed">
                  Hand-etched precision on every single emblem. No shortcuts, just excellence.
                </p>
              </div>
            </div>

            <div className="group p-10 rounded-3xl bg-white/3 border border-white/5 hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand-gold/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-8 group-hover:scale-110 transition-transform">
                  <CustomIcon />
                </div>
                <h3 className="text-xl font-heading font-black uppercase italic tracking-tight text-white mb-4">Custom</h3>
                <p className="text-white/50 text-base font-light leading-relaxed">
                  Bespoke designs tailored to your specific vehicle and personal style.
                </p>
              </div>
            </div>

            <div className="group p-10 rounded-3xl bg-white/3 border border-white/5 hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand-gold/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-8 group-hover:scale-110 transition-transform">
                  <DurabilityIcon />
                </div>
                <h3 className="text-xl font-heading font-black uppercase italic tracking-tight text-white mb-4">Durability</h3>
                <p className="text-white/50 text-base font-light leading-relaxed">
                  Built to withstand the elements without fading. Show quality that lasts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CraftsmanshipSection />

        <LatestJournals />

        <TikTokFeed />

        {/* Ready to Upgrade Section */}
        <section className="mt-40 mb-20 animate-slide-up">
          <div className="p-12 md:p-20 relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
            
            <div className="relative z-10 text-center mb-16">
              <span className="inline-block text-[10px] font-black tracking-[0.3em] uppercase text-brand-gold mb-6 border-b border-brand-gold/30 pb-2">
                VIEW MORE PRODUCTS FROM OUR STORE
              </span>
              <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase italic leading-none mb-8">
                Why Choose Precision <span className="text-brand-gold">Engraved Automotive Upgrades?</span>
              </h2>
              <p className="text-white/70 max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed">
                At Engraving Nation, we don&apos;t just make parts—we craft precision-engineered, hand-engraved automotive upgrades that turn heads and last a lifetime. Every custom emblem, mirror cap, and specialty component is engineered for an exact fit, unmatched aesthetic depth, and rugged durability that thrives in any environment.
              </p>
              <p className="text-white/50 max-w-2xl mx-auto text-base font-light leading-relaxed mt-6">
                Our commitment to craftsmanship means we never cut corners. Whether you are building a show truck or a daily driver, our engraved accessories provide that premium, custom-tailored look while ensuring your vehicle remains functional and protected from the elements. Explore our full inventory to see why elite enthusiasts choose the Nation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="text-3xl shrink-0">💎</div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-3 text-white">Our Guarantee</h4>
                    <p className="text-white/60 text-sm font-light leading-relaxed">
                      We stand by our products. If your item arrives defective or damaged, we&apos;ll replace it or refund your purchase—no hassle, no compromise. Your satisfaction and confidence are our top priorities.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="text-3xl shrink-0">🚚</div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-3 text-white">Fast & Free Shipping</h4>
                    <p className="text-white/60 text-sm font-light leading-relaxed">
                      Free shipping on orders over $300 (USA) and $1000 (International).
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="text-3xl shrink-0">🤝</div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-3 text-white">Trusted Support</h4>
                    <p className="text-white/60 text-sm font-light leading-relaxed">
                      Questions or concerns? Our team is always ready to help you choose the perfect upgrade and ensure a smooth experience from checkout to installation.
                    </p>
                  </div>
                </div>

                <div className="bg-white/[0.05] p-6 rounded-2xl border border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-widest mb-4 italic text-brand-gold">Make Your Vehicle Stand Out. Upgrade with Confidence. Choose Engraving Nation Today.</p>
                  <div className="space-y-2">
                    <p className="text-sm flex items-center gap-3">
                      <span className="font-bold text-[10px] uppercase tracking-widest opacity-40 text-white">Call Us:</span>
                      <a href="tel:+12626865628" className="hover:text-brand-gold transition-colors font-medium text-white">+1 (262) 686-5628</a>
                    </p>
                    <p className="text-sm flex items-center gap-3">
                      <span className="font-bold text-[10px] uppercase tracking-widest opacity-40 text-white">Email:</span>
                      <a href="mailto:info@engravingnation.store" className="hover:text-brand-gold transition-colors font-medium text-white">info@engravingnation.store</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIP Newsletter Section */}
        <VIPNewsletter />
      </div>
    </div>
  );
}
