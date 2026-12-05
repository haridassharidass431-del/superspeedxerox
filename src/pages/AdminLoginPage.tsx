import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Info,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAdminAuth } from "@/lib/auth/AdminAuthContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function AdminLoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isAdmin, isLoading, isConfigured, signIn } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && isAdmin) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [isAdmin, isLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      await signIn(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          <span>{t.adminLogin.backHome}</span>
        </Link>
      </Button>

      <Card className="border-2 border-brand-navy/15 shadow-lg">
        <CardHeader className="space-y-2">
          <Badge variant="secondary" className="w-fit gap-1.5">
            <Lock className="h-3.5 w-3.5 text-amber-400" />
            <span>{t.adminLogin.badge}</span>
          </Badge>
          <CardTitle className="text-2xl text-brand-navy">{t.adminLogin.title}</CardTitle>
          <CardDescription>{t.adminLogin.subtitle}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {!isConfigured && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <span>
                Supabase connection pending: add <code>VITE_SUPABASE_URL</code> and{" "}
                <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> (or{" "}
                <code>VITE_SUPABASE_ANON_KEY</code>) to <code>.env.local</code>.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-username"
                className="text-sm font-semibold text-slate-700"
              >
                {t.adminLogin.usernameLabel}
              </label>
              <input
                id="admin-username"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.adminLogin.usernamePlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="text-sm font-semibold text-slate-700"
              >
                {t.adminLogin.passwordLabel}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.adminLogin.passwordPlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <Button type="submit" size="lg" disabled={submitting} className="w-full">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              <span>{t.adminLogin.submitBtn}</span>
            </Button>
          </form>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-navy flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{t.adminLogin.securityRulesTitle}</span>
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {t.adminLogin.securityRules.map((rule) => (
                <li key={rule}>• {rule}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
