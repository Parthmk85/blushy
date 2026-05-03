import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Ayurvedic Oral Care – Improve Oral Hygiene Naturally | Datanvala",
  description:
    "Complete guide to Ayurvedic oral care. Learn how to improve oral hygiene naturally with herbal datun, strengthen gums, prevent cavities and whiten teeth the Ayurvedic way. Zero chemicals.",
  keywords: [
    "ayurvedic oral care",
    "improve oral hygiene naturally",
    "herbal dental care",
    "ayurvedic toothbrush alternative india",
    "natural teeth whitening without chemicals",
    "strengthen gums naturally",
    "prevent cavities ayurvedic way",
    "eco-friendly toothbrush alternative",
    "zero plastic oral care",
    "ayurvedic lifestyle products",
    "chemical free oral care india",
    "traditional indian dental care",
    "datun benefits",
    "neem datun online india",
    "karanj datun sticks",
  ],
  alternates: { canonical: "https://datanvala.com/ayurvedic-oral-care" },
  openGraph: {
    title: "Ayurvedic Oral Care – Improve Oral Hygiene Naturally | Datanvala",
    description:
      "Discover the complete Ayurvedic oral care system: herbal datun, natural mouth care and chemical-free techniques for stronger teeth and healthier gums.",
    url: "https://datanvala.com/ayurvedic-oral-care",
    images: [{ url: "/premium_datun.png", width: 1200, height: 630, alt: "Ayurvedic oral care datun sticks" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Ayurvedic Oral Care: The Complete Guide to Natural Dental Health",
  description:
    "A comprehensive guide to Ayurvedic oral care practices including datun use, oil pulling and natural gum care for chemical-free dental health.",
  author: { "@type": "Organization", name: "Datanvala" },
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
  url: "https://datanvala.com/ayurvedic-oral-care",
  keywords: "ayurvedic oral care, natural dental care, datun, neem datun, karanj datun",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Ayurvedic Oral Care", item: "https://datanvala.com/ayurvedic-oral-care" },
  ],
};

const practices = [
  {
    name: "Dant Dhavan (Datun)",
    icon: "🌿",
    desc: "The foundation of Ayurvedic oral care. A fresh twig from neem, karanj, or other medicinal trees is used to brush teeth and massage gums. Charaka Samhita prescribes this practice to be done every morning.",
    benefit: "Antibacterial, gum healing, whitening",
    product: "/neem-datun",
    productName: "Buy Neem Datun",
  },
  {
    name: "Gandusha (Oil Pulling)",
    icon: "🫙",
    desc: "Holding sesame or coconut oil in the mouth for 5–15 minutes to draw out bacteria and toxins. An Ayurvedic practice mentioned in the Charaka Samhita as 'kavala' that eliminates dryness, bad taste and gum disease.",
    benefit: "Detoxifying, reduces bacteria, dry mouth relief",
    product: null,
    productName: null,
  },
  {
    name: "Jihwa Nirlekhana (Tongue Scraping)",
    icon: "✨",
    desc: "Scraping the tongue each morning to remove 'ama' (toxins) that accumulate overnight. Ayurveda recognises the tongue as a map of internal health — keeping it clean prevents systemic toxin reabsorption.",
    benefit: "Removes toxins, improves taste, freshens breath",
    product: null,
    productName: null,
  },
  {
    name: "Pratah Snan (Morning Ritual)",
    icon: "🌅",
    desc: "The complete Ayurvedic morning routine begins with oral care before taking food or water. This ensures maximum effect of the medicinal compounds in datun on an empty stomach.",
    benefit: "Maximises datun effectiveness",
    product: "/blogs/ayurvedic-morning-routine",
    productName: "Read Full Guide",
  },
];

const pillars = [
  {
    title: "Natural Teeth Whitening Without Chemicals",
    body: "Commercial tooth-whitening products use hydrogen peroxide and abrasives that damage enamel over time. Neem and karanj datun contain natural tannins and alkaloids that gently lift surface stains and inhibit new plaque formation — revealing naturally whiter teeth without enamel erosion.",
  },
  {
    title: "Strengthen Gums Naturally",
    body: "Healthy gums require active compounds that stimulate circulation and repair tissue. Karanj's karanjin and neem's nimbidin penetrate gum tissue, reduce chronic inflammation (the root cause of gum disease) and strengthen the periodontal ligament that anchors teeth in place.",
  },
  {
    title: "Prevent Cavities the Ayurvedic Way",
    body: "Cavities are caused by acid produced by Streptococcus mutans bacteria feeding on sugar. Neem's limonoids create an antibacterial environment in the mouth that suppresses these bacteria. Regular datun use has been shown in studies to reduce cavity incidence significantly.",
  },
  {
    title: "Improve Oral Hygiene Naturally",
    body: "True oral hygiene is not just about surface cleanliness — it is about maintaining a healthy oral microbiome. Ayurvedic datun supports the natural bacterial balance in the mouth, rather than the indiscriminate destruction caused by antibacterial mouthwashes and SLS-laden toothpastes.",
  },
];

const myths = [
  {
    myth: "Datun is unhygienic and old-fashioned",
    truth: "Datun is cut fresh daily and contains natural antimicrobial compounds. It is arguably more hygienic than a toothbrush that harbours bacteria between uses.",
  },
  {
    myth: "You need fluoride toothpaste to prevent cavities",
    truth: "Neem datun contains natural fluoride-like compounds (azadirachtin) and powerful antibacterial agents. Multiple studies confirm its effectiveness at cavity prevention without synthetic fluoride.",
  },
  {
    myth: "Herbal products are too slow to work",
    truth: "Users typically notice fresher breath and cleaner teeth on day one. Gum improvement is visible within 2 weeks. The difference is that results are sustainable — not a quick chemical fix followed by rebound.",
  },
  {
    myth: "Ayurvedic oral care is only for older generations",
    truth: "Ayurvedic oral care is increasingly popular among health-conscious millennials globally. Zero plastic, zero chemicals, maximum effectiveness — these are exactly the values young consumers seek.",
  },
];

export default function AyurvedicOralCarePage() {
  return (
    <>
      <Script id="schema-article-aoc" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="schema-breadcrumb-aoc" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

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
          <a href="/shop" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Shop Now
          </a>
        </nav>

        {/* Breadcrumb */}
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Ayurvedic Oral Care</li>
            </ol>
          </nav>
        </div>

        {/* Hero */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-14 pb-16 text-center">
          <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Ancient Wisdom, Modern Health —</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-wide leading-tight mt-4">
            Ayurvedic Oral Care:<br />
            <span className="text-[#d4af37] italic">The Natural Way</span>
          </h1>
          <p className="text-white/60 text-[16px] leading-relaxed mt-6 max-w-2xl mx-auto">
            For over 5,000 years, Ayurveda has provided a complete system for oral health — one that treats the mouth as a mirror of the entire body. Discover how to improve oral hygiene naturally, strengthen gums, prevent cavities and whiten teeth without a single chemical.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
            <span className="text-[#d4af37]/60 text-xs tracking-[0.3em] uppercase">Datanvala Guide</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
          </div>
        </section>

        {/* Core Practices */}
        <section className="relative z-10 bg-[#0a190f]/40 border-t border-[#d4af37]/10 py-20">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Traditional Indian Dental Care —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                The Four Pillars of Ayurvedic Oral Hygiene
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {practices.map((p) => (
                <article key={p.name} className="bg-[#051108]/80 border border-[#d4af37]/15 rounded-2xl p-6 hover:border-[#d4af37]/35 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                  </div>
                  <p className="text-white/65 text-sm leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#d4af37] text-[11px] tracking-widest uppercase">{p.benefit}</span>
                    {p.product && (
                      <a href={p.product} className="text-[#d4af37] text-[11px] font-semibold hover:text-white transition-colors underline underline-offset-2">
                        {p.productName} →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Four Key Benefits (H2 section) */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-20">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Core Benefits —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
              Pure Ayurvedic Datun for Strong Teeth & Healthy Gums
            </h2>
          </div>
          <div className="flex flex-col gap-8">
            {pillars.map((pillar, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0d2415] border border-[#d4af37]/30 flex items-center justify-center">
                  <span className="text-[#d4af37] font-bold text-sm">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">{pillar.title}</h3>
                  <p className="text-white/65 text-[15px] leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Myths vs Reality */}
        <section className="relative z-10 bg-[#030904] border-t border-[#d4af37]/10 py-20">
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <div className="text-center mb-12">
              <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Setting The Record Straight —</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wide mt-3">
                Common Myths About Ayurvedic Oral Care
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              {myths.map((item, i) => (
                <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl overflow-hidden">
                  <div className="bg-[#1a0a0a]/50 px-6 py-4 border-b border-[#d4af37]/10">
                    <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase font-semibold">Myth</span>
                    <p className="text-white/70 text-[15px] mt-1 italic">&ldquo;{item.myth}&rdquo;</p>
                  </div>
                  <div className="px-6 py-4">
                    <span className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase font-semibold">Truth</span>
                    <p className="text-white/75 text-[15px] mt-1 leading-relaxed">{item.truth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative z-10 py-20 px-6">
          <div className="max-w-3xl mx-auto text-center bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-3xl p-10">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Start Today —</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mt-4 mb-4">
              Begin Your Ayurvedic Oral Care Journey
            </h2>
            <p className="text-white/60 text-[15px] leading-relaxed mb-8 max-w-xl mx-auto">
              Switch from plastic and chemicals to nature. Fresh-cut Neem and Karanj Datun — delivered to your door from Bhavnagar, Gujarat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20start%20Ayurvedic%20oral%20care.%20Please%20help%20me%20choose%20the%20right%20datun."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Order on WhatsApp
              </a>
              <a href="/blogs" className="flex items-center justify-center border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                Read Our Blog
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
            <a href="/neem-datun" className="hover:text-[#d4af37] transition-colors">Neem Datun</a>
            <a href="/karanj-datun" className="hover:text-[#d4af37] transition-colors">Karanj Datun</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
        </footer>
      </main>
    </>
  );
}
