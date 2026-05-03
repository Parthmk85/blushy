import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Buy Datun in Bhavnagar – Fresh Neem & Karanj Datun Delivery | Datanvala",
  description:
    "Order fresh Neem and Karanj datun in Bhavnagar, Gujarat. Same-day delivery in Bhavnagar. Datanvala – Bhavnagar's most trusted datun brand. Free delivery on orders above ₹499.",
  keywords: [
    "buy datun bhavnagar",
    "fresh datun delivery bhavnagar",
    "neem datun near me bhavnagar",
    "datun bhavnagar",
    "organic datun gujarat",
    "same day datun delivery bhavnagar",
    "fresh datun in bhavnagar",
    "neem sticks near me bhavnagar",
    "datanvala bhavnagar",
    "datan vala bhavnagar",
    "natural datun gujarat",
    "datun delivery bhavnagar gujarat",
    "buy herbal datun online",
    "organic datun bhavnagar",
    "fresh neem datun bhavnagar",
  ],
  alternates: { canonical: "https://datanvala.com/buy-datun-bhavnagar" },
  openGraph: {
    title: "Buy Fresh Datun in Bhavnagar – Same-Day Delivery | Datanvala",
    description:
      "Bhavnagar's most trusted datun brand. Fresh Neem & Karanj datun delivered same-day to your door. Order on WhatsApp.",
    url: "https://datanvala.com/buy-datun-bhavnagar",
    images: [{ url: "/premium_datun.png", width: 1200, height: 630, alt: "Fresh datun delivery in Bhavnagar Gujarat" }],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Datanvala",
  alternateName: ["Datan Vala Bhavnagar", "Datanvala Bhavnagar", "Datun Bhavnagar"],
  description:
    "Bhavnagar Gujarat ka sabse bharosemand datun brand. Fresh neem datun aur karanj datun same-day delivery with Bhavnagar. Chemical-free, organic, Ayurvedic datun.",
  url: "https://datanvala.com",
  telephone: "+919427764306",
  email: "parthmk85@gmail.com",
  image: "https://datanvala.com/premium_datun.png",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2067B, Street No-8, Akshardham-2, Kaliyabid",
    addressLocality: "Bhavnagar",
    addressRegion: "Gujarat",
    postalCode: "364001",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 21.7645, longitude: 72.1519 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  hasMap: "https://maps.google.com/?q=Bhavnagar,Gujarat,India",
  keywords: "datanvala bhavnagar, datun bhavnagar, neem datun near me bhavnagar, fresh datun delivery bhavnagar",
  areaServed: [
    { "@type": "City", name: "Bhavnagar" },
    { "@type": "State", name: "Gujarat" },
    { "@type": "Country", name: "India" },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Buy Datun Bhavnagar", item: "https://datanvala.com/buy-datun-bhavnagar" },
  ],
};

const deliveryAreas = [
  "Kaliyabid", "Ghogha Circle", "Crescent Circle", "Amba Chowk", "Rupani Circle",
  "Rannapark", "Sardarnagar", "Akshardham", "Waghari", "Waghawadi Road",
  "ST Road", "Victoria Park", "Nizampura", "Takhteshwar", "Subhashnagar",
];

const products = [
  {
    name: "Neem Datun",
    price: "₹50",
    qty: "Pack of 5",
    tag: "Best Seller",
    benefits: ["Antibacterial", "Whitens teeth", "Kills 99% bacteria"],
    href: "/neem-datun",
    waMsg: "Hi! I want to buy Neem Datun (Pack of 5) for ₹50 in Bhavnagar. Please confirm my order and delivery details.",
  },
  {
    name: "Karanj Datun",
    price: "₹50",
    qty: "Pack of 5",
    tag: "Gum Healer",
    benefits: ["Heals gums", "Anti-inflammatory", "Prevents cavities"],
    href: "/karanj-datun",
    waMsg: "Hi! I want to buy Karanj Datun (Pack of 5) for ₹50 in Bhavnagar. Please confirm my order and delivery details.",
  },
  {
    name: "Neem + Karanj Combo",
    price: "₹60",
    qty: "3 Neem + 3 Karanj",
    tag: "Best Value",
    benefits: ["Complete oral care", "Antibacterial + Gum healing", "Save ₹40"],
    href: "/shop",
    waMsg: "Hi! I want to buy the Neem + Karanj Combo (3+3 sticks) for ₹60 in Bhavnagar. Please confirm my order and delivery details.",
  },
];

