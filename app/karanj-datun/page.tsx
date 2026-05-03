import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Karanj Datun – Organic Karanj Chewing Stick | Ayurvedic Gum Healer India",
  description:
    "Buy fresh organic Karanj Datun – the best Ayurvedic chewing stick for gum health. Suitable for bleeding gums, sensitive teeth, plaque prevention. Anti-inflammatory karanj chewing sticks from Bhavnagar Gujarat.",
  keywords: [
    "karanj datun",
    "karanj chewing stick",
    "datun chewing stick",
    "karanj chewing stick india",
    "organic karanj datun sticks",
    "karanj datun benefits",
    "benefits of karanj datun for gums",
    "karanj toothbrush india",
    "pongamia chew sticks",
    "ayurvedic toothbrush alternative india",
    "karanj ki datan",
    "karanj ni datan",
    "karanj datun bhavnagar",
    "herbal datun online",
    "buy herbal datun online",
    "strengthen gums naturally",
    "prevent cavities ayurvedic way",
    "chemical free oral care india",
    "natural toothbrush india",
    "bleeding gums datun",
    "sensitive teeth datun",
    "plaque prevention karanj",
    "anti-inflammatory datun india",
    "babool datun india",
    "giloy datun india",
  ],
  alternates: { canonical: "https://datanvala.com/karanj-datun" },
  openGraph: {
    title: "Karanj Datun – Organic Ayurvedic Gum Healer | Datanvala",
    description:
      "Fresh Karanj Datun (Pongamia chew sticks) for deep gum healing, cavity prevention and natural oral care. 100% organic from Bhavnagar Gujarat.",
    url: "https://datanvala.com/karanj-datun",
    images: [{ url: "/premium_karanj.png", width: 1200, height: 630, alt: "Organic Karanj Datun sticks Bhavnagar Gujarat" }],
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Fresh Karanj Datun – Pack of 5",
  description:
    "100% natural, freshly cut Karanj datun (Pongamia pinnata chew sticks) from Bhavnagar, Gujarat. A powerful Ayurvedic toothbrush alternative for deep gum healing, anti-inflammation and cavity prevention.",
  brand: { "@type": "Brand", name: "Datanvala" },
  category: "Natural Oral Care",
  keywords: "karanj datun, karanj chewing stick, datun chewing stick, organic karanj datun sticks, pongamia chew sticks, ayurvedic oral care, gum health, chemical free, anti-inflammatory, plaque prevention, bleeding gums",
  image: "https://datanvala.com/premium_karanj.png",
  sku: "DNV-KARANJ-5",
  additionalProperty: [
    { "@type": "PropertyValue", name: "Suitable For", value: "Bleeding Gums, Sensitive Teeth, Healthy Teeth & Gums, Fresh Breath, Plaque Prevention, Gum Disease (Gingivitis)" },
    { "@type": "PropertyValue", name: "Medicinal Properties", value: "Anti-inflammatory, Antibacterial, Antiseptic, Antioxidant, Analgesic, Antimicrobial" },
    { "@type": "PropertyValue", name: "Stick Length", value: "Approximately 9 CM each" },
    { "@type": "PropertyValue", name: "Pack Contents", value: "5 fresh karanj chewing sticks" },
    { "@type": "PropertyValue", name: "Tree Species", value: "Pongamia pinnata (Karanj)" },
  ],
  offers: {
    "@type": "Offer",
    url: "https://datanvala.com/karanj-datun",
    priceCurrency: "INR",
    price: "50",
    availability: "https://schema.org/InStock",
    seller: { "@type": "Organization", name: "Datanvala" },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", currency: "INR", value: "0" },
      deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" } },
    },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "187",
    bestRating: "5",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Karanj Datun", item: "https://datanvala.com/karanj-datun" },
  ],
};

