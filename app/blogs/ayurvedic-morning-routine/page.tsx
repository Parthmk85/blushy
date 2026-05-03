import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Ayurvedic Morning Routine for Oral Care – Step by Step Guide | Datanvala Blog",
  description:
    "Build the perfect Ayurvedic morning routine for oral care. Datun, oil pulling, tongue scraping and more. A step-by-step guide to natural dental health from ancient Indian wisdom.",
  keywords: [
    "ayurvedic morning routine oral care",
    "how to use neem datun daily",
    "ayurvedic oral care routine",
    "oil pulling morning routine",
    "tongue scraping ayurveda",
    "datun morning routine",
    "improve oral hygiene naturally",
    "herbal dental care routine",
    "natural toothbrush india routine",
    "chemical free oral care india",
    "traditional indian dental care",
    "neem datun online india",
  ],
  alternates: { canonical: "https://datanvala.com/blogs/ayurvedic-morning-routine" },
  openGraph: {
    title: "Ayurvedic Morning Routine for Oral Care | Datanvala Blog",
    description: "Step-by-step Ayurvedic morning oral care routine: datun, oil pulling, tongue scraping. Ancient wisdom for modern health.",
    url: "https://datanvala.com/blogs/ayurvedic-morning-routine",
    type: "article",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Ayurvedic Morning Routine for Oral Care – Step by Step Guide",
  description: "A complete step-by-step guide to building an Ayurvedic morning oral care routine using datun, oil pulling and tongue scraping.",
  author: { "@type": "Organization", name: "Datanvala" },
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
  datePublished: "2026-04-15",
  dateModified: "2026-04-15",
  url: "https://datanvala.com/blogs/ayurvedic-morning-routine",
  image: "https://datanvala.com/premium_datun.png",
  keywords: "ayurvedic morning routine, oral care, datun, oil pulling, tongue scraping",
  inLanguage: "en-IN",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://datanvala.com/blogs" },
    { "@type": "ListItem", position: 3, name: "Ayurvedic Morning Routine", item: "https://datanvala.com/blogs/ayurvedic-morning-routine" },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Ayurvedic Morning Routine for Oral Care",
  description: "Step-by-step Ayurvedic morning oral care routine using datun, oil pulling and tongue scraping.",
  totalTime: "PT20M",
  step: [
    { "@type": "HowToStep", name: "Wake up before sunrise", text: "Begin your routine before sunrise (Brahma Muhurta) when Vata energy supports mental clarity and detoxification." },
    { "@type": "HowToStep", name: "Drink water first", text: "Drink one glass of warm water to initiate digestion and oral hydration before beginning oral care." },
    { "@type": "HowToStep", name: "Tongue scraping", text: "Scrape the tongue from back to front 7–14 times using a copper or stainless steel tongue scraper to remove overnight Ama (toxins)." },
    { "@type": "HowToStep", name: "Oil pulling (Gandusha)", text: "Take 1–2 tablespoons of sesame or coconut oil and swish gently in the mouth for 5–15 minutes. Do not gargle. Spit into a bin (not sink)." },
    { "@type": "HowToStep", name: "Datun (Dant Dhavan)", text: "Chew the end of a fresh neem or karanj datun stick for 2–3 minutes until soft. Brush teeth and massage gums for 5–7 minutes." },
    { "@type": "HowToStep", name: "Rinse with warm water", text: "Rinse thoroughly with warm water. Avoid eating or drinking for at least 30 minutes after completing the routine." },
  ],
};

const steps = [
  {
    time: "5:00–5:30 AM",
    title: "Step 1: Wake Before Sunrise",
    body: "Ayurveda prescribes waking during Brahma Muhurta — approximately 96 minutes before sunrise. This period is characterised by elevated Vata energy which enhances mental clarity, memory and the body&apos;s natural detoxification processes. A morning oral care routine performed during this window is believed to be significantly more effective because the body is in its peak detoxification phase.",
  },
  {
    time: "5 minutes",
    title: "Step 2: Drink Warm Water",
    body: "Before touching anything for oral care, drink one glass of warm water. This rehydrates the mouth and throat after sleep-induced dryness, stimulates peristalsis (bowel movement) and begins priming the digestive fire (Agni). Adding a squeeze of fresh lemon enhances the alkalising effect. Avoid cold water — it constricts the digestive channels.",
  },
  {
    time: "3–5 minutes",
    title: "Step 3: Jihwa Nirlekhana (Tongue Scraping)",
    body: "Look at your tongue each morning and you will see a white or yellowish coating — this is Ama, the toxic residue produced by incomplete digestion overnight. Ayurveda recognises the tongue as a map of internal organ health. Using a copper tongue scraper (copper is antimicrobial), scrape from the back of the tongue to the tip in 7–14 firm strokes. Rinse the scraper between strokes. This removes bacteria, dead cells and metabolic waste that would otherwise be reabsorbed into the body when you swallow. It also dramatically improves taste perception.",
  },
  {
    time: "5–15 minutes",
    title: "Step 4: Gandusha (Oil Pulling)",
    body: "Oil pulling — or Gandusha — involves holding oil in the mouth and gently swishing it through teeth and around the gums. Use one to two tablespoons of cold-pressed sesame oil (traditional) or coconut oil (more accessible). The viscous oil acts like a magnet, drawing bacteria, plaque and toxins from between teeth, under the gum line and from the oral mucosa. After 5–15 minutes of swishing (do not gargle — it should remain in the mouth), spit the now-milky oil into a bin (not the sink, as it will clog drains over time). The oil will have changed consistency — this indicates it has absorbed bacteria and waste. Rinse with warm water.",
  },
  {
    time: "7–10 minutes",
    title: "Step 5: Dant Dhavan (Datun Brushing)",
    body: "This is the centrepiece of Ayurvedic oral care. Take a fresh neem or karanj datun stick. Rinse it under clean water. Chew one end gently for 2–3 minutes until the fibres soften and splay into a brush-like head. Use this natural brush to clean teeth surfaces with gentle circular motions, covering all surfaces — outer, inner and chewing faces. Then use the broad, flat brush head to gently massage the gums along the gum line. The chewing action itself releases medicinal compounds directly into the gum tissue. Finish by using the stick as a tongue cleaner if needed. Spit fibres and juice as you go.",
  },
  {
    time: "2 minutes",
    title: "Step 6: Final Rinse & Completion",
    body: "Rinse thoroughly with warm water. Avoid eating for at least 30 minutes to allow the medicinal compounds from your datun to continue working in your mouth. Ayurveda also recommends splashing cold water on the eyes and face at this stage to fully activate alertness. Your oral care routine is complete.",
  },
];

