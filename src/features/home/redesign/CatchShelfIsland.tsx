"use client";

import type { CSSProperties, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCurrencyRefetch } from "@/features/currencies";
import { cn } from "@/shared/utils/cn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import ProductCard from "@/features/products/components/ProductCard";
import { RecommendedProductCard } from "@/features/products/components/RecommendedProductCard";
import {
  getBannerSectionItemsAction,
  getFlashSaleHomeItemsAction,
  getProductSliderItemsAction,
} from "../actions/homeCurrencyActions";
import { resolveLocalizedText } from "../utils";
import type { LocalizedText, ProductItem } from "../types";
import CatchCountdown from "./CatchCountdown";

interface CatchShelfIslandProps {
  fetchKind: "products" | "flash-sales" | "banner";
  endpoint: string;
  locale: string;
  title?: string;
  subtitle?: string;
  showTitle?: boolean;
  initialItems: ProductItem[];
  columnsCount?: number;
  badgeText?: LocalizedText;
  /** Extra header action (e.g. a countdown) rendered on the end side. */
  headerAction?: ReactNode;
  /** CMS timer setting — renders a countdown chip in the header. */
  showTimer?: boolean;
  timerEndAt?: string;
  /**
   * CMS section layout: `slider` (default) uses the native horizontal rail,
   * `grid` renders every product in a wrapped grid, and `list` renders compact
   * horizontal cards stacked in one/two columns.
   */
  layout?: "grid" | "slider" | "list";
}

/**
 * Rawd Al-Aseel product shelf: a native horizontal carousel (compact cards
 * with a next-card peek on mobile / 3 on tablet / N desktop columns)
 * rendering every CMS product, with currency-driven refetches and optional
 * CMS countdown. Native overflow scrolling gives mobile the same free-momentum
 * feel as the PDP recommended rail; desktop keeps arrow navigation.
 * Presentation only — card behavior lives in RecommendedProductCard.
 */
export default function CatchShelfIsland({
  fetchKind,
  endpoint,
  locale,
  title,
  subtitle,
  showTitle = true,
  initialItems,
  columnsCount,
  badgeText,
  headerAction,
  showTimer,
  timerEndAt,
  layout,
}: CatchShelfIslandProps) {
  const t = useTranslations("catchHome");
  const locale_ = useLocale();
  const isRtl = locale_ === "ar";
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canScroll, setCanScroll] = useState(false);
  const desktopColumns = Math.max(
    3,
    Math.min(5, Math.round(columnsCount ?? 5)),
  );
  const isSlider = layout !== "grid" && layout !== "list";
  const isList = layout === "list";
  const resolvedBadgeText = resolveLocalizedText(badgeText, locale);

  const fetchAction = useCallback(
    (currency: string) => {
      if (fetchKind === "flash-sales") {
        return getFlashSaleHomeItemsAction(endpoint, locale, currency);
      }
      if (fetchKind === "banner") {
        return getBannerSectionItemsAction(endpoint, locale, currency);
      }
      return getProductSliderItemsAction(endpoint, locale, currency);
    },
    [fetchKind, endpoint, locale],
  );

  const { data: items, isRefreshing } = useCurrencyRefetch(
    fetchAction,
    initialItems,
    initialItems[0]?.currency?.code,
  );

  const safeItems = Array.isArray(items) ? items : [];

  // Arrows only render when the rail actually overflows.
  useEffect(() => {
    const el = railRef.current;
    if (!el || !isSlider) return;
    const update = () => setCanScroll(el.scrollWidth > el.clientWidth + 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isSlider, safeItems.length, desktopColumns]);

  const scrollRail = useCallback(
    (direction: "prev" | "next") => {
      const el = railRef.current;
      if (!el) return;
      const amount = el.clientWidth * 0.8;
      const sign = direction === "next" ? 1 : -1;
      // Native scrollLeft runs negative in RTL, so the sign flips there.
      el.scrollBy({
        left: (isRtl ? -sign : sign) * amount,
        behavior: "smooth",
      });
    },
    [isRtl],
  );

  if (safeItems.length === 0) return null;

  const action =
    headerAction ??
    (showTimer && timerEndAt ? <CatchCountdown endsAt={timerEndAt} /> : null);

  const resolvedSubtitle = subtitle?.trim();
  const showHeader = showTitle ? Boolean(title) : false;

  return (
    <section className="w-full" aria-label={title}>
      {showHeader ? (
        <SectionHeader
          title={title ?? ""}
          subtitle={resolvedSubtitle}
          action={action}
          className="mb-4"
        />
      ) : action ? (
        <div className="mb-4 flex justify-end">{action}</div>
      ) : null}

      {isSlider ? (
        <div className="relative">
          <div
            ref={railRef}
            dir={isRtl ? "rtl" : "ltr"}
            className="catch-product-rail no-scrollbar"
            style={{ "--shelf-cols": desktopColumns } as CSSProperties}
          >
            {safeItems.map((product) => (
              <RecommendedProductCard
                key={product.id}
                item={product}
                badgeText={resolvedBadgeText || undefined}
                pricesLoading={isRefreshing}
              />
            ))}
          </div>

          {canScroll && (
            <>
              <button
                type="button"
                aria-label={t("shelf.previous")}
                onClick={() => scrollRail("prev")}
                className="absolute -start-2 top-[36%] z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-catch-border-soft bg-white/95 text-catch-charcoal shadow-elev-2 transition-all hover:bg-white active:scale-95 md:flex"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                aria-label={t("shelf.next")}
                onClick={() => scrollRail("next")}
                className="absolute -end-2 top-[36%] z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-catch-border-soft bg-white/95 text-catch-charcoal shadow-elev-2 transition-all hover:bg-white active:scale-95 md:flex"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2.5} />
              </button>
            </>
          )}
        </div>
      ) : (
        <div
          className={cn(
            isList ? "grid grid-cols-1 gap-3 xl:grid-cols-2" : "catch-cms-grid",
          )}
          style={
            isList
              ? undefined
              : ({
                  "--cms-cols-mobile": 2,
                  "--cms-cols-tablet": 3,
                  "--cms-cols-desktop": desktopColumns,
                } as CSSProperties)
          }
        >
          {safeItems.map((product) => (
            <ProductCard
              key={product.id}
              item={product}
              badgeText={resolvedBadgeText || undefined}
              pricesLoading={isRefreshing}
              variant={isList ? "list" : "grid"}
            />
          ))}
        </div>
      )}
    </section>
  );
}
