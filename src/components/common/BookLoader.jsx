export default function BookLoader() {
  return (
    <div className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm flex items-center justify-center">

      <div className="relative w-24 h-24">
        <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-md animate-[flip_1.2s_infinite] origin-left shadow-xl"></div>
        <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-md animate-[flip_1.2s_infinite_0.2s] origin-left shadow-xl"></div>
        <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-md animate-[flip_1.2s_infinite_0.4s] origin-left shadow-xl"></div>
      </div>

    </div>
  );
}
