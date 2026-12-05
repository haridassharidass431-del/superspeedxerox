import { useSearchParams } from "react-router-dom";
import { StudentLeaderboard } from "@/components/StudentLeaderboard";
import { DEMO_STUDENTS } from "@/data/demoStudents";

export function LeaderboardPage() {
  const [searchParams] = useSearchParams();
  const highlightedStudentId = searchParams.get("highlight");

  return (
    <StudentLeaderboard
      students={DEMO_STUDENTS}
      highlightedStudentId={highlightedStudentId}
    />
  );
}
