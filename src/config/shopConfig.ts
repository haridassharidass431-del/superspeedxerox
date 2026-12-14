import { ServiceType } from "@/types/membership";

export const SHOP_CONFIG = {
  businessName: "SUPER SPEED XEROX – THIRUVARUR",
  applicationName: "SUPER SPEED XEROX MEMBERSHIP",
  location: "Kaveri Super Market, 1st Floor, Near Medical College, Thiruvarur – 610004",
  whatsapp: "7094533248",
  printoutPrice: "₹0.75 / Page",
  spiralBindingPrice: "₹25",
  currencySymbol: "₹",
  supportedServices: [
    "Xerox",
    "Printout – ₹0.75 / Page",
    "Colour Printing",
    "Online Services",
    "Project Works",
    "College Record",
    "Spiral Binding – ₹25",
    "Scanning",
    "Lamination",
    "TNPSC / TNUSRB Exam Materials",
  ] as ServiceType[],
};
