import { useState } from "react";
import { Gift, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  addLocalOffer,
  deleteLocalOffer,
  toggleLocalOfferActive,
} from "@/lib/store/localShopStore";
import { OfferRow, pickFirstString, pickOptionalBoolean } from "@/types/database";

interface AdminOffersPanelProps {
  offers: OfferRow[];
}

export function AdminOffersPanel({ offers }: AdminOffersPanelProps) {
  const [title, setTitle] = useState("");
  const [badge, setBadge] = useState("Member Offer");
  const [category, setCategory] = useState<"STUDENT_OFFER" | "REWARD">("STUDENT_OFFER");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (title.trim().length < 2 || description.trim().length < 3) {
      setFeedback({
        type: "err",
        text: "Please enter both an offer title and description.",
      });
      return;
    }

    const created = addLocalOffer({
      title,
      badge,
      category,
      description,
      active,
    });

    setTitle("");
    setDescription("");
    setFeedback({
      type: "ok",
      text: `Published offer "${created.title}"! Check /offers to see it live.`,
    });
  };

  const handleDelete = (id: string, offerTitle: string) => {
    const ok = window.confirm(`Delete offer "${offerTitle}"?`);
    if (!ok) return;
    deleteLocalOffer(id);
    setFeedback({ type: "ok", text: `Deleted offer "${offerTitle}".` });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Plus className="h-5 w-5 text-brand-purple" />
            <span>Add New Member Offer / Reward</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Offer Title (e.g. Exam Xerox 10% Off) *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                placeholder="Badge (e.g. Exam Special)"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              />
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as "STUDENT_OFFER" | "REWARD")
                }
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
              >
                <option value="STUDENT_OFFER">Member Offer</option>
                <option value="REWARD">Loyalty Reward</option>
              </select>
            </div>

            <textarea
              rows={2}
              placeholder="Offer description *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-purple"
                />
                <span>Show publicly on /offers</span>
              </label>

              <Button type="submit">
                <Plus className="h-4 w-4" />
                <span>Add Offer</span>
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

      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Gift className="h-5 w-5 text-amber-600" />
            <span>Configured Offers ({offers.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {offers.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              No offers created yet.
            </p>
          ) : (
            offers.map((offer) => {
              const offerTitle = pickFirstString(
                offer,
                ["title", "name", "offer_title"],
                offer.id
              );
              const offerBadge = pickFirstString(
                offer,
                ["badge", "discount_label", "category"],
                "Offer"
              );
              const offerCat = pickFirstString(offer, ["category"]);
              const desc = pickFirstString(
                offer,
                ["description", "details", "summary"],
                ""
              );
              const isActive =
                pickOptionalBoolean(offer, ["active", "is_active"]) ?? true;

              return (
                <div
                  key={offer.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-brand-navy">{offerTitle}</span>
                      <Badge variant="gold">{offerBadge}</Badge>
                      {offerCat && <Badge variant="outline">{offerCat}</Badge>}
                    </div>
                    {desc && <p className="text-xs sm:text-sm text-slate-600">{desc}</p>}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant={isActive ? "default" : "outline"}
                      onClick={() => toggleLocalOfferActive(offer.id)}
                    >
                      {isActive ? "Active" : "Inactive"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(offer.id, offerTitle)}
                      title="Delete Offer"
                    >
                      <Trash2 className="h-4 w-4 text-rose-600" />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
