import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Buy Neem & Karanj Datun in Ahmedabad – Home Delivery | Datanvala",
  description:
    "Order fresh neem datun and karanj datun online in Ahmedabad. Datanvala delivers to Navrangpura, Bopal, Satellite, Vastrapur, Maninagar, Thaltej and all Ahmedabad areas. ₹50 per pack.",
  keywords: [
    "datun ahmedabad",
    "neem datun ahmedabad",
    "karanj datun ahmedabad",
    "buy datun ahmedabad",
    "datun delivery ahmedabad",
    "natural datun ahmedabad",
    "neem ki datan ahmedabad",
    "ayurvedic datun ahmedabad",
    "neem datun online ahmedabad",
    "herbal toothbrush ahmedabad",
    "natural toothbrush ahmedabad",
    "datanvala ahmedabad",
    "datan vala ahmedabad",
    "datun navrangpura",
    "datun satellite ahmedabad",
    "datun bopal ahmedabad",
    "datun vastrapur",
    "datun sg highway",
    "datun maninagar ahmedabad",
    "datun thaltej",
    "datun gota ahmedabad",
    "chemical free oral care ahmedabad",
    "organic datun gujarat",
  ],
  alternates: { canonical: "https://datanvala.com/buy-datun-ahmedabad" },
  openGraph: {
    title: "Buy Neem & Karanj Datun in Ahmedabad | Datanvala",
    description: "Fresh datun delivered to your door anywhere in Ahmedabad. Order on WhatsApp. ₹50 per pack of 5.",
    url: "https://datanvala.com/buy-datun-ahmedabad",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Datanvala",
  alternateName: "Datan Vala Ahmedabad",
  description: "Fresh neem datun and karanj datun delivered across Ahmedabad from Bhavnagar, Gujarat.",
  url: "https://datanvala.com",
  telephone: "+919427764306",
  email: "parthmk85@gmail.com",
  image: "https://datanvala.com/datun_sticks.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2067B, Street No-8, Akshardham-2, Kaliyabid",
    addressLocality: "Bhavnagar",
    addressRegion: "Gujarat",
    postalCode: "364001",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 21.7645, longitude: 72.1519 },
  areaServed: [
    { "@type": "City", name: "Ahmedabad" },
    { "@type": "State", name: "Gujarat" },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Buy Datun Gujarat", item: "https://datanvala.com/buy-datun-gujarat" },
    { "@type": "ListItem", position: 3, name: "Datun Delivery Ahmedabad", item: "https://datanvala.com/buy-datun-ahmedabad" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Datanvala deliver datun in Ahmedabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Datanvala delivers fresh neem datun and karanj datun across all areas of Ahmedabad — Navrangpura, Satellite, Bopal, Vastrapur, Maninagar, Thaltej, Gota, SG Highway and more. Order on WhatsApp at +91 94277 64306.",
      },
    },
    {
      "@type": "Question",
      name: "How long does datun delivery take to Ahmedabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Orders to Ahmedabad are dispatched from Bhavnagar and typically arrive in 1–2 business days. We send a tracking link as soon as your order ships.",
      },
    },
    {
      "@type": "Question",
      name: "What is the cost of datun delivery to Ahmedabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A pack of 5 neem datun sticks costs ₹50. Shipping to Ahmedabad is typically ₹40–60 depending on the courier and order size. Larger orders often qualify for lower per-pack shipping costs. WhatsApp us for exact quote.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I buy neem datun in Ahmedabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Datanvala is the most reliable source for fresh, authentic neem datun in Ahmedabad. Order via WhatsApp at +91 94277 64306 — we pack and ship fresh from Bhavnagar, Gujarat.",
      },
    },
  ],
};

const ahmedabadAreas = [
  "Navrangpura", "Satellite", "Bopal", "Vastrapur", "SG Highway",
  "Maninagar", "Thaltej", "Gota", "Chandkheda", "Naroda",
  "Paldi", "Ellisbridge", "Ashram Road", "CG Road", "Prahlad Nagar",
  "Shela", "Ambawadi", "Memnagar", "Bodakdev", "Nikol",
  "Vastral", "Bapunagar", "Naranpura", "Jodhpur", "Vejalpur",
  "Ghatlodia", "Ranip", "Sabarmati", "Odhav", "Isanpur",
];

const products = [
  {
    name: "Neem Datun",
    price: "₹50",
    count: "Pack of 5",
    desc: "Antibacterial · Whitening · Fresh breath. Best for daily use.",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20Neem%20Datun%20in%20Ahmedabad.%20Please%20let%20me%20know%20the%20delivery%20charges.",
  },
  {
    name: "Karanj Datun",
    price: "₹50",
    count: "Pack of 5",
    desc: "Gum health · Anti-inflammatory. Best if you have gum problems.",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20Karanj%20Datun%20in%20Ahmedabad.%20Please%20let%20me%20know%20the%20delivery%20charges.",
  },
  {
    name: "Combo Pack",
    price: "₹60",
    count: "3 Neem + 3 Karanj",
    desc: "Best value. Try both and experience the full Ayurvedic oral care.",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20the%20Combo%20Pack%20(Neem+Karanj)%20in%20Ahmedabad.%20Please%20let%20me%20know%20the%20delivery%20charges.",
  },
];

