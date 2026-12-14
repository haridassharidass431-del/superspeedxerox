import { Printer, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  deleteLocalOrder,
  LocalOrderRecord,
  updateLocalOrderStatus,
} from "@/lib/store/localShopStore";
import { OrderStatus } from "@/types/database";

interface AdminOrdersPanelProps {
  orders: LocalOrderRecord[];
}

const ORDER_STATUSES: OrderStatus[] = [
  "NEW",
  "ACCEPTED",
  "PROCESSING",
  "READY",
  "COMPLETED",
  "REJECTED",
];

export function AdminOrdersPanel({ orders }: AdminOrdersPanelProps) {
  const handleDelete = (order: LocalOrderRecord) => {
    const ok = window.confirm(
      `Delete order ${order.order_code} from ${order.student_name}?`
    );
    if (!ok) return;
    deleteLocalOrder(order.id);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg text-brand-navy flex items-center gap-2">
          <Printer className="h-5 w-5 text-brand-purple" />
          <span>Xerox &amp; Printing Orders ({orders.length})</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Order ID / Date</th>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Print Details</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No Xerox orders submitted yet. Orders submitted on /orders appear here.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs font-bold text-brand-purple">
                        {order.order_code}
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(order.created_at).toLocaleString()}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-brand-navy">{order.student_name}</p>
                      <p className="text-xs text-slate-500">
                        {order.college_name} • {order.mobile_number}
                      </p>
                    </td>
                    <td className="px-4 py-3 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="purpleSoft">{order.service_type}</Badge>
                        <span className="text-xs font-medium text-slate-700">
                          {order.pages_count} pages • {order.print_color} • {order.print_side}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {order.delivery_method}
                        {order.binding_required ? " • Binding" : ""}
                        {order.instructions ? ` • ${order.instructions}` : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.order_status}
                        onChange={(e) =>
                          updateLocalOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-brand-navy"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(order)}
                        title="Delete Order"
                      >
                        <Trash2 className="h-4 w-4 text-rose-600" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
