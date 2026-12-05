import { useState } from "react";
import { Info, Search, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  pickFirstNumber,
  pickFirstString,
  pickOptionalBoolean,
  ProfileRow,
} from "@/types/database";

interface AdminStudentsPanelProps {
  profiles: ProfileRow[];
}

export function AdminStudentsPanel({ profiles }: AdminStudentsPanelProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = profiles.filter((p) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    const searchable = [
      p.id,
      pickFirstString(p, ["full_name", "name", "student_name"]),
      pickFirstString(p, ["membership_id", "member_code", "card_number"]),
      pickFirstString(p, ["email", "mobile", "phone", "college_name"]),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Safe Disabled Notice for Unsupported Student CRUD / Storage Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Users className="h-5 w-5 text-brand-purple" />
            <span>Member &amp; Student Profiles</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">
                Connected to existing <code>profiles</code> table (Read-Only Safe Mode)
              </p>
              <p className="mt-1">
                Direct <code>students</code> table CRUD and{" "}
                <code>student-documents</code> Storage uploads are safely disabled because
                those resources do not exist in the current Supabase project.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 opacity-60 pointer-events-none">
            <Button type="button" disabled>
              Create Student (Disabled)
            </Button>
            <Button type="button" variant="outline" disabled>
              Upload Private Student ID (Bucket Unavailable)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Profiles Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle className="text-lg text-brand-navy">
            Existing Profiles ({filtered.length})
          </CardTitle>

          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search profiles..."
              className="h-9 rounded-lg border border-slate-300 pl-8 pr-3 text-xs"
            />
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Profile ID</th>
                  <th className="px-4 py-3 font-semibold">Name / Contact</th>
                  <th className="px-4 py-3 font-semibold">Category / Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                      No profiles found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((profile) => {
                    const displayName = pickFirstString(
                      profile,
                      ["full_name", "name", "student_name", "email"],
                      profile.id
                    );
                    const subInfo = [
                      pickFirstString(profile, ["email"]),
                      pickFirstString(profile, ["phone", "mobile", "mobile_number"]),
                      pickFirstString(profile, ["college_name", "college"]),
                    ]
                      .filter(Boolean)
                      .join(" • ");
                    const categoryLabel = pickFirstString(
                      profile,
                      ["membership_type", "category", "role"],
                      "PROFILE"
                    );
                    const statusLabel = pickFirstString(profile, ["status"]);
                    const pointsVal = pickFirstNumber(
                      profile,
                      ["points", "points_balance", "total_points"],
                      0
                    );
                    const isPublished = pickOptionalBoolean(profile, [
                      "published",
                      "is_published",
                    ]);

                    return (
                      <tr key={profile.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-mono text-xs text-brand-purple">
                          {pickFirstString(
                            profile,
                            ["membership_id", "member_code"],
                            profile.id.slice(0, 8)
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-brand-navy">{displayName}</p>
                          {subInfo && <p className="text-xs text-slate-500">{subInfo}</p>}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            <Badge variant="purpleSoft">{categoryLabel}</Badge>
                            {statusLabel && <Badge variant="outline">{statusLabel}</Badge>}
                            {isPublished === true && <Badge variant="gold">Published</Badge>}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-amber-700">
                          {pointsVal}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
