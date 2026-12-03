"use client";

import { useAuthStore } from "@/features/auth";
import { isGuestCheckoutEnabled } from "@/shared/constants/guestCheckout";
import { useGuestCartStore } from "../store/useGuestCartStore";
import { useServerCartStore } from "../store/useServerCartStore";

/**
 * Badge count for the cart that actually owns the shopper's items.
 *
 * - Authenticated shoppers read the server cart.
 * - Anonymous shoppers with the guest-checkout flag ON write to the
 *   server-backed guest cart, so they must read the server store too.
 * - Anonymous shoppers with the flag OFF use the legacy localStorage cart.
 */
export function useCartCount(): number {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const guestCartCount = useGuestCartStore((s) => s.getTotalItems());
  const serverCartCount = useServerCartStore((s) => s.totalQuantity);

  return isAuthenticated || isGuestCheckoutEnabled()
    ? serverCartCount
    : guestCartCount;
}
