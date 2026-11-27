import { Link } from 'react-router-dom';
import VisitorCounter from './VisitorCounter';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-gray-300">
      {/* Marketing Trust Badges */}
      <div className="bg-secondary-800 py-8 md:py-12 border-b border-secondary-700/60 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-primary-500/20 text-primary-400 border border-primary-500/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-white mb-1.5 text-sm md:text-base tracking-wide">FREE SHIPPING</h3>
              <p className="text-xs md:text-sm text-gray-400">On all orders above ₹500</p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-primary-500/20 text-primary-400 border border-primary-500/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-white mb-1.5 text-sm md:text-base tracking-wide">100% GENUINE</h3>
              <p className="text-xs md:text-sm text-gray-400">Authentic certified products</p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-primary-500/20 text-primary-400 border border-primary-500/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-white mb-1.5 text-sm md:text-base tracking-wide">COD AVAILABLE</h3>
              <p className="text-xs md:text-sm text-gray-400">Cash on delivery eligible</p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="bg-primary-500/20 text-primary-400 border border-primary-500/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-white mb-1.5 text-sm md:text-base tracking-wide">SECURE PAYMENTS</h3>
              <p className="text-xs md:text-sm text-gray-400">100% encrypted &amp; safe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* About Section */}
          <div>
            <div className="mb-6">
              <img
                src="/aurex.png"
                alt="Aurex Trading"
                className="h-12 w-auto object-contain bg-white/95 rounded-xl p-1.5 shadow-md"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4 text-gray-300">
              AUREX TRADING PRIVATE LIMITED is your premier destination for certified cosmetics, skincare, beauty, and lifestyle essentials. Committed to authenticity, accessible luxury, and trusted delivery across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 rounded-full bg-secondary-800 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-secondary-700 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-secondary-800 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-secondary-700 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold mb-4 text-base tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-white font-serif font-bold mb-4 text-base tracking-wide uppercase">Policies</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/terms" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> My Account
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2 text-primary-500">›</span> Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-serif font-bold mb-4 text-base tracking-wide uppercase">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-3 mt-0.5 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:aurextrading81@gmail.com" className="hover:text-primary-400 transition-colors font-medium">
                  aurextrading81@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-3 mt-0.5 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="leading-relaxed text-xs text-gray-400">
                  <p className="font-semibold text-white mb-1">Aurex Trading Private Limited</p>
                  <p>Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD</p>
                  <p>Locality/Sub Locality: MAYAPURI, COLONY</p>
                  <p>City/Town/Village: Rai Industrial Area</p>
                  <p>District: Sonipat State: Haryana PIN Code: 131001</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-800 bg-secondary-950">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-xs text-gray-400">
            <div className="text-center md:text-left">
              <p>© 2026 <span className="text-primary-400 font-semibold">Aurex Trading Private Limited</span>. All Rights Reserved.</p>
            </div>
            <VisitorCounter />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
