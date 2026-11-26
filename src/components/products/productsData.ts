export type ProductBadgeIcon =
  | "database"
  | "sync"
  | "zap"
  | "layers"
  | "check";

export interface ProductBadge {
  label: string;
  icon: ProductBadgeIcon;
}

export interface ProductItem {
  id: string;
  number: string;
  name: string;
  /** Optional secondary line under the product title */
  subtitle?: string;
  logo: string;
  logoAlt: string;
  /** Optional short lead/tagline above the main description */
  tagline?: string;
  description: string;
  /** Optional feature badges */
  badges?: ProductBadge[];
  /** External URL (opens in new tab) */
  externalUrl?: string;
  /** Internal React Router path */
  internalRoute?: string;
  /** True if product is not yet launched */
  comingSoon?: boolean;
  /** CTA button label */
  ctaLabel: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "myvidyon",
    number: "01",
    name: "My Vidyon ERP Solution",
    logo: "/products/myvidyon.png",
    logoAlt: "MyVidyon Logo",
    description:
      "Transform your educational institution with our comprehensive ERP ecosystem. Bridge communication, automate administration, and empower learning with a system designed for excellence and scale",
    badges: [
      { label: "Unified Data", icon: "database" },
      { label: "Real-time Sync", icon: "sync" },
    ],
    externalUrl: "https://www.myvidyon.com/",
    ctaLabel: "Explore Now",
  },
  {
    id: "postsapp",
    number: "02",
    name: "Postsapp",
    logo: "/products/postsapp.png",
    logoAlt: "Postsapp Logo",
    tagline: "Reclaim Your Voice. Own Your Platform. Change Your Future.",
    description:
      "PostsApp is the platform where creators and voices like yours thrive without algorithms deciding your worth, with real rewards for your work.",
    externalUrl: "https://postsapp.in/",
    ctaLabel: "Explore Now",
  },
  {
    id: "vidyo-ai",
    number: "03",
    name: "Vidyo",
    subtitle: "Ai platform",
    logo: "/products/vidyo-ai.png",
    logoAlt: "Vidyo AI Logo",
    tagline: "Reimagine the way you work with next-generation AI technology.",
    description:
      "Automate operations, unlock insights, and accelerate growth with a solution designed for modern organizations.",
    badges: [
      { label: "Faster Execution", icon: "zap" },
      { label: "Seamless Integration", icon: "layers" },
    ],
    externalUrl: "https://www.unaitech.com/vidyo-ai",
    ctaLabel: "Explore Now",
  },
  {
    id: "swaxthika",
    number: "04",
    name: "Swaxthika",
    subtitle: "Tradition meets Technology",
    logo: "/products/swaxthika.png",
    logoAlt: "Swaxthika Logo",
    description:
      "A comprehensive digital platform designed to serve the cultural, spiritual, and celebratory needs of Indian families. Bringing together five deeply connected life experiences under one roof.",
    badges: [
      { label: "Sacred Store", icon: "check" },
      { label: "Astrology", icon: "check" },
      { label: "Matrimony", icon: "check" },
      { label: "Wedding & Catering", icon: "check" },
    ],
    comingSoon: true,
    ctaLabel: "Launching Soon",
  },
];
