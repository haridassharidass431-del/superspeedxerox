import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Languages, LayoutDashboard, Lock, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/lib/auth/AdminAuthContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { isAdmin } = useAdminAuth();

  const navItems = [
    { label: t.nav.studentProfile, to: "/", end: true },
    { label: t.nav.leaderboard, to: "/leaderboard", end: false },
    { label: t.nav.offers, to: "/offers", end: false },
    { label: t.nav.order, to: "/orders", end: false },
    { label: t.nav.contact, to: "/contact", end: false },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none"
          aria-label="SUPER SPEED XEROX Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-purple-50 text-brand-purple ring-1 ring-purple-200"
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-purple"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            aria-label="Switch Language"
            className="gap-1.5 border-slate-300 text-slate-700"
          >
            <Languages className="h-4 w-4 text-brand-purple" />
            <span>{language === "en" ? "தமிழ்" : "English"}</span>
          </Button>

          <NavLink
            to={isAdmin ? "/admin/dashboard" : "/admin/login"}
            className={({ isActive }) =>
              cn(
                "inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-semibold transition-all shadow-sm",
                isActive
                  ? "bg-brand-purple text-white ring-2 ring-amber-400"
                  : "bg-brand-navy text-white hover:bg-slate-800"
              )
            }
          >
            {isAdmin ? (
              <LayoutDashboard className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-amber-400" />
            )}
            <span>{isAdmin ? "Dashboard" : t.nav.adminLogin}</span>
          </NavLink>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            aria-label="Switch Language"
            className="px-2.5 text-xs"
          >
            <Languages className="h-3.5 w-3.5 text-brand-purple" />
            <span>{language === "en" ? "தமிழ்" : "EN"}</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-purple-50 text-brand-purple ring-1 ring-purple-200"
                      : "text-slate-700 hover:bg-slate-50 hover:text-brand-purple"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <NavLink
              to={isAdmin ? "/admin/dashboard" : "/admin/login"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  "flex h-10 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all shadow-sm",
                  isActive
                    ? "bg-brand-purple text-white ring-2 ring-amber-400"
                    : "bg-brand-navy text-white hover:bg-slate-800"
                )
              }
            >
              {isAdmin ? (
                <LayoutDashboard className="h-4 w-4 text-amber-400" />
              ) : (
                <Lock className="h-4 w-4 text-amber-400" />
              )}
              <span>{isAdmin ? "Admin Dashboard" : t.nav.adminLogin}</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
