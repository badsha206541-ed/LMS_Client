import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Label } from "../ui/Label";
import { BookOpen, Moon, Sun } from "lucide-react";
import { useLoginMutation } from "../../redux/features/auth/authApi";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { showLoader, hideLoader } from "../../redux/features/alert/loaderSlice";
import { Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";

function Login({ isDarkMode, toggleDarkMode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [login] = useLoginMutation();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    useAppDispatch(showLoader());
    try {
      const res = await login({ email, password }).unwrap();

      useAppDispatch(setCredentials(res));

      if (res.user.role === "admin") navigate("/admin");
      if (res.user.role === "librarian") navigate("/librarian");
      if (res.user.role === "member") navigate("/member");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    // <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors">
    //   <Button
    //     variant="ghost"
    //     size="icon"
    //     className="absolute top-4 right-4"
    //     onClick={toggleDarkMode}
    //   >
    //     {isDarkMode ? (
    //       <Sun className="h-5 w-5" />
    //     ) : (
    //       <Moon className="h-5 w-5" />
    //     )}
    //   </Button>

    //   <div className="w-full max-w-md">
    //     <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors">
    //       <div className="flex flex-col items-center mb-8">
    //         <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
    //           <BookOpen className="w-8 h-8 text-white" />
    //         </div>
    //         <h1 className="text-gray-900 dark:text-white text-center text-red">
    //           Library Management System
    //         </h1>
    //         <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
    //           Manage books effortlessly
    //         </p>
    //       </div>

    //       <form onSubmit={handleSubmit} className="space-y-4">
    //         <div>
    //           <Label
    //             htmlFor="email"
    //             className="text-gray-700 dark:text-gray-300"
    //           >
    //             Email
    //           </Label>
    //           <Input
    //             id="email"
    //             type="email"
    //             value={email}
    //             onChange={(e) => setEmail(e.target.value)}
    //             className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
    //             required
    //           />
    //         </div>

    //         <div>
    //           <Label
    //             htmlFor="password"
    //             className="text-gray-700 dark:text-gray-300"
    //           >
    //             Password
    //           </Label>
    //           <Input
    //             id="password"
    //             type="password"
    //             value={password}
    //             onChange={(e) => setPassword(e.target.value)}
    //             className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
    //             required
    //           />
    //         </div>

    //         {/* <button className="text-blue-600 dark:text-blue-400 hover:underline block">
    //           Forgot password?
    //         </button> */}

    //         <Button
    //           type="submit"
    //           className="w-full bg-blue-600 text-white hover:bg-blue-700"
    //         >
    //           Login
    //         </Button>
    //       </form>
    //     </div>
    //   </div>
    // </div>

    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">

      {/* Left Section */}
      <div className="flex flex-col justify-center px-10 md:px-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          Welcome to <span className="text-blue-600">LMS Portal</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 mb-10"
        >
          Manage your library, track books, access study materials and more.
        </motion.p>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="flex items-center mt-1 border rounded-xl p-3 gap-2">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center mt-1 border rounded-xl p-3 gap-2">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter password"
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* Button */}
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg hover:bg-blue-700 transition-all" onClick={(e)=> handleSubmit(e)}>
            Login
          </button>

          <p className="text-center text-sm text-gray-500">
            Forgot Password?
            <span className="text-blue-600 cursor-pointer ml-1">Click Here</span>
          </p>
        </motion.form>
      </div>

      {/* Right Section — Book Image + Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden md:flex items-center justify-center bg-blue-50 relative overflow-hidden"
      >
        {/* Floating Book Images */}
        <motion.img
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da"
          className="w-64 rounded-xl shadow-lg absolute top-10 left-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />

        <motion.img
          src="https://images.theconversation.com/files/45159/original/rptgtpxd-1396254731.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=754&fit=clip"
          
          style={{
            height: "200px",
            width: "280px",
            borderRadius: "10px"
          }}
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: 1 }}
        />
      </motion.div>
    </div>
  );
}

export default Login;
