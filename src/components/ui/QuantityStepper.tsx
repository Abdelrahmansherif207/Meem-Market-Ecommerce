"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  /** When value is 1, the decrement button becomes a remove (trash) action. */
  decrementAsRemove?: boolean;
  incrementDisabled?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  /** "pill" = card-overlay stepper; "outline" = bordered control for forms/summary rows. */
  variant?: "pill" | "outline";
  size?: "sm" | "md";
  incrementLabel?: string;
  decrementLabel?: string;
  removeLabel?: string;
  className?: string;
}

/**
 * Single canonical quantity stepper used by cards, PDP actions, and cart rows.
 *
 * The `pill` variant (cards / PDP overlays) always renders the full
 * trash | count | plus control so the +/- buttons never disappear; the
 * `outline` variant is used by cart rows and forms.
 *
 * All interactive targets are at least 44px (sm variant 36px inside
 * dense cards), matching the previous stepper sizing.
 */
export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  decrementAsRemove = false,
  incrementDisabled = false,
  disabled = false,
  min = 1,
  max,
  variant = "outline",
  size = "md",
  incrementLabel = "Increase quantity",
  decrementLabel = "Decrease quantity",
  removeLabel = "Remove item",
  className,
}: QuantityStepperProps) {
  const pill = variant === "pill";

  const btnBase = cn(
    "flex shrink-0 items-center justify-center rounded-full disabled:cursor-not-allowed",
    size === "sm"
      ? pill
        ? "h-9 w-9 sm:h-8 sm:w-8"
        : "h-10 w-10"
      : "h-11 w-11",
    pill ? "text-qty-ink hover:bg-catch-surface-deep" : "hover:bg-surface",
  );

  /* ── outline variant (cart rows, forms) — unchanged ──────────────────── */
  if (!pill) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-0.5 rounded-lg border border-border bg-white",
          disabled && "pointer-events-none",
          className,
        )}
      >
        <button
          type="button"
          onClick={onDecrement}
          disabled={disabled || value <= min}
          className={btnBase}
          aria-label={decrementAsRemove && value === 1 ? removeLabel : decrementLabel}
        >
          {decrementAsRemove && value === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
        </button>

        <span
          className={cn("min-w-6 text-center font-bold tabular-nums", size === "sm" ? "text-sm" : "text-base")}
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={onIncrement}
          disabled={disabled || incrementDisabled || (max !== undefined && value >= max)}
          className={cn(btnBase, incrementDisabled && "cursor-not-allowed")}
          aria-label={incrementLabel}
        >
          <Plus className="size-4" />
        </button>
      </div>
    );
  }

  /* ── pill variant (cards / PDP overlay): always show the full control ─── */
  return (
    <div
      className={cn("inline-flex items-center", disabled && "pointer-events-none", className)}
    >
      <div className="inline-flex items-center gap-1 rounded-full bg-qty-surface px-1 shadow-elev-1">
        <button
          type="button"
          onClick={onDecrement}
          // Trash must stay clickable at 1 — it removes the item.
          disabled={disabled || (value <= min && !decrementAsRemove)}
          className={btnBase}
          aria-label={decrementAsRemove && value === 1 ? removeLabel : decrementLabel}
        >
          {decrementAsRemove && value === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
        </button>

        <span
          className={cn(
            "min-w-6 text-center font-medium tabular-nums text-qty-ink",
            size === "sm" ? "text-sm" : "text-base",
          )}
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={onIncrement}
          disabled={disabled || incrementDisabled || (max !== undefined && value >= max)}
          className={cn(btnBase, incrementDisabled && "cursor-not-allowed")}
          aria-label={incrementLabel}
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}
