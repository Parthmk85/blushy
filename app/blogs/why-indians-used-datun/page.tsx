import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Why Indians Used Datun for 1000+ Years – History of Ayurvedic Dental Care | Datanvala",
  description:
    "Discover the fascinating history of datun in India — from Vedic scriptures to Mughal courts to modern revival. Why did our ancestors know more about oral health than we do today?",
  keywords: [
    "why indians used datun",
    "history of datun india",
    "ayurvedic dental care history",
    "traditional indian dental care",
    "datun ancient india",
    "neem datun history",
    "ayurvedic toothbrush india history",
    "vedic oral care",
    "charaka samhita datun",
    "datun 1000 years",
    "ayurvedic lifestyle products",
    "herbal dental care india",
    "eco friendly toothbrush alternative",
  ],
  alternates: { canonical: "https://datanvala.com/blogs/why-indians-used-datun" },
  openGraph: {
    title: "Why Indians Used Datun for 1000+ Years | Datanvala Blog",
    description: "The fascinating history of datun — from Vedic texts to royal courts. Why ancient Indian oral care was ahead of its time.",
    url: "https://datanvala.com/blogs/why-indians-used-datun",
    type: "article",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Indians Used Datun for 1000+ Years: A History of Ayurvedic Dental Care",
  description: "The history of datun in India — from Vedic scriptures to Mughal courts to modern revival.",
  author: { "@type": "Organization", name: "Datanvala" },
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
  datePublished: "2026-04-08",
  dateModified: "2026-04-08",
  url: "https://datanvala.com/blogs/why-indians-used-datun",
  keywords: "datun history india, ayurvedic dental care, traditional indian oral care",
  inLanguage: "en-IN",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://datanvala.com/blogs" },
    { "@type": "ListItem", position: 3, name: "Why Indians Used Datun", item: "https://datanvala.com/blogs/why-indians-used-datun" },
  ],
};

