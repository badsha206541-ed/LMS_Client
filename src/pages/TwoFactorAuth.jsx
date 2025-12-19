import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setAuthenticated, logout } from "../redux/features/auth/authSlice";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Shield, Moon, Sun } from "lucide-react";
import { useVerifyOtpMutation } from "../redux/features/auth/authApi";
import { showAlert } from "../redux/features/alert/alertSlice";

export function TwoFactorAuth() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);
  const { identifier } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [verifyOtp] = useVerifyOtpMutation();
  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = code.join("");

    if (otp.length !== 6) return;

    try {
      const res = await verifyOtp({
        identifier,
        otp,
      }).unwrap();

      dispatch(showAlert({ message: "Otp successfully verified", type: "success" }));
      const { token, ...resWithOutToken } = res;
      dispatch(
        setAuthenticated({
          token: token,
          user: resWithOutToken,
        })
      );

      navigate(`/${res.role.toLowerCase()}`, { replace: true });
    } catch (err) {
       dispatch(showAlert({ message: "Otp verification failed", type: "error" }));
      console.error("OTP verification failed", err);
    }
  };

  const handleBack = () => {
    // Optional: logout user if they click back
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    if (!identifier) {
      navigate("/login", { replace: true });
    }
  }, [identifier]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4"
        onClick={toggleTheme}
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </Button>
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-gray-900 dark:text-white text-center">
              Two-Factor Authentication
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
              Enter the 6-digit code sent to your registered email
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 justify-center">
              {code.map((digit, index) => (
                <Input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={code.join("").length !== 6}
              >
                Verify & Continue
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                className="w-full border-gray-200 dark:border-gray-700"
              >
                Back to Login
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Didn&apos;t receive the code?{" "}
              <button className="text-blue-600 dark:text-blue-400 hover:underline">
                Resend
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
