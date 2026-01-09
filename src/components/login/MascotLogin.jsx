import { useEffect, useRef, useState } from "react";
import { Button, Label, Input } from "../ui";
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
  const [handsUp, setHandsUp] = useState(false);

  const pupilsRef = useRef(null);

  const [login] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((s) => s.theme?.isDarkMode);

  /* ---------------- Mascot Eye Tracking ---------------- */
  useEffect(() => {
    if (!pupilsRef.current) return;
    const move = Math.min(email.length, 14);
    pupilsRef.current.style.transform = `translate(${move - 7}px, 2px)`;
  }, [email]);

  /* ---------------- Submit ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(showLoader());

    try {
      const res = await login({
        identifier: email,
        password,
      }).unwrap();

      dispatch(setLoginPending2FA({ identifier: res.identifier }));
      dispatch(
        showAlert({
          message: "OTP sent successfully to your email",
          type: "success",
        })
      );
      navigate("/2fa", { replace: true });
    } catch (err) {
      let msg;
      if(err?.data?.error || err?.error){
       msg = "Invalid user credential";
      }else msg = "Something went wrong";
      
      dispatch(
        showAlert({
          message: msg,
          type: "error",
        })
      );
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
        {isDarkMode ? <Sun /> : <Moon />}
      </Button>

      {/* Card */}
      <div className="w-full max-w-5xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* ---------------- Mascot Column ---------------- */}
        <div className="md:w-1/2 bg-white dark:bg-gray-800 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r dark:border-gray-700">
          <svg viewBox="0 0 200 200" className="w-50 h-50">
            <circle cx="100" cy="110" r="70" fill="#2563eb" />

            {/* Eyes */}
            <g
              ref={pupilsRef}
              className={`transition-all duration-300 ${
                handsUp ? "opacity-30" : "opacity-100"
              }`}
            >
              <circle cx="70" cy="100" r="12" fill="white" />
              <circle cx="130" cy="100" r="12" fill="white" />
              <circle cx="70" cy="100" r="5" fill="black" />
              <circle cx="130" cy="100" r="5" fill="black" />
            </g>

            {/* Smile */}
            <path
              d="M85 140 Q100 152 115 140"
              stroke="white"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />

           
            <g>
              {/* Left Hand */}
              <path
                d="M 30 190 Q 20 160 45 150 Q 65 145 70 170 Q 75 195 50 200 Z"
                fill="#1e40af"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: handsUp
                    ? "translate(28px,-70px) rotate(12deg)"
                    : "translate(0px,8px) rotate(-8deg)",
                  transition:
                    "transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.2)",
                }}
              />

              {/* Right Hand */}
              <path
                d="M 170 190 Q 180 160 155 150 Q 135 145 130 170 Q 125 195 150 200 Z"
                fill="#1e40af"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: handsUp
                    ? "translate(-28px,-70px) rotate(-12deg)"
                    : "translate(0px,8px) rotate(8deg)",
                  transition:
                    "transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.2)",
                }}
              />
            </g>
          </svg>
        </div>

        {/* ---------------- Form Column ---------------- */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-gray-900 dark:text-white font-bold text-lg text-center">
              Welcome Back

            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Please login to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <Label>Email or employee ID</Label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 bg-gray-50 dark:bg-gray-700"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label>Password</Label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setHandsUp(true)}
                  onBlur={() => setHandsUp(false)}
                  className="pl-12 pr-12 bg-gray-50 dark:bg-gray-700"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <Eye /> : <EyeOff />}
                </button>
              </div>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
