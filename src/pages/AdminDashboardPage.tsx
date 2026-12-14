import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  Coins,
  Gift,
  LayoutDashboard,
  LogOut,
  Printer,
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
import { useAdminAuth } from "@/lib/auth/AdminAuthContext";
import { useLocalShopStore } from "@/lib/store/localShopStore";
import { pickFirstNumber, pickOptionalBoolean } from "@/types/database";

type AdminTab = "students" | "points" | "offers" | "orders";

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { adminLabel, signOut } = useAdminAuth();
  const { members, transactions, offers, orders } = useLocalShopStore();
  const [activeTab, setActiveTab] = useState<AdminTab>("students");

  const handleSignOut = () => {
    signOut();
    navigate("/admin/login", { replace: true });
  };

  const totalPoints = members.reduce(
    (sum, p) => sum + pickFirstNumber(p, ["points", "points_balance", "total_points"], 0),
    0
  );

  const activeOffersCount = offers.filter(
    (o) => pickOptionalBoolean(o, ["active", "is_active"]) !== false
  ).length;

  const tabs: { key: AdminTab; label: string; icon: typeof Users }[] = [
    { key: "students", label: "Members (Add / Delete)", icon: Users },
    { key: "points", label: "Points (Add / History)", icon: Coins },
    { key: "offers", label: "Offers (Add / Manage)", icon: Gift },
    { key: "orders", label: "Orders", icon: Printer },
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
              <span className="text-xs text-slate-300">{adminLabel}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2 pt-1">
              <LayoutDashboard className="h-6 w-6 text-amber-400" />
              <span>SUPER SPEED XEROX – Admin Control</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button type="button" variant="gold" size="sm" onClick={handleSignOut}>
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
                Total Members
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-navy">
                {members.length}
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
                Active Offers
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-purple">
                {activeOffersCount}
              </span>
              <Gift className="h-5 w-5 text-amber-500" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1">
              <CardTitle className="text-xs uppercase tracking-wider text-slate-500">
                Xerox Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-brand-navy">
                {orders.length}
              </span>
              <Printer className="h-5 w-5 text-brand-purple" />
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

        {activeTab === "students" && <AdminStudentsPanel profiles={members} />}
        {activeTab === "points" && (
          <AdminPointsPanel profiles={members} transactions={transactions} />
        )}
        {activeTab === "offers" && <AdminOffersPanel offers={offers} />}
        {activeTab === "orders" && <AdminOrdersPanel orders={orders} />}
      </div>
    </div>
  );
}
