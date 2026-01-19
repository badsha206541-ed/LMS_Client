import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";
import {
  BookOpen,
  Mail,
  Phone,
  ArrowLeft,
  UserPlus,
  ShieldCheck,
  Clock,
  Moon,
  Sun,
  ExternalLink,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { useAppNavigate } from "../redux/hooks";

export function RegistrationInfoPage() {
  const { isDarkMode, toggleTheme } = useOutletContext();
  const navigate = useAppNavigate();
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 md:p-8 transition-colors duration-500 overflow-x-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 transform origin-top-right hidden lg:block" />

      {/* Dark mode toggle */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-6 right-6 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-slate-200 dark:hover:bg-slate-800 backdrop-blur-md border-slate-200 dark:border-slate-800 z-50"
        onClick={toggleTheme}
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5 text-yellow-500" />
        ) : (
          <Moon className="h-5 w-5 text-slate-600" />
        )}
      </Button>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-4xl grid lg:grid-cols-5 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-blue-500/10 overflow-hidden border border-slate-200 dark:border-slate-800"
      >
        {/* Left Side: Branding & Shield */}
        <div className="lg:col-span-2 bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-8">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              Join Our <br />
              Community
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Experience a modern way to manage, discover, and share knowledge.
            </p>
          </div>

          <div className="relative z-10 mt-12 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <ShieldCheck className="w-10 h-10 mb-4 text-blue-200" />
            <h3 className="font-bold text-lg mb-2 text-white">
              Verified Membership
            </h3>
            <p className="text-sm text-blue-100/80 leading-relaxed">
              To ensure the security of our collection, all accounts are
              verified by our administrative team.
            </p>
          </div>
        </div>

        {/* Right Side: Process & Contact */}
        <div className="lg:col-span-3 p-8 md:p-12 overflow-y-auto max-h-[85vh] lg:max-h-none">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-600 rounded-full" />
              How it works
            </h2>

            <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
              {[
                {
                  title: "Contact Admin",
                  desc: "Reach out via email or visit our desk with your inquiry.",
                  icon: UserPlus,
                },
                {
                  title: "Verify Identity",
                  desc: "Provide a valid ID and basic details for your digital profile.",
                  icon: ShieldCheck,
                },
                {
                  title: "Get Access",
                  desc: "Receive your unique credentials within 24–48 hours.",
                  icon: Clock,
                },
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex gap-6 relative z-10"
                >
                  <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 flex items-center justify-center flex-shrink-0 text-blue-600 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:admin@library.com"
                className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-500/5 transition-all group"
              >
                <Mail className="w-5 h-5 text-blue-600 mb-3" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                  Email Support
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  admin@library.com
                </p>
              </a>
              <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <Phone className="w-5 h-5 text-blue-600 mb-3" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                  Office Line
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  +91 (234) 567-89
                </p>
              </div>
            </div>
          </section>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <Button
              onClick={() => navigate("/login")}
              variant="ghost"
              className="flex-1 h-12 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={() => window.open("mailto:admin@library.com", "_blank")}
              className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20"
            >
              Request Access
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <p className="text-center mt-8 text-sm text-slate-500">
            Already a member?{" "}
            <button
              onClick={() => navigate("login")}
              className="text-blue-600 font-bold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
