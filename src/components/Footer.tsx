import { Link } from "react-router-dom";
import { Lock, MapPin, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-800 bg-brand-navy text-slate-300">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo darkText={false} />
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              {t.footer.desc}
            </p>
            <div className="inline-flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{t.footer.publicAccessNote}</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              SUPER SPEED XEROX
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-300 transition-colors">
                  {t.nav.studentProfile}
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="hover:text-amber-300 transition-colors">
                  {t.nav.leaderboard}
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-amber-300 transition-colors">
                  {t.nav.offers}
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-amber-300 transition-colors">
                  {t.nav.order}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-300 transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Owner Portal
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.footer.adminPortalLink}</span>
                </Link>
              </li>
              <li className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>{t.brand.region} • ₹</span>
              </li>
              <li className="pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Our Websites
              </li>
              <li>
                <a
                  href="https://artigenceaihub.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-amber-300 transition-colors"
                >
                  Artigence AI Hub
                </a>
              </li>
              <li>
                <a
                  href="https://haridealersgroup.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-amber-300 transition-colors"
                >
                  Haridealers Group
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p>{t.brand.offerBadge}</p>
        </div>
      </div>
    </footer>
  );
}
