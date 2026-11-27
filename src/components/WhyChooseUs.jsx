const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: '100% Certified Genuine',
      description: "We source authentic cosmetics and personal wellness products directly from licensed brand manufacturers and accredited partners.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Express Pan-India Transit',
      description: 'Streamlined dispatch through India’s top logistics networks to ensure your personal care orders arrive promptly and undamaged.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Direct-From-Source Value',
      description: 'Fair, transparent, and competitive pricing across wholesale and retail catalogs without unnecessary markups.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Hassle-Free 7-Day Resolution',
      description: "Enjoy complete peace of mind with our transparent 7-day return policy on unopened eligible items.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
    {
      id: 5,
      title: 'Encrypted & Multi-Channel Payments',
      description: 'Safeguarded with 256-bit payment gateways. Pay effortlessly via UPI, Netbanking, Credit/Debit cards, or Cash on Delivery.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      id: 6,
      title: 'Responsive Customer Care',
      description: 'Our knowledgeable product experts are always ready to assist you with order tracking, product guidance, and bulk requirements.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <span className="inline-block bg-primary-50 text-primary-800 border border-primary-200 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-3 uppercase tracking-widest font-sans">
          The Aurex Standard
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-secondary-950">
          Why Choose{' '}
          <span className="bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 bg-clip-text text-transparent italic font-normal">
            Aurex Trading?
          </span>
        </h2>
        <p className="text-secondary-600 text-base md:text-lg">
          Built on a bedrock of authentic sourcing, customer trust, and seamless digital commerce.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 transform hover:-translate-y-1.5 border border-secondary-100 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 border border-primary-200/60 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-serif font-bold text-secondary-900 mb-2.5">
              {feature.title}
            </h3>
            <p className="text-secondary-600 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
