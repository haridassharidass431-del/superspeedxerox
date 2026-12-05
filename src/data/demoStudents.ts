export interface DemoPublicStudentRecord {
  studentId: string;
  studentName: string;
  membershipType: "STUDENT MEMBERSHIP";
  points: number;
  status: "APPROVED" | "HIDDEN";
  published: boolean;
}

/**
 * TEMPORARY DEMO DATA — PHASE 2 UI TESTING ONLY.
 * Clearly labelled as temporary demonstration records.
 * Will be replaced by live Google Sheets data via Google Apps Script in Phase 4.
 *
 * Notice: No private fields (register_number, phone, email, ID card docs) are included here.
 * Includes:
 * - Tie points (350 & 350) to test tie-ranking logic.
 * - One unpublished/hidden record to prove unpublished records never appear publicly.
 */
export const DEMO_STUDENTS: DemoPublicStudentRecord[] = [
  {
    studentId: "SSX-STD-0001",
    studentName: "Arun Kumar",
    membershipType: "STUDENT MEMBERSHIP",
    points: 500,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0002",
    studentName: "Priya Dharshini",
    membershipType: "STUDENT MEMBERSHIP",
    points: 350,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0003",
    studentName: "Divya Bharathi",
    membershipType: "STUDENT MEMBERSHIP",
    points: 350,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0004",
    studentName: "Karthik Raja",
    membershipType: "STUDENT MEMBERSHIP",
    points: 250,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0005",
    studentName: "Surya Prakash",
    membershipType: "STUDENT MEMBERSHIP",
    points: 200,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0006",
    studentName: "Meenakshi Sundaram",
    membershipType: "STUDENT MEMBERSHIP",
    points: 140,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0007",
    studentName: "Vigneshwaran S",
    membershipType: "STUDENT MEMBERSHIP",
    points: 90,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-STD-0008",
    studentName: "Hidden Test Student",
    membershipType: "STUDENT MEMBERSHIP",
    points: 999,
    status: "HIDDEN",
    published: false,
  },
];
