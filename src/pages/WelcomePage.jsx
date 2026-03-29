import { useState, useEffect } from "react";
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
  BarChart3,
} from "lucide-react";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { useAppNavigate } from "../redux/hooks";
import { playSuccessSound } from "../customHooks/useSound";
const Confetti = () => {
  const colors = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444"];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(40)].map((_, i) => {
        const angle = Math.random() * 80 + 50; // Focus the burst upwards (50° to 130°)
        const velocity = Math.random() * 300 + 200;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0, 1.2, 0.5],
              // Physics simulation: Burst out then fall down
              x: (Math.random() - 0.5) * 500,
              y: [0, -velocity, 100], // Arcs up then "falls"
              rotate: Math.random() * 720,
            }}
            transition={{
              duration: 1.8,
              ease: "easeOut",
              times: [0, 0.3, 1], // Custom timing for the arc
            }}
            className="absolute left-1/2 top-1/2"
            style={{
              width: Math.random() * 10 + 4 + "px",
              height: Math.random() * 6 + 4 + "px",
              backgroundColor: colors[i % colors.length],
              borderRadius: "2px",
            }}
          />
        );
      })}
    </div>
  );
};

export function WelcomePage() {
  const { isDarkMode, toggleTheme } = useOutletContext();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const navigate = useAppNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const slides = [
    {
      title: "Elevate Your Library Experience",
      subtitle: "MODERN MANAGEMENT",
      description:
        "Centralized control for our company's physical book collection. Track acquisition, and real-time availability.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1200",
      icon: BookOpen,
      accent: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Smart Cataloging",
      subtitle: "BOOK MANAGEMENT",
      description:
        "Organize collections with powerful filters. Track availability and authors with a single tap.",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1200",
      icon: BookOpen,
      accent: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "Member Insights",
      subtitle: "MEMBER SERVICES",
      description:
        "Manage profiles and borrowing history. Handle requests and approvals seamlessly.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1200",
      icon: Users,
      accent: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Powerful Analytics",
      subtitle: "DATA INSIGHTS",
      description:
        "Monitor circulation trends and member activity in real-time with comprehensive reports.",
      image:
        "https://images.unsplash.com/photo-1738707060349-c92b5b15bf80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY4MjM1OTk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      icon: BarChart3,
      accent: "text-amber-500",
      bg: "bg-amber-500/10",
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      playSuccessSound();
      setShowConfetti(true);
      setTimeout(() => {
        navigate("/login");
      }, 1200);
    }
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
    <div className="relative">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.1,
              filter: "blur(10px)",
              transition: { duration: 0.8, ease: "circOut" },
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950"
          >
            {/* Animated Logo Icon */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
              transition={{ duration: 1, ease: "backOut" }}
              className="p-6 bg-blue-600 rounded-3xl shadow-2xl shadow-blue-500/40 mb-8"
            >
              <BookOpen className="w-16 h-16 text-white" />
            </motion.div>

            {/* Staggered Text Reveal */}
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-3xl font-bold text-white tracking-tight"
              >
                Zistaro's <span className="text-blue-500">Castle</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-slate-400 mt-2 text-sm uppercase tracking-[0.3em]"
            >
              Initializing Library...
            </motion.p>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-blue-500 rounded-full"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 400,
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative min-h-screen w-full bg-white dark:bg-slate-950 transition-colors duration-500 overflow-hidden"
          >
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
                      className="relative overflow-visible w-full sm:w-auto px-8 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/25 flex items-center gap-2 group"
                      disabled={showConfetti}
                    >
                      {showConfetti && <Confetti />}
                      <span
                        className={`flex items-center gap-2 transition-all duration-300 ${showConfetti ? "opacity-0 scale-50" : "opacity-100"}`}
                      >
                        {currentSlide === slides.length - 1
                          ? "Get Started"
                          : "Explore Feature"}
                      </span>

                      {!showConfetti && (
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      )}
                      {showConfetti && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute inset-0 flex items-center justify-center font-bold"
                        >
                          Welcome!
                        </motion.span>
                      )}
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
                        <div
                          className={`p-4 rounded-2xl ${slides[currentSlide].bg}`}
                        >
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
