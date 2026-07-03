"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingBag, Heart, ArrowRight, Truck, RotateCcw, Shield, Sparkles, ChevronRight, Mail, Check } from 'lucide-react';
import { brand, categories, type Product, type Category } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Inline mock data ────────────────────────────────────────────────────────

const products: Product[] = [
  {
    id: "p1",
    name: "Merino Wool Turtleneck",
    price: 128,
    originalPrice: 180,
    rating: 4.8,
    reviewCount: 214,
    image: "https://www.slam.com/cdn/shop/files/A102006S00_W09_SEAWOOLTURTLENECK_F_00102_06101.jpg?v=1726740199&width=1946",
    category: "fashion",
    badge: "sale",
    description: "Ultra-soft 100% merino wool in a relaxed, elevated silhouette.",
  },
  {
    id: "p2",
    name: "Noise-Cancelling Headphones",
    price: 299,
    rating: 4.9,
    reviewCount: 512,
    image: "https://cdn.thewirecutter.com/wp-content/media/2025/05/BEST-NOISE-CANCELLING-HEADPHONES-8246-3x2-1.jpg?auto=webp&quality=75&crop=1:1,smart&width=1024",
    category: "electronics",
    badge: "featured",
    description: "40-hour battery, adaptive ANC, and studio-grade audio clarity.",
  },
  {
    id: "p3",
    name: "Linen Throw Blanket",
    price: 89,
    rating: 4.7,
    reviewCount: 98,
    image: "https://m.media-amazon.com/images/I/71EUmwZhM6L.jpg",
    category: "home",
    badge: "new",
    description: "Stonewashed Belgian linen, breathable and endlessly cozy.",
  },
  {
    id: "p4",
    name: "Vitamin C Serum",
    price: 54,
    originalPrice: 72,
    rating: 4.6,
    reviewCount: 341,
    image: "https://cdn.thewirecutter.com/wp-content/media/2025/03/BEST-VITAMIN-C-SERUMS-SUB-2048px-2067-3x2-1.jpg?auto=webp&quality=75&crop=16:9,smart&width=1024",
    category: "beauty",
    badge: "sale",
    description: "15% L-ascorbic acid formula for visible radiance in 2 weeks.",
  },
  {
    id: "p5",
    name: "Leather Minimalist Watch",
    price: 245,
    rating: 4.8,
    reviewCount: 177,
    image: "https://www.peugeotwatches.com/cdn/shop/products/2059G-FV.jpg?v=1633106380&width=1500",
    category: "fashion",
    badge: "featured",
    description: "Swiss quartz movement, sapphire crystal, full-grain leather strap.",
  },
  {
    id: "p6",
    name: "Ceramic Pour-Over Set",
    price: 68,
    rating: 4.9,
    reviewCount: 89,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    category: "home",
    badge: "new",
    description: "Hand-thrown stoneware dripper and carafe for the perfect brew.",
  },
  {
    id: "p7",
    name: "Wireless Charging Pad",
    price: 49,
    originalPrice: 65,
    rating: 4.5,
    reviewCount: 203,
    image: "https://satechi.com/cdn/shop/files/qi2-trio-wireless-charging-pad-satechi-884515.webp?v=1762441689",
    category: "electronics",
    badge: "sale",
    description: "15W fast-charge compatible with all Qi-enabled devices.",
  },
  {
    id: "p8",
    name: "Rose Hip Face Oil",
    price: 42,
    rating: 4.7,
    reviewCount: 156,
    image: "https://credobeauty.com/cdn/shop/files/Pai_RosehipBioRegenerate_Lifestyle_06.jpg?v=1728481575",
    category: "beauty",
    description: "Cold-pressed organic rosehip, rich in omega fatty acids.",
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Sophia R.",
    location: "New York, NY",
    avatar: "https://images.squarespace-cdn.com/content/v1/55ecad93e4b097dd68b71341/1552508220117-2ENOH1V1WPO9B15U9QOK/18922208_10211298040064581_7261989867091406680_n.jpg",
    rating: 5,
    text: "The merino turtleneck is genuinely the softest thing I own. Arrived beautifully packaged and fits perfectly. Lumière has become my go-to for anything I want to last.",
    product: "Merino Wool Turtleneck",
  },
  {
    id: "t2",
    name: "James K.",
    location: "London, UK",
    avatar: "https://www.cultclassicmag.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fcultclassic%2FZtsdkxoQrfVKlzDS_0025_22.jpg%3Fauto%3Dformat%2Ccompress&w=3840&q=75",
    rating: 5,
    text: "Ordered the headphones on a Tuesday, had them by Thursday. Sound quality is exceptional and the ANC is the best I've tested at this price point. Highly recommend.",
    product: "Noise-Cancelling Headphones",
  },
  {
    id: "t3",
    name: "Mei L.",
    location: "San Francisco, CA",
    avatar: "https://static.wikia.nocookie.net/characterprofile/images/6/6f/Mei.png/revision/latest?cb=20160827182616",
    rating: 5,
    text: "The vitamin C serum has genuinely transformed my skin in under a month. I appreciate that Lumière only stocks products they clearly believe in.",
    product: "Vitamin C Serum",
  },
];

