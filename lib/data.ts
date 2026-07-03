export type NavLink = {
  label: string;
  href: string;
};

export type BrandConstants = {
  name: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Sale", href: "#sale" },
  { label: "Newsletter", href: "#newsletter" },
];

export const brand: BrandConstants = {
  name: "Lumière",
  tagline: "Curated for the discerning eye.",
  ctaLabel: "Shop Now",
  ctaHref: "#products",
};

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  badge?: "sale" | "new" | "featured";
  description: string;
};

export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "all", label: "All Products" },
  { id: "fashion", label: "Fashion" },
  { id: "electronics", label: "Electronics" },
  { id: "home", label: "Home & Living" },
  { id: "beauty", label: "Beauty" },
];

export const footerLinks = {
  shop: [
    { label: "New Arrivals", href: "#products" },
    { label: "Best Sellers", href: "#products" },
    { label: "Sale", href: "#sale" },
    { label: "Collections", href: "#categories" },
  ],
  support: [
    { label: "FAQ", href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Contact Us", href: "#newsletter" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
};