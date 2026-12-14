import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Crown, IdCard, Trophy, User } from "lucide-react";
import { StudentMembershipCardPreview } from "@/components/StudentMembershipCardPreview";
import { StudentPointsLookup } from "@/components/StudentPointsLookup";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getActiveMembershipCategories } from "@/config/membershipCategories";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { toPublicStudentRecords, useLocalShopStore } from "@/lib/store/localShopStore";
import { PublicStudentPointsResult } from "@/types/membership";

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

      {/* Reused Phase 2 Student Points Lookup */}
      <StudentPointsLookup
        students={publicStudents}
        onViewLeaderboard={handleViewLeaderboard}
        onActiveStudentChange={setActiveStudent}
      />
    </div>
  );
}
