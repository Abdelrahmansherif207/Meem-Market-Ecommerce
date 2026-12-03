"use client";

import Image from "next/image";
import { ShoppingBag, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/shared/utils/cn";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import Skeleton from "@/components/ui/Skeleton";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { useCartActions } from "@/features/cart/hooks/useCartActions";
import { NiceOneCountdown } from "./niceone/NiceOneCountdown";
import type { ProductCardItem } from "../types";

interface RecommendedProductCardProps {
  item: ProductCardItem;
  /** Static CMS badge text (e.g. "NEW", "FLASH SALE"). */
  badgeText?: string;
  /** When true, price numbers render as skeleton bars while converted prices load. */
  pricesLoading?: boolean;
  /** Show the automatic "Only X left" chip when stock is low. */
  showLowStockBadge?: boolean;
  className?: string;
}

/** Low stock threshold for the automatic "Only X left" chip. */
const LOW_STOCK_THRESHOLD = 10;

/**
 * Compact product card used by the PDP "Recommended Products" rail and the
 * home product shelves. Mobile is a 144px card with a 2-line title and a
 * quick-add button; desktop lets the parent grid decide the width.
 *
 * The CMS badge is preserved: the badge slot follows the same priority as the
 * large ProductCard (CMS text → live flash countdown → low-stock chip) and is
 * overlaid on the image's top-start corner.
 */
export function RecommendedProductCard({
  item,
  badgeText,
  pricesLoading = false,
  showLowStockBadge = true,
  className,
}: RecommendedProductCardProps) {
  const t = useTranslations("catchHome");
  const tPdp = useTranslations("niceOnePdp");
  const tProduct = useTranslations("product");
  const { quantity, isPending, addItem, increment, decrement } =
    useCartActions(item.id);

  const safePrice = item.price ?? 0;
  const safeOriginalPrice = item.originalPrice ?? 0;
  const discountPercent =
    safeOriginalPrice > safePrice && safeOriginalPrice > 0
      ? Math.round(((safeOriginalPrice - safePrice) / safeOriginalPrice) * 100)
      : 0;

  const rating = item.ratings ?? 0;
  const safeStock = item.stockQuantity ?? item.inStock ?? 0;
  const inStock = item.isInStock ?? safeStock > 0;
  const explicitBadge = badgeText?.trim() || null;
  const isLowStock =
    showLowStockBadge &&
    !explicitBadge &&
    !item.flashSaleActive &&
    safeStock > 0 &&
    safeStock <= LOW_STOCK_THRESHOLD;

  const href = `/products/${
    item.slug ??
    `${item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")}-${item.id}`
  }`;

  async function handleAdd() {
    await addItem({
      quantity: 1,
      product_variant_id: null,
      name: item.title,
      image: item.image,
      price: safePrice,
      current_price: safePrice,
      slug: item.slug ?? "",
      sku: item.sku ?? "",
      in_stock: inStock,
      stock_quantity: item.stockQuantity ?? item.inStock ?? 10,
    });
  }

  const quickAddClass =
    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white/95 text-text-secondary shadow-sm backdrop-blur-sm transition hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-lg border border-line bg-white p-3 transition hover:shadow-elev-2",
        className,
      )}
    >
      {/* Badge overlay: CMS badge, flash fallback, then low-stock chip. */}
      {explicitBadge ? (
        <span
          title={explicitBadge}
          className="pointer-events-none absolute start-2 top-2 z-10 inline-flex h-5 max-w-[calc(100%-2.75rem)] items-center overflow-hidden rounded-full bg-primary px-2 text-2xs font-semibold leading-none text-white"
        >
          <span className="truncate">{explicitBadge}</span>
        </span>
      ) : item.flashSaleActive ? (
        <span className="pointer-events-none absolute start-2 top-2 z-10 inline-flex max-w-[calc(100%-2.75rem)] items-center overflow-hidden rounded bg-discount px-1.5 py-0.5 text-2xs font-bold leading-none text-white">
          <NiceOneCountdown
            endDate={item.flashEndDate ?? null}
            alwaysShow
            fallbackText={tPdp("flashDeal")}
            prefix={tPdp("endsInLabel")}
            className="gap-1 whitespace-nowrap rounded-none bg-transparent px-0 py-0 text-2xs font-bold leading-none"
          />
        </span>
      ) : isLowStock ? (
        <span
          title={t("lowStock", { count: safeStock })}
          className="pointer-events-none absolute start-2 top-2 z-10 inline-flex h-5 max-w-[calc(100%-2.75rem)] items-center overflow-hidden rounded-full bg-primary px-1.5 text-2xs font-semibold leading-none text-white"
        >
          <span className="truncate">
            {t("lowStock", { count: safeStock })}
          </span>
        </span>
      ) : null}

      <WishlistButton
        productId={item.id}
        initialInWishlist={item.inWishlist}
        variant="icon"
      />

      <div className="relative mb-2">
        <Link href={href} className="block" aria-label={item.title}>
          <span className="relative flex aspect-[15/14] w-full items-center justify-center overflow-hidden rounded-lg bg-page-gray p-2">
            {item.image ? (
              <Image
                src={item.image}
                alt=""
                width={300}
                height={300}
                sizes="(max-width: 767px) 9rem, (max-width: 1279px) 30vw, 20vw"
                className="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            ) : null}
          </span>
        </Link>

        {/* Cart controls sit on the image so they can never overlap the price. */}
        <div className="absolute bottom-2 end-2 z-20">
          {quantity > 0 ? (
            <QuantityStepper
              value={quantity}
              onIncrement={() => increment()}
              onDecrement={() => decrement()}
              decrementAsRemove
              disabled={isPending || !inStock}
              size="sm"
              variant="pill"
              incrementLabel={tProduct("increaseQuantity")}
              decrementLabel={tProduct("decreaseQuantity")}
              removeLabel={tProduct("removeItem")}
            />
          ) : !inStock ? (
            <button
              type="button"
              disabled
              aria-label={t("outOfStock")}
              className={quickAddClass}
            >
              <ShoppingBag className="size-3" />
            </button>
          ) : item.hasVariants ? (
            <Link
              href={href}
              aria-label={tPdp("addToBag")}
              className={quickAddClass}
            >
              <ShoppingBag className="size-3" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              disabled={isPending}
              aria-label={tPdp("addToBag")}
              className={quickAddClass}
            >
              <ShoppingBag className="size-3" />
            </button>
          )}
        </div>
      </div>

      <Link href={href} className="block">
        {rating > 0 ? (
          <span className="flex items-center gap-1 text-2xs">
            <span className="font-bold text-amber-500">{rating}</span>
            <Star
              className="size-2.5 fill-yellow-400 text-yellow-400"
              aria-hidden
            />
          </span>
        ) : null}

        <span className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-text-primary">
          {item.title}
        </span>
      </Link>

      <div className="mt-2 min-w-0" dir="ltr">
        {pricesLoading ? (
          <Skeleton className="h-7 w-16" />
        ) : (
          <>
            {safeOriginalPrice > safePrice ? (
              <Price
                amount={safeOriginalPrice}
                currency={item.currency}
                className="block text-xs leading-none text-text-muted line-through"
              />
            ) : null}
            <span className="flex flex-wrap items-center gap-1">
              <Price
                amount={safePrice}
                currency={item.currency}
                className="text-sm font-bold text-discount"
              />
              {discountPercent > 0 ? (
                <span className="rounded bg-primary-tint px-1 text-2xs font-bold text-discount">
                  -{discountPercent}%
                </span>
              ) : null}
            </span>
          </>
        )}
      </div>
    </article>
  );
}

export default RecommendedProductCard;
