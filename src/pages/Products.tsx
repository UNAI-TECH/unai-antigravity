import { useNavigate } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { PremiumCTA } from "@/components/ui/PremiumCTA";
import SEO from "@/components/SEO";
import { StripeBackground } from "@/components/products/StripeBackground";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { ProductShowcaseList } from "@/components/products/ProductShowcaseList";
import { PRODUCTS_DATA } from "@/components/products/productsData";
import "@/components/products/ProductCarousel.css";

const Products = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SEO
        title="Products"
        description="Experience the next generation of intelligent systems with UNAI TECH's specialized product ecosystems."
      />

      <main>
        {/* Hero Section with Vertical Blue Stripes & 4-Product 3D Carousel */}
        <section className="unai-products-hero">
          <StripeBackground />

          <div className="unai-hero-header">
            <span className="unai-hero-badge">THE UNAI ECOSYSTEM</span>
            <h1 className="unai-hero-title">Built for a smarter tomorrow.</h1>
            <p className="unai-hero-subtitle">
              Discover our ecosystem of intelligent digital products.
            </p>
          </div>

          <div className="unai-carousel-section">
            <ProductCarousel products={PRODUCTS_DATA} />
          </div>

          {/* Shaped Bottom Transition Platform */}
          <div className="unai-hero-transition" aria-hidden="true" />
        </section>

        {/* Clean Ice-White Ecosystem Section */}
        <section className="relative bg-[#F4F7FB] pt-10 pb-6 sm:pt-14 sm:pb-12 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-[#1728A0] bg-[#E6EEFF] border border-[#C8D8FF] mb-4">
              The UNAI Ecosystem
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#090B48] tracking-tight leading-tight mb-4">
              Intelligent products. Limitless possibilities.
            </h2>
            <p className="text-base sm:text-lg text-[#465480] leading-relaxed max-w-xl mx-auto">
              Explore technology built to make everyday experiences smarter.
            </p>
          </div>

          <ProductShowcaseList products={PRODUCTS_DATA} />
        </section>

        {/* Existing PremiumCTA Section */}
        <div className="py-12 sm:py-20 bg-[#F4F7FB] relative z-10">
          <PremiumCTA
            title={
              <>
                Empower Your Institution <br />
                With <span className="text-blue-500">My Vidyon</span>
              </>
            }
            description="Join hundreds of schools already transforming their administrative workflows and academic excellence."
            primaryButton={{
              label: "Schedule Free Demo",
              onClick: () => navigate("/contact"),
            }}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
