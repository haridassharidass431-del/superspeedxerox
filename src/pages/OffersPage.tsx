import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Award,
  Gift,
  GraduationCap,
  Layers,
  Loader2,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchPublicOffers } from "@/lib/api/supabaseService";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { isSupabaseConfigured } from "@/lib/supabase";
import { OfferRow, pickFirstString } from "@/types/database";

export function OffersPage() {
  const { t } = useLanguage();
  const [liveOffers, setLiveOffers] = useState<OfferRow[] | null>(null);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let mounted = true;
    fetchPublicOffers()
      .then((rows) => {
        if (!mounted) return;
        setLiveOffers(rows);
      })
      .catch((err) => {
        if (!mounted) return;
        setErrorMsg(err instanceof Error ? err.message : "Failed to load offers.");
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const mappedDbOffers = (liveOffers ?? []).map((row) => ({
    title: pickFirstString(row, ["title", "name", "offer_title"], "Student Offer"),
    badge: pickFirstString(
      row,
      ["badge", "discount_label", "offer_type", "category"],
      "Student Offer"
    ),
    desc: pickFirstString(
      row,
      ["description", "details", "summary"],
      "Available at participating SUPER SPEED XEROX shop."
    ),
  }));

  const offerCards =
    isSupabaseConfigured && mappedDbOffers.length > 0
      ? mappedDbOffers
      : t.offersSection.cards;

  const rewardCards = t.offersSection.rewards;

  return (
    <div className="py-12 sm:py-16 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-12">
        {/* Student Offers */}
        <div>
          <div className="mx-auto max-w-3xl text-center space-y-3">
            <Badge variant="gold">{t.offersSection.eyebrow}</Badge>
            <h1 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
              {t.offersSection.title}
            </h1>
            <p className="text-slate-600">{t.offersSection.subtitle}</p>
          </div>

          {errorMsg && (
            <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isLoading ? (
            <div className="mt-10 flex justify-center py-8">
              <Loader2 className="h-7 w-7 animate-spin text-brand-purple" />
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {offerCards.map((offer, idx) => {
                const Icon = idx % 3 === 0 ? Sparkles : idx % 3 === 1 ? Printer : Gift;
                return (
                  <Card key={`${offer.title}-${idx}`} className="hover:shadow-md border-slate-200">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge variant="gold">{offer.badge}</Badge>
                      </div>
                      <CardTitle className="mt-3 text-xl text-brand-navy">
                        {offer.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 leading-relaxed">{offer.desc}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Rewards Section */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="mx-auto max-w-2xl text-center space-y-2">
            <Badge variant="purpleSoft" className="gap-1.5">
              <Award className="h-3.5 w-3.5" />
              <span>SUPER SPEED XEROX REWARDS</span>
            </Badge>
            <h2 className="font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">
              {t.offersSection.rewardsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t.offersSection.rewardsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rewardCards.map((reward) => (
              <Card key={reward.title} className="bg-slate-50/70 border-slate-200">
                <CardHeader className="pb-2">
                  <Badge variant="navySoft" className="w-fit mb-2">
                    {reward.tag}
                  </Badge>
                  <CardTitle className="text-lg text-brand-navy">{reward.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 leading-relaxed">{reward.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span className="font-medium">{t.offersSection.shopOnlyNotice}</span>
          </div>
        </div>

        {/* Future Card Categories Architectural Note */}
        <Card className="border-brand-purple/20 bg-white">
          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge variant="gold" className="gap-1.5">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{t.cardSection.activeBadge}</span>
              </Badge>
              <h3 className="font-display text-lg font-bold text-brand-navy flex items-center gap-2 pt-1">
                <Layers className="h-5 w-5 text-brand-purple" />
                <span>{t.cardSection.architectureTitle}</span>
              </h3>
              <p className="text-sm text-slate-600">{t.cardSection.futureCategoriesNote}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
