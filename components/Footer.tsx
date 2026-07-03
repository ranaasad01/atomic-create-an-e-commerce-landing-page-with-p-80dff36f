"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Camera as Instagram, MessageCircle as Twitter, Globe as Facebook, Code2 as Github, Mail, ArrowRight } from 'lucide-react';
import { brand, footerLinks } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getHref = (href: string) => {
    if (href.startsWith("#") && pathname !== "/") {
      return "/" + href;
    }
    return href;
  };

  const currentYear = 2025;

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Top CTA band */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Ready to elevate your style?
            </h3>
            <p className="text-slate-400 mt-1 text-sm">
              Explore thousands of curated products, delivered to your door.
            </p>
          </div>
          <Link
            href="#products"
            onClick={(e) => handleAnchorClick(e, "#products")}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-500 transition-all duration-200 shadow-md whitespace-nowrap group"
          >
            Browse Products
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10"
      >
        {/* Brand column */}
        <motion.div variants={fadeInUp} className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">L</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">{brand.name}</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            {brand.tagline} Premium products, thoughtfully selected for those who appreciate quality.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Twitter, label: "Twitter" },
              { icon: Facebook, label: "Facebook" },
              { icon: Github, label: "Github" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Shop links */}
        <motion.div variants={fadeInUp}>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">Shop</h4>
          <ul className="space-y-3">
            {footerLinks.shop.map((link) => (
              <li key={link.label}>
                <Link
                  href={getHref(link.href)}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Support links */}
        <motion.div variants={fadeInUp}>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">Support</h4>
          <ul className="space-y-3">
            {footerLinks.support.map((link) => (
              <li key={link.label}>
                <Link
                  href={getHref(link.href)}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Company links */}
        <motion.div variants={fadeInUp}>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">Company</h4>
          <ul className="space-y-3">
            {footerLinks.company.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {currentYear} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <Mail size={12} />
            <span>hello@lumiere.shop</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}