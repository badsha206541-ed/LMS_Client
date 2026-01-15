export function LearningPage() {
  const {
    progress,
    saveProgress,
    toggleVideoComplete,
    toggleDocumentComplete,
    toggleBookmark,
    getModuleProgress,
  } = useProgress();

  const { xp, level, nextLevelXp, addXp } = useXp();
  const { streak, updateStreak } = useStreak();
  const { badges } = useBadges({ xp, streak });

  const [selectedModule, setSelectedModule] = useState(null);
  const [showStats, setShowStats] = useState(false);

  if (showStats) {
    return (
      <LearningStats progress={progress} onBack={() => setShowStats(false)} />
    );
  }

  if (selectedModule) {
    return (
      <ModuleDetails
        module={selectedModule}
        progress={progress}
        onBack={() => setSelectedModule(null)}
        actions={{
          toggleVideoComplete,
          toggleDocumentComplete,
          toggleBookmark,
        }}
      />
    );
  }

  return (
    <div className="layout">
      <MainContent
        xp={xp}
        level={level}
        nextLevelXp={nextLevelXp}
        progress={progress}
        onSelectModule={setSelectedModule}
        onShowStats={() => setShowStats(true)}
      />

      <LearningSidebar
        xp={xp}
        streak={streak}
        badges={badges}
        progress={progress}
        onResume={setSelectedModule}
      />
    </div>
  );
}
