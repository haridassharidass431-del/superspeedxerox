import { useState } from "react";
import { AlertTriangle, CheckCircle2, Printer, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SHOP_CONFIG } from "@/config/shopConfig";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { addLocalOrder, LocalOrderRecord } from "@/lib/store/localShopStore";
import { ServiceType } from "@/types/membership";

export function OrdersPage() {
  const { t } = useLanguage();
  const [studentName, setStudentName] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [serviceType, setServiceType] = useState<ServiceType>(
    SHOP_CONFIG.supportedServices[0]
  );
  const [pagesCount, setPagesCount] = useState("10");
  const [printColor, setPrintColor] = useState<"bw" | "colour">("bw");
  const [printSide, setPrintSide] = useState<"single" | "double">("single");
  const [bindingRequired, setBindingRequired] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [instructions, setInstructions] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<LocalOrderRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMobile = mobileNumber.replace(/\D/g, "");
    const pages = Number(pagesCount);

    if (
      studentName.trim().length < 2 ||
      collegeName.trim().length < 2 ||
      cleanedMobile.length < 10 ||
      !Number.isFinite(pages) ||
      pages < 1
    ) {
      setErrorMsg(t.orderSection.validationError);
      setSubmittedOrder(null);
      return;
    }

    setErrorMsg(null);
    const created = addLocalOrder({
      studentName,
      collegeName,
      mobileNumber: cleanedMobile,
      serviceType,
      pagesCount: pages,
      printColor,
      printSide,
      bindingRequired,
      deliveryMethod,
      instructions,
    });

    setSubmittedOrder(created);
    setStudentName("");
    setCollegeName("");
    setMobileNumber("");
    setPagesCount("10");
    setBindingRequired(false);
    setInstructions("");
  };

  return (
    <div className="py-12 sm:py-16 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-10">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <Badge variant="purpleSoft">{t.orderSection.eyebrow}</Badge>
          <h1 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
            {t.orderSection.title}
          </h1>
          <p className="text-slate-600">{t.orderSection.subtitle}</p>
          <div>
            <Badge variant="navySoft">{t.orderSection.noLoginBadge}</Badge>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Supported Shop Services & Workflow */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-xl text-brand-navy flex items-center gap-2">
                  <Printer className="h-5 w-5 text-brand-purple" />
                  <span>{t.orderSection.servicesTitle}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {SHOP_CONFIG.supportedServices.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600" />
                    <span>{service}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-brand-purple/20">
              <CardHeader>
                <CardTitle className="text-lg text-brand-navy">
                  {t.orderSection.workflowTitle}
                </CardTitle>
                <CardDescription>SUPER SPEED XEROX • Shop Counter</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {t.orderSection.workflowSteps.map((step) => (
                    <li
                      key={step}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Right: Order Submission Interface */}
          <Card className="lg:col-span-7 border-2 border-brand-purple/20 shadow-md">
            <CardHeader>
              <CardTitle className="text-xl text-brand-navy">
                {t.orderSection.formTitle}
              </CardTitle>
              <CardDescription>
                Submit your Xerox or printing request directly to the shop order queue.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-student-name"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.studentName} *
                    </label>
                    <input
                      id="order-student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-college"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.collegeName} *
                    </label>
                    <input
                      id="order-college"
                      type="text"
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-mobile"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.mobileNumber} *
                    </label>
                    <input
                      id="order-mobile"
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-service"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.serviceType}
                    </label>
                    <select
                      id="order-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as ServiceType)}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    >
                      {SHOP_CONFIG.supportedServices.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-pages"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.pagesCount} *
                    </label>
                    <input
                      id="order-pages"
                      type="number"
                      min={1}
                      value={pagesCount}
                      onChange={(e) => setPagesCount(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-color"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.printColor}
                    </label>
                    <select
                      id="order-color"
                      value={printColor}
                      onChange={(e) => setPrintColor(e.target.value as "bw" | "colour")}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    >
                      <option value="bw">{t.orderSection.fields.bwOption}</option>
                      <option value="colour">{t.orderSection.fields.colourOption}</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-side"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.printSide}
                    </label>
                    <select
                      id="order-side"
                      value={printSide}
                      onChange={(e) =>
                        setPrintSide(e.target.value as "single" | "double")
                      }
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    >
                      <option value="single">
                        {t.orderSection.fields.singleSideOption}
                      </option>
                      <option value="double">
                        {t.orderSection.fields.doubleSideOption}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="order-delivery"
                      className="text-sm font-semibold text-slate-700"
                    >
                      {t.orderSection.fields.deliveryMethod}
                    </label>
                    <select
                      id="order-delivery"
                      value={deliveryMethod}
                      onChange={(e) =>
                        setDeliveryMethod(e.target.value as "pickup" | "delivery")
                      }
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                    >
                      <option value="pickup">{t.orderSection.fields.pickupOption}</option>
                      <option value="delivery">
                        {t.orderSection.fields.deliveryOption}
                      </option>
                    </select>
                  </div>

                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={bindingRequired}
                        onChange={(e) => setBindingRequired(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-brand-purple focus:ring-brand-purple"
                      />
                      <span>{t.orderSection.fields.bindingRequired}</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="order-instructions"
                    className="text-sm font-semibold text-slate-700"
                  >
                    {t.orderSection.fields.instructions}
                  </label>
                  <textarea
                    id="order-instructions"
                    rows={3}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {submittedOrder && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-4 text-sm text-emerald-950 flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div className="space-y-1">
                      <p className="font-bold">Order Submitted!</p>
                      <p>
                        Order ID:{" "}
                        <span className="font-mono font-bold">
                          {submittedOrder.order_code}
                        </span>{" "}
                        • Status: <strong>{submittedOrder.order_status}</strong>
                      </p>
                      <p className="text-xs text-emerald-800">
                        Pay directly at the shop counter via Cash or UPI.
                      </p>
                    </div>
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full">
                  <Send className="h-4 w-4" />
                  <span>Submit Order</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
