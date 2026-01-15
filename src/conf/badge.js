export const BADGES = [
  { id: "first-video", label: "First Step 🎉", rule: xp >= 10 },
  {
    id: "module-master",
    label: "Module Master 🏆",
    rule: completedModules >= 1,
  },
  { id: "quiz-champion", label: "Quiz Champ 🧠", rule: quizzesPassed >= 3 },
  { id: "streak-7", label: "7 Day Streak 🔥", rule: streak >= 7 },
];
