import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductGrid from '../components/ProductGrid';
import HeroSection from '../components/HeroSection';
import CosmeticsCarousel from '../components/CosmeticsCarousel';
import FeaturedCategories from '../components/FeaturedCategories';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import SEO from '../components/SEO';

/* ─── Offer Banners / Value Highlights ────────────────────────────────── */
const OfferBanner = () => (
  <section className="py-12 md:py-18 bg-white border-b border-secondary-100/70">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            gradient: 'from-amber-600 via-primary-600 to-amber-700',
            icon: (
              <svg className="w-8 h-8 text-white mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            ),
            tag: 'Daily Radiance',
            title: 'Curated Skincare',
            sub: 'Pure botanical serums & restorative hydration',
            cta: 'Explore Skincare',
            to: '/products',
          },
          {
            gradient: 'from-secondary-900 via-secondary-800 to-secondary-950',
            icon: (
              <svg className="w-8 h-8 text-white mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 4v16M15 4v8M11 4v8M7 4v8M3 4v16h16" />
              </svg>
            ),
            tag: 'Salon Formulations',
            title: 'Haircare & Essentials',
            sub: 'Keratin, argan oil & deep repair therapies',
            cta: 'Shop Haircare',
            to: '/products',
          },
          {
            gradient: 'from-amber-700 via-primary-700 to-secondary-900',
            icon: (
              <svg className="w-8 h-8 text-white mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8a4 4 0 100-8 4 4 0 000 8zm0 0v13m-4-7h8" />
              </svg>
            ),
            tag: 'Prestige Fragrance',
            title: 'Artisan Perfumery',
            sub: 'Enduring scents & luxury wellness collections',
            cta: 'Discover Fragrance',
            to: '/products',
          },
        ].map((card, i) => (
          <Link
            key={i}
            to={card.to}
            className={`block relative bg-gradient-to-br ${card.gradient} rounded-3xl p-8 sm:p-9 text-white overflow-hidden group hover:shadow-2xl hover:shadow-secondary-900/15 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shadow-lg`}
          >
            {/* Ambient Watermark Icon */}
            <div className="absolute -right-6 -bottom-6 text-white opacity-10 group-hover:opacity-20 transition-opacity select-none w-32 h-32 pointer-events-none">
              {card.icon}
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-sm">
              {card.tag}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 font-serif tracking-tight text-white">{card.title}</h3>
            <p className="text-white/85 text-sm sm:text-base mb-6 leading-relaxed max-w-xs">{card.sub}</p>
            
            <span className="inline-flex items-center gap-2 bg-white/20 hover:bg-white text-white hover:text-secondary-900 backdrop-blur-md px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm">
              <span>{card.cta}</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Section Header ──────────────────────────────────────────────────── */
const SectionHeader = ({ tag, title, highlight, subtitle }) => (
  <div className="mb-10 md:mb-14 max-w-2xl">
    {tag && (
      <span className="inline-block bg-primary-100/80 border border-primary-200 text-primary-800 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-3 uppercase tracking-widest font-sans">
        {tag}
      </span>
    )}
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-secondary-950 mb-3.5 leading-tight tracking-tight">
      {title}{' '}
      {highlight && (
        <span className="bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 bg-clip-text text-transparent italic font-normal">
          {highlight}
        </span>
      )}
    </h2>
    {subtitle && <p className="text-secondary-600 text-base sm:text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

/* ─── Newsletter ──────────────────────────────────────────────────────── */
const Newsletter = () => (
  <section className="py-16 md:py-24 bg-white relative overflow-hidden">
    <div className="container mx-auto px-4 relative z-10">
      <div className="bg-gradient-to-br from-[#fcf9f4] via-[#f7f0e6] to-[#f4e8d8] rounded-[2.5rem] p-8 sm:p-12 md:p-16 lg:p-20 shadow-lg border border-primary-100 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-14 relative overflow-hidden">
        {/* Soft Ambient Background Elements */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary-200/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex-1 relative z-10 text-center lg:text-left">
          <span className="inline-block bg-white text-primary-800 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-200/60 uppercase tracking-wider">
            Stay Connected
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 text-secondary-950 leading-tight">
            Join the <span className="bg-gradient-to-r from-primary-600 to-amber-600 bg-clip-text text-transparent italic">Aurex</span> Circle
          </h2>
          <p className="text-secondary-700 text-base sm:text-lg max-w-lg leading-relaxed">
            Subscribe to receive insider previews of new brand partnerships, exclusive wholesale updates, and seasonal personal care offers.
          </p>
        </div>
        
        <div className="flex-1 w-full relative z-10 max-w-md">
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3.5">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-6 py-4 rounded-2xl bg-white border border-secondary-200 text-secondary-900 placeholder-secondary-400 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all shadow-sm text-sm sm:text-base"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-600 to-amber-600 hover:from-primary-700 hover:to-amber-700 text-white px-8 py-4 rounded-2xl font-bold shadow-md hover:shadow-xl hover:shadow-primary-600/25 transition-all duration-300 text-sm sm:text-base tracking-wide"
            >
              Subscribe to Aurex
            </button>
            <p className="text-secondary-500 text-xs text-center mt-1">We respect your privacy. No spam. Unsubscribe anytime.</p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

/* ─── Main Home Component ────────────────────────────────────────────── */
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products', {
          params: { is_featured: true, per_page: 8 },
        });
        setProducts(response.data?.products || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#faf8f5]">
      <SEO
        title="Aurex - Premium Cosmetics, Skincare & Lifestyle Essentials"
        description="Shop certified premium cosmetics and beauty products at Aurex Trading Private Limited. Authentic brands with prompt delivery across India."
        keywords="Aurex, Aurex Trading, cosmetics online, skincare products, beauty distributor, Sonipat Haryana"
        url="/"
      />

      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. BEAUTY GALLERY SLIDER */}
      <CosmeticsCarousel />

      {/* 3. CATEGORIES SECTION */}
      <FeaturedCategories />

      {/* 4. VALUE & OFFER BANNERS */}
      <OfferBanner />

      {/* 5. FEATURED PRODUCTS */}
      <section className="py-16 md:py-24 bg-[#faf8f5]">
        <div className="container mx-auto px-4">
          <SectionHeader
            tag="Curated Selection"
            title="Coveted"
            highlight="Formulations"
            subtitle="Explore our top-rated cosmetics, personal hygiene items, and wellness essentials handpicked for superior efficacy."
          />

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 rounded-full border-4 border-primary-600 border-t-transparent animate-spin" />
              <p className="mt-4 text-secondary-500 text-base">Loading authentic collections...</p>
            </div>
          ) : products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              <div className="text-center mt-14">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-primary-600 to-amber-600 hover:from-primary-700 hover:to-amber-700 text-white px-10 py-4 rounded-full font-bold text-base shadow-lg shadow-primary-600/20 hover:shadow-xl hover:shadow-primary-600/30 transform hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Explore Complete Catalog</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-secondary-100 shadow-sm flex flex-col items-center justify-center p-8">
              <div className="w-16 h-16 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-secondary-800 text-xl font-bold font-serif">Catalog Updating</p>
              <p className="text-secondary-500 mt-2 max-w-sm">We are replenishing fresh inventory. Please browse through our categories or check back shortly.</p>
              <Link
                to="/products"
                className="mt-6 px-6 py-2.5 bg-primary-600 text-white rounded-full font-semibold text-sm hover:bg-primary-700 transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 6. WHY CHOOSE AUREX */}
      <section className="py-16 md:py-20 bg-white border-y border-secondary-100/70">
        <WhyChooseUs />
      </section>

      {/* 7. STATS & MILESTONES */}
      <section className="py-14 md:py-18 bg-[#fbf8f3] border-b border-primary-100/60">
        <StatsSection />
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-16 md:py-24 bg-white border-b border-secondary-100/70">
        <Testimonials />
      </section>

      {/* 9. NEWSLETTER */}
      <Newsletter />
    </div>
  );
};

export default Home;