const faqs = [
  {
    q: "Do you deliver datun to my area in Bhavnagar?",
    a: "Yes! We deliver fresh datun across all major areas of Bhavnagar including Kaliyabid, Ghogha Circle, Crescent Circle, Rannapark, Waghawadi Road, Nizampura and more. Contact us on WhatsApp to confirm your specific location.",
  },
  {
    q: "How quickly will I receive my order in Bhavnagar?",
    a: "Same-day delivery is available for orders placed before 12 PM. Orders placed after 12 PM are delivered the next morning — so your datun is always fresh.",
  },
  {
    q: "Is delivery free in Bhavnagar?",
    a: "Yes! Delivery within Bhavnagar is completely free. For orders outside Bhavnagar (other Gujarat cities or pan-India), courier charges apply based on distance.",
  },
  {
    q: "Can I order on WhatsApp?",
    a: "Absolutely. WhatsApp is our primary ordering channel. Send us a message with your order details and address, and we will confirm delivery time immediately. Call: +91 94277 64306.",
  },
  {
    q: "How do you ensure the datun stays fresh during delivery?",
    a: "We cut fresh datun every morning and pack orders in hygroscopic moisture-control packaging to preserve freshness. Bhavnagar deliveries are typically done within 2–4 hours of cutting.",
  },
];

