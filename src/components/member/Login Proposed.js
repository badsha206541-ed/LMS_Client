import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Added for animations
import { Button, Label, Input } from "../ui/index";
import { BookOpen, Moon, Sun, Eye, EyeOff, Mail, Lock } from "lucide-react";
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
  const [errorMessage, setErrorMessage] = useState("");

  const [login] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    dispatch(showLoader());

    try {
      const res = await login({ identifier: email, password }).unwrap();
      if (!res?.identifier) {
        setErrorMessage("Invalid response from server");
        return;
      }

      dispatch(setLoginPending2FA({ identifier: res?.identifier }));
      if (res.identifier) {
        dispatch(
          showAlert({
            message: "Otp Send Successfully to your email",
            type: "success",
          })
        );
        navigate("/2fa", { replace: true });
        return;
      }

      switch (res?.role?.toLowerCase()) {
        case "admin":
          navigate("/admin", { replace: true });
          break;
        case "librarian":
          navigate("/librarian", { replace: true });
          break;
        case "member":
          navigate("/member", { replace: true });
          break;
        default:
          navigate("/", { replace: true });
      }
    } catch (err) {
      if (err?.status === 401 || err?.data?.message === "Invalid credentials") {
        setErrorMessage("Invalid email or password");
        dispatch(showAlert({ message: errorMsg, type: "error" }));
      } else {
        setErrorMessage("Something went wrong. Try again.");
      }
    } finally {
      dispatch(hideLoader());
    }
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-500 overflow-hidden relative">
      {/* Animated Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-700" />

      {/* Theme Toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute top-6 right-6"
      >
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          onClick={toggleTheme}
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-yellow-400" />
          ) : (
            <Moon className="h-5 w-5 text-slate-700" />
          )}
        </Button>
      </motion.div>

      {/* Login Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md z-10"
      >
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/20 dark:border-slate-800 rounded-3xl shadow-2xl p-8 md:p-10">
          {/* Header */}
          <div className="flex flex-col items-center mb-10">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.05 }}
              className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30"
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-gray-900 dark:text-white text-2xl font-extrabold tracking-tight">
              Welcome Back
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Please enter your details to sign in
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 rounded-xl"
                >
                  <p className="text-red-600 dark:text-red-400 text-xs text-center font-medium">
                    {errorMessage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {/* Email */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label
                  htmlFor="identifier"
                  className="text-sm font-semibold ml-1"
                >
                  Email Address
                </Label>
                <div className="relative group">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
                    size={18}
                  />
                  <Input
                    id="identifier"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="pl-12 h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants} className="space-y-2">
                <Label
                  htmlFor="password"
                  size="sm"
                  className="text-sm font-semibold ml-1"
                >
                  Password
                </Label>
                <div className="relative group">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
                    size={18}
                  />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-12 pr-12 h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  >
                    {!showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type="submit"
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all"
              >
                Sign In
              </Button>
            </motion.div>
          </form>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400"
          >
            Don't have an account?{" "}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              Contact Admin
            </span>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
