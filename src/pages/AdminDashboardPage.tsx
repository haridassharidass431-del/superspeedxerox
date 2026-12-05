import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  Award,
  Coins,
  Gift,
  LayoutDashboard,
  Loader2,
  LogOut,
  Printer,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminOffersPanel } from "@/components/admin/AdminOffersPanel";
import { AdminOrdersPanel } from "@/components/admin/AdminOrdersPanel";
import { AdminPointsPanel } from "@/components/admin/AdminPointsPanel";
import { AdminStudentsPanel } from "@/components/admin/AdminStudentsPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  adminFetchAllOffers,
  adminFetchOrders,
  adminFetchPointsTransactions,
  adminFetchProfiles,
} from "@/lib/api/supabaseService";
import { useAdminAuth } from "@/lib/auth/AdminAuthContext";
import {
  OfferRow,
  OrderRow,
  pickFirstNumber,
  PointsTransactionRow,
  ProfileRow,
} from "@/types/database";

type AdminTab = "students" | "points" | "orders" | "offers";

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAdminAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("students");

  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [transactions, setTransactions] = useState<PointsTransactionRow[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [offers, setOffers] = useState<OfferRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [warnings, setWarnings] = useState<string[]>([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setWarnings([]);

    const [pRes, txRes, oRes, offRes] = await Promise.allSettled([
      adminFetchProfiles(),
      adminFetchPointsTransactions(),
      adminFetchOrders(),
      adminFetchAllOffers(),
    ]);

    const nextWarnings: string[] = [];

    if (pRes.status === "fulfilled") setProfiles(pRes.value);
    else nextWarnings.push(`profiles: ${pRes.reason?.message ?? "Unable to load"}`);

    if (txRes.status === "fulfilled") setTransactions(txRes.value);
    else
      nextWarnings.push(
        `points_transactions: ${txRes.reason?.message ?? "Unable to load"}`
      );

    if (oRes.status === "fulfilled") setOrders(oRes.value);
    else nextWarnings.push(`orders: ${oRes.reason?.message ?? "Unable to load"}`);

    if (offRes.status === "fulfilled") setOffers(offRes.value);
    else nextWarnings.push(`offers: ${offRes.reason?.message ?? "Unable to load"}`);

    setWarnings(nextWarnings);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const totalPoints = profiles.reduce(
    (sum, p) => sum + pickFirstNumber(p, ["points", "points_balance", "total_points"], 0),
    0
  );

  const tabs: { key: AdminTab; label: string; icon: typeof Users }[] = [
    { key: "students", label: "Profiles", icon: Users },
    { key: "points", label: "Points Management", icon: Coins },
    { key: "orders", label: "Orders", icon: Printer },
    { key: "offers", label: "Offers", icon: Gift },
  ];

  return (
    <div className="py-8 sm:py-12 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-brand-navy p-6 text-white shadow-lg">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold" className="gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>PROTECTED ADMIN DASHBOARD</span>
              </Badge>
              <span className="text-xs text-slate-300">{user?.email}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2 pt-1">
              <LayoutDashboard className="h-6 w-6 text-amber-400" />
              <span>SUPER SPEED XEROX – Admin Control</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void loadAll()}
              disabled={loading}
              className="border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>

            <Button type="button" variant="gold" size="sm" onClick={() => void handleSignOut()}>
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>

        {/* Summary Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs uppercase tracking-wider text-slate-500">
                Profiles Loaded
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-navy">
                {profiles.length}
              </span>
              <Users className="h-5 w-5 text-brand-purple" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs uppercase tracking-wider text-slate-500">
                Total Points Balance
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-amber-600">
                {totalPoints}
              </span>
              <Award className="h-5 w-5 text-amber-500" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs uppercase tracking-wider text-slate-500">
                Orders Loaded
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-navy">
                {orders.length}
              </span>
              <Printer className="h-5 w-5 text-brand-purple" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs uppercase tracking-wider text-slate-500">
                Offers Loaded
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-purple">
                {offers.length}
              </span>
              <Gift className="h-5 w-5 text-amber-500" />
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <Button
                key={tab.key}
                type="button"
                variant={isActive ? "default" : "outline"}
                onClick={() => setActiveTab(tab.key)}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </Button>
            );
          })}
        </div>

        {warnings.length > 0 && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 space-y-1">
            {warnings.map((w) => (
              <div key={w} className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{w}</span>
              </div>
            ))}
          </div>
        )}

        {loading && profiles.length === 0 && orders.length === 0 ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-brand-purple" />
          </div>
        ) : (
          <>
            {activeTab === "students" && <AdminStudentsPanel profiles={profiles} />}
            {activeTab === "points" && (
              <AdminPointsPanel
                profiles={profiles}
                transactions={transactions}
                onRefresh={loadAll}
              />
            )}
            {activeTab === "orders" && <AdminOrdersPanel orders={orders} />}
            {activeTab === "offers" && <AdminOffersPanel offers={offers} />}
          </>
        )}
      </div>
    </div>
  );
}
