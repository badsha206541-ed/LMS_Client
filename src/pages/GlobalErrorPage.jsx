import { useState } from "react";
import { Button } from "../components/ui/button";
import {
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Home,
} from "lucide-react";
export function GlobalErrorPage({
  error,
  errorInfo,
  onReset,
  isDarkMode = true,
}) {
  const [showDetails, setShowDetails] = useState(false);

  const handleReload = () => {
    window.location.href = "/";
  };

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors">
        <div className="w-full max-w-2xl">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors">
            {/* Error Icon */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-500" />
              </div>
              <h1 className="text-gray-900 dark:text-white text-center">
                Oops! Something went wrong
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
                We encountered an unexpected error. Don't worry, your data is
                safe.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-800 dark:text-red-300 break-words">
                  <span className="block mb-1 opacity-75">Error:</span>
                  {error.message || "An unknown error occurred"}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Button
                onClick={onReset}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              <Button
                onClick={handleReload}
                variant="outline"
                className="flex-1 border-gray-300 dark:border-gray-600"
              >
                <Home className="w-4 h-4 mr-2" />
                Go to Homepage
              </Button>
            </div>

            {/* Technical Details (Collapsible) */}
            {(error || errorInfo) && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center justify-between w-full text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <span>Technical Details</span>
                  {showDetails ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>

                {showDetails && (
                  <div className="mt-4 space-y-4">
                    {/* Error Stack */}
                    {error?.stack && (
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          Stack Trace:
                        </p>
                        <pre className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 overflow-x-auto text-gray-800 dark:text-gray-200 text-sm">
                          {error.stack}
                        </pre>
                      </div>
                    )}

                    {/* Component Stack */}
                    {errorInfo?.componentStack && (
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          Component Stack:
                        </p>
                        <pre className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 overflow-x-auto text-gray-800 dark:text-gray-200 text-sm">
                          {errorInfo.componentStack}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Help Text */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400 text-center">
                If this problem persists, please contact support with the
                technical details above.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
