import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Neem Datun – Natural Neem Chewing Stick | Buy Fresh Neem Datun Online India",
  description:
    "Buy 100% fresh organic Neem Datun – the original Ayurvedic chewing stick. Anti-bacterial, anti-carcinogenic, antiviral neem chewing sticks from Bhavnagar Gujarat. Suitable for bleeding gums, sensitive teeth, plaque prevention. Fast delivery.",
  keywords: [
    "neem datun",
    "neem chewing stick",
    "datun chewing stick",
    "neem chewing stick india",
    "natural neem datun online india",
    "fresh neem sticks for teeth",
    "buy neem datun online",
    "organic neem datun",
    "neem toothbrush india",
    "ayurvedic toothbrush alternative india",
    "neem ki datan",
    "neem ni datan",
    "neem datun bhavnagar",
    "neem chew sticks",
    "natural teeth whitening",
    "chemical free oral care india",
    "herbal dental care",
    "neem datun price",
    "neem datun benefits",
    "anti-carcinogenic datun",
    "antiviral datun india",
    "antioxidant datun",
    "antiseptic datun",
    "antimicrobial datun",
    "plaque prevention neem",
    "plaque formation datun",
    "bleeding gums datun",
    "sensitive teeth datun",
    "babool datun india",
    "giloy datun india",
  ],
  alternates: { canonical: "https://datanvala.com/neem-datun" },
  openGraph: {
    title: "Neem Datun – Natural Neem Toothbrush | Datanvala",
    description:
      "100% fresh organic Neem Datun (chew sticks) for stronger teeth & healthier gums. Chemical-free Ayurvedic oral care. Order online, fast delivery in Bhavnagar.",
    url: "https://datanvala.com/neem-datun",
    images: [{ url: "/premium_neem.png", width: 1200, height: 630, alt: "Fresh Neem Datun sticks Bhavnagar Gujarat" }],
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Fresh Neem Datun – Pack of 5",
  description:
    "100% natural, freshly cut Neem datun (chew sticks) from Bhavnagar, Gujarat. An Ayurvedic toothbrush alternative with powerful antibacterial, whitening and gum-strengthening properties.",
  brand: { "@type": "Brand", name: "Datanvala" },
  category: "Natural Oral Care",
  keywords:
    "neem datun, neem chewing stick, datun chewing stick, natural neem datun online india, fresh neem sticks, neem toothbrush, ayurvedic oral care, chemical free, anti-carcinogenic, antiviral, antioxidant, plaque prevention",
  image: "https://datanvala.com/premium_neem.png",
  sku: "DNV-NEEM-5",
  additionalProperty: [
    { "@type": "PropertyValue", name: "Suitable For", value: "Bleeding Gums, Sensitive Teeth, Healthy Teeth & Gums, Fresh Breath, Plaque Prevention" },
    { "@type": "PropertyValue", name: "Medicinal Properties", value: "Antibacterial, Anti-carcinogenic, Antiseptic, Antiviral, Antioxidant, Antimicrobial, Anti-inflammatory, Antimalarial" },
    { "@type": "PropertyValue", name: "Stick Length", value: "Approximately 9 CM each" },
    { "@type": "PropertyValue", name: "Pack Contents", value: "5 fresh neem chewing sticks" },
    { "@type": "PropertyValue", name: "Tree Species", value: "Azadirachta indica (Neem)" },
  ],
  offers: {
    "@type": "Offer",
    url: "https://datanvala.com/neem-datun",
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
    ratingValue: "4.8",
    reviewCount: "234",
    bestRating: "5",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Neem Datun", item: "https://datanvala.com/neem-datun" },
  ],
};

const benefits = [
  {
    title: "Kills 99% Bacteria",
    desc: "Neem contains nimbidin and azadirachtin — natural compounds scientifically proven to destroy oral bacteria that cause cavities, bad breath and gum disease.",
  },
  {
    title: "Naturally Whitens Teeth",
    desc: "Regular use of neem datun gently removes surface stains and plaque without harsh chemicals, revealing your naturally bright, white teeth.",
  },
  {
    title: "Strengthens Gums",
    desc: "Neem's anti-inflammatory properties reduce gum swelling and bleeding. Consistent use fortifies gum tissue and prevents recession.",
  },
  {
    title: "Freshens Breath All Day",
    desc: "Unlike minty toothpastes that mask odours, neem datun destroys the bacteria causing bad breath — giving you lasting freshness from the root.",
  },
  {
    title: "Prevents Cavities Naturally",
    desc: "Neem bark contains fluoride-like compounds that harden enamel and fight cavity-causing Streptococcus mutans bacteria effectively.",
  },
  {
    title: "Zero Plastic, Zero Chemicals",
    desc: "No SLS, no artificial flavours, no microplastics. Just a fresh twig from nature — a truly eco-friendly toothbrush alternative.",
  },
];

