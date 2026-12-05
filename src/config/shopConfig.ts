import { ServiceType } from "@/types/membership";

export const SHOP_CONFIG = {
  businessName: "SUPER SPEED XEROX",
  applicationName: "SUPER SPEED XEROX MEMBERSHIP",
  location: "Tamil Nadu, India",
  currencySymbol: "₹",
  supportedServices: [
    "Xerox",
    "Black & White Printing",
    "Colour Printing",
    "Scanning",
    "Document Printing",
    "Binding",
    "Lamination",
    "Photo Printing",
  ] as ServiceType[],
};
