"use client";
import { useEffect, useRef, useReducer, useCallback, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Loader2, AlertTriangle, RefreshCw } from "lucide-react";
import { useAuthStore } from "@/features/auth";
import { useDisplayCurrency } from "@/features/currencies";
import { isGuestCheckoutEnabled } from "@/shared/constants/guestCheckout";
import { guestCartService } from "@/features/guest/services/guestCartService";
import { useGuestSessionStore } from "@/features/guest/store/useGuestSessionStore";
import { runWithGuestSession } from "@/features/guest/utils/guestErrors";
import { CartPageContentSkeleton } from "./skeletons/CartPageContentSkeleton";
import { useGuestCartStore } from "../store/useGuestCartStore";
import { useServerCartStore } from "../store/useServerCartStore";
import { cartService } from "../services/cartService";
import { CartSection } from "./CartSection";
import { CartSummary } from "./CartSummary";
import AvailableCoupons from "@/features/coupons/components/AvailableCoupons";
import MyAvailableCoupons from "@/features/coupons/components/MyAvailableCoupons";
import { MyCouponsList } from "@/features/coupons/components/MyCouponsList";
import { calcSubtotal, calcTotalQuantity } from "../utils";
import type { AppliedCoupon } from "@/features/coupons/types";
import { couponService } from "@/features/coupons/services/couponService";
import { ApiError } from "@/shared/lib/api";
import type { HydratedCartItem, CartApiItem, CartApiCart, CartLineIdentity } from "../types";
import { getCartLineKey, matchesCartLine } from "../types";
import type { GuestCart, GuestCartLine } from "@/features/guest/types";
import EmptyState from "@/components/ui/EmptyState";


// ---------------------------------------------------------------------------
// State machine
// ---------------------------------------------------------------------------
type CartSource = "guest" | "loading" | "syncing" | "server" | "error";

type CartState = {
  source: CartSource;
  serverItems: HydratedCartItem[];
  error: string | null;
  /** Cart line keys (product + variant) with an in-flight API request. */
  pendingItemIds: Set<string>;
};

type CartAction =
  | { type: "SET_GUEST" }
  | { type: "SET_SYNCING" }
  | { type: "SET_LOADING" }
  | { type: "SET_SERVER"; items: HydratedCartItem[] }
  | { type: "SET_ERROR"; error: string }
  | { type: "UPDATE_ITEM"; productId: number; quantity: number; line: CartLineIdentity }
  | { type: "REMOVE_ITEM"; productId: number; line: CartLineIdentity }
  | { type: "SET_ITEM_ROLLBACK"; items: HydratedCartItem[] }
  | { type: "ITEM_PENDING"; key: string }
  | { type: "ITEM_DONE"; key: string };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "SET_GUEST":
      return {
        ...state,
        source: "guest",
        serverItems: [],
        error: null,
        pendingItemIds: new Set(),
      };
    case "SET_SYNCING":
      return { ...state, source: "syncing", error: null };
    case "SET_LOADING":
      return { ...state, source: "loading", error: null };
    case "SET_SERVER":
      return {
        ...state,
        source: "server",
        serverItems: action.items,
        error: null,
      };
    case "SET_ERROR":
      return { ...state, source: "error", error: action.error };
    case "UPDATE_ITEM":
      return {
        ...state,
        serverItems: state.serverItems.map((i) =>
          matchesCartLine(i, action.productId, action.line)
            ? { ...i, quantity: action.quantity }
            : i,
        ),
      };
    case "REMOVE_ITEM":
      return {
        ...state,
        serverItems: state.serverItems.filter(
          (i) => !matchesCartLine(i, action.productId, action.line),
        ),
      };
    case "SET_ITEM_ROLLBACK":
      return { ...state, serverItems: action.items };
    case "ITEM_PENDING": {
      const next = new Set(state.pendingItemIds);
      next.add(action.key);
      return { ...state, pendingItemIds: next };
    }
    case "ITEM_DONE": {
      const next = new Set(state.pendingItemIds);
      next.delete(action.key);
      return { ...state, pendingItemIds: next };
    }
    default:
      return state;
  }
}

