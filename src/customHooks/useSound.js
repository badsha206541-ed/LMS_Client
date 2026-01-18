export const playSuccessSound = () => {
  const audio = new Audio(
    "https://cdn.pixabay.com/audio/2022/07/15/audio_89f13f8631.mp3",
  );
  audio.volume = 0.5;
  audio.play().catch((e) => console.log("Audio play blocked by browser"));
};

export const playAllDeleteSound = () => {
  const audio = new Audio(
    "https://cdn.pixabay.com/audio/2024/02/07/audio_bb7956a921.mp3",
  );
  audio.volume = 0.5;
  audio.play().catch((e) => console.log("Audio play blocked by browser"));
};