export default function WhyIndiansUsedDatunPage() {
  return (
    <>
      <Script id="schema-article-wiud" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="schema-breadcrumb-wiud" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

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
              <li className="text-[#d4af37]">Why Indians Used Datun</li>
            </ol>
          </nav>

          <header className="mb-10">
            <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white bg-[#b8441a] px-3 py-1 rounded-full">History</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mt-5">
              Why Indians Used Datun for 1000+ Years
            </h1>
            <div className="flex items-center gap-4 mt-4 text-white/40 text-[12px]">
              <span>April 8, 2026</span>
              <span>·</span>
              <span>9 min read</span>
              <span>·</span>
              <span>By Datanvala Team</span>
            </div>
          </header>

          <p className="text-white/75 text-[16px] leading-relaxed mb-8">
            Archaeological evidence suggests that some form of chew stick was used for oral hygiene as far back as 3500 BCE in Mesopotamia. In India, the use of datun — medicinal chew sticks from neem, karanj, babool and other trees — has been documented in texts spanning over 3,000 years. So why did an entire civilisation rely on this practice? And why did they abandon it for plastic?
          </p>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">The Vedic Foundation: Charaka Samhita and Sushruta Samhita</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              The Charaka Samhita — one of the two foundational texts of Ayurveda, compiled approximately 400–200 BCE but based on knowledge stretching far earlier — devotes entire chapters to <em>Danta Dhavan</em> (tooth cleaning). Charaka describes the ideal datun in precise terms: the stick should be from a tree with tikta (bitter), kashaya (astringent) or katu (pungent) properties — all qualities possessed by neem and karanj.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Charaka specifies that datun should be the thickness of a finger and the length of 12 angulas (approximately 23 centimetres), fresh-cut each morning, and used on an empty stomach. The Sushruta Samhita — the surgical companion to Charaka — adds that datun should be used to clean not just teeth but the tongue and entire oral cavity, and that the practice maintains the freshness of the mouth, strength of the teeth and clarity of the voice.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              This is not folk wisdom — these are codified medical texts describing systematic oral healthcare protocols that predate the invention of the toothbrush by approximately 2,000 years.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">Which Trees Were Used, and Why?</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Ayurvedic texts list over 20 trees whose twigs are suitable for datun. The most commonly used were:
            </p>
            <ul className="flex flex-col gap-3 mb-4">
              {[
                { name: "Neem (Azadirachta indica)", desc: "The most widely used. Bitter (tikta) in taste, with powerful antibacterial, antifungal and astringent properties. Used for its ability to kill bacteria and strengthen gum tissue." },
                { name: "Karanj (Pongamia pinnata)", desc: "Prescribed specifically for gum disease. The bitter, pungent taste indicates strong kapha-pacifying properties. Used when gum inflammation, bleeding or loose teeth were present." },
                { name: "Babool / Kikar (Acacia nilotica)", desc: "Astringent and sweet. Known for strengthening tooth enamel and reducing sensitivity. Used in North India and described in Islamic Unani medicine as Miswak." },
                { name: "Khair (Acacia catechu)", desc: "Astringent and bitter. Used for gum tightening and cavity prevention. Also the source of Katha, used in paan." },
              ].map((tree) => (
                <li key={tree.name} className="bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-xl p-4">
                  <span className="text-[#d4af37] font-semibold text-sm block mb-1">{tree.name}</span>
                  <span className="text-white/60 text-sm leading-relaxed">{tree.desc}</span>
                </li>
              ))}
            </ul>
            <p className="text-white/70 text-[15px] leading-relaxed">
              The selection of tree was not arbitrary — it was based on the individual&apos;s Prakriti (constitutional type), the season, and specific oral health conditions. This was precision oral medicine.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">Datun Across Indian History: From Vedas to Mughals</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              The practice of datun spans every major period of Indian history. The Atharva Veda contains hymns referencing the use of medicinal sticks for teeth. Ancient Buddhist texts describe the Buddha instructing monks to use datun as part of their daily hygiene. Jain texts similarly prescribe datun for monks and laypeople.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Medieval travellers to India — including Ibn Battuta in the 14th century — noted with fascination that Indians cleaned their teeth with sticks each morning. Mughal court chronicles describe the emperor&apos;s daily routine beginning with neem datun. The practice was so ingrained in Indian culture that it survived religious, political and social upheavals for thousands of years.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              Colgate introduced the first commercially marketed toothbrush and toothpaste in India in the 1950s. Within a generation, the datun — a practice refined over millennia — was largely abandoned in urban areas. The speed of this shift was remarkable, driven by marketing rather than evidence.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">Why Our Ancestors&apos; Teeth Were Stronger</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              Archaeological examination of ancient Indian skeletal remains consistently shows remarkably healthy teeth — minimal decay, strong enamel and preserved jaw bone even in old age. In contrast, modern India has one of the highest rates of dental caries (tooth decay) and periodontal disease in the world. The shift in diet (sugar) is one factor, but the change in oral care methods is another.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              The comparison is stark: our ancestors used fresh medicinal sticks loaded with natural antibacterial compounds every morning, with no chemicals, no plastic and no corporate supply chain. We have replaced this with chemical pastes, plastic brushes and mouthwashes with alcohol — and our teeth are not better off for it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-4">The Modern Revival: Why Datun is Coming Back</h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-4">
              In the last decade, interest in datun has surged — driven by health-conscious consumers who are questioning the chemicals in their daily products, environmentalists concerned about plastic pollution, and people who have simply tried datun and noticed the difference. The global Miswak (Islamic equivalent of datun) movement has also brought renewed attention to the science of chew sticks.
            </p>
            <p className="text-white/70 text-[15px] leading-relaxed">
              Brands like Datanvala are at the forefront of making fresh, quality datun accessible to urban Indians who want the benefits of their ancestral oral care without compromise. Fresh-cut daily, hygienically packed and delivered to your door — this is <a href="/neem-datun" className="text-[#d4af37] hover:underline">natural neem datun</a> for the modern world. <a href="/buy-datun-bhavnagar" className="text-[#d4af37] hover:underline">Order fresh datun in Bhavnagar</a> and experience the difference that 5,000 years of wisdom makes.
            </p>
          </section>

          {/* CTA */}
          <div className="mt-14 bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-white mb-3">Reconnect with Ancient Wisdom</h2>
            <p className="text-white/55 text-[15px] mb-6">Fresh Neem and Karanj Datun — the same oral care our ancestors trusted. Now delivered to your door.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/919427764306?text=Hi!%20I%20read%20about%20the%20history%20of%20datun%20and%20want%20to%20order.%20Please%20help%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Shop Fresh Datun
              </a>
              <a href="/ayurvedic-oral-care" className="flex items-center justify-center border border-[#d4af37]/40 text-[#d4af37] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#d4af37]/10 transition-colors">
                Ayurvedic Oral Care Guide
              </a>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-xl font-semibold text-white mb-5">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Is Toothpaste Actually Harmful?", href: "/blogs/is-toothpaste-harmful" },
                { title: "Neem Datun vs Toothbrush: Which is Better?", href: "/blogs/neem-vs-toothbrush" },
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
