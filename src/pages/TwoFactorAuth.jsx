import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setAuthenticated, logout } from "../redux/features/auth/authSlice";
import { Button, Input } from "../components/ui";
import {
  ShieldCheck,
  Moon,
  Sun,
  Timer,
  ArrowLeft,
  RefreshCw,
  Mail,
} from "lucide-react";
import {
  useVerifyOtpMutation,
  useResendOtpMutation,
} from "../redux/features/auth/authApi";
import { showAlert } from "../redux/features/alert/alertSlice";
import toast from "react-hot-toast";

export function TwoFactorAuth() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputsRef = useRef([]);

  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);
  const { identifier } = useAppSelector((state) => state.auth);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

  // Redirect if no identifier
  useEffect(() => {
    if (!identifier) navigate("/login", { replace: true });
    // Focus first input on mount
    inputsRef.current[0]?.focus();
  }, [identifier, navigate]);

  // Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleChange = (index, value) => {
    const sanitizedValue = value.replace(/\D/g, "");
    if (!sanitizedValue && value !== "") return;

    const newCode = [...code];
    newCode[index] = sanitizedValue.slice(-1);
    setCode(newCode);

    if (sanitizedValue && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pastedData) return;

    const newCode = [...code];
    pastedData.split("").forEach((char, idx) => {
      newCode[idx] = char;
    });
    setCode(newCode);

    const lastIdx = pastedData.length === 6 ? 5 : pastedData.length;
    inputsRef.current[lastIdx]?.focus();
  };

  const handleResend = async () => {
    if (!canResend) return;
    try {
      await resendOtp({ identifier }).unwrap();
      toast.success("Security code resent successfully");
      setTimeLeft(60);
      setCanResend(false);
      setCode(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
    } catch (err) {
      toast.error("Resend failed. Please try again later.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = code.join("");
    if (otp.length !== 6) return;

    try {
      const res = await verifyOtp({ identifier, otp }).unwrap();
      dispatch(showAlert({ message: "Identity verified", type: "success" }));
      const { token, ...userData } = res;
      dispatch(setAuthenticated({ token, user: userData }));
      navigate(`/${res.role.toLowerCase()}`, { replace: true });
    } catch (err) {
      dispatch(
        showAlert({ message: "Invalid verification code", type: "error" })
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4 py-6 sm:p-6 transition-colors duration-500 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-blue-500/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

      {/* Theme Toggle */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-6 right-6 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-800"
        onClick={toggleTheme}
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5 text-yellow-500" />
        ) : (
          <Moon className="h-5 w-5 text-slate-600" />
        )}
      </Button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 relative z-10"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-blue-400 rounded-3xl -z-10"
            />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Verify Identity
          </h1>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-4 py-1.5 rounded-full text-sm">
            <Mail className="w-4 h-4" />
            <span>{identifier}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex gap-1 sm:gap-2 justify-center">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-10 h-12 text-xl sm:w-12 sm:h-14 sm:text-2xl md:w-14 md:h-16 text-center font-bold rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
              />
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              disabled={code.join("").length !== 6 || isVerifying}
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-lg font-bold shadow-xl shadow-blue-500/20 transition-all disabled:opacity-50"
            >
              {isVerifying ? "Verifying..." : "Confirm Access"}
            </Button>

            <button
              type="button"
              onClick={() => {
                dispatch(logout());
                navigate("/login");
              }}
              className="flex items-center justify-center gap-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-sm font-medium transition-colors py-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Use a different account
            </button>
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
          <AnimatePresence mode="wait">
            {canResend ? (
              <motion.button
                key="resend"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleResend}
                disabled={isResending}
                className="flex items-center justify-center gap-2 w-full text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 transition-colors"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isResending ? "animate-spin" : ""}`}
                />
                Resend Security Code
              </motion.button>
            ) : (
              <motion.div
                key="timer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center gap-2 text-slate-400 text-sm font-medium"
              >
                <Timer className="w-4 h-4" />
                <span>
                  Code expires in{" "}
                  <span className="text-slate-900 dark:text-white font-mono">
                    {timeLeft}s
                  </span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}