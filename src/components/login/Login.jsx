import { useState } from "react";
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

  const [login, isLoading,  error] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
   

    try {
      const res = await login({ identifier: email, password }).unwrap();
      console.log(error)

      if (!res?.identifier) {
        setErrorMessage("Invalid response from server");
        return;
      }

      // Update auth state with 2FA info
      dispatch(
        setLoginPending2FA({
          identifier: res?.identifier,
        })
      );

      // If 2FA required, go to 2FA page
      if (res.identifier) {
         dispatch(showAlert({ message: "Otp Send Successfully to your email", type: "success" }));
        navigate("/2fa", { replace: true });
        return;
      }

      // If no 2FA, redirect to proper dashboard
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
       dispatch(showAlert({ message: err, type: "error" }));
      if (err?.status === 401 || err?.data?.message === "Invalid credentials") {
        setErrorMessage("Invalid email or password");
      } else {
        setErrorMessage("Something went wrong. Try again.");
      }
    } finally {
      dispatch(hideLoader());
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors">
      {/* Theme Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4"
        onClick={toggleTheme}
      >
        {isDarkMode ? (
          <Sun className="h-6 w-6" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </Button>

      {/* Login Form */}
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-gray-900 dark:text-white text-center text-lg font-bold">
              Library Management System
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
              Manage books effortlessly
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <p className="text-red-600 text-sm text-center">{errorMessage}</p>
            )}

            {/* Email */}
            <div>
              <Label
                htmlFor="identifier"
                className="text-gray-700 dark:text-gray-300"
              >
                Email
              </Label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <Input
                  id="identifier"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 pl-12 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label
                htmlFor="password"
                className="text-gray-700 dark:text-gray-300"
              >
                Password
              </Label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 pl-12 pr-12 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {!showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 text-white hover:bg-blue-700"
            >
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}