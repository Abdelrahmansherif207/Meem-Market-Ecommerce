"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { RecommendedProductCard } from "@/features/products/components/RecommendedProductCard";
import type { ProductCardItem, RelatedProduct } from "../../types";
import { getDisplayPrice, getOriginalPrice } from "../../utils";

interface NiceOneRecommendedRailProps {
  items: RelatedProduct[];
  pricesLoading?: boolean;
  /** Optional "See more" target (e.g. the product's main category page). */
  seeMoreHref?: string | null;
}

/** Normalizes a PDP related product into the shared compact card model. */
function toCardItem(item: RelatedProduct): ProductCardItem {
  return {
    id: item.id,
    image: item.image?.thumbnail ?? "",
    title: item.name,
    price: getDisplayPrice(item),
    originalPrice: getOriginalPrice(item),
    slug: item.slug,
    inStock: item.quantity,
    stockQuantity: item.quantity,
    isInStock: item.quantity > 0,
    flashSaleActive: item.has_flash_sale,
    inWishlist: item.in_wishlist,
    ratings: item.ratings,
    tags: item.tags,
    currency: item.currency,
  };
}

/**
 * "Recommended Products" rail from the Stitch PDP screens: compact white
 * cards (image, rating, two-line title, discounted price, quick-add) in a
 * horizontal scroller on mobile and a 7-up grid on desktop.
 *
 * Data source = the product's `related_products` (same items the previous
 * ProductSlider received), rendered by the shared card also used on the home
 * product shelves.
 */
export function NiceOneRecommendedRail({ items, pricesLoading = false, seeMoreHref }: NiceOneRecommendedRailProps) {
  const t = useTranslations("niceOnePdp");

  if (items.length === 0) return null;

  return (
    <section className="mt-10" data-purpose="recommended-carousel">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-text-primary sm:text-lg">{t("recommendedProducts")}</h2>
        {seeMoreHref && (
          <Link
            href={seeMoreHref}
            className="text-xs font-medium text-text-secondary underline-offset-2 hover:text-text-primary hover:underline lg:hidden"
          >
            {t("seeMore")}
          </Link>
        )}
      </div>

      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">
        {items.map((item) => (
          <RecommendedProductCard
            key={item.id}
            item={toCardItem(item)}
            pricesLoading={pricesLoading}
            showLowStockBadge={false}
            className="w-36 shrink-0 lg:w-auto"
          />
        ))}
      </div>
    </section>
  );
}
