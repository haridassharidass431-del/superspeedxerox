import { DemoPublicStudentRecord } from "@/data/demoStudents";
import { LeaderboardEntry, PublicStudentPointsResult } from "@/types/membership";

/**
 * Filters strictly to approved and published student records.
 */
export function getApprovedPublishedStudents(
  records: DemoPublicStudentRecord[]
): DemoPublicStudentRecord[] {
  return records.filter(
    (student) => student.published === true && student.status === "APPROVED"
  );
}

/**
 * Builds an automatically sorted leaderboard using standard competition tie-ranking:
 * - Highest points = Rank 1.
 * - Equal points receive the same rank (e.g., 1, 2, 2, 4).
 * - Ties are ordered alphabetically by studentName for deterministic display.
 */
export function buildLeaderboard(
  records: DemoPublicStudentRecord[]
): LeaderboardEntry[] {
  const publicStudents = getApprovedPublishedStudents(records);

  const sorted = [...publicStudents].sort((a, b) => {
    if (b.points !== a.points) {
      return b.points - a.points;
    }
    return a.studentName.localeCompare(b.studentName);
  });

  let currentRank = 0;
  let previousPoints: number | null = null;

  return sorted.map((student, index) => {
    if (previousPoints === null || student.points < previousPoints) {
      currentRank = index + 1;
      previousPoints = student.points;
    }

    return {
      rank: currentRank,
      studentId: student.studentId,
      studentName: student.studentName,
      membershipType: student.membershipType,
      points: student.points,
    };
  });
}

/**
 * Searches approved, published students by Student Name or Student Membership ID.
 * Returns strictly public fields (never register numbers or private info).
 */
export function searchPublishedStudents(
  records: DemoPublicStudentRecord[],
  rawQuery: string
): (PublicStudentPointsResult & { rank: number })[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const ranked = buildLeaderboard(records);

  return ranked
    .filter(
      (entry) =>
        entry.studentName.toLowerCase().includes(query) ||
        entry.studentId.toLowerCase().includes(query)
    )
    .map((entry) => ({
      studentId: entry.studentId,
      studentName: entry.studentName,
      membershipType: entry.membershipType,
      points: entry.points,
      rank: entry.rank,
    }));
}
