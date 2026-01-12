import { toast } from "react-hot-toast";

export function ComingSoonWrapper({ children, message }) {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toast(message || "This feature is coming soon 🚧");
  };

  return (
    <div
      onClick={handleClick}
      className="relative cursor-not-allowed opacity-60"
    >
      {children}

      {/* Overlay */}
      <div className="absolute inset-0 bg-transparent" />
    </div>
  );
}
