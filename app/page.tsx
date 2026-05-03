"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Neem Datun",
    subtitle: "Pure & Natural",
    price: 50,
    mrp: 0,
    category: "neem",
    tag: "Best Seller",
    tagColor: "#d4af37",
    image: "/premium_neem.png",
    benefits: ["Kills 99% bacteria", "Whitens teeth", "Freshens breath"],
    qty: "Pack of 5 sticks",
  },
  {
    id: 2,
    name: "Karanj Datun",
    subtitle: "Traditional Healer",
    price: 50,
    mrp: 0,
    category: "karanj",
    tag: "Pure Ayurvedic",
    tagColor: "#2d663e",
    image: "/premium_karanj.png",
    benefits: ["Strengthens gums", "Nourishes roots", "Anti-inflammatory"],
    qty: "Pack of 5 sticks",
  },
  {
    id: 3,
    name: "Neem + Karanj Combo",
    subtitle: "Double Protection",
    price: 60,
    mrp: 0,
    category: "combo",
    tag: "Best Value",
    tagColor: "#b8441a",
    image: "/premium_datun.png",
    benefits: ["3 Neem + 3 Karanj", "Complete oral care", "Ayurvedic blend"],
    qty: "3 Neem + 3 Karanj",
  },
];

const categories = [
  { id: "all", label: "All Products" },
  { id: "neem", label: "Neem" },
  { id: "karanj", label: "Karanj" },
  { id: "combo", label: "Combos & Packs" },
];

const navLinks: [string, string][] = [
  ["Home", "#home"],
  ["Shop", "#shop"],
  ["Our Story", "#story"],
  ["Contact", "#contact"],
];

