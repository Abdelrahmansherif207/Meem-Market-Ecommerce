import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
  DEFAULT_COMPACT_LOGO,
  DEFAULT_LOGO,
} from "@/features/settings/constants";

interface MeemMobileLogoLockupProps {
  /** CMS/settings logo. When absent or the default wordmark, the compact emblem is used. */
  src?: string | null;
  siteName?: string;
}

/**
 * Compact brand lockup for the mobile header. The full horizontal World
 * Centers logo is too wide for the search row, so the supplied emblem is used
 * at the same anchor and size as the sticky header.
 */
export default function MeemMobileLogoLockup({
  src,
  siteName,
}: MeemMobileLogoLockupProps) {
  const brandName = siteName || "World Centers";
  return (
    <Link
      href="/"
      aria-label={brandName}
      className="flex shrink-0 items-center gap-2"
    >
      {src && src !== DEFAULT_LOGO ? (
        <Image
          src={src}
          alt=""
          width={300}
          height={105}
          priority
          className="h-10 w-auto max-w-[140px] object-contain"
        />
      ) : (
        <Image
          src={DEFAULT_COMPACT_LOGO}
          alt=""
          width={256}
          height={256}
          priority
          className="h-10 w-10 object-contain"
        />
      )}
    </Link>
  );
}