export default function BuyDatunBhavnagarPage() {
  return (
    <>
      <Script id="schema-local-bhavnagar" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <Script id="schema-breadcrumb-bhavnagar" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="bg-[#051108] text-white min-h-screen selection:bg-[#d4af37] selection:text-black">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-[10%] w-[60vw] h-[60vw] bg-[#d4af37] rounded-full blur-[200px] opacity-[0.04]" />
          <div className="absolute bottom-0 right-[5%] w-[50vw] h-[50vw] bg-[#2d663e] rounded-full blur-[180px] opacity-[0.07]" />
        </div>

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-6 md:px-10 py-4 max-w-screen-2xl mx-auto border-b border-[#d4af37]/10">
          <a href="/" className="flex flex-col -mt-1">
            <span className="font-display text-white font-bold text-2xl tracking-[0.08em] leading-none">Datanvala</span>
            <span className="text-[#d4af37] text-[10px] tracking-[0.15em] font-medium mt-1">Back to Our Roots</span>
          </a>
          <div className="hidden lg:flex items-center gap-10 text-sm">
            <a href="/" className="text-white/70 hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="text-white/70 hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/neem-datun" className="text-white/70 hover:text-[#d4af37] transition-colors">Neem Datun</a>
            <a href="/karanj-datun" className="text-white/70 hover:text-[#d4af37] transition-colors">Karanj Datun</a>
            <a href="/blogs" className="text-white/70 hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
          <a
            href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20buy%20datun%20in%20Bhavnagar.%20Please%20help%20me%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-[#1ebe5d] transition-colors"
          >
            Order on WhatsApp
          </a>
        </nav>

        {/* Breadcrumb */}
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Buy Datun Bhavnagar</li>
            </ol>
          </nav>
        </div>

        {/* Hero */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-14 pb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-[#122617]/50 border border-[#d4af37]/20 rounded-full px-5 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse flex-shrink-0" />
            <span className="text-[#e8e4c9] text-[11px] tracking-[0.2em] uppercase font-medium">Same-Day Delivery Available in Bhavnagar</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-wide leading-tight">
            Fresh Datun Delivery
            <br />
            <span className="text-[#d4af37] italic">in Bhavnagar</span>
          </h1>
          <p className="text-white/60 text-[16px] leading-relaxed mt-6 max-w-2xl mx-auto">
            Bhavnagar ka sabse bharosemand datan vala. We cut fresh Neem and Karanj datun every morning and deliver directly to your door. Order now on WhatsApp for same-day delivery.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {[
              { label: "Same-day Delivery", sub: "Orders before 12 PM" },
              { label: "Free Delivery", sub: "Within Bhavnagar" },
              { label: "10,000+", sub: "Happy customers" },
              { label: "100% Fresh", sub: "Cut daily" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-[#d4af37] font-bold text-lg">{stat.label}</span>
                <span className="text-white/40 text-[11px] tracking-widest">{stat.sub}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20fresh%20datun%20in%20Bhavnagar.%20Please%20confirm%20availability%20and%20delivery."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm font-bold px-8 py-4 rounded-full hover:bg-[#1ebe5d] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order Now on WhatsApp
            </a>
            <a href="tel:+919427764306" className="flex items-center justify-center gap-2 border border-white/20 text-white text-sm font-semibold px-8 py-4 rounded-full hover:border-[#d4af37] hover:text-[#d4af37] transition-colors">
              Call: +91 94277 64306
            </a>
          </div>
        </section>

        {/* Products */}
        <section className="relative z-10 bg-[#0a190f]/40 border-t border-[#d4af37]/10 py-16">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
            <div className="text-center mb-10">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Order Now —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                Fresh Datun Available in Bhavnagar
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.name} className="bg-[#051108]/80 border border-[#d4af37]/15 rounded-2xl p-6 hover:border-[#d4af37]/40 transition-colors duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/20 px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                    <span className="text-[#d4af37] font-bold text-xl">{product.price}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-1">{product.name}</h3>
                  <p className="text-white/40 text-[11px] tracking-widest mb-4">{product.qty}</p>
                  <ul className="flex flex-col gap-2 mb-6">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-white/70 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/919427764306?text=${encodeURIComponent(product.waMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold py-3 rounded-full hover:bg-white transition-colors"
                  >
                    Order via WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Areas */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-16">
          <div className="text-center mb-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— We Deliver To —</span>
            <h2 className="font-display text-3xl font-semibold text-white tracking-wide mt-3">
              Datun Delivery Areas in Bhavnagar
            </h2>
            <p className="text-white/50 text-sm mt-3">Free delivery across Bhavnagar city. Same-day dispatch on orders before 12 PM.</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {deliveryAreas.map((area) => (
              <span key={area} className="bg-[#0a190f]/60 border border-[#d4af37]/20 text-white/70 text-sm px-4 py-2 rounded-full hover:border-[#d4af37]/50 hover:text-white transition-colors">
                {area}
              </span>
            ))}
            <span className="bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-sm px-4 py-2 rounded-full">
              + All Bhavnagar areas
            </span>
          </div>
          <div className="text-center mt-8">
            <p className="text-white/40 text-sm">Don&apos;t see your area? <a href="https://wa.me/919427764306" target="_blank" rel="noopener noreferrer" className="text-[#d4af37] hover:underline">WhatsApp us</a> to confirm delivery.</p>
          </div>
        </section>

        {/* How to Order */}
        <section className="relative z-10 bg-[#030904] border-t border-[#d4af37]/10 py-16">
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <div className="text-center mb-10">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Simple Process —</span>
              <h2 className="font-display text-3xl font-semibold text-white tracking-wide mt-3">
                How to Order Fresh Datun in Bhavnagar
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { step: "01", title: "WhatsApp Us", desc: "Send a WhatsApp message to +91 94277 64306 with your order (Neem / Karanj / Combo) and your address in Bhavnagar." },
                { step: "02", title: "Confirm & Pay", desc: "We confirm availability, delivery time and accept payment via UPI (GPay, PhonePe, Paytm) or cash on delivery." },
                { step: "03", title: "Fresh to Your Door", desc: "Your freshly cut datun is packed hygienically and delivered to your address — same day or next morning." },
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center text-center bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6">
                  <span className="text-[#d4af37] font-bold text-3xl font-display mb-3">{s.step}</span>
                  <h3 className="text-white font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-16">
          <div className="text-center mb-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Questions —</span>
            <h2 className="font-display text-3xl font-semibold text-white tracking-wide mt-3">
              Bhavnagar Delivery FAQs
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-2 text-[15px]">{faq.q}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Address block — helps local SEO */}
        <section className="relative z-10 bg-[#0a190f]/40 border-t border-[#d4af37]/10 py-12">
          <div className="max-w-4xl mx-auto px-6 md:px-10 flex flex-col md:flex-row gap-8 items-start justify-center">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">Address</p>
                <address className="text-white/70 text-sm leading-relaxed not-italic">
                  2067B, Street No-8, Akshardham-2,<br />
                  Kaliyabid, Bhavnagar, Gujarat – 364001
                </address>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">WhatsApp / Call</p>
                <a href="https://wa.me/919427764306" target="_blank" rel="noopener noreferrer" className="text-white/70 text-sm hover:text-[#d4af37] transition-colors">+91 94277 64306</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">Email</p>
                <a href="mailto:parthmk85@gmail.com" className="text-white/70 text-sm hover:text-[#d4af37] transition-colors">parthmk85@gmail.com</a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 border-t border-[#d4af37]/10 py-8 px-6 md:px-10 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-[11px] tracking-widest">© 2026 Datanvala · Bhavnagar, Gujarat</span>
          <div className="flex gap-6 text-[11px] text-white/35">
            <a href="/" className="hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/neem-datun" className="hover:text-[#d4af37] transition-colors">Neem Datun</a>
            <a href="/karanj-datun" className="hover:text-[#d4af37] transition-colors">Karanj Datun</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
        </footer>
      </main>
    </>
  );
}