const features = [
  {
    icon: (
      <svg className="w-5 h-5 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Fresh Daily Cut",
    sub: "Maximum Freshness\nGuaranteed",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .85.504 1.593 1.236 1.96l.538.269m-5.774-7.943c.251.023.501.05.75.082M14.25 3.104c.251.023.501.05.75.082M3 3l18 18" />
      </svg>
    ),
    title: "Chemical Free",
    sub: "100% Natural &\nAyurvedic",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Hygienically Packed",
    sub: "With Care &\nPurity",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: "Fast Delivery",
    sub: "Free in Bhavnagar\nOut of City Charges Apply",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "100% Satisfaction",
    sub: "Trusted by 10K+\nHappy Customers",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [cNaam, setCNaam] = useState("");
  const [cContact, setCContact] = useState("");
  const [cMsg, setCMsg] = useState("");

  function sendToWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text = `*DATAN Website Inquiry*%0A%0A*Naam:* ${encodeURIComponent(cNaam)}%0A*Contact:* ${encodeURIComponent(cContact)}%0A*Message:* ${encodeURIComponent(cMsg)}`;
    window.open(`https://wa.me/919427764306?text=${text}`, "_blank");
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main className="relative bg-[#051108] text-white selection:bg-[#d4af37] selection:text-black">

      {/* Fixed Global Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a190f] backdrop-blur-xl border-b border-[#d4af37]/15 shadow-lg" : ""
      }`}>
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-4 md:px-10 py-3">
          <a href="#home" className="flex flex-col -mt-1">
            <span className="font-display text-white font-bold text-2xl tracking-[0.08em] leading-none">Blushy Datan</span>
            <span className="text-[#d4af37] text-[10px] tracking-[0.15em] font-medium mt-1">Back to Our Roots</span>
          </a>

          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map(([item, href]) => (
              <a
                key={item}
                href={href}
                className="text-sm font-medium transition-colors hover:text-[#d4af37] text-white/80"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#shop" className="bg-[#d4af37] text-[#051108] text-xs md:text-sm px-5 md:px-8 py-2.5 md:py-3 rounded-full hover:bg-white transition-all duration-300 font-semibold tracking-wide">
              Shop Now
            </a>
          </div>
        </div>

      </nav>

      {/* Fixed Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/mountain_bg.png')" }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#13301a]/40 via-[#051108]/85 to-[#030904] pointer-events-none" />
      <div className="fixed top-[10%] left-[20%] w-[40vw] h-[40vw] bg-[#d4af37] rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />
      <div className="fixed bottom-[20%] right-[10%] w-[50vw] h-[50vw] bg-[#2d663e] rounded-full blur-[200px] opacity-[0.08] pointer-events-none" />

      {/* -- HERO SECTION -- */}
      <section id="home" className="relative z-10 flex flex-col min-h-screen max-w-screen-2xl mx-auto">

        {/* Announcement bar */}
        <div className="flex justify-center w-full pt-24 px-4">
          <div className="bg-[#122617]/50 backdrop-blur-md border border-[#d4af37]/20 rounded-full px-6 py-1.5 flex items-center gap-3 shadow-2xl">
          <span className="text-[10px] text-[#e8e4c9] font-medium tracking-[0.2em] uppercase">100% Natural • Chemical Free • Ayurvedic Trusted</span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col justify-between pt-6 pb-0">
          <div className="relative w-full flex-1 flex flex-col items-center justify-center mt-4">

            {/* Side Cards — desktop only */}
            <div className="hidden lg:flex absolute inset-0 w-full max-w-[1400px] mx-auto items-center justify-between px-4 lg:px-10 z-20 pointer-events-none">

              {/* Neem Card — organic leaf blob */}
              <div className="group cursor-pointer pointer-events-auto flex flex-col items-center w-48 xl:w-60">
                <div
                  className="relative transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "drop-shadow(0 0 18px rgba(212,175,55,0.22)) drop-shadow(0 0 6px rgba(212,175,55,0.12))" }}
                >
                  <div
                    className="relative w-48 h-52 xl:w-56 xl:h-60 overflow-hidden transition-all duration-700"
                    style={{ borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%" }}
                  >
                    <Image src="/premium_neem.png" alt="Neem Leaves" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/60 via-[#051108]/10 to-transparent" />
                    {/* Inner gold shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute top-3 -right-2 w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center shadow-lg z-10">
                    <svg className="w-4 h-4 text-[#051108]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 8C8 10 5.9 16.17 3.82 21h1.8L8 19c1.75-1.48 3.95-2.5 6.5-2.5 4.42 0 8-3.58 8-8V3l-5.5 5z"/>
                    </svg>
                  </div>
                </div>
                <div className="mt-5 flex flex-col items-center text-center">
                  <span className="text-[#d4af37]/60 text-[9px] tracking-[0.3em] uppercase italic font-light mb-1">Azadirachta indica</span>
                  <h3 className="font-display text-2xl xl:text-3xl font-semibold text-white tracking-[0.15em] uppercase leading-none">Neem</h3>
                  <div className="flex items-center gap-2 mt-2 mb-3">
                    <div className="h-px w-6 bg-[#d4af37]/40" />
                    <div className="w-1 h-1 rounded-full bg-[#d4af37]/60" />
                    <div className="h-px w-6 bg-[#d4af37]/40" />
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {["Antibacterial", "Whitens", "Anti-fungal"].map(tag => (
                      <span key={tag} className="text-[9px] tracking-widest uppercase text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-2.5 py-0.5 font-medium group-hover:bg-[#d4af37]/20 transition-colors duration-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Karanj Card — different organic blob */}
              <div className="group cursor-pointer pointer-events-auto flex flex-col items-center w-48 xl:w-60">
                <div
                  className="relative transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "drop-shadow(0 0 18px rgba(45,102,62,0.30)) drop-shadow(0 0 6px rgba(212,175,55,0.08))" }}
                >
                  <div
                    className="relative w-48 h-52 xl:w-56 xl:h-60 overflow-hidden transition-all duration-700"
                    style={{ borderRadius: "44% 56% 65% 35% / 55% 48% 52% 45%" }}
                  >
                    <Image src="/premium_karanj.png" alt="Karanj Leaves" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/60 via-[#051108]/10 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-tl from-[#2d663e]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>
                  <div className="absolute top-3 -right-2 w-8 h-8 rounded-full bg-[#2d663e] flex items-center justify-center shadow-lg z-10 group-hover:bg-[#d4af37] transition-colors duration-500">
                    <svg className="w-4 h-4 text-white group-hover:text-[#051108] transition-colors duration-500" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                </div>
                <div className="mt-5 flex flex-col items-center text-center">
                  <span className="text-[#d4af37]/60 text-[9px] tracking-[0.3em] uppercase italic font-light mb-1">Pongamia pinnata</span>
                  <h3 className="font-display text-2xl xl:text-3xl font-semibold text-white tracking-[0.15em] uppercase leading-none">Karanj</h3>
                  <div className="flex items-center gap-2 mt-2 mb-3">
                    <div className="h-px w-6 bg-[#d4af37]/40" />
                    <div className="w-1 h-1 rounded-full bg-[#d4af37]/60" />
                    <div className="h-px w-6 bg-[#d4af37]/40" />
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {["Gum Healer", "Anti-inflam", "Nourishing"].map(tag => (
                      <span key={tag} className="text-[9px] tracking-widest uppercase text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full px-2.5 py-0.5 font-medium group-hover:bg-[#d4af37]/20 transition-colors duration-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Center Hero */}
            <div className="w-[70%] sm:w-[55%] md:w-[45%] lg:w-[38%] flex flex-col items-center gap-4 relative z-30">
              {/* Top oval — datun sticks */}
              <div className="relative w-full max-w-[320px] h-[22vh] min-h-[160px] rounded-full overflow-hidden border-2 border-[#d4af37]/30 shadow-[0_0_40px_rgba(212,175,55,0.06)]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/60 via-transparent to-transparent z-10" />
                <Image src="/premium_datun.png" alt="Datun Sticks" fill className="object-cover" style={{ objectPosition: "center 70%" }} priority />
              </div>
              {/* Bottom oval — girl */}
              <div className="relative w-full max-w-[320px] h-[22vh] min-h-[160px] rounded-full overflow-hidden border-2 border-[#d4af37]/30 shadow-[0_0_40px_rgba(212,175,55,0.06)] bg-[#0d2415]">
                <Image src="/smiling_indian_girl.png" alt="Naturally Whiter Teeth" fill className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/80 via-[#051108]/20 to-transparent z-10 pointer-events-none" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 whitespace-nowrap">
                  <div className="h-px w-8 bg-[#d4af37]/50" />
                  <span className="text-[#d4af37] text-[9px] tracking-[0.25em] uppercase font-semibold drop-shadow-md">Naturally Whiter Teeth</span>
                  <div className="h-px w-8 bg-[#d4af37]/50" />
                </div>
              </div>
            </div>
          </div>

          {/* Features Banner */}
          <div className="w-full relative z-40 bg-[#0a190f]/95 backdrop-blur-xl border-t border-[#d4af37]/20 pt-8 pb-6 px-6 mt-8">
            <div className="max-w-7xl mx-auto flex flex-wrap items-start justify-center lg:justify-between gap-y-10 gap-x-4">
              {features.map((f, index) => (
                <div key={index} className="flex items-center gap-4 w-full sm:w-[45%] lg:w-auto lg:flex-1 py-1">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#112a18] border border-[#d4af37]/30 flex items-center justify-center">
                    {f.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-semibold tracking-wide mb-1">{f.title}</span>
                    <span className="text-white/60 text-[11px] leading-snug whitespace-pre-line font-medium">{f.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -- SHOP SECTION -- */}
      <section id="shop" className="relative z-10 bg-[#051108]">

        {/* Shop Header */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-10 pt-14 pb-8 flex flex-col items-center text-center">
          <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3">
            -- Our Collection --
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-wide leading-tight">
            The Datan Shop
          </h2>
          <p className="text-white/50 text-sm tracking-widest mt-3 max-w-md leading-relaxed">
            Handpicked, freshly cut and hygienically packed.<br />Choose your natural oral care ritual.
          </p>
          <div className="flex items-center gap-4 mt-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
            <svg className="w-4 h-4 text-[#d4af37]/70" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
          </div>
        </div>

        {/* Category Filter */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-10 flex items-center justify-center gap-3 pb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={"text-xs tracking-[0.15em] uppercase font-semibold px-6 py-2.5 rounded-full border transition-all duration-300 " +
                (activeCategory === cat.id
                  ? "bg-[#d4af37] text-[#051108] border-[#d4af37]"
                  : "bg-transparent text-white/60 border-white/20 hover:border-[#d4af37]/50 hover:text-white")}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-10 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group relative bg-[#0a190f]/60 backdrop-blur-sm border border-[#d4af37]/15 rounded-2xl overflow-hidden hover:border-[#d4af37]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)]"
              >
                <div
                  className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase text-white"
                  style={{ backgroundColor: product.tagColor + "cc" }}
                >
                  {product.tag}
                </div>

                <div className="relative h-56 bg-gradient-to-b from-[#0d2415] to-[#051108] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/60 via-transparent to-transparent z-10" />
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <p className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase font-semibold mb-1">
                    {product.subtitle}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white tracking-wide mb-1">
                    {product.name}
                  </h3>
                  <p className="text-white/40 text-[11px] tracking-widest mb-4">{product.qty}</p>

                  <ul className="flex flex-col gap-1.5 mb-5">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-white/70 text-[12px]">
                        <span className="w-1 h-1 rounded-full bg-[#d4af37] flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-white text-xl font-bold">₹{product.price}</span>
                    {product.mrp > 0 && (
                      <span className="text-white/35 text-sm line-through">₹{product.mrp}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`https://wa.me/919427764306?text=${encodeURIComponent(`Hi! I want to buy *${product.name}* (${product.qty}) for ₹${product.price}. Please confirm my order.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-center bg-[#d4af37] text-[#051108] hover:bg-white transition-all duration-300"
                    >
                      Buy Now
                    </a>
                    <a
                      href="tel:+919427764306"
                      className="flex-1 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-center border border-white/20 text-white/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
                    >
                      Call Now
                    </a>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Trust Strip */}
        <div className="border-t border-[#d4af37]/15 bg-[#0a190f]/80 backdrop-blur-xl py-6 px-6">
          <div className="max-w-screen-2xl mx-auto flex flex-wrap items-center justify-center lg:justify-between gap-6">
            {[
              { label: "Free Delivery", sub: "Orders above Rs.499" },
              { label: "100% Natural", sub: "Chemical Free" },
              { label: "Freshly Cut", sub: "Daily Harvest" },
              { label: "Easy Returns", sub: "7-day policy" },
              { label: "10,000+", sub: "Happy Customers" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center min-w-[100px]">
                <span className="text-[#d4af37] text-sm font-bold tracking-wide">{item.label}</span>
                <span className="text-white/40 text-[11px] tracking-widest mt-0.5">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ══ OUR STORY SECTION ══ */}
      <section id="story" className="relative z-10 bg-[#051108] min-h-screen flex flex-col justify-center">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-24">

          {/* Section label */}
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3">— Our Story —</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wide leading-tight">
              Maa Ki Muskaan Se
              <br />
              <span className="text-[#d4af37] italic">Shuru Hua Safar</span>
            </h2>
            <div className="flex items-center gap-4 mt-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
              <svg className="w-4 h-4 text-[#d4af37]/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
            </div>
          </div>

          {/* Story content */}
          <div className="space-y-12">

            {/* Block 1 — The Fall */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-[#1a0a0a] border border-[#d4af37]/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl text-white font-semibold mb-3 tracking-wide">Jab Maa Ke Saare Daant Toot Gaye…</h3>
                <p className="text-white/65 leading-relaxed text-[15px]">
                  Meri maa ke daant ek-ek karke girne lage the. Koi dard nahi, koi warning nahi — bas ek subah uthke dekha toh
                  pata chala ki aaj phir ek daant kamzor ho gaya. Unki gums itni weak ho gayi thi ki doctor ne bhi haath khada
                  kar diya tha. Unhone kaha tha —
                </p>
                <blockquote className="mt-4 pl-5 border-l-2 border-[#d4af37]/50">
                  <p className="text-[#e8e4c9]/80 italic text-[15px] leading-relaxed">
                    &ldquo;Gums ek baar kharab ho jaayein toh wapas theek nahi hoti. Iska koi permanent ilaaj nahi hai.
                    Sirf artificial daant lagwa lo.&rdquo;
                  </p>
                  <span className="text-white/30 text-[11px] tracking-widest uppercase mt-2 block">— Doctor ka verdict</span>
                </blockquote>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

            {/* Block 2 — The Search */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-[#0d1f12] border border-[#d4af37]/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl text-white font-semibold mb-3 tracking-wide">Purani Dadi-Naani Ki Raah</h3>
                <p className="text-white/65 leading-relaxed text-[15px]">
                  Humne sab try kiya — toothpaste, mouthwash, gel, tablets. Sab kuch. Kuch farak nahi pada. Phir ek din
                  humari dadi ne kaha — <span className="text-[#e8e4c9] font-medium">&ldquo;Pehle ke log datun karte the, unke daant kabhi nahi girte the.&rdquo;</span>
                  <br /><br />
                  Uss waqt hume nahi pata tha ki yeh ek saath baat hamari zindagi badal degi. Humne bazaar se neem aur
                  karanj ki datun lana shuru kiya. Koi chemical nahi, koi additive nahi — sirf prakriti ka tukda.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

            {/* Block 3 — The Miracle */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-[#0d1f12] border border-[#d4af37]/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl text-white font-semibold mb-3 tracking-wide">Jo Doctor Ne Socha Bhi Nahi Tha, Woh Ho Gaya</h3>
                <p className="text-white/65 leading-relaxed text-[15px]">
                  Hafte beet gaye, phir mahine. Dheere-dheere maa ki gums mein thodi jaan aane lagi. Jo doctor ne kaha tha ki
                  <em className="text-white/80"> &ldquo;kabhi theek nahi hongi&rdquo;</em> — woh gums ab heal ho rahi thi. Dard kam hua, sujan utri,
                  aur unka chehra phir se muskuraane laga.
                </p>
                <div className="mt-5 bg-[#0d2415]/70 border border-[#d4af37]/20 rounded-xl px-6 py-4">
                  <p className="text-[#e8e4c9] text-[15px] leading-relaxed italic">
                    &ldquo;Aaj maa ke gums theek ho rahe hain — sirf ek chiz ki wajah se. Wo chiz jo hamesha se hamaare
                    paas thi, bas hum bhool gaye the. Datun.&rdquo;
                  </p>
                  <span className="text-[#d4af37] text-[11px] tracking-widest uppercase mt-3 block font-semibold">— Founder, DATAN</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

            {/* Block 4 — The Mission */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-[#0d1f12] border border-[#d4af37]/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl text-white font-semibold mb-3 tracking-wide">Yeh Sirf Business Nahi, Ek Zimmedari Hai</h3>
                <p className="text-white/65 leading-relaxed text-[15px]">
                  Hum chahte hain ki har ghar mein ek baar phir se datun wapas aaye. Chemical-free, freshly cut, hygienically
                  packed — yahi DATAN ka vaada hai. Kyunki agar maa ke gums theek ho sakte hain, toh shayad aur bhi
                  hazaron logon ki zindagi badal sakti hai.
                  <br /><br />
                  Prakriti ne jo diya hai, usse wapas apnao.
                </p>
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 mt-5 bg-[#d4af37] text-[#051108] text-xs font-bold tracking-[0.15em] uppercase px-7 py-3 rounded-full hover:bg-white transition-all duration-300"
                >
                  Shop Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ CONTACT SECTION ══ */}
      <section id="contact" className="relative z-10 bg-[#030904] border-t border-[#d4af37]/10">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-24">

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-14">
            <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3">— Get In Touch —</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wide leading-tight">
              Humse Baat Karo
            </h2>
            <p className="text-white/40 text-sm mt-4 max-w-sm leading-relaxed tracking-wide">
              Koi sawaal ho, feedback ho, ya sirf datun ke baare mein curiosity ho — hum yahaan hain.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
              <svg className="w-4 h-4 text-[#d4af37]/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
            </div>
          </div>

          {/* Contact form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Left — form */}
            <form className="flex flex-col gap-5" onSubmit={sendToWhatsApp}>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold">Aapka Naam</label>
                <input
                  type="text"
                  required
                  value={cNaam}
                  onChange={(e) => setCNaam(e.target.value)}
                  placeholder="Jaise: Ravi Kumar"
                  className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#d4af37]/60 transition-colors duration-300"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold">Email / Phone</label>
                <input
                  type="text"
                  required
                  value={cContact}
                  onChange={(e) => setCContact(e.target.value)}
                  placeholder="email@example.com ya 98XXXXXXXX"
                  className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#d4af37]/60 transition-colors duration-300"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold">Aapka Message</label>
                <textarea
                  rows={4}
                  required
                  value={cMsg}
                  onChange={(e) => setCMsg(e.target.value)}
                  placeholder="Kuch bhi poochho..."
                  className="bg-[#0a190f]/60 border border-[#d4af37]/20 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#d4af37]/60 transition-colors duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-bold tracking-[0.15em] uppercase px-8 py-3.5 rounded-full hover:bg-[#1ebe5d] transition-all duration-300 mt-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Par Bhejo
              </button>
            </form>

            {/* Right — info */}
            <div className="flex flex-col gap-8 justify-center">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">Email</p>
                  <a href="mailto:parthmk85@gmail.com" className="text-white/70 text-sm hover:text-[#d4af37] transition-colors">parthmk85@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">WhatsApp</p>
                  <a href="https://wa.me/919427764306" target="_blank" rel="noopener noreferrer" className="text-white/70 text-sm hover:text-[#d4af37] transition-colors">+91 94277 64306</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0d2415] border border-[#d4af37]/25 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#d4af37]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#d4af37] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">Location</p>
                  <p className="text-white/70 text-sm leading-relaxed">2067B, Street No-8, Akshardham-2,<br />Kaliyabid, Bhavnagar, Gujarat</p>
                </div>
              </div>
            </div>

          </div>

          {/* Footer note */}
          <div className="mt-16 pt-8 border-t border-[#d4af37]/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-white/25 text-[11px] tracking-widest uppercase">© 2026 DATAN · All Rights Reserved</span>
            <span className="text-white/25 text-[11px] tracking-widest">Back to Our Roots · Made with ♥ in India</span>
          </div>

        </div>
      </section>
    </main>
  );
}