function deriveInitialSource(
  isAuthenticated: boolean,
  isSyncing: boolean,
  authHydrated: boolean,
): CartSource {
  if (!authHydrated) return "loading";
  if (!isAuthenticated) return "guest";
  if (isSyncing) return "syncing";
  return "loading";
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
interface CartPageContentProps {
  minimumOrderAmount: number;
  taxEnabled?: boolean;
  taxRate?: number | null;
}

export function CartPageContent({
  minimumOrderAmount,
  taxEnabled = false,
  taxRate = null,
}: CartPageContentProps) {
  const t = useTranslations("cartPage");
  const locale = useLocale();

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  // Flag ON: anonymous shoppers use the server-backed guest cart — the same
  // CartResource shape, so `processCart` handles it unchanged.
  const guestServerMode = isGuestCheckoutEnabled();
  // Effective display currency (backend-driven): silent server-cart refetches
  // key off it, matching the `X-Currency` header client `apiFetch` attaches.
  const displayCurrency = useDisplayCurrency();
  const guestItems = useGuestCartStore((s) => s.items);
  const guestRemoveItem = useGuestCartStore((s) => s.removeItem);
  const guestUpdateQuantity = useGuestCartStore((s) => s.updateQuantity);
  const isSyncing = useGuestCartStore((s) => s.isSyncing);
  const syncError = useGuestCartStore((s) => s.syncError);
  const setServerTotalQuantity = useServerCartStore((s) => s.setTotalQuantity);

  // The auth store rehydrates from localStorage asynchronously. Until that
  // finishes, `isAuthenticated` is a stale `false` — trusting it caused the
  // reload flash "empty cart → loading → cart". Same pattern as CheckoutForm.
  const [authHydrated, setAuthHydrated] = useState(false);
  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setAuthHydrated(true));
    if (useAuthStore.persist.hasHydrated()) setAuthHydrated(true); // eslint-disable-line react-hooks/set-state-in-effect
    return unsub;
  }, []);

  // Initialise source synchronously from store — prevents guest spinner flash
  // and correctly shows "syncing" if the hook is mid-sync when the page opens.
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    (): CartState => ({
      source: deriveInitialSource(isAuthenticated, isSyncing, authHydrated),
      serverItems: [],
      error: null,
      pendingItemIds: new Set<string>(),
    }),
  );

  // AbortController for the active getCart / getProduct fetch chain.
  // We do NOT use a ref that persists across remounts for "did load" tracking —
  // that pattern caused the infinite spinner when navigating away and back,
  // because useRef values survive Strict-Mode remounts and navigation remounts
  // while useReducer state resets. Instead we rely on the fact that React
  // effects always run on mount; loadServerCart() itself is idempotent (it
  // cancels any in-flight request and starts fresh).
  const abortRef = useRef<AbortController | null>(null);

  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [stickyTop, setStickyTop] = useState<number | null>(null);
  const couponDiscount = appliedCoupon?.discount_amount ?? 0;

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const update = () =>
      setStickyTop(window.innerWidth >= 1024 ? header.offsetHeight + 24 : null);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);


  // -------------------------------------------------------------------------
  // processCart — map server cart data into all local state
  // -------------------------------------------------------------------------
  const processCart = useCallback((cart: CartApiCart | GuestCart | null) => {
    if (!cart) {
      dispatch({ type: "SET_SERVER", items: [] });
      setAppliedCoupon(null);
      return;
    }

    const mapItem = (item: CartApiItem): HydratedCartItem => {
      return {
        product_id: item.product_id,
        product_variant_id: item.product_variant_id ?? null,
        cartItemId: item.id,
        quantity: item.quantity,
        variant_label: item.attributes?.length
          ? item.attributes.map((a) => `${a.attribute}: ${a.value}`).join(" / ")
          : null,
        name: item.product.name,
        image: item.product.thumbnail,
        price: item.price,
        current_price: item.quantity > 0 ? item.total_price / item.quantity : item.price,
        total_price: item.total_price,
        discount_amount: item.discount_amount,
        promotion_id: item.promotion_id,
        slug: item.product.slug,
        sku: "",
        // Server cart items are reserved, but the cart API exposes no stock
        // count — leave stock_quantity unset rather than fabricating one.
        in_stock: true,
        stock_quantity: undefined,
      };
    };

    const mapGuestItem = (item: GuestCartLine): HydratedCartItem => ({
      product_id: item.productId,
      product_variant_id: item.productVariantId,
      cartItemId: item.id,
      quantity: item.quantity,
      variant_label: item.attributes.length
        ? item.attributes.map((a) => `${a.attribute}: ${a.value}`).join(" / ")
        : null,
      name: item.name,
      image: item.image,
      price: item.unitPrice,
      current_price:
        item.quantity > 0 ? item.subtotal / item.quantity : item.unitPrice,
      total_price: item.subtotal,
      discount_amount: 0,
      promotion_id: null,
      slug: item.slug,
      sku: item.sku,
      in_stock: item.isAvailable,
      stock_quantity: undefined,
    });

    // Guest carts are already normalized; authenticated carts still use the
    // API field names. The single discriminator is `totalQuantity`.
    if ("totalQuantity" in cart) {
      dispatch({ type: "SET_SERVER", items: cart.items.map(mapGuestItem) });
      setAppliedCoupon(null);
      return;
    }

    const items: HydratedCartItem[] = [];
    items.push(...(cart.normal_items ?? []).map((i) => mapItem(i)));
    // Defensive: backend may still return legacy fast_items — merge into the
    // single cart instead of dropping them.
    const legacyFast = (cart as unknown as { fast_items?: CartApiItem[] }).fast_items;
    if (legacyFast) {
      items.push(...legacyFast.map((i) => mapItem(i)));
    }

    dispatch({ type: "SET_SERVER", items });

    if (cart.coupon && cart.coupon_code) {
      setAppliedCoupon({
        code: cart.coupon_code,
        name: cart.coupon.name,
        discount_amount: cart.coupon_discount,
      });
    } else {
      setAppliedCoupon(null);
    }
  }, []);

  // -------------------------------------------------------------------------
  // refreshCart — silent background re-fetch (no loading spinner)
  // -------------------------------------------------------------------------
  const refreshCart = useCallback(async () => {
    try {
      const cart = guestServerMode
        ? await runWithGuestSession(locale, () => guestCartService.getCart(locale))
        : await cartService.getCart(locale);
      if (cart) processCart(cart);
    } catch {
      // silent — cart data stays as-is
    }
  }, [guestServerMode, locale, processCart]);

  // -------------------------------------------------------------------------
  // loadServerCart — initial fetch with loading state + abort support
  // -------------------------------------------------------------------------
  const loadServerCart = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    dispatch({ type: "SET_LOADING" });

    try {
      const cart = guestServerMode
        ? await (async () => {
            await useGuestSessionStore.getState().ensureSession(locale);
            return runWithGuestSession(locale, () =>
              guestCartService.getCart(locale),
            );
          })()
        : await cartService.getCart(locale);
      if (controller.signal.aborted) return;

      if (cart) {
        processCart(cart);
      } else {
        dispatch({ type: "SET_SERVER", items: [] });
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      const status = err instanceof ApiError ? err.status : 0;
      const msg = status === 401
        ? "Your session has expired. Please log in again."
        : err instanceof Error ? err.message : "Failed to load cart";
      dispatch({ type: "SET_ERROR", error: msg });
    }
  }, [guestServerMode, locale, processCart]);

  // -------------------------------------------------------------------------
  // Auth / sync state machine effect
  //
  // Key design: NO didLoadRef. React effects always fire on component mount,
  // so navigate-away → navigate-back naturally re-triggers this effect and
  // re-loads the cart. loadServerCart() cancels any duplicate in-flight request
  // via abortRef, so calling it multiple times is safe.
  // -------------------------------------------------------------------------
  useEffect(() => {
    // Auth metadata is still rehydrating — don't trust the stale
    // `isAuthenticated: false` snapshot to dispatch SET_GUEST or fetch.
    if (!authHydrated) return;

    if (!isAuthenticated) {
      abortRef.current?.abort();
      // Flag ON: anonymous users load the server-backed guest cart (the
      // legacy localStorage path remains the fallback when disabled).
      if (guestServerMode) {
        loadServerCart(); // eslint-disable-line react-hooks/set-state-in-effect
        return;
      }
      dispatch({ type: "SET_GUEST" });
      return;
    }

    if (isSyncing) {
      // Guest cart is being bulk-uploaded. Show syncing UI; when isSyncing
      // flips to false this effect will re-run and kick off loadServerCart().
      dispatch({ type: "SET_SYNCING" });
      return;
    }

    if (syncError) {
      // Sync failed — fall back to guest items so the user can retry.
      dispatch({ type: "SET_GUEST" });
      return;
    }

    // Authenticated and sync complete (or no guest items): load from server.
    loadServerCart();
  }, [authHydrated, isAuthenticated, guestServerMode, isSyncing, syncError, loadServerCart]);

  // Abort any in-flight request on unmount (navigation away).
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Silently re-fetch server cart prices when the currency changes. The
  // client already attaches `X-Currency` to `getCart`; the mount load
  // covers first paint, so skip the initial run. Guest carts are priced
  // locally at add-to-cart time and are unaffected.
  const currencyMounted = useRef(false);
  useEffect(() => {
    if (!currencyMounted.current) {
      currencyMounted.current = true;
      return;
    }
    if (state.source === "server") {
      refreshCart(); // eslint-disable-line react-hooks/set-state-in-effect
    }
  }, [displayCurrency.code, state.source, refreshCart]);

  // Keep the header badge in sync with whatever items the cart page is showing.
  useEffect(() => {
    if (state.source === "server") {
      setServerTotalQuantity(calcTotalQuantity(state.serverItems));
    }
  }, [state.source, state.serverItems, setServerTotalQuantity]);

  // -------------------------------------------------------------------------
  // Handlers — optimistic update with snapshot rollback on error
  // -------------------------------------------------------------------------
  const handleUpdateQuantity = useCallback(
    async (productId: number, quantity: number, line: CartLineIdentity) => {
      // Guest path — mutate store
      if (state.source !== "server") {
        if (quantity <= 0) {
          guestRemoveItem(productId, line);
        } else {
          guestUpdateQuantity(productId, quantity, line);
        }
        return;
      }

      const item = state.serverItems.find((i) => matchesCartLine(i, productId, line));
      if (!item || !item.cartItemId) return;
      const itemId = item.cartItemId;
      const pendingKey = getCartLineKey(productId, {
        productVariantId: item.product_variant_id ?? null,
      });
      if (state.pendingItemIds.has(pendingKey)) return;

      const snapshot = state.serverItems;
      // The update endpoint treats `quantity` as a delta for both authenticated
      // and guest carts — send the absolute difference, never the target.
      const delta = Math.abs(quantity - item.quantity);
      if (delta === 0) return;

      dispatch({ type: "ITEM_PENDING", key: pendingKey });

      try {
        if (quantity <= 0) {
          dispatch({ type: "REMOVE_ITEM", productId, line });
          if (guestServerMode) {
            const cart = await runWithGuestSession(locale, () =>
              guestCartService.removeLine(itemId, locale),
            );
            if (cart) processCart(cart);
            else dispatch({ type: "SET_SERVER", items: [] });
          } else {
            await cartService.removeItem(itemId, locale);
          }
        } else {
          dispatch({ type: "UPDATE_ITEM", productId, quantity, line });
          const operation = quantity > item.quantity ? "increment" : "decrement";
          const payload = {
            item: {
              product_id: productId,
              quantity: delta,
              operation,
              product_variant_id: item.product_variant_id ?? null,
              shipping_method: "scheduled",
            },
          } as const;
          const updatedCart = guestServerMode
            ? await runWithGuestSession(locale, () =>
                guestCartService.updateItem(payload, locale),
              )
            : await cartService.updateItem(payload, locale);
          processCart(updatedCart);
        }
      } catch {
        dispatch({ type: "SET_ITEM_ROLLBACK", items: snapshot });
      } finally {
        dispatch({ type: "ITEM_DONE", key: pendingKey });
      }
    },
    [
      state.source,
      state.serverItems,
      state.pendingItemIds,
      guestServerMode,
      locale,
      guestRemoveItem,
      guestUpdateQuantity,
      processCart,
    ],
  );

  const handleRemove = useCallback(
    (productId: number, line: CartLineIdentity) => handleUpdateQuantity(productId, 0, line),
    [handleUpdateQuantity],
  );

  const handleRetryLoad = useCallback(() => {
    loadServerCart();
  }, [loadServerCart]);

  // -------------------------------------------------------------------------
  // Retry sync (when syncError is set)
  // -------------------------------------------------------------------------
  const handleRetrySync = useCallback(() => {
    const { items, getSyncPayload, setSyncing, setSyncError, clearCart } =
      useGuestCartStore.getState();

    if (items.length === 0) {
      loadServerCart();
      return;
    }

    setSyncing(true);
      cartService
      .addBulkToCart(getSyncPayload(), locale)
      .then(() => {
        clearCart();
        setSyncing(false);
      })
      .catch((err: unknown) => {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to sync your cart. Please try again.";
        setSyncError(message);
      });
  }, [loadServerCart, locale]);

  // -------------------------------------------------------------------------
  // Derived display data
  // -------------------------------------------------------------------------
  const displayItems: HydratedCartItem[] =
    state.source === "server" ? state.serverItems : guestItems.map((g) => ({
      ...g,
      name: g.name ?? `Product #${g.product_id}`,
      image: g.image ?? "",
      price: g.price ?? 0,
      current_price: g.current_price ?? 0,
      slug: g.slug ?? "",
      sku: g.sku ?? "",
      in_stock: g.in_stock ?? false,
      stock_quantity: g.stock_quantity ?? 0,
    }));

  const subtotal = calcSubtotal(
    displayItems.map((i) => ({ price: i.current_price, quantity: i.quantity })),
  );
  const totalQuantity = calcTotalQuantity(displayItems);

  // -------------------------------------------------------------------------
  // Render states
  // -------------------------------------------------------------------------
  if (state.source === "loading") {
    return <CartPageContentSkeleton />;
  }

  if (state.source === "syncing") {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-sm font-medium text-text-secondary">
          Syncing your cart…
        </p>
      </div>
    );
  }

  if (state.source === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertTriangle className="mb-3 h-10 w-10 text-red-400" />
        <p className="text-sm text-text-secondary">{state.error}</p>
        <button
          onClick={handleRetryLoad}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2 text-sm font-medium text-white"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Sync error banner */}
      {syncError && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-red-700">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              Some items from your guest cart could not be synced:{" "}
              <strong>{syncError}</strong>
            </span>
          </div>
          <button
            onClick={handleRetrySync}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            Retry sync
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-2xl sm:text-3xl font-bold">{t("title")}</h2>
      </div>

      {displayItems.length === 0 ? (
        <EmptyState
          variant="cart"
          title={t("emptyTitle")}
          description={t("emptyDescription")}
          actions={
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-base font-bold text-white shadow-sm shadow-primary/40 transition-all hover:bg-primary-dark hover:shadow-md"
            >
              {t("startShopping")}
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CartSection
              items={displayItems}
              pendingItemIds={state.pendingItemIds}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemove}
              minimumOrderAmount={minimumOrderAmount}
              couponSlot={
                isAuthenticated ? (
                  <MyCouponsList
                    appliedCouponCode={appliedCoupon?.code ?? null}
                    onApplied={refreshCart}
                  />
                ) : null
              }
            />
          </div>

          <div className="lg:col-span-1">
            <div
              className="space-y-6 lg:sticky lg:top-24"
              style={stickyTop !== null ? { top: stickyTop } : undefined}
            >
              <CartSummary
                subtotal={subtotal}
                quantity={totalQuantity}
                appliedCoupon={appliedCoupon}
                couponDiscount={couponDiscount}
                taxEnabled={taxEnabled}
                taxRate={taxRate}
                onCouponApplied={async () => { await refreshCart(); }}
              />
              {isAuthenticated && (
                <>
                  <MyAvailableCoupons
                    appliedCouponCode={appliedCoupon?.code ?? null}
                    onCouponApplied={async () => {
                      await refreshCart();
                    }}
                  />
                  <AvailableCoupons
                    onSelectCoupon={async (coupon) => {
                      if (isAuthenticated) {
                        await couponService.removeCoupon(locale);
                      }
                      await couponService.applyCoupon(coupon.code, locale);
                      await refreshCart();
                    }}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}