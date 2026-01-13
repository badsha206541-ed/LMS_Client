import { BookOpen } from "lucide-react";

export function ImageWithFallback(props) {
  const { src, alt, className, style, ...rest } = props;

  // Gradient fallback component
  const fallback = (
    <div
      className={`aspect-[2/3] bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center ${
        className ?? ""
      }`}
      style={style}
    >
      <BookOpen className="w-8 h-8 text-white" />
    </div>
  );

  return !src ? (
    fallback
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      {...rest}
    />
  );
}
