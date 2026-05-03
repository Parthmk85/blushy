import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Buy Neem & Karanj Datun Online in Gujarat – Free Delivery | Datanvala",
  description:
    "Order fresh neem datun and karanj datun online anywhere in Gujarat. Datanvala delivers to Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar and all major cities. ₹50 per pack. WhatsApp order.",
  keywords: [
    "buy datun gujarat",
    "neem datun gujarat",
    "karanj datun gujarat",
    "datun online gujarat",
    "natural datun delivery gujarat",
    "datun ahmedabad",
    "datun surat",
    "datun vadodara",
    "datun rajkot",
    "datun gandhinagar",
    "datun junagadh",
    "datun anand",
    "datun jamnagar",
    "buy neem datun online gujarat",
    "ayurvedic datun gujarat",
    "datanvala gujarat",
    "datan vala gujarat",
    "herbal dental care gujarat",
    "natural toothbrush gujarat",
    "neem ki datan gujarat",
    "datun ghar baithe order karo gujarat",
  ],
  alternates: { canonical: "https://datanvala.com/buy-datun-gujarat" },
  openGraph: {
    title: "Buy Neem & Karanj Datun Online in Gujarat | Datanvala",
    description: "Fresh datun delivered across Gujarat — Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar and more. Order on WhatsApp.",
    url: "https://datanvala.com/buy-datun-gujarat",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Datanvala",
  alternateName: "Datan Vala Gujarat",
  description: "Fresh neem datun and karanj datun delivered across Gujarat. Based in Bhavnagar.",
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
    { "@type": "City", name: "Surat" },
    { "@type": "City", name: "Vadodara" },
    { "@type": "City", name: "Rajkot" },
    { "@type": "City", name: "Bhavnagar" },
    { "@type": "City", name: "Gandhinagar" },
    { "@type": "City", name: "Junagadh" },
    { "@type": "City", name: "Anand" },
    { "@type": "City", name: "Jamnagar" },
    { "@type": "City", name: "Mehsana" },
    { "@type": "City", name: "Morbi" },
    { "@type": "City", name: "Amreli" },
    { "@type": "City", name: "Botad" },
    { "@type": "City", name: "Porbandar" },
    { "@type": "City", name: "Surendranagar" },
    { "@type": "City", name: "Navsari" },
    { "@type": "City", name: "Valsad" },
    { "@type": "City", name: "Bharuch" },
    { "@type": "City", name: "Kheda" },
    { "@type": "City", name: "Patan" },
    { "@type": "State", name: "Gujarat" },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Shop", item: "https://datanvala.com/shop" },
    { "@type": "ListItem", position: 3, name: "Buy Datun in Gujarat", item: "https://datanvala.com/buy-datun-gujarat" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Datanvala deliver datun across Gujarat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Datanvala delivers fresh neem datun and karanj datun across all major cities and towns in Gujarat including Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Junagadh, Jamnagar, Anand, Bhavnagar and more. Order via WhatsApp at +91 94277 64306.",
      },
    },
    {
      "@type": "Question",
      name: "How much does datun delivery cost in Gujarat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A pack of 5 datun sticks costs ₹50. Shipping costs depend on your city and order quantity — contact us on WhatsApp for the exact delivery charge to your area in Gujarat.",
      },
    },
    {
      "@type": "Question",
      name: "How do I order datun online in Gujarat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The easiest way is to message us on WhatsApp at +91 94277 64306. Tell us your city in Gujarat, which datun you want (neem, karanj or combo), and your delivery address. We will confirm your order and dispatch the same or next day.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between neem datun and karanj datun?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Neem datun (Azadirachta indica) is best for antibacterial action, teeth whitening and overall oral hygiene. Karanj datun (Pongamia pinnata) is best for gum health, reducing inflammation and treating bleeding gums. Many customers use both and rotate through the week.",
      },
    },
    {
      "@type": "Question",
      name: "How long does delivery take to my city in Gujarat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Delivery within Bhavnagar is same-day or next-day. To other Gujarat cities (Ahmedabad, Surat, Vadodara, Rajkot, etc.), delivery typically takes 1–3 business days via courier. We send tracking details as soon as your order is dispatched.",
      },
    },
  ],
};

