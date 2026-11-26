import React from "react";

interface StripeBackgroundProps {
  stripeCount?: number;
}

/**
 * Architectural vertical blue stripe background modeled after the AirLume.Ai reference.
 * Uses crisp, unblurred CSS Grid vertical columns with individual light-to-shadow
 * horizontal gradients, sharp illuminated left edges, and controlled bottom illumination.
 */
export const StripeBackground: React.FC<StripeBackgroundProps> = ({
  stripeCount = 24,
}) => {
  const stripes = Array.from({ length: stripeCount }, (_, i) => i);

  return (
    <div className="unai-stripe-bg" aria-hidden="true">
      {/* Layer 1: Deep midnight navy base */}
      <div className="unai-stripe-base" />

      {/* Layer 2: Crisp vertical architectural fin columns */}
      <div
        className="unai-stripe-grid"
        style={{
          gridTemplateColumns: `repeat(${stripeCount}, minmax(0, 1fr))`,
        }}
      >
        {stripes.map((idx) => (
          <div key={idx} className="unai-stripe-col" />
        ))}
      </div>

      {/* Layer 3: Controlled bottom & side electric-blue illumination (no blur) */}
      <div className="unai-stripe-illumination" />

      {/* Layer 4: Top/center darkness vignette keeping heading area clean and dark */}
      <div className="unai-stripe-vignette" />
    </div>
  );
};
