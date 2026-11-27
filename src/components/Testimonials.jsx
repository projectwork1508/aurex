import { useState, useEffect } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Dr. Rajesh Khanna',
      location: 'New Delhi',
      rating: 5,
      role: 'Verified Buyer',
      text: 'Superb quality and prompt shipment. The hydrating serums and cosmetic items I ordered were 100% genuine and came meticulously packed. Aurex Trading has earned my complete trust.',
    },
    {
      id: 2,
      name: 'Priya Sundaram',
      location: 'Bengaluru',
      rating: 5,
      role: 'Verified Buyer',
      text: 'Delighted with the checkout process and timely delivery. The skincare products exceeded expectations. Transparent invoicing and genuine luxury — thoroughly satisfied with Aurex!',
    },
    {
      id: 3,
      name: 'Amitabh Mehta',
      location: 'Mumbai',
      rating: 5,
      role: 'Verified Buyer',
      text: 'Finding authentic L’Oreal and premium haircare at honest direct pricing is rare. Aurex Trading delivered exactly as promised with full batch transparency. Highly recommended!',
    },
    {
      id: 4,
      name: 'Ananya Deshmukh',
      location: 'Pune',
      rating: 5,
      role: 'Verified Buyer',
      text: 'Smooth navigation, authentic brands, and swift courier updates right to my doorstep. Aurex Trading is easily the best online source for dependable cosmetic essentials in India.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <span className="inline-block bg-primary-50 text-primary-800 border border-primary-200 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-3 uppercase tracking-widest font-sans">
          Customer Endorsements
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-secondary-950">
          Voices of{' '}
          <span className="bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 bg-clip-text text-transparent italic font-normal">
            Trust &amp; Satisfaction
          </span>
        </h2>
        <p className="text-secondary-600 text-base md:text-lg">
          Genuine feedback from individuals and households who choose Aurex every day.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="overflow-hidden rounded-3xl bg-white border border-secondary-100 shadow-xl shadow-secondary-900/5 p-8 sm:p-12 md:p-16">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="min-w-full px-2 text-center"
              >
                {/* 5 Golden Stars */}
                <div className="flex justify-center gap-1.5 mb-6 text-amber-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-secondary-800 mb-8 leading-relaxed max-w-2xl mx-auto">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="text-center">
                  <h4 className="text-base sm:text-lg font-bold text-secondary-950 font-sans">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-primary-700 font-medium mt-0.5">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary-600 w-8'
                  : 'bg-secondary-200 hover:bg-secondary-300 w-2.5'
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
