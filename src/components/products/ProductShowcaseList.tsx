import React from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Compass,
  CreditCard,
  FileText,
  Heart,
  Layers,
  MessageCircle,
  MessageSquare,
  Newspaper,
  Percent,
  ScanFace,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
  Utensils,
} from "lucide-react";
import { ProductItem } from "./productsData";

interface ShowcaseFeature {
  label: string;
  icon: React.ElementType;
}

interface ShowcaseConfig {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  logo: string;
  logoAlt: string;
  features: ShowcaseFeature[];
  ctaLabel: string;
  href?: string;
  comingSoon?: boolean;
  statusTag?: string;
}

const SHOWCASE_ITEMS: ShowcaseConfig[] = [
  {
    id: "myvidyon",
    number: "01",
    category: "Educational ERP & Management",
    title: "MyVidyon",
    subtitle: "Intelligent Educational ERP",
    description:
      "An AI-powered educational ERP unifying academic, administrative and financial operations within a single intelligent ecosystem.",
    logo: "/products/myvidyon.png",
    logoAlt: "MyVidyon Logo",
    features: [
      { label: "AI-Powered Attendance", icon: ScanFace },
      { label: "Unified School Management", icon: Building2 },
      { label: "Digital Fee Management", icon: CreditCard },
      { label: "Multi-Stakeholder Portals", icon: Users },
      { label: "Academic Analytics", icon: BarChart3 },
      { label: "Smart Institutional Automation", icon: Sparkles },
    ],
    ctaLabel: "Explore MyVidyon",
    href: "https://www.myvidyon.com/",
  },
  {
    id: "postsapp",
    number: "02",
    category: "Citizen Journalism & Digital Media",
    title: "PostsApp",
    subtitle: "Your Voice. Your Fair Share.",
    description:
      "A community-powered digital publishing platform empowering citizen journalists and independent creators through transparent content discovery and fair monetization.",
    logo: "/products/postsapp.png",
    logoAlt: "PostsApp Logo",
    features: [
      { label: "Citizen Journalism", icon: Newspaper },
      { label: "60% Creator Revenue", icon: Percent },
      { label: "Transparent Ranking", icon: ShieldCheck },
      { label: "Community-Driven Discovery", icon: Compass },
      { label: "Creator Content Ownership", icon: Award },
      { label: "Real-Time Engagement", icon: MessageSquare },
    ],
    ctaLabel: "Explore PostsApp",
    href: "https://postsapp.in/",
  },
  {
    id: "vidyo-ai",
    number: "03",
    category: "AI Learning Intelligence",
    title: "VIDYO AI",
    subtitle: "AI Learning Intelligence",
    description:
      "An AI-powered learning intelligence platform transforming educational content into interactive, personalized and intelligent educational experiences.",
    logo: "/products/vidyo-ai.png",
    logoAlt: "VIDYO AI Logo",
    features: [
      { label: "Intelligent AI Tutoring", icon: BrainCircuit },
      { label: "Document Intelligence", icon: FileText },
      { label: "Knowledge Extraction", icon: Layers },
      { label: "Conversational Learning", icon: MessageCircle },
      { label: "Adaptive Learning", icon: TrendingUp },
      { label: "Intelligent Assessment", icon: CheckCircle2 },
    ],
    ctaLabel: "Explore VIDYO AI",
    href: "https://www.unaitech.com/vidyo-ai",
    statusTag: "Upcoming",
  },
  {
    id: "swaxthika",
    number: "04",
    category: "Cultural & Family Platform",
    title: "Swaxthika",
    subtitle: "Tradition meets Technology",
    description:
      "A comprehensive digital platform designed to serve the cultural, spiritual, and celebratory needs of Indian families. Bringing together five deeply connected life experiences under one roof.",
    logo: "/products/swaxthika.png",
    logoAlt: "Swaxthika Logo",
    features: [
      { label: "Sacred Store", icon: ShoppingBag },
      { label: "Astrology", icon: Sun },
      { label: "Matrimony", icon: Heart },
      { label: "Wedding & Catering", icon: Utensils },
    ],
    ctaLabel: "Launching Soon",
    comingSoon: true,
    statusTag: "Coming Soon",
  },
];

interface ProductShowcaseListProps {
  products?: ProductItem[];
}

export const ProductShowcaseList: React.FC<ProductShowcaseListProps> = () => {
  return (
    <div className="max-w-6xl mx-auto mt-12 sm:mt-16 flex flex-col gap-8 sm:gap-10">
      {SHOWCASE_ITEMS.map((item, index) => (
        <article
          key={item.id}
          className="w-full rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-white via-[#F9FBFF] to-[#EAF0FF] border border-[#DCE6FA] p-6 sm:p-10 md:p-12 lg:p-14 shadow-[0_20px_50px_-16px_rgba(23,40,160,0.12)] transition-all duration-300 hover:shadow-[0_24px_60px_-16px_rgba(52,88,237,0.18)]"
        >
          <div
            className={`flex flex-col-reverse items-center gap-8 lg:gap-14 ${
              index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
            }`}
          >
            {/* Left Side: Title, Description, Key Features Grid, CTA */}
            <div className="flex-1 w-full text-left">
              {/* Number + Category / Status Row */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#3458ED] bg-[#EEF3FF] border border-[#D4E2FF] font-heading">
                  {item.number} · {item.category}
                </span>
                {item.statusTag && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#1728A0] bg-[#E6EEFF] border border-[#C8D8FF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3458ED]" />
                    {item.statusTag}
                  </span>
                )}
              </div>

              {/* Two-part Heading */}
              <h3 className="font-heading text-3xl sm:text-4xl md:text-[2.65rem] font-bold text-[#0F172A] leading-[1.12] tracking-tight">
                {item.title}
                <span className="block text-[#4954FA] mt-1">
                  {item.subtitle}
                </span>
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm sm:text-base md:text-[17px] text-[#475569] leading-relaxed max-w-2xl">
                {item.description}
              </p>

              {/* Key Features Grid with Icons */}
              <div className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {item.features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.label}
                      className="flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#4954FA]/10 border border-[#4954FA]/15 flex items-center justify-center text-[#4954FA] shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-semibold text-[#1E293B] leading-snug">
                        {feature.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                {item.comingSoon || !item.href ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] rounded-2xl bg-[#E8EEF9] border border-[#D2DDF2] text-[#54628F] text-sm sm:text-[15px] font-semibold cursor-default"
                  >
                    {item.ctaLabel}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-2xl bg-gradient-to-r from-[#3B47F5] to-[#4954FA] text-white text-sm sm:text-[15px] font-semibold shadow-[0_12px_28px_-6px_rgba(73,84,250,0.45)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Side: Centered Product Logo Showcase Panel */}
            <div className="w-full lg:w-[40%] shrink-0">
              <div className="w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-square max-h-[340px] rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6EEFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_-12px_rgba(23,40,160,0.08)] p-8 sm:p-10 flex items-center justify-center">
                <img
                  src={item.logo}
                  alt={item.logoAlt}
                  className="max-h-[130px] sm:max-h-[160px] max-w-[78%] w-auto h-auto object-contain mx-auto block"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
