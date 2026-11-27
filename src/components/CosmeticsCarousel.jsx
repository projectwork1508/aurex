import { useState, useEffect } from 'react';

const cosmeticsImages = [
  {
    id: 1,
    url: '/moisturizer/5.jpeg',
    title: 'Hydrating Botanical Elixir',
    desc: 'Deep nourishing hydration crafted with rare botanical extracts for timeless radiance.',
    category: 'Skincare',
  },
  {
    id: 2,
    url: '/perfume/6.jpeg',
    title: 'Artisan Fragrances & Essences',
    desc: 'Distinctive olfactory creations capturing sophistication and natural charm.',
    category: 'Fragrance',
  },
  {
    id: 3,
    url: '/Soaps/2.jpeg',
    title: 'Artisanal Cleansing Bars',
    desc: 'Triple-milled cold-pressed vegetable oils formulated to pamper delicate skin.',
    category: 'Bath & Body',
  },
  {
    id: 4,
    url: '/shampoo/2.jpeg',
    title: 'Fortifying Hair Therapy',
    desc: 'Keratin & biotin enriched salon formulations for lasting strength and mirror shine.',
    category: 'Haircare',
  },
  {
    id: 5,
    url: '/Soaps/3.jpeg',
    title: 'Mineral Clays & Restorative Masks',
    desc: 'Volcanic earth and gentle botanical enzymes designed to clarify and balance.',
    category: 'Specialty Care',
  },
  {
    id: 6,
    url: '/perfume/1.jpeg',
    title: 'Youth-Preserving Antioxidant Serum',
    desc: 'Potent vitamin complex supporting cellular rejuvenation and velvet texture.',
    category: 'Treatments',
  },
];

const CosmeticsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cosmeticsImages.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cosmeticsImages.length) % cosmeticsImages.length);
  };

  return (
    <section 
      className="py-14 md:py-20 bg-white border-y border-secondary-100/80 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-block bg-primary-50 text-primary-800 border border-primary-200/80 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-3 uppercase tracking-widest font-sans">
            Aesthetic Showcase
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-secondary-950 leading-tight">
            The Aurex{' '}
            <span className="bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 bg-clip-text text-transparent italic font-normal">
              Beauty Vault
            </span>
          </h2>
          <p className="text-secondary-600 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            An editorial look into our curated spectrum of certified skincare, luxury fragrances, and daily rituals.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative w-full max-w-5xl mx-auto h-[260px] sm:h-[380px] md:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-secondary-100 group">
          
          {/* Slides */}
          {cosmeticsImages.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                idx === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              {/* Image */}
              <img
                src={slide.url}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              
              {/* Refined Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-950/90 via-secondary-950/30 to-transparent" />

              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-12 text-white flex flex-col justify-end">
                <div className="max-w-2xl animate-fadeInUp">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary-500/25 border border-primary-400/40 text-primary-200 text-xs font-semibold uppercase tracking-wider mb-2.5">
                    {slide.category}
                  </span>
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold mb-2 tracking-wide text-white">
                    {slide.title}
                  </h3>
                  <p className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed opacity-95">
                    {slide.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Left Arrow Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 border border-white/40 backdrop-blur-md text-white transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 z-20 shadow-md"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow Controls */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 border border-white/40 backdrop-blur-md text-white transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 z-20 shadow-md"
            aria-label="Next image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Indicator Pills */}
          <div className="absolute bottom-5 right-6 sm:right-10 flex items-center gap-2 z-20">
            {cosmeticsImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex ? 'w-7 h-2 bg-primary-400' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default CosmeticsCarousel;
