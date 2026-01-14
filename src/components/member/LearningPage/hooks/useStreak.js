export function useStreak() {
  const [streak, setStreak] = useState(
    Number(localStorage.getItem("streak")) || 0
  );

  const updateStreak = () => {
    /* your logic */
  };

  return { streak, updateStreak };
}
