import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Is Toothpaste Actually Harmful? The Truth About Chemicals in Your Paste | Datanvala",
  description:
    "SLS, fluoride, triclosan, artificial sweeteners — your toothpaste may contain chemicals linked to health problems. Read the evidence and discover the natural alternative.",
  keywords: [
    "is toothpaste harmful",
    "toothpaste chemicals harmful",
    "SLS toothpaste side effects",
    "sodium lauryl sulphate toothpaste",
    "fluoride toothpaste dangers",
    "triclosan toothpaste banned",
    "chemical free oral care india",
    "natural toothbrush india",
    "neem datun online india",
    "buy neem datun online",
    "safe toothpaste alternatives",
    "toothpaste without chemicals india",
    "ayurvedic alternative toothpaste",
  ],
  alternates: { canonical: "https://datanvala.com/blogs/is-toothpaste-harmful" },
  openGraph: {
    title: "Is Toothpaste Actually Harmful? | Datanvala Blog",
    description: "SLS, fluoride, triclosan — what is really in your toothpaste? The evidence and the natural alternative.",
    url: "https://datanvala.com/blogs/is-toothpaste-harmful",
    type: "article",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Is Toothpaste Actually Harmful? The Truth About Chemicals in Your Paste",
  description: "An evidence-based look at SLS, fluoride, triclosan and other chemicals in commercial toothpaste — and why many Indians are returning to natural datun.",
  author: { "@type": "Organization", name: "Datanvala" },
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
  datePublished: "2026-04-01",
  dateModified: "2026-04-01",
  url: "https://datanvala.com/blogs/is-toothpaste-harmful",
  keywords: "toothpaste harmful, SLS toothpaste, fluoride dangers, natural oral care india",
  inLanguage: "en-IN",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://datanvala.com/blogs" },
    { "@type": "ListItem", position: 3, name: "Is Toothpaste Harmful", item: "https://datanvala.com/blogs/is-toothpaste-harmful" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is SLS in toothpaste dangerous?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SLS (sodium lauryl sulphate) is a foaming detergent linked to increased mouth ulcer frequency, disruption of the oral mucosa's protective lining and altered taste perception. While not acutely toxic at toothpaste concentrations, long-term daily exposure raises concerns for sensitive individuals. SLS-free toothpastes and datun are safer alternatives.",
      },
    },
    {
      "@type": "Question",
      name: "Should I stop using fluoride toothpaste?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fluoride at controlled levels reduces tooth decay. However, excessive fluoride causes dental fluorosis (white spots) and skeletal fluorosis. India has naturally high fluoride levels in groundwater in many regions, making additional fluoride from toothpaste a concern. Natural alternatives like neem datun provide antibacterial benefits without fluoride.",
      },
    },
    {
      "@type": "Question",
      name: "What is a safe alternative to toothpaste?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fresh neem or karanj datun sticks are a proven, chemical-free alternative used in India for thousands of years. They contain natural antibacterial compounds (nimbidin, arachidic acid), work as a natural brush and paste combined, and contain no SLS, fluoride, triclosan or artificial sweeteners. Studies show neem datun is as effective as toothbrushes for plaque control.",
      },
    },
  ],
};