const benefits = [
  {
    title: "Deep Gum Healing",
    desc: "Karanj contains karanjin and pongamol — bioactive compounds that penetrate gum tissue, reduce inflammation and promote cellular regeneration in damaged gums.",
  },
  {
    title: "Powerful Anti-inflammatory",
    desc: "Chronic gum inflammation (gingivitis) is the leading cause of tooth loss. Karanj's natural anti-inflammatory agents calm inflamed gums and stop the progression of gum disease.",
  },
  {
    title: "Deep Root Nourishment",
    desc: "Unlike surface-level toothpastes, karanj datun delivers active compounds directly to the gum line, nourishing tooth roots and strengthening the periodontal ligament.",
  },
  {
    title: "Prevents Cavities Naturally",
    desc: "Karanj's antibacterial properties eliminate Streptococcus mutans — the primary bacteria responsible for tooth decay — without disrupting the natural oral microbiome.",
  },
  {
    title: "Reduces Bleeding Gums",
    desc: "Bleeding when brushing is a sign of gum weakness. Regular karanj datun use strengthens gum tissue and capillaries, stopping bleeding within 2–3 weeks of consistent use.",
  },
  {
    title: "Natural Mouth Freshener",
    desc: "The mild, earthy taste of karanj bark neutralises odour-causing compounds in the mouth, providing clean, long-lasting breath without artificial flavours.",
  },
];

const comparison = [
  { aspect: "Chemical content", karanj: "Zero", toothpaste: "10–15 chemicals" },
  { aspect: "Gum healing", karanj: "Deep tissue repair", toothpaste: "Surface only" },
  { aspect: "Anti-inflammatory", karanj: "Natural karanjin", toothpaste: "None" },
  { aspect: "Microbiome impact", karanj: "Balanced", toothpaste: "Often disrupted" },
  { aspect: "Environmental impact", karanj: "Biodegradable", toothpaste: "Plastic + chemicals" },
  { aspect: "Cost per use", karanj: "₹10", toothpaste: "₹8–25" },
];

const steps = [
  { step: "01", title: "Select a fresh stick", desc: "Choose a firm, fresh karanj datun stick from your pack. A slight earthy smell is natural." },
  { step: "02", title: "Chew and soften", desc: "Bite and chew one end gently for 2–3 minutes until it splays into a brush-like form." },
  { step: "03", title: "Brush with intention", desc: "Use the frayed brush end to clean teeth and massage gums using gentle circular motions for 5–7 minutes." },
  { step: "04", title: "Spit and rinse", desc: "Spit out the fibres and juice, then rinse with clean water. Use daily — ideally in the morning." },
];

const faqs = [
  {
    q: "What makes Karanj Datun different from Neem Datun?",
    a: "While both are powerful, Karanj excels specifically at gum healing and anti-inflammation. Neem is stronger for bacteria killing and whitening. Together in our combo pack, they cover all aspects of oral health.",
  },
  {
    q: "Is Karanj Datun Ayurvedically certified?",
    a: "Karanj (Pongamia pinnata) is mentioned extensively in Charaka Samhita and Sushruta Samhita — the foundational Ayurvedic texts — specifically for dental and gum care. It has been used for over 3,000 years.",
  },
  {
    q: "My gums bleed when I brush. Can Karanj Datun help?",
    a: "Yes. Bleeding gums indicate gingivitis or gum weakness. Karanj's karanjin compound has been shown in studies to reduce gum inflammation and bleeding. Most users see improvement within 2 weeks.",
  },
  {
    q: "Can I use Karanj Datun with my regular toothpaste?",
    a: "You can, but you'll get maximum benefit using karanj datun alone. Many customers transition fully in 2–4 weeks once they experience the difference in gum health and breath freshness.",
  },
  {
    q: "How fresh is the datun when it arrives?",
    a: "We cut fresh every morning. Orders within Bhavnagar receive same-day dispatch. Out-of-city orders are hygienically packed to preserve freshness for 7–10 days.",
  },
];