const gujaratCities = [
  { city: "Ahmedabad", pop: "8.4M", tag: "Capital Region" },
  { city: "Surat", pop: "7.8M", tag: "Diamond City" },
  { city: "Vadodara", pop: "2.3M", tag: "Cultural Capital" },
  { city: "Rajkot", pop: "1.8M", tag: "Saurashtra Hub" },
  { city: "Bhavnagar", pop: "600K", tag: "Our Home City ★" },
  { city: "Gandhinagar", pop: "300K", tag: "State Capital" },
  { city: "Junagadh", pop: "320K", tag: "Girnar Gateway" },
  { city: "Jamnagar", pop: "600K", tag: "Oil City" },
  { city: "Anand", pop: "200K", tag: "Milk Capital" },
  { city: "Mehsana", pop: "300K", tag: "North Gujarat" },
  { city: "Morbi", pop: "200K", tag: "Ceramic Hub" },
  { city: "Porbandar", pop: "180K", tag: "Mahatma's City" },
  { city: "Amreli", pop: "130K", tag: "Saurashtra" },
  { city: "Surendranagar", pop: "160K", tag: "Cotton City" },
  { city: "Bharuch", pop: "180K", tag: "Golden Bridge" },
  { city: "Navsari", pop: "180K", tag: "South Gujarat" },
  { city: "Valsad", pop: "170K", tag: "South Gujarat" },
  { city: "Patan", pop: "130K", tag: "Ancient Capital" },
  { city: "Botad", pop: "120K", tag: "Saurashtra" },
  { city: "Kheda", pop: "100K", tag: "Central Gujarat" },
];

const products = [
  {
    name: "Neem Datun",
    hindi: "Neem Ki Datan",
    gujarati: "Neem Ni Datan",
    price: "₹50",
    count: "5 sticks",
    desc: "Antibacterial · Teeth whitening · Fresh breath",
    color: "from-[#2d663e]/30 to-[#0a190f]/60",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20Neem%20Datun%20in%20Gujarat.%20Please%20confirm%20delivery%20charges%20to%20my%20city.",
  },
  {
    name: "Karanj Datun",
    hindi: "Karanj Ki Datan",
    gujarati: "Karanj Ni Datan",
    price: "₹50",
    count: "5 sticks",
    desc: "Gum health · Anti-inflammatory · Deep clean",
    color: "from-[#3d4a20]/30 to-[#0a190f]/60",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20Karanj%20Datun%20in%20Gujarat.%20Please%20confirm%20delivery%20charges%20to%20my%20city.",
  },
  {
    name: "Combo Pack",
    hindi: "Neem + Karanj Combo",
    gujarati: "Combo Pack – Neem + Karanj",
    price: "₹60",
    count: "3 + 3 sticks",
    desc: "Best value · Try both · Full oral care",
    color: "from-[#4a3010]/30 to-[#0a190f]/60",
    wa: "https://wa.me/919427764306?text=Hi!%20I%20want%20the%20Neem+Karanj%20Combo%20Pack%20in%20Gujarat.%20Please%20confirm%20delivery%20charges%20to%20my%20city.",
  },
];

