export type MembershipDesignTheme = "purple-gold" | "navy-gold" | "emerald-gold";

/**
 * Scalable membership category definition.
 * The first release activates the general MEMBERSHIP card (`active: true`).
 * General Membership and Business Membership remain inactive until enabled by Admin.
 */
export interface MembershipCategoryConfig {
  id: string;
  key: "STUDENT" | "GENERAL" | "BUSINESS";
  membershipName: string;
  cardTitle: string;
  cardHeading: string;
  designTheme: MembershipDesignTheme;
  idPrefix: string;
  active: boolean;
  description: string;
}

/**
 * Strictly public fields only.
 * Never expose register_number, phone, email, or private documents here.
 */
export interface PublicStudentPointsResult {
  studentId: string;
  studentName: string;
  membershipType: string;
  points: number;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  membershipType: string;
  points: number;
}

export type ServiceType =
  | "Xerox"
  | "Xerox & Printout – ₹0.75 / Page"
  | "Bulk Printout"
  | "Printout – ₹0.75 / Page"
  | "Black & White Printing"
  | "Colour Printing"
  | "Colour & Black and White Printing"
  | "TNPSC / TNUSRB / Competitive Exam Book Printing"
  | "School / College / Medical Notes Printing"
  | "Online Services"
  | "Project Works"
  | "College Record"
  | "Spiral Binding – ₹25"
  | "Book Binding"
  | "Scanning"
  | "Document Printing"
  | "Binding"
  | "Lamination"
  | "Photo Printing"
  | "TNPSC / TNUSRB Exam Materials"
  | "School & College Project Printing"
  | "Government Job Applications"
  | "Competitive Exam Applications"
  | "Hall Ticket Download & Print"
  | "Online Application Services"
  | "Bus Ticket Booking"
  | "Passport Size Photo"
  | "Photo Editing"
  | "Document Scanning"
  | "PDF Editing"
  | "WhatsApp Orders"
  | "Courier Service"
  | "Door Delivery"
  | "Printing Orders Delivery Across Tamil Nadu";
