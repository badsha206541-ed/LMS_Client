import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/Button";
import { useOutletContext } from "react-router-dom";
import {
  BookOpen,
  Library,
  Users,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  ArrowRight,
} from "lucide-react";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { useAppNavigate } from "../redux/hooks";

export function WelcomePage() {
  const { isDarkMode, toggleTheme } = useOutletContext();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const navigate = useAppNavigate();

  const slides = [
    {
      title: "Elevate Your Library Experience",
      subtitle: "MODERN MANAGEMENT",
      description:
        "Centralized control for our company's physical book collection. Track acquisition, shelf placement, and real-time availability.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200",
      icon: BookOpen,
      accent: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Precision Shelf Tracking",
      subtitle: "SMART DATABASE",
      description:
        "Organize thousands of titles with automated metadata fetching and powerful filtering systems.",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1200",
      icon: Library,
      accent: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "Staff Circulation Flow",
      subtitle: "MEMBER SERVICES",
      description:
        "Seamlessly manage book check-outs, returns, and reservations. Real-time status updates for every physical copy in our archive.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1200",
      icon: Users,
      accent: "text-emerald-500",
      bg: "bg-emerald-500/10",
      stat: "Inventory Ready",
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      navigate("/login");
    }
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
  };

  const paginate = (newDirection) => {
    const nextIndex = currentSlide + newDirection;
    if (nextIndex >= 0 && nextIndex < slides.length) {
      setDirection(newDirection);
      setCurrentSlide(nextIndex);
    }
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-slate-950 transition-colors duration-500 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]" />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 backdrop-blur-md border-b border-gray-200/50 dark:border-white/5">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            Zistaro's <span className="text-blue-600">Castle</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </button>
          <Button
            variant="ghost"
            className="font-semibold text-slate-600 dark:text-slate-300"
            onClick={() => navigate("/login")}
          >
            Skip to Login
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <span
                  className={`inline-block font-bold text-sm tracking-[0.2em] uppercase mb-4 ${slides[currentSlide].accent}`}
                >
                  {slides[currentSlide].subtitle}
                </span>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed mb-10">
                  {slides[currentSlide].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Button
                size="xl"
                onClick={handleNext}
                className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/25 flex items-center gap-2 group"
              >
                {currentSlide === slides.length - 1
                  ? "Get Started"
                  : "Explore Feature"}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => paginate(-1)}
                  disabled={currentSlide === 0}
                  className="p-3 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 disabled:opacity-30 transition-all"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-white" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  disabled={currentSlide === slides.length - 1}
                  className="p-3 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 disabled:opacity-30 transition-all"
                >
                  <ChevronRight className="w-5 h-5 text-slate-600 dark:text-white" />
                </button>
              </div>
            </div>

            {/* Pagination Indicators */}
            <div className="mt-12 flex gap-3">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === currentSlide
                      ? "w-12 bg-blue-600"
                      : "w-4 bg-gray-200 dark:bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Visual Side */}
          <div className="order-1 lg:order-2 relative aspect-square md:aspect-video lg:aspect-square">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
                transition={{ duration: 0.6 }}
                className="relative z-10"
              >
                <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white dark:border-slate-900 aspect-square lg:aspect-[4/5]">
                  <ImageWithFallback
                    src={slides[currentSlide].image}
                    alt="Library Interface"
                    className="w-full h-full object-cover scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </div>

                {/* Floating Icon Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-gray-100 dark:border-white/5 hidden md:flex items-center gap-4"
                >
                  <div className={`p-4 rounded-2xl ${slides[currentSlide].bg}`}>
                    <CurrentIcon
                      className={`w-8 h-8 ${slides[currentSlide].accent}`}
                    />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      Active Users
                    </p>
                    <p className="text-sm text-slate-500 uppercase tracking-widest">
                      +12% this week
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
