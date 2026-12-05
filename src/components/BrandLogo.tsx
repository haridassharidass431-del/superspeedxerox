import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

/**
 * Replaceable SVG Brand Logo Placeholder for SUPER SPEED XEROX.
 * Designed in Deep Purple, Navy Blue, and Gold so it can later be swapped with a custom image file.
 */
export function BrandLogo({
  compact = false,
  darkText = true,
  className,
}: BrandLogoProps) {
  const { t } = useLanguage();

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple via-brand-purpleDark to-brand-navy shadow-md ring-2 ring-amber-400/50">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Paper sheet base */}
          <rect
            x="9"
            y="6"
            width="20"
            height="26"
            rx="3"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          {/* Top speed lines */}
          <path
            d="M13 13H25M13 18H22"
            stroke="#4C1D95"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Gold speed bolt */}
          <path
            d="M23.5 19L17.5 27H22L20.5 34L28 24.5H23L23.5 19Z"
            fill="#F59E0B"
            stroke="#0F172A"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-base sm:text-lg font-extrabold tracking-tight",
              darkText ? "text-brand-navy" : "text-white"
            )}
          >
            {t.brand.name}
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] font-bold uppercase tracking-[0.16em]",
              darkText ? "text-brand-purple" : "text-amber-300"
            )}
          >
            {t.brand.logoSub}
          </span>
        </div>
      )}
    </div>
  );
}
