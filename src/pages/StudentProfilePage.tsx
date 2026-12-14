import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  BookOpen,
  Camera,
  Check,
  Crown,
  IdCard,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Trophy,
  Truck,
  User,
} from "lucide-react";
import { StudentMembershipCardPreview } from "@/components/StudentMembershipCardPreview";
import { StudentPointsLookup } from "@/components/StudentPointsLookup";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getActiveMembershipCategories } from "@/config/membershipCategories";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { toPublicStudentRecords, useLocalShopStore } from "@/lib/store/localShopStore";
import { PublicStudentPointsResult } from "@/types/membership";

const SERVICE_CATEGORY_ICONS = [Printer, BookOpen, Laptop, Camera, Truck];
const SERVICE_CATEGORY_STYLES = [
  {
    card: "border-purple-200 from-white to-purple-50/80 hover:border-purple-300 hover:shadow-purple-100",
    icon: "bg-purple-100 text-brand-purple",
  },
  {
    card: "border-sky-200 from-white to-sky-50/80 hover:border-sky-300 hover:shadow-sky-100",
    icon: "bg-sky-100 text-sky-700",
  },
  {
    card: "border-emerald-200 from-white to-emerald-50/80 hover:border-emerald-300 hover:shadow-emerald-100",
    icon: "bg-emerald-100 text-emerald-700",
  },
  {
    card: "border-pink-200 from-white to-pink-50/80 hover:border-pink-300 hover:shadow-pink-100",
    icon: "bg-pink-100 text-pink-700",
  },
  {
    card: "border-amber-200 from-white to-amber-50/80 hover:border-amber-300 hover:shadow-amber-100",
    icon: "bg-amber-100 text-amber-700",
  },
];

export function StudentProfilePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { members } = useLocalShopStore();
  const publicStudents = toPublicStudentRecords(members);
  const [activeStudent, setActiveStudent] = useState<
    (PublicStudentPointsResult & { rank: number }) | null
  >(null);

  const activeCategories = getActiveMembershipCategories();
  const studentCategory = activeCategories[0];

  const handleViewLeaderboard = (studentId?: string) => {
    if (studentId) {
      navigate(`/leaderboard?highlight=${encodeURIComponent(studentId)}`);
    } else {
      navigate("/leaderboard");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Compact Student Profile & Digital Card Hero */}
      <section className="brand-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="container relative mx-auto px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Brand Welcome + Live Student Profile Summary */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-3.5 py-1 text-xs sm:text-sm font-extrabold tracking-wide text-amber-300">
                <Crown className="h-4 w-4 text-amber-300" />
                <span>{t.brand.offerBadge}</span>
              </div>

              <div>
                <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
                  {t.brand.name}
                </p>
                <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                  {t.brand.welcomeTitle}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-200">
                  {t.profilePage.profileHint}
                </p>
              </div>

              {/* Student Profile Details Card */}
              <Card className="border-white/20 bg-white/10 text-white backdrop-blur-md">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      <span>{t.profilePage.profileCardHeading}</span>
                    </span>
                    <Badge variant="gold" className="gap-1">
                      <Trophy className="h-3 w-3" />
                      <span>
                        {activeStudent
                          ? `Rank #${activeStudent.rank}`
                          : t.profilePage.notSelectedRank}
                      </span>
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        {t.pointsSection.resultLabels.name}
                      </p>
                      <p className="font-display font-bold text-white">
                        {activeStudent ? activeStudent.studentName : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        {t.cardSection.memberIdLabel}
                      </p>
                      <p className="font-mono font-bold text-amber-300 flex items-center gap-1">
                        <IdCard className="h-3.5 w-3.5 shrink-0" />
                        <span>{activeStudent ? activeStudent.studentId : "—"}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        {t.pointsSection.resultLabels.membershipType}
                      </p>
                      <p className="text-xs font-bold text-amber-200">
                        {activeStudent
                          ? activeStudent.membershipType
                          : studentCategory?.membershipName ?? "MEMBERSHIP"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        {t.pointsSection.resultLabels.points}
                      </p>
                      <p className="font-display text-xl font-extrabold text-amber-300 flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        <span>{activeStudent ? activeStudent.points : "—"}</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Digital Membership Card */}
            <div className="lg:col-span-6">
              {studentCategory && (
                <StudentMembershipCardPreview
                  category={studentCategory}
                  memberNameLabel={t.cardSection.memberNameLabel}
                  memberName={
                    activeStudent
                      ? activeStudent.studentName
                      : t.cardSection.sampleMemberName
                  }
                  memberIdLabel={t.cardSection.memberIdLabel}
                  memberId={
                    activeStudent ? activeStudent.studentId : t.cardSection.sampleMemberId
                  }
                  pointsLabel={t.cardSection.pointsLabel}
                  pointsValue={
                    activeStudent ? String(activeStudent.points) : t.cardSection.samplePoints
                  }
                  qrOptionalLabel={t.cardSection.qrOptionalLabel}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-purple-50/70 via-white to-amber-50/40 py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-28 h-64 w-64 rounded-full bg-purple-200/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl"
        />
        <div className="container relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <Badge variant="gold">{t.homeServices.subtitle}</Badge>
            <h2 className="bg-gradient-to-r from-brand-purple to-amber-600 bg-clip-text font-display text-2xl font-extrabold text-transparent sm:text-3xl">
              {t.homeServices.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.homeServices.categories.map((category, index) => {
              const Icon = SERVICE_CATEGORY_ICONS[index];
              const style = SERVICE_CATEGORY_STYLES[index];
              return (
                <Card
                  key={category.title}
                  className={`group service-card-enter border bg-gradient-to-br shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${style.card}`}
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.icon}`}>
                        <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-brand-navy">
                        {category.title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {category.items.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-brand-navy p-5 text-white sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {t.homeServices.addressLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-100">
                    {t.homeServices.addressValue}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+917094533248"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-amber-300" />
                  <span>{t.homeServices.callLabel}: 7094533248</span>
                </a>
                <a
                  href="https://wa.me/917094533248"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.homeServices.whatsappLabel}</span>
                </a>
              </div>
            </div>
            <p className="mt-5 border-t border-white/15 pt-4 text-center font-display text-base font-bold text-amber-300 sm:text-lg">
              {t.homeServices.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Reused Phase 2 Student Points Lookup */}
      <StudentPointsLookup
        students={publicStudents}
        onViewLeaderboard={handleViewLeaderboard}
        onActiveStudentChange={setActiveStudent}
      />
    </div>
  );
}