const chemicals = [
  {
    name: "Sodium Lauryl Sulphate (SLS)",
    badge: "Foaming Agent",
    badgeColor: "bg-orange-900/60 text-orange-300",
    body: "SLS is the chemical that makes your toothpaste foam. It has no cleaning benefit — the foam is purely for the sensation of cleanliness. However, SLS is an irritant to the oral mucosa (the lining of your mouth). Multiple clinical studies have linked SLS-containing toothpastes to increased incidence of aphthous ulcers (mouth sores). SLS disrupts the mucosal layer that normally protects your mouth from pathogens, temporarily leaving your oral tissue more vulnerable. If you regularly get mouth ulcers, SLS toothpaste is a likely contributor.",
  },
  {
    name: "Synthetic Fluoride",
    badge: "Cavity Prevention (Claimed)",
    badgeColor: "bg-yellow-900/60 text-yellow-300",
    body: "The fluoride debate is complex. Fluoride at appropriate doses does inhibit tooth decay. However, India is unique: many states have naturally occurring fluoride levels in groundwater that already exceed safe limits (1.5 mg/L WHO guideline). Adding fluoride through toothpaste creates excess accumulation, linked to dental fluorosis (white streaks on teeth in children) and in extreme cases, skeletal fluorosis. The problem is that toothpaste manufacturers do not account for regional water fluoride levels. In Gujarat specifically, parts of Bhavnagar district have fluoride levels above safe thresholds — making additional fluoride from toothpaste a real concern for local residents.",
  },
  {
    name: "Triclosan",
    badge: "Antibacterial Agent",
    badgeColor: "bg-red-900/60 text-red-300",
    body: "Triclosan was added to toothpastes as an antibacterial agent. It has since been banned from soap and hand wash products in the US, EU and several other jurisdictions due to evidence linking it to endocrine disruption (interfering with thyroid hormones and reproductive hormones). Yet some toothpaste brands — including those still sold in India — continue to include it. Triclosan also contributes to antibiotic resistance by creating selective pressure on oral bacteria. The FDA removed it from soap products in 2016. The oral care market has been slower to respond.",
  },
  {
    name: "Artificial Sweeteners (Saccharin, Sorbitol)",
    badge: "Flavouring",
    badgeColor: "bg-purple-900/60 text-purple-300",
    body: "Toothpaste needs to taste palatable — so manufacturers add saccharin and sorbitol. Saccharin is a synthetic sweetener with an acceptable daily intake limit. While quantities in toothpaste are below harmful thresholds, daily swallowing by children (who rarely spit completely) and sensitivity in some individuals is a concern. Sorbitol, a sugar alcohol, can ferment in the gut when swallowed in quantity, causing digestive discomfort.",
  },
  {
    name: "Titanium Dioxide (TiO2)",
    badge: "Whitening Agent",
    badgeColor: "bg-blue-900/60 text-blue-300",
    body: "Titanium dioxide gives toothpaste its brilliant white colour and is also used as a whitening agent. The European Food Safety Authority has classified titanium dioxide as no longer safe for consumption as a food additive (the classification was updated in 2021). France has banned it in food products. Nanoparticle forms of TiO2 used in some toothpastes have raised additional concerns about cellular uptake and mucosal absorption. Its use in toothpaste remains legal in most countries, but the trajectory of regulatory opinion is concerning.",
  },
  {
    name: "Microbeads (Polyethylene Particles)",
    badge: "Exfoliants",
    badgeColor: "bg-teal-900/60 text-teal-300",
    body: "Some whitening and deep-clean toothpastes contain tiny plastic beads (microbeads) as abrasive exfoliants. These have been documented to become trapped under the gum line, where they harbour bacteria and contribute to gum disease. Microbeads also enter water systems and accumulate in the food chain. They are banned in rinse-off cosmetics in many countries but their use in toothpaste is inconsistently regulated. Check your toothpaste ingredient list for polyethylene (PE) — if it is there, you are brushing with plastic.",
  },
];