export default function BuyDatunGujaratPage() {
  return (
    <>
      <Script id="schema-lb-gj" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <Script id="schema-bc-gj" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="schema-faq-gj" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
            <a href="/blogs" className="text-white/70 hover:text-[#d4af37] transition-colors">Blog</a>
            <a href="/buy-datun-bhavnagar" className="text-white/70 hover:text-[#d4af37] transition-colors">Bhavnagar</a>
          </div>
          <a href="/shop" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Shop Now
          </a>
        </nav>

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="pt-8 pb-4">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li><a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Buy Datun in Gujarat</li>
            </ol>
          </nav>

          {/* Hero */}
          <section className="py-12 md:py-16 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#2d663e]/20 border border-[#2d663e]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-[#4ade80] rounded-full animate-pulse" />
              <span className="text-[#4ade80] text-[11px] font-semibold tracking-[0.15em] uppercase">Pan-Gujarat Delivery Available</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
              Fresh Datun Delivered<br />
              <span className="text-[#d4af37]">Across Gujarat</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-4">
              Datanvala brings fresh <strong className="text-white/90">neem datun</strong> and <strong className="text-white/90">karanj datun</strong> from Bhavnagar to every city in Gujarat. Order on WhatsApp — we ship the same or next day.
            </p>
            <p className="text-white/40 text-sm mb-8">Ahmedabad · Surat · Vadodara · Rajkot · Gandhinagar · Junagadh · Jamnagar · Bhavnagar · and 100+ more cities</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20order%20datun%20in%20Gujarat.%20Please%20let%20me%20know%20delivery%20charges%20to%20my%20city."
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
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white text-center mb-10">
              Choose Your Datun
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.name} className={`bg-gradient-to-br ${p.color} border border-[#d4af37]/15 rounded-2xl p-6 flex flex-col`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                      <p className="text-white/40 text-[11px] mt-0.5">{p.gujarati}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[#d4af37] font-bold text-xl">{p.price}</span>
                      <p className="text-white/35 text-[10px]">{p.count}</p>
                    </div>
                  </div>
                  <p className="text-white/55 text-sm mb-5 flex-1">{p.desc}</p>
                  <a
                    href={p.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-[#d4af37] text-[#051108] text-sm font-bold py-3 rounded-xl hover:bg-white transition-colors"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Gujarat cities grid */}
          <section className="py-14">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white text-center mb-3">
              We Deliver to Every Corner of Gujarat
            </h2>
            <p className="text-white/45 text-center text-sm mb-10">All major cities and towns — if you&apos;re in Gujarat, we ship to you.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {gujaratCities.map((c) => (
                <div key={c.city} className={`rounded-xl p-3.5 border text-center ${c.tag.includes("Home") ? "border-[#d4af37]/40 bg-[#d4af37]/5" : "border-[#d4af37]/10 bg-[#0a190f]/60"}`}>
                  <p className={`font-semibold text-sm ${c.tag.includes("Home") ? "text-[#d4af37]" : "text-white/80"}`}>{c.city}</p>
                  <p className="text-white/30 text-[10px] mt-0.5">{c.tag}</p>
                </div>
              ))}
            </div>
            <p className="text-white/30 text-[11px] text-center mt-4">
              Don&apos;t see your city? We ship anywhere in Gujarat. Message us on WhatsApp.
            </p>
          </section>

          {/* How to order */}
          <section className="py-10 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-8">How to Order Datun in Gujarat</h2>
            <div className="flex flex-col gap-4">
              {[
                { n: "1", title: "Message on WhatsApp", desc: "Send us a WhatsApp message with your city, which datun you want (neem / karanj / combo) and your delivery address." },
                { n: "2", title: "Get Delivery Confirmation", desc: "We confirm delivery charges and expected timeline for your city in Gujarat. We ship within 24 hours of order confirmation." },
                { n: "3", title: "Pay & Receive", desc: "Pay via UPI (GPay, PhonePe, Paytm) or cash on delivery for local areas. Your fresh datun arrives at your door." },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-4 bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-5">
                  <span className="text-[#d4af37] font-display font-bold text-2xl w-8 flex-shrink-0 leading-none">{s.n}</span>
                  <div>
                    <h3 className="text-white font-semibold text-[15px] mb-1">{s.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Why choose */}
          <section className="py-10">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-8">Why Gujaratis Are Choosing Datanvala</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: "🌿", title: "100% Natural", desc: "No chemicals, no plastic, no preservatives — just fresh medicinal twigs." },
                { icon: "📦", title: "Fresh Delivery", desc: "Dispatched same or next day. Arrives fresh at your door anywhere in Gujarat." },
                { icon: "💰", title: "₹50 Per Pack", desc: "5 premium sticks for ₹50. Cheaper than toothpaste and far more effective." },
                { icon: "🏛️", title: "Ayurvedic Heritage", desc: "Used by Gujaratis for over 3,000 years. Back to your roots." },
              ].map((f) => (
                <div key={f.title} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-5 text-center">
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <h3 className="text-white font-semibold text-sm mb-2">{f.title}</h3>
                  <p className="text-white/50 text-[13px] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="py-10 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-semibold text-white text-center mb-8">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-5">
                  <h3 className="text-white font-semibold text-[15px] mb-2">{faq.name}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Address NAP */}
          <section className="py-10 max-w-xl mx-auto text-center">
            <div className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-white mb-4">Contact Datanvala</h2>
              <address className="not-italic text-white/55 text-sm leading-relaxed">
                <strong className="text-white/80 block mb-1">Datanvala</strong>
                2067B, Street No-8, Akshardham-2, Kaliyabid<br />
                Bhavnagar, Gujarat 364001<br />
                <a href="tel:+919427764306" className="text-[#d4af37] hover:underline mt-2 block">+91 94277 64306</a>
                <a href="mailto:parthmk85@gmail.com" className="text-[#d4af37] hover:underline mt-1 block">parthmk85@gmail.com</a>
              </address>
            </div>
          </section>

        </div>

        <footer className="relative z-10 border-t border-[#d4af37]/10 py-8 px-6 md:px-10 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-[11px] tracking-widest">© 2026 Datanvala · Bhavnagar, Gujarat</span>
          <div className="flex gap-6 text-[11px] text-white/35">
            <a href="/" className="hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/buy-datun-bhavnagar" className="hover:text-[#d4af37] transition-colors">Bhavnagar</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
        </footer>
      </main>
    </>
  );
}
