import { useLocation } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';

const COMPANY_NAME = 'AUREX TRADING PRIVATE LIMITED';
const EMAIL = 'aurextrading81@gmail.com';
const MOBILE = '';
const ADDRESS_LINE1 = 'Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD';
const ADDRESS_LINE2 = 'Locality/Sub Locality: MAYAPURI, COLONY';
const ADDRESS_LINE3 = 'City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001';
const ADDRESS_LINE4 = 'India';

const StaticPage = () => {
  const location = useLocation();
  const slug = location.pathname.substring(1);

  const content = {
    about: {
      title: 'About Us',
      content: `
        <div class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold mb-4">Welcome to Aurex Trading</h2>
            <p class="mb-4">Based in Sonipat, Haryana, AUREX TRADING PRIVATE LIMITED is a forward-thinking enterprise dedicated to the distribution and retail of premium cosmetics, skincare, personal care, and lifestyle essentials.</p>
            <p class="mb-4">Our mission is to bring exceptional quality, genuine international and domestic beauty brands, and accessible luxury under one trusted roof. Whether you are looking for daily skincare, high-performance haircare, refined makeup collections, or holistic personal wellness products — Aurex guarantees authenticity, variety, and superior value.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Our Vision</h3>
            <p class="mb-4">To emerge as a premier benchmark in retail and wholesale distribution by delivering curated, world-class beauty and lifestyle formulations that elevate everyday living, while expanding our presence across Haryana and throughout India.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Our Mission</h3>
            <p class="mb-4">To deliver excellence in product availability, competitive pricing, and impeccable service — ensuring every customer finds authentic personal care and beauty solutions with utmost peace of mind.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">What We Stand For</h3>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Customer-Centric Focus:</strong> We place our customers at the heart of our operations, helping them discover the best products suited to their routine.</li>
              <li><strong>Certified Quality &amp; Authenticity:</strong> Every product is rigorously sourced from verified manufacturers, authorized distributors, and recognized brands.</li>
              <li><strong>Modern Innovation:</strong> Constantly keeping pace with contemporary beauty trends, clean formulations, and trusted essentials.</li>
              <li><strong>Integrity &amp; Trust:</strong> Operating with complete transparency, regulatory compliance, and enduring customer relationships.</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Company Information</h3>
            <p class="mb-2"><strong>Company Name:</strong> AUREX TRADING PRIVATE LIMITED</p>
            <p class="mb-2"><strong>Registered Office Address:</strong></p>
            <p class="mb-2 pl-4">
              Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD<br />
              Locality/Sub Locality: MAYAPURI, COLONY<br />
              City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001<br />
              India
            </p>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
            <p class="mb-2"><strong>Mobile:</strong> <span class="text-gray-500"></span></p>
          </div>
        </div>
      `,
    },
    contact: {
      title: 'Contact Us',
      content: `
        <div class="space-y-6">
          <p class="mb-4">We would love to assist you! Feel free to get in touch with our team for any inquiries, order updates, or customer support:</p>
          
          <div>
            <h3 class="text-xl font-semibold mb-3">Email</h3>
            <p><a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
          </div>
          
          <div>
            <h3 class="text-xl font-semibold mb-3">Phone / Mobile</h3>
            <p><span class="text-gray-500"></span></p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Registered Office</h3>
            <p><strong>AUREX TRADING PRIVATE LIMITED</strong><br />
            Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD<br />
            Locality/Sub Locality: MAYAPURI, COLONY<br />
            City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001<br />
            India</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Operating Hours</h3>
            <p>Monday to Saturday: 9:00 AM – 6:00 PM IST</p>
          </div>
        </div>
      `,
    },
    shipping: {
      title: 'Shipping Information',
      content: `
        <div class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold mb-4">Shipping Policy</h2>
            <p class="mb-4">At Aurex Trading, we prioritize fast, safe, and dependable delivery. We collaborate with India's leading logistics providers to ensure your orders reach you in pristine condition and on time.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Free Shipping</h3>
            <p class="mb-4">We offer <strong>FREE SHIPPING</strong> on all orders above ₹500 across India. For orders under ₹500, nominal delivery fees may apply depending on your location and package size.</p>
            <p class="mb-4">Free delivery coverage spans all major metro and tier cities across India. Standard rates apply clearly at checkout for non-serviceable rural locations.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Estimated Delivery Timelines</h3>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Standard Delivery:</strong> 3-7 business days across most Indian pin codes</li>
              <li><strong>Express Delivery:</strong> 1-3 business days (available for select metro pin codes)</li>
              <li><strong>Metro Hubs:</strong> 2-4 business days (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata)</li>
              <li><strong>Tier 2 &amp; Tier 3 Cities:</strong> 4-7 business days</li>
              <li><strong>Remote / Outlying Areas:</strong> 7-10 business days based on regional courier access</li>
            </ul>
            <p class="mb-4"><em>Please note: Stated timelines are estimates. Unforeseen courier delays or weather conditions may occasionally alter transit windows.</em></p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Logistics Partners</h3>
            <p class="mb-4">We ship exclusively via verified logistics leaders including:</p>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li>Blue Dart</li>
              <li>Delhivery</li>
              <li>DTDC</li>
              <li>India Post Speed Post</li>
              <li>Reputed regional courier networks</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Order Processing</h3>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li>Orders placed prior to 2:00 PM IST on business days are processed on the same day</li>
              <li>Orders placed later or during public holidays and weekends are processed the following business day</li>
              <li>Dispatch notifications and tracking identifiers are issued promptly via email</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Damaged or Discrepant Shipments</h3>
            <p class="mb-4">In the unlikely event of damage or transit loss:</p>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li>Notify our team promptly at <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></li>
              <li>Kindly provide your order reference number and clear photographs of the exterior carton and contents</li>
              <li>Our support desk will promptly assist you with an expedited replacement or refund</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Shipping Assistance</h3>
            <p class="mb-2">For any queries regarding shipping status or dispatch details:</p>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
            <p class="mb-4"><strong>Hours:</strong> Monday to Saturday, 9:00 AM to 6:00 PM IST</p>
          </div>
        </div>
      `,
    },
    'refund-policy': {
      title: 'Refund Policy',
      content: `
        <div class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold mb-4">Return &amp; Refund Policy</h2>
            <p class="mb-4">At Aurex Trading, customer satisfaction is our prime commitment. If you encounter any issue with your purchase, we provide a smooth and transparent return and refund resolution.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Eligibility for Returns</h3>
            <p class="mb-4">You may initiate a return within <strong>7 days</strong> of delivery, provided the following guidelines are satisfied:</p>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li>The item must remain unopened, untampered, and in its pristine original packaging</li>
              <li>All authentic safety seals, tags, accessories, and documentation must be intact</li>
              <li>The original invoice or proof of purchase must accompany the return request</li>
              <li>For hygiene and safety standards, opened cosmetic formulations or personal wellness items cannot be accepted unless received in damaged or defective condition</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Return Procedure</h3>
            <p class="mb-4">To start a return process:</p>
            <ol class="list-decimal pl-6 space-y-2 mb-4">
              <li>Navigate to "My Account" &gt; "Orders" and select the relevant order</li>
              <li>Click "Return" and provide the reason along with supporting photographs</li>
              <li>Alternatively, reach out directly to our support team at <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a> with your order details</li>
              <li>Our support personnel will review and provide return shipping guidance</li>
            </ol>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Refund Timelines</h3>
            <p class="mb-4">Upon safe receipt and quality verification of the returned merchandise, approved refunds are initiated within <strong>5-7 business days</strong> to the original payment source (credit/debit card, netbanking, UPI, or designated bank account for Cash on Delivery orders).</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Cancellations</h3>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Prior to Dispatch:</strong> Immediate full cancellation and refund within 24-48 business hours</li>
              <li><strong>Post Dispatch:</strong> You may reject delivery at doorstep; refund will be processed upon transit return</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">Support Desk</h3>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
            <p class="mb-4"><strong>Business Hours:</strong> Monday to Saturday, 9:00 AM to 6:00 PM IST</p>
          </div>

          <div class="bg-gray-50 p-4 rounded-lg">
            <p class="mb-2 text-sm text-gray-600"><strong>Note:</strong> Policies adhere strictly to applicable Consumer Protection regulations in India. By shopping with Aurex, you agree to these transparent terms.</p>
          </div>
        </div>
      `,
    },
    terms: {
      title: 'Terms & Conditions',
      content: `
        <div class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold mb-4">Terms and Conditions</h2>
            <p class="mb-4">Welcome to Aurex Trading. These Terms and Conditions ("Terms") govern your use of our e-commerce portal and affiliated digital services. By browsing or purchasing through this website, you agree to be bound by these Terms.</p>
            <p class="mb-4"><strong>Last Updated:</strong> 2026</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">1. Operating Entity</h3>
            <p class="mb-2">This website is operated and managed by:</p>
            <p class="mb-2"><strong>AUREX TRADING PRIVATE LIMITED</strong></p>
            <p class="mb-2">
              Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD<br />
              Locality/Sub Locality: MAYAPURI, COLONY<br />
              City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001<br />
              India
            </p>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">2. User Accounts &amp; Conduct</h3>
            <p class="mb-4">When registering an account, you agree to supply authentic, accurate, and updated credentials. You are responsible for preserving password confidentiality and all activity under your profile.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">3. Product Details &amp; Pricing</h3>
            <p class="mb-4">All merchandise pricing is designated in Indian Rupees (INR) and includes applicable GST taxes unless clearly stated. We strive for exhaustive precision in product imagery and details, though slight packaging variations by manufacturers may occur.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">4. Intellectual Property</h3>
            <p class="mb-4">All logos, imagery, graphics, scripts, and content featured on this site are the exclusive intellectual property of AUREX TRADING PRIVATE LIMITED or licensed brand partners, protected by Indian and international copyright laws.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">5. Governing Jurisdiction</h3>
            <p class="mb-4">These Terms shall be interpreted and governed in accordance with the laws of India. Any legal dispute or proceeding arising hereunder shall be subject to the exclusive jurisdiction of the competent courts in Sonipat, Haryana, India.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">6. Contact Information</h3>
            <p class="mb-2">For any clarification regarding these Terms:</p>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
            <p class="mb-4"><strong>Address:</strong> Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD, Locality/Sub Locality: MAYAPURI, COLONY, City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001, India</p>
          </div>
        </div>
      `,
    },
    privacy: {
      title: 'Privacy Policy',
      content: `
        <div class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold mb-4">Privacy Policy</h2>
            <p class="mb-4">At AUREX TRADING PRIVATE LIMITED ("we," "us," or "our"), safeguarding your personal data and privacy is of utmost importance. This Privacy Policy details how we collect, handle, and protect your information when utilizing our platform.</p>
            <p class="mb-4"><strong>Last Updated:</strong> 2026</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">1. Information Collection</h3>
            <p class="mb-4">We collect necessary personal data provided during checkout, account creation, newsletter subscription, or support queries (such as name, delivery address, email, and contact details). Technical browsing cookies help us optimize your user journey.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">2. Purpose of Use</h3>
            <ul class="list-disc pl-6 space-y-2 mb-4">
              <li>Efficient order fulfillment, tracking, and customer service</li>
              <li>Authentication, fraud deterrence, and account administration</li>
              <li>Regulatory invoicing and legal compliance</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">3. Data Protection</h3>
            <p class="mb-4">We adhere to rigorous industry safeguards including SSL 256-bit encryption for payment transactions, firewall architectures, and restricted database permissions to protect your information.</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-3">4. Contact Our Data Desk</h3>
            <p class="mb-2"><strong>AUREX TRADING PRIVATE LIMITED</strong></p>
            <p class="mb-2">
              Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD<br />
              Locality/Sub Locality: MAYAPURI, COLONY<br />
              City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001<br />
              India
            </p>
            <p class="mb-2"><strong>Email:</strong> <a href="mailto:aurextrading81@gmail.com" class="text-primary-600 hover:underline">aurextrading81@gmail.com</a></p>
          </div>
        </div>
      `,
    },
  };

  const page = content[slug] || {
    title: 'Page Not Found',
    content: '<p>The page you are looking for does not exist.</p>',
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', link: '/' }, { label: page.title }]} />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">{page.title}</h1>
        <div
          className="prose max-w-none bg-white rounded-lg shadow-md p-8"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </div>
  );
};

export default StaticPage;
