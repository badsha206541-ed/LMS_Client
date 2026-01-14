export function useBadges({ xp, streak, completedModules }) {
  const [badges, setBadges] = useState(
    JSON.parse(localStorage.getItem("badges")) || []
  );

  useEffect(() => {
    if (xp >= 10) unlock("first-video");
    if (streak >= 7) unlock("streak-7");
  }, [xp, streak]);

  return { badges };
}
