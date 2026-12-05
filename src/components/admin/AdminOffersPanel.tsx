import { Gift, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OfferRow, pickFirstString, pickOptionalBoolean } from "@/types/database";

interface AdminOffersPanelProps {
  offers: OfferRow[];
}

export function AdminOffersPanel({ offers }: AdminOffersPanelProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
            <Gift className="h-5 w-5 text-amber-600" />
            <span>Existing Offers ({offers.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>
              Connected to existing <code>offers</code> table in safe read-only mode.
              Creating or modifying offers is disabled until exact{" "}
              <code>offers</code> insert/update column constraints are verified.
            </span>
          </div>

          <div className="opacity-60 pointer-events-none">
            <Button type="button" disabled>
              Create Offer (Disabled Until Column Schema Confirmed)
            </Button>
          </div>

          {offers.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              No offers found in the database.
            </p>
          ) : (
            <div className="space-y-3">
              {offers.map((offer) => {
                const title = pickFirstString(
                  offer,
                  ["title", "name", "offer_title"],
                  offer.id
                );
                const badge = pickFirstString(
                  offer,
                  ["badge", "discount_label", "category"],
                  "Offer"
                );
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
                        <span className="font-bold text-brand-navy">{title}</span>
                        <Badge variant="gold">{badge}</Badge>
                      </div>
                      {desc && <p className="text-xs sm:text-sm text-slate-600">{desc}</p>}
                    </div>

                    <Badge variant={isActive ? "purpleSoft" : "outline"}>
                      {isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
