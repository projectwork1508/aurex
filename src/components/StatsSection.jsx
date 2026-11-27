const StatsSection = () => {
  const stats = [
    {
      id: 1,
      number: '15,000+',
      label: 'Delighted Customers',
      sub: 'Across 28+ states & UTs',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 2,
      number: '500+',
      label: 'Verified Formulations',
      sub: 'Skincare, hair & cosmetics',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      id: 3,
      number: '50+',
      label: 'Accredited Brand Partners',
      sub: 'Direct authorized network',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      id: 4,
      number: '99.6%',
      label: 'Fulfillment Precision',
      sub: 'Safe transit guarantee',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="text-center p-6 sm:p-8 rounded-3xl bg-white/80 border border-primary-200/60 shadow-sm hover:shadow-lg hover:shadow-primary-600/5 hover:border-primary-300 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 mx-auto flex items-center justify-center mb-4">
              {stat.icon}
            </div>
            <div className="text-3xl sm:text-4xl font-serif font-bold text-secondary-950 mb-1 tracking-tight">
              {stat.number}
            </div>
            <div className="text-sm sm:text-base font-bold text-secondary-800 mb-1">
              {stat.label}
            </div>
            <div className="text-xs text-secondary-500">
              {stat.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
