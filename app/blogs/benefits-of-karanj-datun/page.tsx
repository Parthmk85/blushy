import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Top 7 Benefits of Karanj Datun for Gum Health | Datanvala Blog",
  description:
    "Discover the top 7 scientifically-backed benefits of Karanj Datun (Pongamia chew sticks) for gum health. Strengthen gums, reduce bleeding, fight inflammation and prevent cavities naturally.",
  keywords: [
    "benefits of karanj datun for gums",
    "karanj datun benefits",
    "karanj datun gum health",
    "organic karanj datun sticks",
    "strengthen gums naturally",
    "karanj datun anti inflammatory",
    "pongamia chew sticks benefits",
    "herbal datun for gums",
    "ayurvedic toothbrush alternative india",
    "natural gum healer india",
    "improve oral hygiene naturally",
    "prevent cavities ayurvedic way",
  ],
  alternates: { canonical: "https://datanvala.com/blogs/benefits-of-karanj-datun" },
  openGraph: {
    title: "Top 7 Benefits of Karanj Datun for Gum Health | Datanvala Blog",
    description: "Karanj Datun is Ayurveda's best gum healer. Discover 7 proven benefits for stronger, healthier gums.",
    url: "https://datanvala.com/blogs/benefits-of-karanj-datun",
    type: "article",
    images: [{ url: "/premium_karanj.png", width: 1200, height: 630, alt: "Karanj Datun benefits for gum health" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Top 7 Benefits of Karanj Datun for Gum Health",
  description: "Discover the 7 scientifically-backed benefits of Karanj Datun (Pongamia chew sticks) for stronger, healthier gums.",
  author: { "@type": "Organization", name: "Datanvala" },
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
  datePublished: "2026-04-22",
  dateModified: "2026-04-22",
  url: "https://datanvala.com/blogs/benefits-of-karanj-datun",
  image: "https://datanvala.com/premium_karanj.png",
  keywords: "karanj datun benefits, gum health, ayurvedic oral care",
  inLanguage: "en-IN",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://datanvala.com/blogs" },
    { "@type": "ListItem", position: 3, name: "Benefits of Karanj Datun", item: "https://datanvala.com/blogs/benefits-of-karanj-datun" },
  ],
};

const benefits = [
  {
    num: "01",
    title: "Reduces Gum Inflammation",
    body: "Gum inflammation (gingivitis) is the first stage of gum disease and affects the majority of adults. Karanj bark contains karanjin — a flavonoid with proven anti-inflammatory properties that target the cytokines responsible for gum swelling. Unlike over-the-counter mouthwashes that mask inflammation, karanj works at the root cause. Studies on Pongamia pinnata extracts show significant reduction in gum inflammation markers within 4–6 weeks of daily use.",
  },
  {
    num: "02",
    title: "Stops Bleeding Gums",
    body: "Bleeding gums are a sign of weakened gum tissue and underlying inflammation. Many people dismiss bleeding as \"normal\" — it is not. Karanj datun strengthens the delicate capillaries within gum tissue while its antibacterial compounds eliminate the bacteria driving the inflammation. Most users report a significant reduction in gum bleeding within 2–3 weeks. This is one of the most immediate and noticeable benefits that new karanj datun users report.",
  },
  {
    num: "03",
    title: "Deep Root Nourishment",
    body: "The most significant difference between karanj datun and toothpaste is where the medicinal compounds end up. Toothpaste is rinsed away. Karanj datun — used as both a chew stick and brush — delivers its active compounds directly to the gum line and tooth roots through prolonged contact. This direct delivery system nourishes the periodontal ligament, which anchors your teeth in place. Strong periodontal fibres mean your teeth stay fixed in the jawbone even as you age.",
  },
  {
    num: "04",
    title: "Natural Cavity Prevention",
    body: "Karanj contains several alkaloids — including pongamol and karanjin — that create an inhospitable environment for Streptococcus mutans (the bacteria responsible for tooth decay). These compounds are not rinsed away quickly; they adhere to the tooth surface and continue working after brushing. This sustained protection against cavity-causing bacteria is something no commercial toothpaste can replicate. It is the difference between prevention through chemistry versus a tool being used and put away.",
  },
  {
    num: "05",
    title: "Strengthens Gum Tissue",
    body: "Unlike neem datun — which excels at surface antibacterial action — karanj datun penetrates gum tissue to stimulate collagen production. Collagen is the structural protein that gives gums their firmness and resilience. As we age, gum collagen degrades, leading to recession and loose teeth. The bioactive compounds in karanj bark have been shown to promote gingival fibroblast activity (the cells that produce collagen), effectively rebuilding gum tissue from within.",
  },
  {
    num: "06",
    title: "Fights Bad Breath at the Source",
    body: "Bad breath (halitosis) has two primary causes: bacteria and poor gum health. Both are addressed by karanj datun. The antibacterial compounds eliminate odour-causing bacteria that produce hydrogen sulphide and other volatile sulphur compounds. Simultaneously, healthier gums mean fewer pockets where anaerobic bacteria (which thrive without oxygen and produce the worst odours) can establish colonies. The result is genuinely fresh breath — not masking odour with mint or alcohol but eliminating the cause.",
  },
  {
    num: "07",
    title: "Supports a Healthy Oral Microbiome",
    body: "The human mouth contains over 700 species of bacteria — most of them beneficial. Commercial antibacterial mouthwashes and SLS-laden toothpastes disrupt this microbiome indiscriminately, killing helpful bacteria along with harmful ones. This can lead to microbiome imbalance, making the mouth more vulnerable to pathogenic bacterial overgrowth. Karanj datun&apos;s targeted action against specific harmful bacteria while preserving the beneficial oral flora is a crucial advantage for long-term oral health.",
  },
];

export default function BenefitsOfKaranjDatunPage() {
  return (
    <>
      <Script id="schema-article-bkd" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="schema-breadcrumb-bkd" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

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
            <a href="/karanj-datun" className="text-white/70 hover:text-[#d4af37] transition-colors">Karanj Datun</a>
            <a href="/blogs" className="text-[#d4af37] border-b border-[#d4af37] pb-0.5">Blog</a>
          </div>
          <a href="/shop" className="bg-[#d4af37] text-[#051108] text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors">
            Shop Now
          </a>
        </nav>

        <article className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 py-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[11px] text-white/40">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors">Home</a></li>
              <li className="text-white/20">/</li>
              <li><a href="/blogs" className="hover:text-[#d4af37] transition-colors">Blog</a></li>
              <li className="text-white/20">/</li>
              <li className="text-[#d4af37]">Benefits of Karanj Datun</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white bg-[#2d663e] px-3 py-1 rounded-full">Benefits</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mt-5">
              Top 7 Benefits of Karanj Datun for Gum Health
            </h1>
            <div className="flex items-center gap-4 mt-4 text-white/40 text-[12px]">
              <span>April 22, 2026</span>
              <span>·</span>
              <span>7 min read</span>
              <span>·</span>
              <span>By Datanvala Team</span>
            </div>
          </header>

          {/* Intro */}
          <p className="text-white/75 text-[16px] leading-relaxed mb-6">
            If neem datun is the antibacterial champion of Ayurvedic oral care, then <a href="/karanj-datun" className="text-[#d4af37] hover:underline">karanj datun</a> is the gum specialist. Pongamia pinnata — known as Karanj or Indian Beech — has been described in the Charaka Samhita and Ashtanga Hridayam as the premier herb for gum and periodontal health. Modern research is catching up to what Ayurveda has known for millennia. Here are the 7 most important benefits of karanj datun for gum health.
          </p>

          {/* Benefits List */}
          <div className="flex flex-col gap-8 mt-10">
            {benefits.map((b) => (
              <section key={b.num}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#d4af37] font-bold text-xl font-display">{b.num}</span>
                  <h2 className="font-display text-xl md:text-2xl font-semibold text-white">{b.title}</h2>
                </div>
                <p className="text-white/70 text-[15px] leading-relaxed">{b.body}</p>
              </section>
            ))}
          </div>

          {/* Conclusion */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">The Bottom Line</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              For anyone dealing with gum disease, bleeding gums, bad breath or simply wanting to <strong className="text-white">strengthen gums naturally</strong>, karanj datun is the most powerful natural tool available. It is not a supplement or an add-on — used daily, it is a complete gum care system rooted in 5,000 years of Ayurvedic wisdom and increasingly validated by modern periodontal research.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              Combine it with our <a href="/neem-datun" className="text-[#d4af37] hover:underline">neem datun</a> for a complete antibacterial + gum-healing oral care ritual — the same system our ancestors used to maintain strong, healthy teeth well into old age.
            </p>
          </section>

          {/* CTA */}
          <div className="mt-14 bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-white mb-3">Buy Fresh Karanj Datun Today</h2>
            <p className="text-white/55 text-[15px] mb-6">₹50 for a pack of 5 sticks. Free delivery in Bhavnagar.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20read%20about%20karanj%20datun%20benefits%20and%20want%20to%20order.%20Please%20help%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Buy Karanj Datun – ₹50
              </a>
              <a href="/karanj-datun" className="flex items-center justify-center border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                Product Details →
              </a>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-14">
            <h2 className="font-display text-xl font-semibold text-white mb-5">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Neem Datun vs Toothbrush: Which is Better?", href: "/blogs/neem-vs-toothbrush" },
                { title: "Ayurvedic Morning Routine for Oral Care", href: "/blogs/ayurvedic-morning-routine" },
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
