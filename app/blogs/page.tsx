import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Datanvala Blog – Ayurvedic Oral Care, Neem Datun & Natural Dental Tips",
  description:
    "Expert articles on Ayurvedic oral care, neem datun benefits, karanj datun for gum health, natural teeth whitening and why Indians used datun for 1000+ years. Learn, improve, order.",
  keywords: [
    "datun blog",
    "ayurvedic oral care blog",
    "neem datun benefits",
    "karanj datun gum health",
    "natural dental care india",
    "datun vs toothbrush",
    "is toothpaste harmful",
    "ayurvedic morning routine oral care",
    "why indians used datun",
    "herbal dental care",
    "improve oral hygiene naturally",
  ],
  alternates: { canonical: "https://datanvala.com/blogs" },
  openGraph: {
    title: "Datanvala Blog – Ayurvedic Oral Care & Natural Dental Tips",
    description: "Expert Ayurvedic oral care articles — datun benefits, natural dental tips and ancient Indian wisdom for modern oral health.",
    url: "https://datanvala.com/blogs",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://datanvala.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://datanvala.com/blogs" },
  ],
};

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Datanvala Blog",
  description: "Expert articles on Ayurvedic oral care, natural datun benefits and chemical-free dental health.",
  url: "https://datanvala.com/blogs",
  publisher: { "@type": "Organization", name: "Datanvala", url: "https://datanvala.com" },
};

const posts = [
  {
    slug: "neem-vs-toothbrush",
    title: "Neem Datun vs Toothbrush: Which is Better for Teeth?",
    excerpt: "A detailed comparison of traditional neem datun and modern plastic toothbrushes. Science, Ayurveda and real results — which one wins for your oral health?",
    readTime: "8 min",
    tag: "Comparison",
    tagColor: "#d4af37",
    date: "April 28, 2026",
  },
  {
    slug: "benefits-of-karanj-datun",
    title: "Top 7 Benefits of Karanj Datun for Gum Health",
    excerpt: "Karanj datun is Ayurveda's best-kept secret for gum healing. Discover the 7 scientifically-backed benefits of Pongamia chew sticks for your gums and teeth.",
    readTime: "7 min",
    tag: "Benefits",
    tagColor: "#2d663e",
    date: "April 22, 2026",
  },
  {
    slug: "ayurvedic-morning-routine",
    title: "Ayurvedic Morning Routine for Oral Care",
    excerpt: "How to build the perfect Ayurvedic morning oral care routine: datun, oil pulling, tongue scraping and more. Start your day the ancient way.",
    readTime: "6 min",
    tag: "Lifestyle",
    tagColor: "#2d663e",
    date: "April 15, 2026",
  },
  {
    slug: "why-indians-used-datun",
    title: "Why Indians Used Datun for 1000+ Years",
    excerpt: "The fascinating history of datun in India — from Ayurvedic scriptures to royal courts to modern revival. Why did our ancestors know better than we did?",
    readTime: "9 min",
    tag: "History",
    tagColor: "#b8441a",
    date: "April 8, 2026",
  },
  {
    slug: "is-toothpaste-harmful",
    title: "Is Toothpaste Actually Harmful?",
    excerpt: "SLS, fluoride, triclosan, artificial sweeteners — what are you really putting in your mouth every day? A close look at commercial toothpaste ingredients.",
    readTime: "10 min",
    tag: "Health",
    tagColor: "#b8441a",
    date: "April 1, 2026",
  },
];

export default function BlogsPage() {
  return (
    <>
      <Script id="schema-breadcrumb-blogs" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="schema-blog-list" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }} />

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
            <a href="/blogs" className="text-[#d4af37] border-b border-[#d4af37] pb-0.5">Blog</a>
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
              <li className="text-[#d4af37]">Blog</li>
            </ol>
          </nav>
        </div>

        {/* Hero */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-14 pb-14 text-center">
          <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold">— Knowledge & Wisdom —</span>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wide leading-tight mt-4">
            Datanvala Blog
          </h1>
          <p className="text-white/60 text-[16px] leading-relaxed mt-4 max-w-2xl mx-auto">
            Ayurvedic oral care insights, product deep-dives, ancient wisdom and modern science — everything you need to know about natural dental health.
          </p>
        </section>

        {/* Blog Grid */}
        <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <a
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group block bg-[#0a190f]/60 border border-[#d4af37]/15 rounded-2xl overflow-hidden hover:border-[#d4af37]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.06)]"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[10px] font-bold tracking-[0.15em] uppercase text-white px-3 py-1 rounded-full"
                      style={{ backgroundColor: post.tagColor + "cc" }}
                    >
                      {post.tag}
                    </span>
                    <span className="text-white/30 text-[11px]">{post.readTime} read</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-[#d4af37] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-white/55 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/30 text-[11px]">{post.date}</span>
                    <span className="text-[#d4af37] text-[11px] font-semibold tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                      Read More →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative z-10 bg-[#0a190f]/50 border-t border-[#d4af37]/10 py-14 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl font-semibold text-white mb-3">Ready to Make the Switch?</h2>
            <p className="text-white/55 text-[15px] mb-6 max-w-xl mx-auto">Order fresh Neem and Karanj Datun from Bhavnagar — delivered to your door.</p>
            <a
              href="https://wa.me/919427764306?text=Hi!%20I%20read%20your%20blog%20and%20want%20to%20try%20datun.%20Please%20help%20me%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#d4af37] text-[#051108] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
            >
              Shop Fresh Datun
            </a>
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
          </div>
        </footer>
      </main>
    </>
  );
}