export default function IsToothpasteHarmfulPage() {
  return (
    <>
      <Script id="schema-article-ith" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="schema-breadcrumb-ith" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="schema-faq-ith" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
            <a href="/blogs" className="text-[#d4af37] border-b border-[#d4af37] pb-0.5">Blog</a>
          </div>
          <a href="/shop" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Shop Now
          </a>
        </nav>

        <article className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 py-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li><a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Is Toothpaste Harmful?</li>
            </ol>
          </nav>

          <header className="mb-10">
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white bg-red-900/70 px-3 py-1 rounded-full">Health Alert</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mt-5">
              Is Toothpaste Actually Harmful?
            </h1>
            <p className="text-white/50 text-[15px] mt-3 leading-relaxed">
              The truth about SLS, fluoride, triclosan and other chemicals in your daily paste — and what your great-grandparents used instead.
            </p>
            <div className="flex items-center gap-4 mt-4 text-white/40 text-[12px]">
              <span>April 1, 2026</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <span>By Datanvala Team</span>
            </div>
          </header>

          <p className="text-white/75 text-[16px] leading-relaxed mb-6">
            You squeeze it onto your brush twice a day, every day of your life. You trust it to protect your teeth. But when was the last time you actually read the ingredients list on your toothpaste tube?
          </p>
          <p className="text-white/75 text-[16px] leading-relaxed mb-10">
            This article is not about fearmongering. It is about informed choice — understanding what you are putting in your mouth every morning, and whether there is a better way. The answer, as it turns out, may be the same one your ancestors used for 3,000 years.
          </p>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-5">
              6 Chemicals in Your Toothpaste Worth Knowing About
            </h2>
            <div className="flex flex-col gap-6">
              {chemicals.map((c, i) => (
                <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-display text-lg font-semibold text-white">{c.name}</h3>
                    <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded-full whitespace-nowrap ${c.badgeColor}`}>{c.badge}</span>
                  </div>
                  <p className="text-white/65 text-[14px] leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">What About &quot;Herbal&quot; and &quot;Ayurvedic&quot; Toothpastes?</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Many Indian consumers have switched to &quot;herbal&quot; or &quot;Ayurvedic&quot; toothpastes — Dabur, Patanjali, Vicco — believing they are safer. This is partially true. These products typically exclude SLS and triclosan. However, most still contain synthetic fluoride, artificial sweeteners, and titanium dioxide. They are also still delivered in a paste form that requires plastic packaging and chemical preservatives.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              The genuinely natural alternative is not a &quot;herbal toothpaste&quot; — it is fresh datun. A fresh <a href="/neem-datun" className="text-[#d4af37] hover:underline">neem datun stick</a> contains no SLS, no fluoride, no triclosan, no artificial sweeteners, no preservatives, no plastic. It is literally a fresh twig from a medicinal tree — the same thing your ancestors used and the same thing Ayurveda prescribes.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">The Science Behind Neem and Karanj Datun</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Multiple peer-reviewed studies have compared neem datun to conventional toothbrushes. A study published in the Journal of Periodontology found that neem twigs were equally effective as toothbrushes for plaque removal and were more effective for reducing gingival inflammation. The active compounds — nimbidin, nimbin and azadirachtin — have documented antibacterial activity against <em>Streptococcus mutans</em> (the primary cavity-causing bacterium) and <em>Porphyromonas gingivalis</em> (the primary gum disease bacterium).
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              <a href="/karanj-datun" className="text-[#d4af37] hover:underline">Karanj datun</a> similarly contains pongamol and arachidic acid — compounds with strong anti-inflammatory and antibacterial properties specifically beneficial for gum health. Unlike toothpaste, these compounds work without chemical carriers, foaming agents or preservatives. The stick itself is both the brush and the active cleaning agent. Discover more about Ayurvedic oral care principles on our <a href="/ayurvedic-oral-care" className="text-[#d4af37] hover:underline">Ayurvedic oral care guide</a>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">The Transition: How to Switch from Toothpaste to Datun</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Switching completely overnight is not necessary. Many people begin by replacing their morning toothpaste routine with datun and keeping toothpaste for the evening, before transitioning fully. Here is a practical approach:
            </p>
            <ol className="flex flex-col gap-3 list-none">
              {[
                "Start with neem datun in the morning — chew, brush and massage gums for 5–7 minutes.",
                "Use toothpaste in the evening if you feel uncomfortable going completely chemical-free immediately.",
                "Add oil pulling (sesame or coconut oil, 5–10 minutes) before datun for maximum benefit.",
                "After 30 days, most users report that they no longer want to go back to toothpaste.",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70 text-[15px] leading-relaxed">
                  <span className="text-[#d4af37] font-bold text-sm mt-0.5 flex-shrink-0">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-5">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <div key={i} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-5">
                  <h3 className="text-white font-semibold text-[15px] mb-2">{faq.name}</h3>
                  <p className="text-white/60 text-[14px] leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="mt-14 bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-white mb-3">Make the Switch Today</h2>
            <p className="text-white/55 text-[15px] mb-6">
              Fresh Neem and Karanj Datun — no SLS, no fluoride, no plastic. Just nature.
              <br />₹50 per pack of 5 sticks. Delivered from Bhavnagar.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20switch%20from%20toothpaste%20to%20natural%20datun.%20Please%20help%20me%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Order Chemical-Free Datun
              </a>
              <a href="/shop" className="flex items-center justify-center border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                See All Products
              </a>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-xl font-semibold text-white mb-5">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Neem Datun vs Toothbrush: Which is Better?", href: "/blogs/neem-vs-toothbrush" },
                { title: "Why Indians Used Datun for 1000+ Years", href: "/blogs/why-indians-used-datun" },
              ].map((post) => (
                <a key={post.href} href={post.href} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-4 hover:border-[#d4af37]/40 transition-colors group">
                  <p className="text-white/70 text-sm leading-snug group-hover:text-[#d4af37] transition-colors">{post.title} →</p>
                </a>
              ))}
            </div>
          </div>
        </article>

        <footer className="relative z-10 border-t border-[#d4af37]/10 py-8 px-6 md:px-10 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-[11px] tracking-widest">© 2026 Datanvala · Bhavnagar, Gujarat</span>
          <div className="flex gap-6 text-[11px] text-white/35">
            <a href="/" className="hover:text-[#d4af37] transition-colors">Home</a>
            <a href="/shop" className="hover:text-[#d4af37] transition-colors">Shop</a>
            <a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a>
          </div>
        </footer>
      </main>
    </>
  );
}
