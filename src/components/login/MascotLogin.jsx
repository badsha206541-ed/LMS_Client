import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Label, Input } from "../ui";
import {
  BookOpen,
  Moon,
  Sun,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useLoginMutation } from "../../redux/features/auth/authApi";
import { setLoginPending2FA } from "../../redux/features/auth/authSlice";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { showLoader, hideLoader } from "../../redux/features/alert/loaderSlice";
import { showAlert } from "../../redux/features/alert/alertSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const [login] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((s) => s.theme?.isDarkMode);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(showLoader());
    try {
      const res = await login({ identifier: email, password }).unwrap();
      dispatch(setLoginPending2FA({ identifier: res.identifier }));
      dispatch(
        showAlert({ message: "OTP sent successfully", type: "success" }),
      );
      navigate("/2fa", { replace: true });
    } catch (err) {
      dispatch(
        showAlert({
          message: err?.data?.error || "Invalid credentials",
          type: "error",
        }),
      );
    } finally {
      dispatch(hideLoader());
    }
  };

  console.log(import.meta.env.VITE_BACKEND_BASE_URL);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-500 overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Theme Toggle */}
      <Button
        variant="outline"
        size="icon"
        className="absolute top-6 right-6 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-800 z-50"
        onClick={toggleTheme}
      >
        {!isDarkMode ? (
          <Sun className="text-yellow-500" />
        ) : (
          <Moon className="text-slate-600" />
        )}
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row min-h-[600px]"
      >
        {/* Left Side: Modern Visual instead of Mascot */}
        <div className="md:w-5/12 bg-blue-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <motion.div
              whileHover={{ rotate: 10 }}
              className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-8 shadow-inner"
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Secure Gateway
            </h1>
            <p className="text-blue-100/80 text-lg leading-relaxed">
              Access the world's knowledge with our streamlined management
              system.
            </p>
          </div>

          {/* Animated "Shield" Graphic */}
          <div className="relative flex justify-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 border-2 border-dashed border-white/20 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-32 h-32 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 flex items-center justify-center shadow-2xl"
            >
              <ShieldCheck className="w-16 h-16 text-white" />
            </motion.div>
          </div>

          <div className="relative z-10">
            <div className="flex -space-x-3 mb-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-blue-600 bg-slate-200 overflow-hidden"
                >
                  <img
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="user"
                  />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 bg-blue-800 flex items-center justify-center text-[10px] font-bold">
                +2k
              </div>
            </div>
            <p className="text-sm text-blue-100/60 font-medium tracking-wide uppercase">
              Trusted by librarians worldwide
            </p>
          </div>
        </div>

        {/* Right Side: Refined Form */}
        <div className="md:w-7/12 p-8 md:p-16 flex flex-col justify-center bg-white dark:bg-slate-900">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome Back
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Enter your credentials to manage your library
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-slate-700 dark:text-slate-300 font-medium">
                Identifier
              </Label>
              <div className="relative group">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                  size={20}
                />
                <Input
                  value={email}
                  placeholder="Email or Employee ID"
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-slate-700 dark:text-slate-300 font-medium">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm font-semibold text-blue-600 cursor-pointer dark:text-blue-400 hover:text-blue-700 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                  size={20}
                />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className="pl-12 pr-12 h-14 bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {!showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 group">
              Sign In
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
            <span className="text-sm text-slate-400 font-medium">
              NEW HERE?
            </span>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
          </div>

          <p className="text-center mt-6 text-slate-600 dark:text-slate-400">
            Need an account?{" "}
            <button
              className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
              onClick={() => navigate("/register-info")}
            >
              Contact Admin
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
