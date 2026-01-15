export function useProgress() {
  const [progress, setProgress] = useState(() => {
    return JSON.parse(localStorage.getItem("aem-learning-progress")) || {};
  });

  const saveProgress = (next) => {
    setProgress(next);
    localStorage.setItem("aem-learning-progress", JSON.stringify(next));
  };

  const toggleVideoComplete = (moduleId, videoId) => {
    /* your logic */
  };
  const toggleDocumentComplete = (moduleId, docId) => {
    /* your logic */
  };
  const toggleBookmark = (moduleId) => {
    /* your logic */
  };

  const getModuleProgress = (module) => {
    /* your logic */
  };

  return {
    progress,
    saveProgress,
    toggleVideoComplete,
    toggleDocumentComplete,
    toggleBookmark,
    getModuleProgress,
  };
}