const valueProps = [
  {
    id: "v1",
    icon: Truck,
    title: "Free Shipping Over $75",
    description: "Complimentary tracked delivery on all qualifying orders, worldwide.",
  },
  {
    id: "v2",
    icon: RotateCcw,
    title: "60-Day Returns",
    description: "Not in love? Return anything within 60 days, no questions asked.",
  },
  {
    id: "v3",
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every product is verified and sourced directly from the maker.",
  },
  {
    id: "v4",
    icon: Sparkles,
    title: "Curated Selection",
    description: "Our editors test hundreds of products so only the best reach you.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={
              star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200"
            }
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">
        {rating.toFixed(1)} ({count})
      </span>
    </div>
  );
}

function BadgePill({ badge }: { badge: Product["badge"] }) {
  if (!badge) return null;
  const styles: Record<NonNullable<Product["badge"]>, string> = {
    sale: "bg-rose-100 text-rose-600",
    new: "bg-emerald-100 text-emerald-600",
    featured: "bg-indigo-100 text-indigo-600",
  };
  const labels: Record<NonNullable<Product["badge"]>, string> = {
    sale: "Sale",
    new: "New",
    featured: "Featured",
  };
  return (
    <span
      className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${styles[badge]}`}
    >
      {labels[badge]}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(false);

  const handleAddToCart = () => {
    const event = new CustomEvent("cartUpdate", { detail: 1 });
    window.dispatchEvent(event);
  };

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <BadgePill badge={product.badge} />
        <button
          onClick={() => setWished((w) => !w)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
        >
          <Heart
            size={14}
            className={wished ? "fill-rose-500 text-rose-500" : "text-slate-400"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>
        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900">
              ${product.price}
            </span>
            {product.originalPrice != null && (
              <span className="text-xs text-slate-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-full hover:bg-indigo-500 active:scale-95 transition-all duration-200"
          >
            <ShoppingBag size={12} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const saleProducts = products.filter((p) => p.badge === "sale");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/40">
        {/* Decorative mesh */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute top-24 right-0 w-[520px] h-[520px] rounded-full bg-indigo-100/30 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold tracking-wide mb-6">
                <Sparkles size={12} />
                New arrivals every week
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.05] text-balance mb-6"
            >
              Style that
              <br />
              <span className="text-indigo-600">speaks</span> for
              <br />
              itself.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-500 leading-relaxed mb-8 text-pretty max-w-md"
            >
              {brand.tagline} Discover fashion, electronics, home goods, and beauty products chosen for quality, not quantity.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              <Link
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-500 active:scale-95 transition-all duration-200 shadow-[0_4px_14px_rgba(99,102,241,0.35)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.45)] group"
              >
                {brand.ctaLabel}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="#categories"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-700 font-semibold rounded-full border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
              >
                Browse Categories
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-slate-100"
            >
              {[
                { value: "12k+", label: "Happy customers" },
                { value: "4.9", label: "Average rating" },
                { value: "500+", label: "Curated products" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right image collage */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="hidden lg:grid grid-cols-2 gap-4 relative"
          >
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] border border-white">
                <img
                  src="https://www.slam.com/cdn/shop/files/A102006S00_W09_SEAWOOLTURTLENECK_F_00102_06101.jpg?v=1726740199&width=1946"
                  alt="Merino Wool Turtleneck"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] border border-white">
                <img
                  src="https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg"
                  alt="Ceramic Pour-Over Set"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="rounded-2xl overflow-hidden aspect-square shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] border border-white">
                <img
                  src="https://cdn.thewirecutter.com/wp-content/media/2025/05/BEST-NOISE-CANCELLING-HEADPHONES-8246-3x2-1.jpg?auto=webp&quality=75&crop=1:1,smart&width=1024"
                  alt="Noise-Cancelling Headphones"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.14)] border border-white">
                <img
                  src="https://www.peugeotwatches.com/cdn/shop/products/2059G-FV.jpg?v=1633106380&width=1500"
                  alt="Leather Minimalist Watch"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Value Props ──────────────────────────────────────────────────── */}
      <section className="bg-slate-900 py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {valueProps.map((vp) => (
            <motion.div
              key={vp.id}
              variants={fadeInUp}
              className="flex items-start gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 flex items-center justify-center shrink-0 mt-0.5">
                <vp.icon size={18} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-snug">{vp.title}</p>
                <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{vp.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Products ─────────────────────────────────────────────────────── */}
      <section id="products" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div>
              <motion.p variants={fadeInUp} className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
                Our Collection
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance">
                Thoughtfully selected,<br />just for you.
              </motion.h2>
            </div>
            <motion.p variants={fadeIn} className="text-slate-500 max-w-xs text-sm leading-relaxed">
              Every item passes our quality review before it earns a place in the Lumière catalog.
            </motion.p>
          </motion.div>

          {/* Category filter */}
          <div id="categories" className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat: Category) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-indigo-600 text-white shadow-[0_4px_14px_rgba(99,102,241,0.3)]"
                    : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Sale Banner ──────────────────────────────────────────────────── */}
      <section id="sale" className="py-24 bg-gradient-to-br from-indigo-600 to-indigo-800 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(255,255,255,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Copy */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-widest mb-5">
                Limited Time
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4 text-balance">
                Up to 30% off<br />select favorites.
              </h2>
              <p className="text-indigo-200 text-base leading-relaxed mb-8 max-w-md">
                Our seasonal sale brings you the pieces you've been watching at prices that make the decision easy. Stock is limited.
              </p>
              <Link
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory("all");
                  document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-indigo-700 font-bold rounded-full hover:bg-indigo-50 active:scale-95 transition-all duration-200 shadow-lg group"
              >
                Shop the Sale
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            {/* Sale product cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {saleProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-white text-xs font-semibold line-clamp-1">{product.name}</p>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="text-white font-bold text-sm">${product.price}</span>
                      {product.originalPrice != null && (
                        <span className="text-indigo-300 text-xs line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeInUp} className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
              Customer Stories
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance">
              Loved by thousands.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((review, i) => (
              <motion.div
                key={review.id}
                variants={fadeInUp}
                className={`bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] ${
                  i === 1 ? "md:mt-6" : ""
                }`}
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.location}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-[10px] font-semibold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────────────────────────────── */}
      <section id="newsletter" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden px-8 py-16 md:px-16 md:py-20">
            {/* Glow */}
            <div
              aria-hidden
              className="absolute top-0 right-0 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden
              className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-indigo-800/30 blur-3xl pointer-events-none"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative max-w-xl mx-auto text-center"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide mb-6">
                  <Mail size={12} />
                  Join the inner circle
                </span>
              </motion.div>

              <motion.h2
                variants={fadeInUp}
                className="text-4xl md:text-5xl font-bold text-white tracking-tight text-balance mb-4"
              >
                First to know. First to shop.
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-slate-400 text-base leading-relaxed mb-8"
              >
                Subscribe for early access to new arrivals, exclusive member discounts, and curated style guides delivered to your inbox.
              </motion.p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-3 py-4 px-6 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl"
                >
                  <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                  <p className="text-emerald-300 font-semibold text-sm">
                    You're in. Welcome to Lumière.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  variants={fadeInUp}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  />
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-500 active:scale-95 transition-all duration-200 shadow-[0_4px_14px_rgba(99,102,241,0.4)] whitespace-nowrap"
                  >
                    Subscribe Free
                  </button>
                </motion.form>
              )}

              <motion.p variants={fadeIn} className="text-slate-600 text-xs mt-4">
                No spam, ever. Unsubscribe in one click.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}