const steps = [
  { step: "01", title: "Rinse the stick", desc: "Wash your neem datun under clean water before use." },
  { step: "02", title: "Chew one end", desc: "Chew the tip for 2–3 minutes until it becomes soft and brush-like." },
  { step: "03", title: "Brush gently", desc: "Use the frayed end to brush teeth, gums, and tongue in gentle circular motions." },
  { step: "04", title: "Rinse and repeat", desc: "Rinse your mouth thoroughly. Use once daily in the morning for best results." },
];

const faqs = [
  {
    q: "How often should I use Neem Datun?",
    a: "Once daily in the morning on an empty stomach is ideal. Many Ayurvedic practitioners recommend using datun before breakfast for maximum benefit.",
  },
  {
    q: "Is Neem Datun safe for children?",
    a: "Yes, but children under 8 should use it under adult supervision. The bitter taste is perfectly safe and actually helps children develop a palate for natural flavours.",
  },
  {
    q: "How long does one stick last?",
    a: "One datun stick is designed for a single use session (about 10–15 minutes). Each pack of 5 provides a full week of daily use.",
  },
  {
    q: "Will I see results immediately?",
    a: "Most users notice fresher breath and cleaner teeth from day one. Gum improvements and whitening typically become visible within 2–4 weeks of consistent use.",
  },
  {
    q: "How do you deliver fresh datun?",
    a: "We cut fresh neem datun daily and dispatch orders same day within Bhavnagar. Out-of-city orders are packed hygienically with moisture-control packaging.",
  },
];

