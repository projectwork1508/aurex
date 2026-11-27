import { useState, useEffect, useCallback } from 'react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      tag: 'Aurex Signature Selection',
      title: 'The Art of Pure',
      highlight: 'Luxury & Care',
      subtitle: 'Discover handpicked cosmetics, botanical skincare rituals, and daily personal wellness formulated to inspire confidence and radiance.',
      cta: 'Explore Collection',
      badge: '100% Certified Authentic',
      image: '/moisturizer/4.jpeg',
    },
    {
      id: 2,
      tag: 'World-Class Brands',
      title: 'Timeless Beauty,',
      highlight: 'Exceptional Quality',
      subtitle: 'Sourced directly from licensed global manufacturers and recognized beauty pioneers — delivered promptly across India.',
      cta: 'Shop Bestsellers',
      badge: 'Express Pan-India Delivery',
      image: '/perfume/5.jpeg',
    },
    {
      id: 3,
      tag: 'Everyday Indulgence',
      title: 'Elevate Your Daily',
      highlight: 'Wellness Routine',
      subtitle: 'From gentle revitalizing hair therapies to deeply hydrating skin serums, experience accessible luxury at honest, direct prices.',
      cta: 'Discover Wellness',
      badge: 'Protected & Secure Shopping',
      image: '/Soaps/1.jpeg',
    },
  ];

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const handleScrollToCategories = (e) => {
    e.preventDefault();
    const element = document.getElementById('categories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[88vh] lg:min-h-[90vh] overflow-hidden bg-gradient-to-br from-[#faf6f0] via-[#f7efe4] to-[#f4e9d8] flex items-center py-12 lg:py-0">
      {/* Dynamic Ambient Blur Background */}
      {slides.map((s, idx) => (
        <div
          key={`bg-${s.id}`}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-35 scale-100 z-0' : 'opacity-0 scale-105 -z-10'
          }`}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover blur-[90px] saturate-150"
          />
        </div>
      ))}

      {/* Decorative Warm Ambient Light Orbs */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-primary-200/45 rounded-full filter blur-[90px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-[30rem] h-[30rem] bg-amber-100/60 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Subtle Grid Accent Line */}
      <div className="absolute inset-0 bg-[radial-gradient(#bd893c_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Text Presentation (7 Cols) */}
          <div className="lg:col-span-7 text-secondary-900">
            <div 
              key={`content-${currentSlide}`} 
              className="bg-white/70 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_rgba(189,137,60,0.08)] rounded-3xl p-8 sm:p-10 md:p-14 animate-fadeInUp"
            >
              {/* Badge Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 border border-primary-200/80 mb-6 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-600"></span>
                </span>
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-primary-800">
                  {slide.tag}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-[1.12] mb-6 text-secondary-950 tracking-tight">
                {slide.title}
                <br />
                <span className="bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 bg-clip-text text-transparent italic font-normal">
                  {slide.highlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-secondary-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal">
                {slide.subtitle}
              </p>

              {/* Action Buttons & Features Pill */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <button
                  onClick={handleScrollToCategories}
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-amber-600 hover:from-primary-700 hover:to-amber-700 text-white font-semibold rounded-full shadow-lg shadow-primary-600/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-primary-600/30 active:scale-[0.99]"
                >
                  <span className="tracking-wide text-sm sm:text-base">{slide.cta}</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>

                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-secondary-700 bg-white/60 px-4 py-2.5 rounded-full border border-secondary-200/60 shadow-sm">
                  <svg className="w-4 h-4 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{slide.badge}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Showcase Product Frame (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative min-h-[360px] sm:min-h-[440px] lg:min-h-[520px]">
            {slides.map((s, idx) => (
              <div
                key={`img-${s.id}`}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-out ${
                  idx === currentSlide ? 'opacity-100 scale-100 z-10 rotate-0' : 'opacity-0 scale-95 z-0 rotate-2 pointer-events-none'
                }`}
              >
                {/* Product Frame */}
                <div className="relative w-full max-w-[340px] sm:max-w-[400px] rounded-3xl overflow-hidden bg-white/90 p-4 sm:p-5 shadow-[0_25px_60px_rgba(15,23,42,0.12)] border border-white transition-all duration-700 hover:shadow-2xl">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-secondary-50">
                    <img
                      src={s.image}
                      alt={s.highlight}
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Floating Floating Brand Pill on Image */}
                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/60 shadow-md flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-primary-700 font-bold">Aurex Curated</p>
                        <p className="text-xs font-semibold text-secondary-900 truncate">{s.tag}</p>
                      </div>
                      <span className="text-xs font-bold bg-primary-100 text-primary-800 px-2.5 py-1 rounded-full">
                        Premium
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Slide Controls */}
        <div className="mt-8 lg:mt-6 flex justify-between items-center z-20">
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              className="w-11 h-11 bg-white/80 hover:bg-white border border-secondary-200 text-secondary-800 rounded-full flex items-center justify-center hover:scale-105 transition-all shadow-sm active:scale-95"
              aria-label="Previous slide"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 bg-white/80 hover:bg-white border border-secondary-200 text-secondary-800 rounded-full flex items-center justify-center hover:scale-105 transition-all shadow-sm active:scale-95"
              aria-label="Next slide"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="flex items-center gap-2.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentSlide ? 'w-8 h-2.5 bg-primary-600' : 'w-2.5 h-2.5 bg-secondary-300 hover:bg-secondary-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
