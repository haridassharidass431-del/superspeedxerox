import { useSearchParams } from "react-router-dom";
import { StudentLeaderboard } from "@/components/StudentLeaderboard";
import { toPublicStudentRecords, useLocalShopStore } from "@/lib/store/localShopStore";

export function LeaderboardPage() {
  const [searchParams] = useSearchParams();
  const highlightedStudentId = searchParams.get("highlight");
  const { members } = useLocalShopStore();
  const publicStudents = toPublicStudentRecords(members);

  return (
    <StudentLeaderboard
      students={publicStudents}
      highlightedStudentId={highlightedStudentId}
    />
  );
}
