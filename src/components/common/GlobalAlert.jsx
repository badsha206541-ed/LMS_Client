import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../redux/hooks.js";
import { hideAlert } from "../../redux/features/alert/alertSlice.js";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

const alertStyles = {
  success: "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-400",
  error: "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/30 dark:border-red-800 dark:text-red-400",
  info: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-400",
};

const icons = {
  success: <CheckCircle className="w-5 h-5" />,
  error: <AlertCircle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
};

export function GlobalAlert() {
  const dispatch = useAppDispatch();
  const { message, type, isVisible } = useAppSelector((state) => state.alert);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => dispatch(hideAlert()), 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, dispatch]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, x: "-50%" }}
          animate={{ opacity: 1, y: 20, x: "-50%" }}
          exit={{ opacity: 0, y: -50, x: "-50%" }}
          className={`fixed left-1/2 z-[100] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg min-w-[300px] ${alertStyles[type]}`}
        >
          {icons[type]}
          <p className="text-sm font-medium flex-1">{message}</p>
          <button onClick={() => dispatch(hideAlert())} className="hover:opacity-70">
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}