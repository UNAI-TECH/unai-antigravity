import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductItem } from "./productsData";
import { ProductCard } from "./ProductCard";

interface ProductCarouselProps {
  products: ProductItem[];
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const total = products.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Observe container width for responsive 3D spacing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.clientWidth);
    };

    updateWidth();

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    // Only trigger swipe if horizontal movement dominates vertical scroll
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  // Compute responsive transform style for each card position
  const getCardStyle = (index: number): React.CSSProperties => {
    const offset = (index - activeIndex + total) % total;

    const isMobile = containerWidth < 768;
    const isTablet = containerWidth >= 768 && containerWidth < 1024;

    const spreadX = isMobile
      ? Math.round(containerWidth * 0.25)
      : isTablet
      ? Math.round(containerWidth * 0.285)
      : Math.min(378, Math.round(containerWidth * 0.295));

    // Active front card (offset === 0) — sits flush on the raised white platform
    if (offset === 0) {
      return {
        transform: `translate3d(0px, ${isMobile ? 22 : 28}px, 0px) scale(1) rotateY(0deg)`,
        opacity: 1,
        filter: "blur(0px)",
        zIndex: 30,
        pointerEvents: "auto",
      };
    }

    // Next card on the right (offset === 1)
    if (offset === 1) {
      const scale = isMobile ? 0.76 : isTablet ? 0.78 : 0.8;
      const rotateY = isMobile ? -8 : -10;
      const translateY = isMobile ? -14 : -22;
      return {
        transform: `translate3d(${spreadX}px, ${translateY}px, -80px) scale(${scale}) rotateY(${rotateY}deg)`,
        opacity: isMobile ? 0.68 : 0.75,
        filter: "blur(2.5px)",
        zIndex: 20,
        pointerEvents: "auto",
      };
    }

    // Previous card on the left (offset === 3)
    if (offset === 3) {
      const scale = isMobile ? 0.76 : isTablet ? 0.78 : 0.8;
      const rotateY = isMobile ? 8 : 10;
      const translateY = isMobile ? -14 : -22;
      return {
        transform: `translate3d(${-spreadX}px, ${translateY}px, -80px) scale(${scale}) rotateY(${rotateY}deg)`,
        opacity: isMobile ? 0.68 : 0.75,
        filter: "blur(2.5px)",
        zIndex: 20,
        pointerEvents: "auto",
      };
    }

    // Fourth rear card (offset === 2)
    return {
      transform: `translate3d(0px, ${isMobile ? -28 : -40}px, -180px) scale(${
        isMobile ? 0.62 : 0.65
      }) rotateY(0deg)`,
      opacity: 0.36,
      filter: "blur(4.5px)",
      zIndex: 10,
      pointerEvents: "none",
    };
  };

  return (
    <div
      className="unai-carousel-wrapper"
      ref={stageRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="UNAI TECH Products"
    >
      {/* Left Navigation Arrow */}
      <button
        type="button"
        onClick={goPrev}
        className="unai-carousel-arrow unai-carousel-arrow-prev"
        aria-label="Previous product"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* 3D Carousel Stage */}
      <div className="unai-carousel-stage">
        {products.map((product, index) => {
          const offset = (index - activeIndex + total) % total;
          const isActive = offset === 0;

          return (
            <div
              key={product.id}
              className={`unai-carousel-slot ${isActive ? "is-active" : ""}`}
              style={getCardStyle(index)}
            >
              <ProductCard
                product={product}
                isActive={isActive}
                onSelectInactive={() => setActiveIndex(index)}
              />
            </div>
          );
        })}
      </div>

      {/* Right Navigation Arrow */}
      <button
        type="button"
        onClick={goNext}
        className="unai-carousel-arrow unai-carousel-arrow-next"
        aria-label="Next product"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
};