export default function AyurvedicMorningRoutinePage() {
  return (
    <>
      <Script id="schema-article-amr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="schema-breadcrumb-amr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="schema-howto-amr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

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
              <li className="text-[#d4af37]">Ayurvedic Morning Routine</li>
            </ol>
          </nav>

          <header className="mb-10">
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white bg-[#2d663e] px-3 py-1 rounded-full">Lifestyle</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mt-5">
              Ayurvedic Morning Routine for Oral Care: A Complete Guide
            </h1>
            <div className="flex items-center gap-4 mt-4 text-white/40 text-[12px]">
              <span>April 15, 2026</span>
              <span>·</span>
              <span>6 min read</span>
              <span>·</span>
              <span>By Datanvala Team</span>
            </div>
          </header>

          <p className="text-white/75 text-[16px] leading-relaxed mb-8">
            Ayurveda views oral health not as an isolated concern, but as a window into the health of your entire body. The morning oral care routine prescribed in the Charaka Samhita is a systematic process of detoxification, purification and nourishment — combining tongue scraping, oil pulling and datun brushing into a 20-minute ritual that sets the tone for the entire day. Here is exactly how to do it.
          </p>

          {/* Quick overview */}
          <div className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-6 mb-10">
            <h2 className="font-display text-lg font-semibold text-white mb-4">The Complete Routine at a Glance</h2>
            <div className="flex flex-col gap-2">
              {howToSchema.step.map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-[#d4af37] font-bold text-xs w-5 text-center">{i + 1}</span>
                  <span className="text-white/70">{s.name}</span>
                </div>
              ))}
            </div>
            <p className="text-white/35 text-[11px] mt-4">Total time: approximately 20–30 minutes</p>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-10">
            {steps.map((s, i) => (
              <section key={i}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[#d4af37] text-[11px] tracking-[0.2em] uppercase font-semibold bg-[#d4af37]/10 border border-[#d4af37]/20 px-3 py-1 rounded-full">{s.time}</span>
                </div>
                <h2 className="font-display text-xl md:text-2xl font-semibold text-white mb-3">{s.title}</h2>
                <p className="text-white/70 text-[15px] leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>

          {/* Pro tips */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-white mb-5">Pro Tips for Maximum Benefit</h2>
            <ul className="flex flex-col gap-4">
              {[
                "Use neem datun on days when you want strong antibacterial action and whitening focus, and karanj datun on days when your gums feel sensitive or swollen.",
                "Rotate between neem and karanj datun to get the full spectrum of Ayurvedic oral care benefits throughout the week.",
                "Perform oil pulling before datun brushing — the oil loosens biofilm and makes datun more effective at removing it.",
                "Do not spit oil into the sink — it will solidify and clog pipes. Always spit into a bin or outdoors.",
                "Keep your datun sticks moist and fresh. If they dry out, they lose potency. Our packs include moisture-control packaging.",
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70 text-[15px] leading-relaxed">
                  <span className="text-[#d4af37] mt-1 flex-shrink-0">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <div className="mt-14 bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-white mb-3">Start Your Ayurvedic Routine Today</h2>
            <p className="text-white/55 text-[15px] mb-6">Fresh Neem and Karanj Datun delivered from Bhavnagar. ₹50 per pack of 5.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20want%20to%20start%20an%20Ayurvedic%20morning%20routine.%20Please%20help%20me%20choose%20datun."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Order Fresh Datun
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
                { title: "Top 7 Benefits of Karanj Datun for Gum Health", href: "/blogs/benefits-of-karanj-datun" },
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
