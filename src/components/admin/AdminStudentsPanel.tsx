import { useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  addLocalMember,
  deleteLocalMember,
  toggleLocalMemberPublish,
} from "@/lib/store/localShopStore";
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
  const [fullName, setFullName] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [village, setVillage] = useState("");
  const [mobile, setMobile] = useState("");
  const [initialPoints, setInitialPoints] = useState("0");
  const [published, setPublished] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const filtered = profiles.filter((p) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    const searchable = [
      p.id,
      pickFirstString(p, ["full_name", "name", "student_name"]),
      pickFirstString(p, ["membership_id", "member_code", "card_number"]),
      pickFirstString(p, ["email", "mobile", "phone", "college_name", "village"]),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(q);
  });

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (fullName.trim().length < 2) {
      setFeedback({ type: "err", text: "Please enter member full name (min 2 chars)." });
      return;
    }

    const pts = Math.max(0, Math.trunc(Number(initialPoints) || 0));
    const created = addLocalMember({
      fullName,
      collegeName,
      village,
      mobile,
      initialPoints: pts,
      published,
    });

    setFullName("");
    setCollegeName("");
    setVillage("");
    setMobile("");
    setInitialPoints("0");
    setPublished(true);
    setFeedback({
      type: "ok",
      text: `Added ${created.full_name} (${created.membership_id}) with ${created.points} points!`,
    });
  };

  const handleDelete = (id: string, displayName: string) => {
    const ok = window.confirm(`Delete member "${displayName}" (${id})?`);
    if (!ok) return;
    deleteLocalMember(id);
    setFeedback({ type: "ok", text: `Deleted member "${displayName}".` });
  };

  return (
    <div className="space-y-6">
      {/* Add Member Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Plus className="h-5 w-5 text-brand-purple" />
            <span>Add New Member</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddMember} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <input
                type="text"
                placeholder="Member Full Name *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                placeholder="College / School Name"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                placeholder="Village / Town"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="number"
                min={0}
                placeholder="Initial Points"
                value={initialPoints}
                onChange={(e) => setInitialPoints(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-purple"
                />
                <span>Publish on Public Leaderboard &amp; Lookup</span>
              </label>

              <Button type="submit">
                <Plus className="h-4 w-4" />
                <span>Add Member</span>
              </Button>
            </div>

            {feedback && (
              <div
                className={`rounded-lg px-3.5 py-2.5 text-sm ${
                  feedback.type === "ok"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-rose-50 text-rose-800 border border-rose-200"
                }`}
              >
                {feedback.text}
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Members Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Users className="h-5 w-5 text-brand-purple" />
            <span>Members ({filtered.length})</span>
          </CardTitle>

          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, ID, village..."
              className="h-9 rounded-lg border border-slate-300 pl-8 pr-3 text-xs"
            />
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Membership ID</th>
                  <th className="px-4 py-3 font-semibold">Member Name &amp; Info</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Points</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      No members found.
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
                      pickFirstString(profile, ["college_name", "college"]),
                      pickFirstString(profile, ["village"]),
                      pickFirstString(profile, ["mobile", "phone", "mobile_number"]),
                      pickFirstString(profile, ["email"]),
                    ]
                      .filter(Boolean)
                      .join(" • ");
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
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-brand-purple">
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
                            {statusLabel && <Badge variant="outline">{statusLabel}</Badge>}
                            {isPublished === true ? (
                              <Badge variant="gold" className="gap-1">
                                <CheckCircle2 className="h-3 w-3" />
                                Public
                              </Badge>
                            ) : (
                              <Badge variant="outline">Hidden</Badge>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-amber-700">
                          {pointsVal}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => toggleLocalMemberPublish(profile.id)}
                              title={isPublished ? "Hide from Public" : "Publish"}
                            >
                              {isPublished ? (
                                <EyeOff className="h-4 w-4 text-slate-600" />
                              ) : (
                                <Eye className="h-4 w-4 text-emerald-600" />
                              )}
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(profile.id, displayName)}
                              title="Delete Member"
                            >
                              <Trash2 className="h-4 w-4 text-rose-600" />
                            </Button>
                          </div>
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
