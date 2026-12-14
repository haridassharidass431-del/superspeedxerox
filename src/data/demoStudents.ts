export interface DemoPublicStudentRecord {
  studentId: string;
  studentName: string;
  membershipType: "MEMBERSHIP";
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
    studentId: "SSX-MEM-0001",
    studentName: "Arun Kumar",
    membershipType: "MEMBERSHIP",
    points: 500,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0002",
    studentName: "Priya Dharshini",
    membershipType: "MEMBERSHIP",
    points: 350,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0003",
    studentName: "Divya Bharathi",
    membershipType: "MEMBERSHIP",
    points: 350,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0004",
    studentName: "Karthik Raja",
    membershipType: "MEMBERSHIP",
    points: 250,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0005",
    studentName: "Surya Prakash",
    membershipType: "MEMBERSHIP",
    points: 200,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0006",
    studentName: "Meenakshi Sundaram",
    membershipType: "MEMBERSHIP",
    points: 140,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0007",
    studentName: "Vigneshwaran S",
    membershipType: "MEMBERSHIP",
    points: 90,
    status: "APPROVED",
    published: true,
  },
  {
    studentId: "SSX-MEM-0008",
    studentName: "Hidden Test Member",
    membershipType: "MEMBERSHIP",
    points: 999,
    status: "HIDDEN",
    published: false,
  },
];
