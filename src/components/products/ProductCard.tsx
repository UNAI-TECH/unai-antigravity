import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers,
  RefreshCw,
  Zap,
} from "lucide-react";
import { ProductBadgeIcon, ProductItem } from "./productsData";

interface ProductCardProps {
  product: ProductItem;
  isActive: boolean;
  onSelectInactive?: () => void;
}

const BADGE_ICONS: Record<ProductBadgeIcon, React.ElementType> = {
  database: Database,
  sync: RefreshCw,
  zap: Zap,
  layers: Layers,
  check: CheckCircle2,
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isActive,
  onSelectInactive,
}) => {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const isDisabled =
    Boolean(product.comingSoon) ||
    (!product.externalUrl && !product.internalRoute);

  const handleAction = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!isActive) {
      onSelectInactive?.();
      return;
    }
    if (isDisabled) return;

    if (product.internalRoute) {
      navigate(product.internalRoute);
    } else if (product.externalUrl) {
      window.open(product.externalUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article
      className={`unai-product-card ${isActive ? "is-active" : "is-inactive"}`}
      aria-hidden={!isActive}
      onClick={!isActive ? onSelectInactive : undefined}
    >
      {/* Top row: small product number */}
      <div className="unai-card-header">
        <span className="unai-card-number">{product.number}</span>
      </div>

      {/* Logo container */}
      <div className="unai-card-logo-wrap">
        {!imgError ? (
          <img
            src={product.logo}
            alt={product.logoAlt}
            className="unai-card-logo"
            loading="eager"
            draggable={false}
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="unai-card-logo-fallback">{product.name}</span>
        )}
      </div>

      {/* Content */}
      <div className="unai-card-body">
        <h2 className="unai-card-title">
          {product.name}
          {product.subtitle && (
            <span className="unai-card-subtitle">{product.subtitle}</span>
          )}
        </h2>

        {product.tagline && (
          <p className="unai-card-tagline">{product.tagline}</p>
        )}

        <p className="unai-card-desc">{product.description}</p>

        {product.badges && product.badges.length > 0 && (
          <div className="unai-card-badges">
            {product.badges.map((badge) => {
              const Icon = BADGE_ICONS[badge.icon];
              return (
                <span key={badge.label} className="unai-card-badge">
                  <Icon className="unai-card-badge-icon" aria-hidden="true" />
                  <span>{badge.label}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="unai-card-footer">
        <button
          type="button"
          onClick={handleAction}
          disabled={isActive && isDisabled}
          tabIndex={isActive ? 0 : -1}
          aria-label={
            product.comingSoon
              ? `${product.name} — Launching Soon`
              : `${product.ctaLabel} ${product.name}`
          }
          className={`unai-card-cta ${isDisabled ? "is-disabled" : ""}`}
        >
          <span>{product.ctaLabel}</span>
          {!product.comingSoon && (
            <ArrowUpRight className="unai-card-cta-icon" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
};
