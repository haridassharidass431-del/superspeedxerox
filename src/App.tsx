import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { RequireAdmin } from "@/components/admin/RequireAdmin";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AdminAuthProvider } from "@/lib/auth/AdminAuthContext";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { AdminDashboardPage } from "@/pages/AdminDashboardPage";
import { AdminLoginPage } from "@/pages/AdminLoginPage";
import { ContactPage } from "@/pages/ContactPage";
import { LeaderboardPage } from "@/pages/LeaderboardPage";
import { OffersPage } from "@/pages/OffersPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { StudentProfilePage } from "@/pages/StudentProfilePage";

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <AdminAuthProvider>
        <BrowserRouter>
          <ScrollToTopOnRoute />
          <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<StudentProfilePage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <RequireAdmin>
                      <AdminDashboardPage />
                    </RequireAdmin>
                  }
                />
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AdminAuthProvider>
    </LanguageProvider>
  );
}
