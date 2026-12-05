import { MembershipCategoryConfig } from "@/types/membership";

/**
 * First Release Configuration:
 * Only STUDENT MEMBERSHIP is active (`active: true`).
 * GENERAL MEMBERSHIP and BUSINESS MEMBERSHIP are prepared for future Admin activation.
 */
export const MEMBERSHIP_CATEGORIES: MembershipCategoryConfig[] = [
  {
    id: "cat-student",
    key: "STUDENT",
    membershipName: "STUDENT MEMBERSHIP",
    cardTitle: "SUPER SPEED XEROX",
    cardHeading: "STUDENT MEMBERSHIP",
    designTheme: "purple-gold",
    idPrefix: "SSX-STD",
    active: true,
    description: "Official student loyalty & points membership for Tamil Nadu students.",
  },
  {
    id: "cat-general",
    key: "GENERAL",
    membershipName: "GENERAL MEMBERSHIP",
    cardTitle: "SUPER SPEED XEROX",
    cardHeading: "MEMBERSHIP CARD",
    designTheme: "navy-gold",
    idPrefix: "SSX-GEN",
    active: false,
    description: "Prepared for future public activation by the shop administrator.",
  },
  {
    id: "cat-business",
    key: "BUSINESS",
    membershipName: "BUSINESS MEMBERSHIP",
    cardTitle: "SUPER SPEED XEROX",
    cardHeading: "BUSINESS MEMBERSHIP",
    designTheme: "emerald-gold",
    idPrefix: "SSX-BIZ",
    active: false,
    description: "Prepared for future corporate & bulk-print clients by the shop administrator.",
  },
];

export function getActiveMembershipCategories(): MembershipCategoryConfig[] {
  return MEMBERSHIP_CATEGORIES.filter((cat) => cat.active);
}
