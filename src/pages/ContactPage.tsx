import { Clock, CreditCard, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="py-12 sm:py-16 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <Badge variant="gold">{t.contactSection.eyebrow}</Badge>
          <h1 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
            {t.contactSection.title}
          </h1>
          <p className="text-slate-600">{t.contactSection.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <MapPin className="h-5 w-5 text-brand-purple mb-1" />
              <CardTitle className="text-base">{t.contactSection.addressLabel}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">
              {t.contactSection.addressValue}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <Phone className="h-5 w-5 text-brand-purple mb-1" />
              <CardTitle className="text-base">{t.contactSection.phoneLabel}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">
              <a
                href="https://wa.me/917094533248"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-purple hover:text-brand-purpleDark"
              >
                {t.contactSection.phoneValue}
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <Clock className="h-5 w-5 text-brand-purple mb-1" />
              <CardTitle className="text-base">{t.contactSection.hoursLabel}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">
              {t.contactSection.hoursValue}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CreditCard className="h-5 w-5 text-brand-purple mb-1" />
              <CardTitle className="text-base">{t.contactSection.paymentLabel}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">
              {t.contactSection.paymentValue}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
