import { Info, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderRow, pickFirstNumber, pickFirstString } from "@/types/database";

interface AdminOrdersPanelProps {
  orders: OrderRow[];
}

export function AdminOrdersPanel({ orders }: AdminOrdersPanelProps) {
  return (
    <Card>
      <CardHeader className="space-y-3">
        <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
          <Printer className="h-5 w-5 text-brand-purple" />
          <span>Existing Orders ({orders.length})</span>
        </CardTitle>

        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            Connected to existing <code>orders</code> table in safe read-only mode. Order
            status updates are disabled until exact status column &amp; enum values are
            verified.
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Order ID / Code</th>
                <th className="px-4 py-3 font-semibold">Customer / Member</th>
                <th className="px-4 py-3 font-semibold">Amount / Details</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const code = pickFirstString(
                    order,
                    ["order_code", "bill_number", "order_number"],
                    order.id.slice(0, 8)
                  );
                  const created = pickFirstString(order, ["created_at"]);
                  const customer = pickFirstString(
                    order,
                    ["student_name", "customer_name", "profile_id", "user_id"],
                    "—"
                  );
                  const status = pickFirstString(
                    order,
                    ["order_status", "status"],
                    "RECORDED"
                  );
                  const amount = pickFirstNumber(
                    order,
                    ["final_amount", "total_amount", "amount", "final_price"],
                    0
                  );

                  return (
                    <tr key={order.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono text-xs font-bold text-brand-purple">
                        {code}
                        {created && (
                          <p className="mt-0.5 font-sans font-normal text-[11px] text-slate-400">
                            {new Date(created).toLocaleDateString()}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-brand-navy">
                        {customer}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {amount > 0 ? `₹${amount}` : pickFirstString(order, ["service_type"], "—")}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{status}</Badge>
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
  );
}