export default function NeemDatunPage() {
  const whatsappUrl =
    "https://wa.me/919427764306?text=" +
    encodeURIComponent("Hi! I want to buy Neem Datun (Pack of 5) for ₹50. Please confirm my order.");

  return (
    <>
      <Script id="schema-product-neem" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <Script id="schema-breadcrumb-neem" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="bg-[#051108] text-white min-h-screen selection:bg-[#d4af37] selection:text-black">
        {/* Background glows */}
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
            <a href="/neem-datun" className="text-[#d4af37] border-b border-[#d4af37] pb-0.5">Neem Datun</a>
            <a href="/karanj-datun" className="text-white/70 hover:text-[#d4af37] transition-colors">Karanj Datun</a>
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
              <li className="text-[#d4af37]">Neem Datun</li>
            </ol>
          </nav>
        </div>

        {/* Hero Product Section */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Product Image */}
            <div className="relative">
              <div className="relative w-full max-w-lg mx-auto aspect-square rounded-3xl overflow-hidden border border-[#d4af37]/20 shadow-[0_0_60px_rgba(212,175,55,0.08)]">
                <Image
                  src="/premium_neem.png"
                  alt="Fresh Neem Datun sticks – natural Ayurvedic toothbrush from Bhavnagar Gujarat"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/40 via-transparent to-transparent" />
              </div>
              {/* Floating badges */}
              <div className="absolute top-4 left-4 bg-[#d4af37] text-[#051108] text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full shadow-lg">
                Best Seller
              </div>
              <div className="absolute bottom-4 right-4 bg-[#0a190f]/90 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl px-4 py-3 text-center">
                <span className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase block mb-0.5">Rating</span>
                <span className="text-white font-bold text-lg">4.8 ★</span>
                <span className="text-white/40 text-[10px] block">234 reviews</span>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[#d4af37] text-[10px] tracking-[0.3em] uppercase font-semibold">Azadirachta indica</span>
                <h1 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wide leading-tight mt-2">
                  Pure Neem Datun
                </h1>
                <p className="text-white/55 text-[11px] tracking-[0.2em] uppercase mt-1">Natural Ayurvedic Toothbrush Alternative</p>
              </div>

              <p className="text-white/70 text-[15px] leading-relaxed">
                Fresh-cut every morning from select Neem trees in Gujarat. No chemicals, no preservatives — just pure nature's best tool for oral health that our ancestors trusted for thousands of years.
              </p>

              {/* Quick benefits */}
              <ul className="grid grid-cols-2 gap-3">
                {["Antibacterial & Antiviral", "Prevents plaque formation", "Whitens teeth naturally", "Strengthens gums", "Freshens breath all day", "Zero chemicals"].map((b) => (
                  <li key={b} className="flex items-center gap-2 text-white/75 text-[13px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Price & CTA */}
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

        {/* H1 SEO Section */}
        <section className="relative z-10 bg-[#0a190f]/50 border-y border-[#d4af37]/10 py-12">
          <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Ayurvedic Oral Care —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3 leading-tight">
              Why Choose Neem Datun?
            </h2>
            <p className="text-white/60 text-[15px] leading-relaxed mt-4 max-w-2xl mx-auto">
              For over 5,000 years, Neem (Azadirachta indica) has been the cornerstone of Ayurvedic dental care. Modern science confirms what our ancestors already knew: neem's natural compounds are more effective than many synthetic oral care products — without any of the harmful side effects.
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 py-20">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Proven Benefits —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Benefits of Neem Datun for Oral Health
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <article key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6 hover:border-[#d4af37]/35 transition-colors duration-300">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center mb-4">
                  <span className="text-[#d4af37] text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{b.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Suitable For Section */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 py-16">
          <div className="text-center mb-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Best Used For —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Neem Datun Suitable For
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: "Bleeding Gums", icon: "🩸" },
              { label: "Sensitive Teeth", icon: "🦷" },
              { label: "Plaque Prevention", icon: "🛡️" },
              { label: "Fresh Breath", icon: "💨" },
            ].map((item) => (
              <div key={item.label} className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-5 text-center hover:border-[#d4af37]/40 transition-colors">
                <span className="text-3xl block mb-2">{item.icon}</span>
                <span className="text-white/80 text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Medicinal Properties */}
        <section className="relative z-10 bg-[#030904]/70 border-t border-[#d4af37]/10 py-14">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
            <div className="text-center mb-8">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Science-Backed —</span>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mt-3">
                Medicinal Properties of Neem Datun Chewing Stick
              </h2>
              <p className="text-white/45 text-sm mt-2 max-w-xl mx-auto">Azadirachta indica is one of the most studied medicinal trees. These are the documented properties that make neem datun far superior to a plastic toothbrush.</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
              {[
                { prop: "Anti-bacterial", detail: "Kills Streptococcus mutans & oral pathogens" },
                { prop: "Anti-carcinogenic", detail: "Inhibits growth of carcinogenic bacteria" },
                { prop: "Antiseptic", detail: "Prevents infection in gum wounds" },
                { prop: "Anti-viral", detail: "Active against oral viruses" },
                { prop: "Antioxidant", detail: "Neutralises free radicals in oral tissue" },
                { prop: "Anti-microbial", detail: "Broad-spectrum microbial control" },
                { prop: "Anti-inflammatory", detail: "Reduces gum swelling and redness" },
                { prop: "Antimalarial", detail: "Documented systemic immune support" },
              ].map((p) => (
                <div key={p.prop} className="bg-[#0a190f]/60 border border-[#2d663e]/30 rounded-xl px-4 py-3 text-center min-w-[140px]">
                  <span className="text-[#d4af37] font-semibold text-sm block">{p.prop}</span>
                  <span className="text-white/40 text-[11px] mt-0.5 block leading-snug">{p.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to Use */}
        <section className="relative z-10 bg-[#030904] border-t border-[#d4af37]/10 py-20">
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Usage Guide —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                How to Use Neem Datun Properly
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

        {/* Related Products CTA */}
        <section className="relative z-10 bg-[#0a190f]/50 border-t border-[#d4af37]/10 py-16">
          <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-white mb-4">Complete Your Oral Care Ritual</h2>
            <p className="text-white/55 text-[15px] mb-8 max-w-xl mx-auto leading-relaxed">
              Pair Neem Datun with our Karanj Datun for a complete Ayurvedic oral care experience — antibacterial + gum healing in one routine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/karanj-datun" className="bg-[#2d663e] text-white text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#3a7e4f] transition-colors">
                Explore Karanj Datun →
              </a>
              <a href="/shop" className="border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                See All Products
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