export default function BuyDatunAhmedabadPage() {
  return (
    <>
      <Script id="schema-lb-amd" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <Script id="schema-bc-amd" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="schema-faq-amd" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
            <a href="/buy-datun-gujarat" className="text-white/70 hover:text-[#d4af37] transition-colors">Gujarat</a>
            <a href="/blogs" className="text-white/70 hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
          <a href="/shop" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Shop Now
          </a>
        </nav>

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="pt-8 pb-4">
            <ol className="flex items-center gap-2 text-[11px] text-white/40 flex-wrap">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li><a href="/buy-datun-gujarat" className="hover:text-[#d4af37] transition-colors">Gujarat</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Ahmedabad</li>
            </ol>
          </nav>

          {/* Hero */}
          <section className="py-12 md:py-16 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#2d663e]/20 border border-[#2d663e]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-[#4ade80] rounded-full animate-pulse" />
              <span className="text-[#4ade80] text-[11px] font-semibold tracking-[0.15em] uppercase">Ahmedabad Delivery – 1–2 Days</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              Neem & Karanj Datun<br />
              <span className="text-[#d4af37]">Delivered in Ahmedabad</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Order fresh Ayurvedic datun online and get it delivered to any area in Ahmedabad. Packed fresh from Bhavnagar, shipped within 24 hours of your order.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20datun%20in%20Ahmedabad.%20Please%20let%20me%20know%20the%20delivery%20charges%20to%20my%20area."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-4 rounded-full hover:bg-white transition-colors"
              >
                Order on WhatsApp
              </a>
              <a href="tel:+919427764306" className="flex items-center justify-center border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-4 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                Call: +91 94277 64306
              </a>
            </div>
          </section>

          {/* Products */}
          <section className="py-10">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-8">Order for Ahmedabad Delivery</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.name} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6 flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                      <p className="text-white/35 text-[11px] mt-0.5">{p.count}</p>
                    </div>
                    <span className="text-[#d4af37] font-bold text-xl">{p.price}</span>
                  </div>
                  <p className="text-white/55 text-sm mb-5 flex-1">{p.desc}</p>
                  <a
                    href={p.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-[#d4af37] text-[#051108] text-sm font-bold py-3 rounded-xl hover:bg-white transition-colors"
                  >
                    Order in Ahmedabad
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Ahmedabad areas */}
          <section className="py-10">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-3">
              Delivery Across All Areas of Ahmedabad
            </h2>
            <p className="text-white/40 text-sm text-center mb-8">We deliver to every area in Ahmedabad via courier</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {ahmedabadAreas.map((area) => (
                <span key={area} className="text-white/60 text-[12px] bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-lg px-3 py-1.5">
                  {area}
                </span>
              ))}
              <span className="text-white/35 text-[12px] bg-transparent border border-white/10 rounded-lg px-3 py-1.5">
                + All other areas
              </span>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-10 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-8">FAQs – Ahmedabad Delivery</h2>
            <div className="flex flex-col gap-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-5">
                  <h3 className="text-white font-semibold text-[15px] mb-2">{faq.name}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal links */}
          <section className="py-10 text-center">
            <h2 className="font-display text-xl font-semibold text-white mb-5">Explore More</h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { label: "Neem Datun – Benefits & Info", href: "/neem-datun" },
                { label: "Karanj Datun – Benefits & Info", href: "/karanj-datun" },
                { label: "Delivery Across Gujarat", href: "/buy-datun-gujarat" },
                { label: "Bhavnagar Local Delivery", href: "/buy-datun-bhavnagar" },
                { label: "Ayurvedic Oral Care Guide", href: "/ayurvedic-oral-care" },
              ].map((link) => (
                <a key={link.href} href={link.href} className="text-[#d4af37] text-sm border border-[#d4af37]/25 rounded-full px-4 py-2 hover:bg-[#d4af37]/10 transition-colors">
                  {link.label} →
                </a>
              ))}
            </div>
          </section>

        </div>

        <footer className="relative z-10 border-t border-[#d4af37]/10 py-8 px-6 md:px-10 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-[11px] tracking-widest">© 2026 Datanvala · Bhavnagar, Gujarat</span>
          <div className="flex gap-6 text-[11px] text-white/35">
            <a href="/" className="hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/buy-datun-gujarat" className="hover:text-[#d4af37] transition-colors">Gujarat</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
        </footer>
      </main>
    </>
  );
}