export default function KaranjDatunPage() {
  const whatsappUrl =
    "https://wa.me/919427764306?text=" +
    encodeURIComponent("Hi! I want to buy Karanj Datun (Pack of 5) for ₹50. Please confirm my order.");

  return (
    <>
      <Script id="schema-product-karanj" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <Script id="schema-breadcrumb-karanj" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="bg-[#051108] text-white min-h-screen selection:bg-[#d4af37] selection:text-black">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-[10%] w-[60vw] h-[60vw] bg-[#2d663e] rounded-full blur-[200px] opacity-[0.05]" />
          <div className="absolute bottom-0 right-[5%] w-[50vw] h-[50vw] bg-[#d4af37] rounded-full blur-[180px] opacity-[0.04]" />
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
            <a href="/karanj-datun" className="text-[#d4af37] border-b border-[#d4af37] pb-0.5">Karanj Datun</a>
            <a href="/blogs" className="text-white/70 hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Order Now
          </a>
        </nav>

        {/* Breadcrumb */}
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Karanj Datun</li>
            </ol>
          </nav>
        </div>

        {/* Hero Product Section */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Product Image */}
            <div className="relative">
              <div className="relative w-full max-w-lg mx-auto aspect-square rounded-3xl overflow-hidden border border-[#2d663e]/40 shadow-[0_0_60px_rgba(45,102,62,0.12)]">
                <Image
                  src="/premium_karanj.png"
                  alt="Organic Karanj Datun sticks – Ayurvedic gum healer from Bhavnagar Gujarat"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/40 via-transparent to-transparent" />
              </div>
              <div className="absolute top-4 left-4 bg-[#2d663e] text-white text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full shadow-lg">
                Pure Ayurvedic
              </div>
              <div className="absolute bottom-4 right-4 bg-[#0a190f]/90 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl px-4 py-3 text-center">
                <span className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase block mb-0.5">Rating</span>
                <span className="text-white font-bold text-lg">4.9 ★</span>
                <span className="text-white/40 text-[10px] block">187 reviews</span>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[#d4af37] text-[10px] tracking-[0.3em] uppercase font-semibold">Pongamia pinnata</span>
                <h1 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wide leading-tight mt-2">
                  Pure Karanj Datun
                </h1>
                <p className="text-white/55 text-[11px] tracking-[0.2em] uppercase mt-1">Traditional Ayurvedic Gum Healer</p>
              </div>

              <p className="text-white/70 text-[15px] leading-relaxed">
                Karanj datun is the secret weapon of Ayurvedic oral care. Used for thousands of years for its extraordinary gum-healing properties, this traditional chew stick delivers what no toothpaste can — deep tissue repair from nature.
              </p>

              <ul className="grid grid-cols-2 gap-3">
                {["Reduces bleeding gums", "Prevents plaque formation", "Anti-inflammatory", "Prevents cavities", "Heals sensitive gums", "Zero chemicals"].map((b) => (
                  <li key={b} className="flex items-center gap-2 text-white/75 text-[13px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="bg-[#0a190f]/60 backdrop-blur-sm border border-[#d4af37]/20 rounded-2xl p-6 flex flex-col gap-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-white text-3xl font-bold">₹50</span>
                  <span className="text-white/40 text-sm">Pack of 5 sticks</span>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {["Free delivery in Bhavnagar", "Freshly cut daily", "Hygienically packed"].map((t) => (
                    <span key={t} className="bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] px-3 py-1 rounded-full tracking-wide">
                      ✓ {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold tracking-[0.1em] uppercase py-3.5 rounded-full hover:bg-white transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Buy on WhatsApp
                  </a>
                  <a href="tel:+919427764306" className="flex-1 flex items-center justify-center gap-2 border border-white/20 text-white/70 text-sm font-semibold tracking-wide py-3.5 rounded-full hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300">
                    Call to Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="relative z-10 bg-[#0a190f]/50 border-t border-[#d4af37]/10 py-20">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Why Karanj? —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                Benefits of Karanj Datun for Gum Health
              </h2>
              <p className="text-white/50 text-[14px] mt-3 max-w-2xl mx-auto leading-relaxed">
                Karanj (Pongamia pinnata) is the most powerful natural gum healer in Ayurveda. Here&apos;s what science and tradition both confirm about this ancient remedy.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b, i) => (
                <article key={i} className="bg-[#051108]/80 border border-[#d4af37]/15 rounded-2xl p-6 hover:border-[#2d663e]/50 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-full bg-[#2d663e]/20 border border-[#2d663e]/30 flex items-center justify-center mb-4">
                    <span className="text-[#d4af37] text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">{b.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Suitable For Section */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 py-16">
          <div className="text-center mb-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Best Used For —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Karanj Datun Suitable For
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              { label: "Bleeding Gums", icon: "🩸" },
              { label: "Sensitive Teeth", icon: "🦷" },
              { label: "Plaque Prevention", icon: "🛡️" },
              { label: "Fresh Breath", icon: "💨" },
              { label: "Gum Disease", icon: "🌿" },
              { label: "Healthy Teeth", icon: "✨" },
            ].map((item) => (
              <div key={item.label} className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-4 text-center hover:border-[#d4af37]/40 transition-colors">
                <span className="text-2xl block mb-2">{item.icon}</span>
                <span className="text-white/80 text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-20">
          <div className="text-center mb-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— The Real Comparison —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Karanj Datun vs Commercial Toothpaste
            </h2>
          </div>
          <div className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0d2415]/80 px-6 py-4 text-[11px] tracking-[0.2em] uppercase font-semibold">
              <span className="text-white/50">Aspect</span>
              <span className="text-[#d4af37]">Karanj Datun</span>
              <span className="text-white/50">Commercial Toothpaste</span>
            </div>
            {comparison.map((row, i) => (
              <div key={i} className={`grid grid-cols-3 px-6 py-4 text-sm border-t border-[#d4af37]/10 ${i % 2 === 0 ? "bg-transparent" : "bg-[#0a190f]/30"}`}>
                <span className="text-white/50">{row.aspect}</span>
                <span className="text-[#d4af37] font-medium">{row.karanj}</span>
                <span className="text-white/40">{row.toothpaste}</span>
              </div>
            ))}
          </div>
          <p className="text-white/30 text-[11px] text-center mt-4">Based on Ayurvedic literature and comparative nutritional research</p>
        </section>

        {/* How to Use */}
        <section className="relative z-10 bg-[#030904] border-t border-[#d4af37]/10 py-20">
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Usage Guide —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                How to Use Karanj Datun Daily
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {steps.map((s) => (
                <div key={s.step} className="flex gap-5 items-start bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6">
                  <span className="text-[#d4af37] font-bold text-2xl font-display flex-shrink-0">{s.step}</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{s.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-20">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Common Questions —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Frequently Asked Questions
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

        {/* Related CTA */}
        <section className="relative z-10 bg-[#0a190f]/50 border-t border-[#d4af37]/10 py-16">
          <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-white mb-4">Want the Best of Both Worlds?</h2>
            <p className="text-white/55 text-[15px] mb-8 max-w-xl mx-auto leading-relaxed">
              Our Neem + Karanj Combo pack gives you antibacterial power (neem) and deep gum healing (karanj) — the complete Ayurvedic oral care system at the best value.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/neem-datun" className="bg-[#d4af37] text-[#051108] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-white transition-colors">
                Explore Neem Datun →
              </a>
              <a href="/shop" className="border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                See Combo Packs
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 border-t border-[#d4af37]/10 py-8 px-6 md:px-10 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-[11px] tracking-widest">© 2026 Datanvala · Bhavnagar, Gujarat</span>
          <div className="flex gap-6 text-[11px] text-white/35">
            <a href="/" className="hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
            <a href="/buy-datun-bhavnagar" className="hover:text-[#d4af37] transition-colors">Bhavnagar Delivery</a>
          </div>
        </footer>
      </main>
    </>
  );
}
