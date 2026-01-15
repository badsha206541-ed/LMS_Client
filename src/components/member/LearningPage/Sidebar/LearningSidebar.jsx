export function LearningSidebar({ badges, progress, onResume }) {
  return (
    <aside>
      <Leaderboard />
      <DailyGoalCard />
      <BadgesCard badges={badges} />
      <ResumeLearningCard progress={progress} onResume={onResume} />
    </aside>
  );
}
