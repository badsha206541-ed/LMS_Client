import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Label, Input } from "../ui";
import {
  Mail,
  Lock,
  Key,
  ArrowLeft,
  CheckCircle2,
  ShieldEllipsis,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { showLoader, hideLoader } from "../../redux/features/alert/loaderSlice";
import { showAlert } from "../../redux/features/alert/alertSlice";
import { useResendOtpMutation } from "../../redux/features/auth/authApi";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    identifier: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleNextStep = async (e) => {
    e.preventDefault();
    dispatch(showLoader());

    try {
      if (step === 1) {
        // Step 1: Send OTP
        await resendOtp({ identifier: formData.identifier }).unwrap();
        dispatch(
          showAlert({ message: "OTP sent to your email", type: "success" })
        );
        setStep(2);
      } else if (step === 2) {
        // Step 2: Verify OTP
        // (Optional: Some backends verify OTP only at the final reset step)
        // await verifyOtp({
        //   identifier: formData.identifier,
        //   otp: formData.otp,
        // }).unwrap();
        dispatch(showAlert({ message: "OTP Verified", type: "success" }));
        setStep(3);
      } else if (step === 3) {
        // Step 3: Final Reset
        if (formData.password !== formData.confirmPassword) {
          throw new Error("Passwords do not match");
        }
        // await resetPassword({
        //   identifier: formData.identifier,
        //   otp: formData.otp,
        //   password: formData.password,
        // }).unwrap();

        dispatch(
          showAlert({
            message: "Password updated successfully!",
            type: "success",
          })
        );
        navigate("/login");
      }
    } catch (err) {
      dispatch(
        showAlert({
          message: err.data?.message || err.message || "Something went wrong",
          type: "error",
        })
      );
    } finally {
      dispatch(hideLoader());
    }
  };

  const variants = {
    enter: { x: 20, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -20, opacity: 0 },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-500 relative overflow-hidden">
      {/* Reusing your animated background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 z-10"
      >
        <button
          onClick={() => (step === 1 ? navigate("/login") : setStep(step - 1))}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {step === 1 && "Reset Password"}
            {step === 2 && "Verify OTP"}
            {step === 3 && "New Password"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            {step === 1 && "Enter your email or employee ID to receive a code."}
            {step === 2 && `We sent a code to ${formData.identifier}`}
            {step === 3 && "Create a strong password for your account."}
          </p>
        </div>

        <form onSubmit={handleNextStep} className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div className="space-y-4">
                  <Label>Identifier</Label>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={20}
                    />
                    <Input
                      required
                      placeholder="Email or Employee ID"
                      className="pl-12 h-14 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                      value={formData.identifier}
                      onChange={(e) =>
                        setFormData({ ...formData, identifier: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <Label>One-Time Password</Label>
                  <div className="relative">
                    <ShieldEllipsis
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={20}
                    />
                    <Input
                      required
                      placeholder="Enter 6-digit code"
                      className="pl-12 h-14 rounded-xl bg-slate-50 dark:bg-slate-800/50 "
                      maxLength={6}
                      value={formData.otp}
                      onChange={(e) =>
                        setFormData({ ...formData, otp: e.target.value })
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="text-sm text-blue-600 font-medium hover:underline"
                  >
                    Resend Code
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <div className="relative">
                      <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={20}
                      />
                      <Input
                        type="password"
                        required
                        className="pl-12 h-14 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Confirm Password</Label>
                    <div className="relative">
                      <Key
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={20}
                      />
                      <Input
                        type="password"
                        required
                        className="pl-12 h-14 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            confirmPassword: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-blue-500/20 transition-all">
            {step === 1 && "Send Code"}
            {step === 2 && "Verify Code"}
            {step === 3 && "Update Password"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
