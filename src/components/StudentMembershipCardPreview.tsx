import { Crown, GraduationCap, QrCode } from "lucide-react";
import { MembershipCategoryConfig, MembershipDesignTheme } from "@/types/membership";
import { cn } from "@/lib/utils";

interface StudentMembershipCardPreviewProps {
  category: MembershipCategoryConfig;
  memberNameLabel: string;
  memberName: string;
  memberIdLabel: string;
  memberId: string;
  pointsLabel: string;
  pointsValue: string;
  qrOptionalLabel: string;
}

const THEME_CLASSES: Record<MembershipDesignTheme, string> = {
  "purple-gold":
    "bg-gradient-to-br from-brand-purpleDark via-brand-purple to-brand-navy border-amber-400/50",
  "navy-gold":
    "bg-gradient-to-br from-slate-900 via-brand-navyMid to-slate-950 border-amber-400/50",
  "emerald-gold":
    "bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 border-amber-400/50",
};

/**
 * Reusable Digital Membership Card component.
 * Every card displays a premium GOLD heading and adapts to any category theme.
 */
export function StudentMembershipCardPreview({
  category,
  memberNameLabel,
  memberName,
  memberIdLabel,
  memberId,
  pointsLabel,
  pointsValue,
  qrOptionalLabel,
}: StudentMembershipCardPreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border-2 p-6 sm:p-7 text-white shadow-2xl transition-all duration-300",
        THEME_CLASSES[category.designTheme]
      )}
    >
      {/* Subtle metallic shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-400/15 blur-2xl"
      />

      {/* Top Row: Business Title + Premium Gold Heading */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-200">
            {category.cardTitle}
          </p>
          <div className="mt-1.5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 px-3 py-1 shadow-md">
            <Crown className="h-4 w-4 text-slate-950" />
            <span className="font-display text-sm sm:text-base font-extrabold tracking-wider text-slate-950">
              {category.cardHeading}
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-white/10 px-3 py-1 text-xs font-semibold text-amber-200">
          <GraduationCap className="h-3.5 w-3.5 text-amber-300" />
          <span>{category.membershipName}</span>
        </div>
      </div>

      {/* Middle Details + Optional QR */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
              {memberNameLabel}
            </p>
            <p className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-wide text-white">
              {memberName}
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
                {memberIdLabel}
              </p>
              <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-amber-300">
                {memberId}
              </p>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
                {pointsLabel}
              </p>
              <p className="mt-0.5 font-display text-lg font-extrabold text-amber-300">
                {pointsValue}
              </p>
            </div>
          </div>
        </div>

        {/* Optional QR Slot */}
        <div className="flex flex-col items-center self-start sm:self-end rounded-2xl bg-white p-3 text-brand-navy shadow-lg">
          <QrCode className="h-14 w-14 text-brand-navy" />
          <span className="mt-1 text-[9px] font-bold uppercase tracking-tight text-slate-600">
            {qrOptionalLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
