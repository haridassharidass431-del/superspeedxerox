import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  darkText = true,
  className,
}: BrandLogoProps) {
  const { t } = useLanguage();

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <img
        src="/shop-logo.jpeg"
        alt="SUPER SPEED XEROX – Thiruvarur"
        className="h-11 w-11 shrink-0 rounded-full object-cover shadow-md ring-2 ring-amber-400/50"
      />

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
