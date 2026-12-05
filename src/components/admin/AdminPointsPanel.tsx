import { useState } from "react";
import { Coins, History, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminAdjustStudentPoints } from "@/lib/api/supabaseService";
import {
  pickFirstNumber,
  pickFirstString,
  PointsTransactionRow,
  ProfileRow,
} from "@/types/database";

interface AdminPointsPanelProps {
  profiles: ProfileRow[];
  transactions: PointsTransactionRow[];
  onRefresh: () => Promise<void>;
}

export function AdminPointsPanel({
  profiles,
  transactions,
  onRefresh,
}: AdminPointsPanelProps) {
  const [selectedStudentId, setSelectedStudentId] = useState(profiles[0]?.id ?? "");
  const [mode, setMode] = useState<"ADD" | "DEDUCT">("ADD");
  const [amount, setAmount] = useState("10");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const effectiveStudentId = selectedStudentId || profiles[0]?.id || "";

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const parsed = Math.trunc(Number(amount));
    if (!effectiveStudentId) {
      setFeedback({ type: "err", text: "Please select a member profile first." });
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setFeedback({ type: "err", text: "Enter a positive points amount (> 0)." });
      return;
    }
    if (reason.trim().length < 3) {
      setFeedback({
        type: "err",
        text: "Please enter a clear reason (minimum 3 characters).",
      });
      return;
    }

    const delta = mode === "DEDUCT" ? -Math.abs(parsed) : Math.abs(parsed);
    const idempotencyKey =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `ssx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    setSubmitting(true);
    try {
      await adminAdjustStudentPoints({
        p_student_id: effectiveStudentId,
        p_delta: delta,
        p_reason: reason.trim(),
        p_notes: notes.trim() || null,
        p_idempotency_key: idempotencyKey,
      });
      setReason("");
      setNotes("");
      setFeedback({
        type: "ok",
        text: "Points updated via existing `admin_adjust_points` RPC.",
      });
      await onRefresh();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to adjust points.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Coins className="h-5 w-5 text-amber-600" />
            <span>Adjust Points (`admin_adjust_points` RPC)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdjust} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <select
                value={effectiveStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              >
                {profiles.length === 0 ? (
                  <option value="">No profiles available</option>
                ) : (
                  profiles.map((p) => {
                    const label = pickFirstString(
                      p,
                      ["full_name", "name", "student_name", "email"],
                      p.id
                    );
                    const pts = pickFirstNumber(
                      p,
                      ["points", "points_balance", "total_points"],
                      0
                    );
                    return (
                      <option key={p.id} value={p.id}>
                        {label} ({pts} pts)
                      </option>
                    );
                  })
                )}
              </select>

              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as "ADD" | "DEDUCT")}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              >
                <option value="ADD">Add Points (+)</option>
                <option value="DEDUCT">Deduct Points (-)</option>
              </select>

              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Points (p_delta)"
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />

              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason (p_reason) *"
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />

              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes (p_notes, optional)"
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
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

            <Button type="submit" disabled={submitting || profiles.length === 0}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Apply Points Update</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Points History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <History className="h-5 w-5 text-brand-purple" />
            <span>Points Transactions ({transactions.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Member / ID</th>
                  <th className="px-4 py-3 font-semibold">Delta</th>
                  <th className="px-4 py-3 font-semibold">Reason</th>
                  <th className="px-4 py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      No points transactions recorded yet.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => {
                    const createdAt = pickFirstString(tx, ["created_at"]);
                    const memberId = pickFirstString(
                      tx,
                      ["student_id", "profile_id", "user_id"],
                      "—"
                    );
                    const delta = pickFirstNumber(
                      tx,
                      ["delta", "points_change", "points", "amount"],
                      0
                    );
                    const txReason = pickFirstString(tx, ["reason"], "—");
                    const txNotes = pickFirstString(tx, ["notes"], "—");

                    return (
                      <tr key={tx.id}>
                        <td className="px-4 py-3 text-xs text-slate-500">
                          {createdAt ? new Date(createdAt).toLocaleString() : "—"}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-brand-navy">
                          {memberId}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={delta >= 0 ? "purpleSoft" : "outline"}>
                            {delta > 0 ? `+${delta}` : delta}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-slate-700">{txReason}</td>
                        <td className="px-4 py-3 text-xs text-slate-500">{txNotes}</td>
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
