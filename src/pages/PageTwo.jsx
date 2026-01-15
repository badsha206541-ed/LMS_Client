import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Library,
  BookMarked,
  Users,
  ArrowRight,
  Search,
  Map,
  ShieldCheck,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "../components/ui/Button";

export function WelcomePage({ isDarkMode, toggleTheme }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Physical Asset Management",
      subtitle: "INTERNAL OPERATIONS",
      description:
        "Centralized control for our company's physical book collection. Track acquisition, shelf placement, and real-time availability.",
      icon: Library,
      accent: "text-blue-600",
      bg: "bg-blue-600/10",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
      stat: "Inventory Ready",
    },
    {
      title: "Precision Shelf Tracking",
      subtitle: "LOGISTICS & MAPPING",
      description:
        "Locate resources instantly with our digital mapping system. No more searching through stacks; know exactly which floor and shelf to visit.",
      icon: Map,
      accent: "text-amber-600",
      bg: "bg-amber-600/10",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1200",
      stat: "Shelf Synchronized",
    },
    {
      title: "Staff Circulation Flow",
      subtitle: "MEMBER SERVICES",
      description:
        "Seamlessly manage book check-outs, returns, and reservations. Real-time status updates for every physical copy in our archive.",
      icon: Users,
      accent: "text-emerald-600",
      bg: "bg-emerald-600/10",
      image:
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200",
      stat: "Real-time Tracking",
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 overflow-hidden relative">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full" />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
            <Library className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            Library<span className="text-blue-600">Ops</span>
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

      <main className="container mx-auto px-6 pt-32 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Side: Dynamic Content */}
          <div className="z-10 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                <span
                  className={`inline-block font-black text-xs tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full ${slides[currentSlide].bg} ${slides[currentSlide].accent}`}
                >
                  {slides[currentSlide].subtitle}
                </span>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg mb-10 leading-relaxed">
                  {slides[currentSlide].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Button
                onClick={handleNext}
                className="w-full sm:w-auto px-10 h-16 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-2xl shadow-blue-500/30 flex items-center gap-3 transition-all active:scale-95"
              >
                {currentSlide === slides.length - 1
                  ? "Get Started"
                  : "Explore Feature"}
                <ArrowRight className="w-5 h-5" />
              </Button>

              <div className="flex gap-2">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      i === currentSlide
                        ? "w-10 bg-blue-600"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Visual Showcase */}
          <div className="relative order-1 lg:order-2">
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
                  <img
                    src={slides[currentSlide].image}
                    alt="Library System"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating "Status" Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-6 -right-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl border border-white/20 flex items-center gap-4"
                >
                  <div className={`p-3 rounded-2xl ${slides[currentSlide].bg}`}>
                    {(() => {
                      const Icon = slides[currentSlide].icon;
                      return (
                        <Icon
                          className={`w-6 h-6 ${slides[currentSlide].accent}`}
                        />
                      );
                    })()}
                  </div>
                  <div className="pr-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                      System Status
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tighter">
                      {slides[currentSlide].stat}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Background elements */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200 dark:border-slate-800 rounded-full opacity-50 pointer-events-none" />
          </div>
        </div>
      </main>
    </div>
  );
}
