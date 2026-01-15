export function useXp() {
  const [xp, setXp] = useState(() => Number(localStorage.getItem("xp")) || 0);

  const addXp = (amount) => {
    setXp((prev) => {
      const updated = prev + amount;
      localStorage.setItem("xp", updated);
      return updated;
    });
  };

  const level = Math.floor(xp / 100);
  const nextLevelXp = (level + 1) * 100;

  return { xp, level, nextLevelXp, addXp };
}
