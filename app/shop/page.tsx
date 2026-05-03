"use client";

import Image from "next/image";
import { useState } from "react";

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

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#051108] text-white selection:bg-[#d4af37] selection:text-black">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[10%] w-[60vw] h-[60vw] bg-[#d4af37] rounded-full blur-[200px] opacity-[0.04]" />
        <div className="absolute bottom-0 right-[5%] w-[50vw] h-[50vw] bg-[#2d663e] rounded-full blur-[180px] opacity-[0.07]" />
      </div>

      {/* ── Announcement Bar ── */}
      <div className="relative z-10 flex justify-center w-full pt-4 px-4">
        <div className="bg-[#122617]/50 backdrop-blur-md border border-[#d4af37]/20 rounded-full px-6 py-1.5 flex items-center gap-3 shadow-2xl">
          <svg className="w-4 h-4 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
          </svg>
          <span className="text-[10px] text-[#e8e4c9] font-medium tracking-[0.2em] uppercase">
            Free Delivery in Bhavnagar • Out of City: Delivery Charges Apply • 100% Natural
          </span>
          <svg className="w-4 h-4 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
          </svg>
        </div>
      </div>

      {/* ── Navbar ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-10 py-3 mt-1 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <a href="/" className="flex flex-col -mt-1">
          <span className="font-display text-white font-bold text-2xl tracking-[0.08em] leading-none">Blushy Datan</span>
          <span className="text-[#d4af37] text-[10px] tracking-[0.15em] font-medium mt-1">Back to Our Roots</span>
        </a>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-12">
          {["Home", "Shop", "Our Story", "Benefits", "Blog", "Contact"].map((item, i) => (
            <a
              key={item}
              href={item === "Home" ? "/" : "#"}
              className={`text-sm font-medium transition-colors hover:text-[#d4af37] ${
                i === 1 ? "text-[#d4af37] border-b border-[#d4af37] pb-1" : "text-white/80"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+919427764306"
            className="text-xs font-bold tracking-wide px-5 py-2 rounded-full border border-white/20 text-white/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
          >
            Call Now
          </a>
        </div>
      </nav>

      {/* ── Page Header ── */}
      <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pt-12 pb-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-[#d4af37] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3">
            — Our Collection —
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-wide leading-tight">
            The Datan Shop
          </h1>
          <p className="text-white/50 text-sm tracking-widest mt-3 max-w-md leading-relaxed">
            Handpicked, freshly cut & hygienically packed. <br />Choose your natural oral care ritual.
          </p>
          {/* Decorative line */}
          <div className="flex items-center gap-4 mt-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
            <svg className="w-4 h-4 text-[#d4af37]/70" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
          </div>
        </div>

        {/* ── Category Filter ── */}
        <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs tracking-[0.15em] uppercase font-semibold px-6 py-2.5 rounded-full border transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[#d4af37] text-[#051108] border-[#d4af37]"
                  : "bg-transparent text-white/60 border-white/20 hover:border-[#d4af37]/50 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Products Grid ── */}
      <section className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group relative bg-[#0a190f]/60 backdrop-blur-sm border border-[#d4af37]/15 rounded-2xl overflow-hidden hover:border-[#d4af37]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)]"
            >
              {/* Tag */}
              <div
                className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase text-white"
                style={{ backgroundColor: product.tagColor + "cc" }}
              >
                {product.tag}
              </div>

              {/* Product Image */}
              <div className="relative h-56 bg-gradient-to-b from-[#0d2415] to-[#051108] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#051108]/60 via-transparent to-transparent z-10" />
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="p-5">
                {/* Name & subtitle */}
                <p className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase font-semibold mb-1">
                  {product.subtitle}
                </p>
                <h2 className="font-display text-xl font-semibold text-white tracking-wide mb-1">
                  {product.name}
                </h2>
                <p className="text-white/40 text-[11px] tracking-widest mb-4">{product.qty}</p>

                {/* Benefits */}
                <ul className="flex flex-col gap-1.5 mb-5">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-white/70 text-[12px]">
                      <span className="w-1 h-1 rounded-full bg-[#d4af37] flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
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

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-white/30">
            <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-sm tracking-widest uppercase">No products in this category yet</p>
          </div>
        )}
      </section>

      {/* ── Trust Strip ── */}
      <div className="relative z-10 border-t border-[#d4af37]/15 bg-[#0a190f]/80 backdrop-blur-xl py-6 px-6">
        <div className="max-w-screen-2xl mx-auto flex flex-wrap items-center justify-center lg:justify-between gap-6">
          {[
            { label: "Free Delivery", sub: "Orders above ₹499" },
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
    </main>
  );
}
