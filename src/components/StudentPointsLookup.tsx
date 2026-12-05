import { useState } from "react";
import {
  AlertTriangle,
  Award,
  FlaskConical,
  Info,
  Search,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DemoPublicStudentRecord } from "@/data/demoStudents";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { searchPublishedStudents } from "@/lib/leaderboard";
import { isSupabaseConfigured } from "@/lib/supabase";
import { PublicStudentPointsResult } from "@/types/membership";

interface StudentPointsLookupProps {
  students: DemoPublicStudentRecord[];
  onViewLeaderboard: (highlightStudentId?: string) => void;
  onActiveStudentChange?: (student: (PublicStudentPointsResult & { rank: number }) | null) => void;
}

const DEMO_QUICK_QUERIES = ["Arun Kumar", "Priya", "SSX-STD-0004"];

export function StudentPointsLookup({
  students,
  onViewLeaderboard,
  onActiveStudentChange,
}: StudentPointsLookupProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [emptyError, setEmptyError] = useState(false);
  const [results, setResults] = useState<(PublicStudentPointsResult & { rank: number })[]>([]);

  const executeSearch = (rawTerm: string) => {
    const trimmed = rawTerm.trim();
    if (!trimmed) {
      setEmptyError(true);
      setHasSearched(false);
      setResults([]);
      onActiveStudentChange?.(null);
      return;
    }

    setEmptyError(false);
    setHasSearched(true);
    const matches = searchPublishedStudents(students, trimmed);
    setResults(matches);
    onActiveStudentChange?.(matches[0] ?? null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query);
  };

  const handleQuickTry = (sample: string) => {
    setQuery(sample);
    executeSearch(sample);
  };

  const handleClear = () => {
    setQuery("");
    setHasSearched(false);
    setEmptyError(false);
    setResults([]);
    onActiveStudentChange?.(null);
  };

  return (
    <section id="points" className="py-14 sm:py-18 bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center space-y-3">
          <Badge variant="gold">{t.pointsSection.eyebrow}</Badge>
          <h2 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
            {t.pointsSection.title}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">{t.pointsSection.subtitle}</p>
        </div>

        <Card className="mt-8 border-2 border-brand-purple/20 shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-5">
            {isSupabaseConfigured ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span className="font-medium">
                  Public live lookup (`search_public_students` RPC) is not enabled in the
                  existing Supabase API yet — showing clearly labelled TEMPORARY DEMO DATA
                  safely so no private profile data is exposed.
                </span>
              </div>
            ) : (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span className="font-medium">{t.pointsSection.demoBanner}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (emptyError) setEmptyError(false);
                  }}
                  placeholder={t.pointsSection.placeholder}
                  aria-label={t.pointsSection.placeholder}
                  className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label={t.pointsSection.clearBtn}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <Button type="submit" size="lg" className="h-12 px-6">
                <Search className="h-4 w-4" />
                <span>{t.pointsSection.searchBtn}</span>
              </Button>

              <Button
                type="button"
                variant="gold"
                size="lg"
                onClick={() => onViewLeaderboard()}
                className="h-12 px-5"
              >
                <Trophy className="h-4 w-4" />
                <span>{t.pointsSection.viewLeaderboardBtn}</span>
              </Button>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">
                {t.pointsSection.quickTryLabel}
              </span>
              {DEMO_QUICK_QUERIES.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleQuickTry(sample)}
                  className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 font-medium text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
                >
                  {sample}
                </button>
              ))}
            </div>

            {emptyError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{t.pointsSection.emptyInputError}</span>
              </div>
            )}

            {hasSearched && results.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {results.map((student) => (
                  <div
                    key={student.studentId}
                    className="rounded-2xl border-2 border-brand-purple/25 bg-gradient-to-br from-purple-50/70 via-white to-amber-50/40 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t.pointsSection.resultLabels.name}
                        </p>
                        <h3 className="font-display text-xl font-bold text-brand-navy">
                          {student.studentName}
                        </h3>
                      </div>
                      <Badge variant="gold" className="gap-1">
                        <Trophy className="h-3 w-3" />
                        <span>#{student.rank}</span>
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {t.pointsSection.resultLabels.membershipType}
                        </p>
                        <p className="text-xs font-bold text-brand-purple">
                          {student.membershipType}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {t.pointsSection.resultLabels.points}
                        </p>
                        <p className="font-display text-2xl font-extrabold text-amber-600">
                          {student.points}
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onViewLeaderboard(student.studentId)}
                      className="w-full border-brand-purple/30 text-brand-purple hover:bg-purple-50"
                    >
                      <Award className="h-4 w-4" />
                      <span>{t.pointsSection.resultLabels.highlightInBoard}</span>
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {hasSearched && results.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center space-y-1.5">
                <p className="font-display text-base font-bold text-brand-navy">
                  {t.pointsSection.noResultTitle}
                </p>
                <p className="text-sm text-slate-600">{t.pointsSection.noResultDesc}</p>
              </div>
            )}

            <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 pt-1">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{t.pointsSection.privacyNote}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
