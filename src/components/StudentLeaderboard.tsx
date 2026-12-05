import { useCallback, useEffect, useState } from "react";
import {
  Award,
  Clock,
  FlaskConical,
  Info,
  Medal,
  RefreshCw,
  Trophy,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DemoPublicStudentRecord } from "@/data/demoStudents";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildLeaderboard } from "@/lib/leaderboard";
import { isSupabaseConfigured } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { LeaderboardEntry } from "@/types/membership";

interface StudentLeaderboardProps {
  students: DemoPublicStudentRecord[];
  highlightedStudentId?: string | null;
}

const AUTO_REFRESH_INTERVAL_MS = 30_000;

export function StudentLeaderboard({
  students,
  highlightedStudentId,
}: StudentLeaderboardProps) {
  const { t } = useLanguage();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    buildLeaderboard(students)
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(() => new Date());

  const loadLeaderboard = useCallback(() => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setLeaderboard(buildLeaderboard(students));
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 250);
  }, [students]);

  useEffect(() => {
    setLeaderboard(buildLeaderboard(students));
    const timer = window.setInterval(() => {
      setLeaderboard(buildLeaderboard(students));
      setLastUpdated(new Date());
    }, AUTO_REFRESH_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [students]);

  const renderRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 font-display text-xs font-extrabold text-amber-900">
          <Trophy className="h-3.5 w-3.5 text-amber-600" />
          <span>Rank 1</span>
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-300 px-3 py-1 font-display text-xs font-extrabold text-slate-800">
          <Medal className="h-3.5 w-3.5 text-slate-600" />
          <span>Rank 2</span>
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 border border-orange-300 px-3 py-1 font-display text-xs font-extrabold text-orange-900">
          <Medal className="h-3.5 w-3.5 text-orange-600" />
          <span>Rank 3</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center rounded-full bg-slate-50 border border-slate-200 px-3 py-1 font-mono text-xs font-bold text-slate-700">
        Rank {rank}
      </span>
    );
  };

  return (
    <section
      id="leaderboard"
      className="py-14 sm:py-18 bg-slate-50 border-b border-slate-200"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="purpleSoft">{t.leaderboardSection.eyebrow}</Badge>
            <h2 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl flex items-center gap-2.5">
              <Trophy className="h-7 w-7 text-amber-500" />
              <span>{t.leaderboardSection.title}</span>
            </h2>
            <p className="max-w-2xl text-slate-600">{t.leaderboardSection.subtitle}</p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={loadLeaderboard}
            disabled={isRefreshing}
            className="w-fit"
          >
            <RefreshCw
              className={cn("h-4 w-4 text-brand-purple", isRefreshing && "animate-spin")}
            />
            <span>
              {isRefreshing
                ? t.leaderboardSection.refreshingBtn
                : t.leaderboardSection.refreshBtn}
            </span>
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          {isSupabaseConfigured ? (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span className="font-medium">
                Live leaderboard RPC (`get_public_student_leaderboard`) is not available in
                the existing Supabase public API yet — displaying TEMPORARY DEMO DATA
                without exposing private `profiles` records.
              </span>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
              <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span className="font-medium">{t.leaderboardSection.demoBanner}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
            <div className="inline-flex items-center gap-1.5 font-semibold text-brand-navy">
              <Users className="h-3.5 w-3.5 text-brand-purple" />
              <span>
                {t.leaderboardSection.totalPublishedLabel}: {leaderboard.length}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {t.leaderboardSection.autoRefreshLabel}
              </span>
              <span>
                {t.leaderboardSection.lastUpdatedLabel}: {lastUpdated.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Strictly 4 public columns: Rank, Student Name, Membership Type, Points */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th className="px-6 py-3.5 font-bold">
                    {t.leaderboardSection.columns.rank}
                  </th>
                  <th className="px-6 py-3.5 font-bold">
                    {t.leaderboardSection.columns.studentName}
                  </th>
                  <th className="px-6 py-3.5 font-bold">
                    {t.leaderboardSection.columns.membershipType}
                  </th>
                  <th className="px-6 py-3.5 font-bold text-right">
                    {t.leaderboardSection.columns.points}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="mx-auto max-w-lg space-y-2">
                        <Award className="mx-auto h-10 w-10 text-amber-500" />
                        <p className="font-display text-lg font-bold text-brand-navy">
                          {t.leaderboardSection.emptyTitle}
                        </p>
                        <p className="text-sm text-slate-600">
                          {t.leaderboardSection.emptyDesc}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  leaderboard.map((entry) => {
                    const isHighlighted = highlightedStudentId === entry.studentId;
                    return (
                      <tr
                        key={entry.studentId}
                        className={cn(
                          "transition-colors",
                          isHighlighted
                            ? "bg-purple-50 ring-2 ring-inset ring-brand-purple"
                            : entry.rank === 1
                              ? "bg-amber-50/40 hover:bg-amber-50/70"
                              : "hover:bg-slate-50"
                        )}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          {renderRankBadge(entry.rank)}
                        </td>
                        <td className="px-6 py-4 font-semibold text-brand-navy">
                          {entry.studentName}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="purpleSoft" className="text-[11px]">
                            {entry.membershipType}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right font-display text-base font-extrabold text-brand-purpleDark whitespace-nowrap">
                          {entry.points} {t.leaderboardSection.pointsUnit}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span>{t.leaderboardSection.sortingRuleNote}</span>
            <span className="font-medium text-brand-purple">
              {t.leaderboardSection.tieNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
