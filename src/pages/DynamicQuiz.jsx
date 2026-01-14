import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  HelpCircle,
  Trophy,
  AlertCircle,
} from "lucide-react";

const DynamicQuiz = ({ moduleTitle, questions, onComplete, addXp }) => {
  const [step, setStep] = useState("intro"); // intro, quiz, results
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  const handleStart = () => setStep("quiz");

  const handleOptionClick = (index) => {
    if (isLocked) return;
    setSelectedOpt(index);
  };

  const handleVerify = () => {
    setIsLocked(true);
    const isCorrect = selectedOpt === questions[currentQ].correctAnswer;
    if (isCorrect) setScore((prev) => prev + 1);

    setUserAnswers([
      ...userAnswers,
      { question: currentQ, wasCorrect: isCorrect },
    ]);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
      setSelectedOpt(null);
      setIsLocked(false);
    } else {
      setStep("results");
      if (onComplete) onComplete((score / questions.length) * 100);
      if ((score / questions.length) * 100 > 70) {
        addXp(30);
      }
    }
  };

  if (step === "intro") {
    return (
      <Card className="p-8 text-center border-2 border-dashed border-blue-200 dark:border-blue-900">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold mb-2">
          Ready for the {moduleTitle} Challenge?
        </h3>
        <p className="text-gray-500 mb-6 text-sm">
          {questions.length} Questions • 80% passing score required for badge
        </p>
        <Button onClick={handleStart} className="w-full md:w-auto px-8">
          Start Quiz
        </Button>
      </Card>
    );
  }

  if (step === "results") {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 80;

    return (
      <Card className="p-8 text-center animate-in fade-in zoom-in">
        <div className="mb-4">
          {passed ? (
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
          ) : (
            <AlertCircle className="w-16 h-16 text-orange-500 mx-auto" />
          )}
        </div>
        <h2 className="text-2xl font-black mb-2">
          {passed ? "Module Mastered!" : "Keep Practicing!"}
        </h2>
        <div className="text-5xl font-black text-blue-600 mb-2">
          {percentage}%
        </div>
        <p className="text-gray-500 mb-6 italic">
          "You scored {score} out of {questions.length} correct."
        </p>
        <div className="flex flex-col gap-2">
          <Button
            onClick={() => window.location.reload()}
            variant={passed ? "outline" : "default"}
          >
            {passed ? "Retake for 100%" : "Try Again"}
          </Button>
          {passed && (
            <Button className="bg-green-600 hover:bg-green-700">
              Claim Achievement Badge
            </Button>
          )}
        </div>
      </Card>
    );
  }

  const currentQuestion = questions[currentQ];
  const progressValue = ((currentQ + 1) / questions.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end mb-2">
        <div>
          <Badge variant="secondary" className="mb-1">
            AEM Knowledge Check
          </Badge>
          <h4 className="text-sm font-medium text-gray-500">
            Question {currentQ + 1} of {questions.length}
          </h4>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-blue-600">
            Current Score: {score}
          </span>
        </div>
      </div>
      <Progress value={progressValue} className="h-2 mb-6" />

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white leading-tight">
          {currentQuestion.question}
        </h3>

        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => {
            let statusClass =
              "border-gray-200 dark:border-gray-800 hover:border-blue-400";
            if (selectedOpt === idx)
              statusClass = "border-blue-600 bg-blue-50 dark:bg-blue-900/20";

            if (isLocked) {
              if (idx === currentQuestion.correctAnswer) {
                statusClass =
                  "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700";
              } else if (selectedOpt === idx) {
                statusClass =
                  "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700";
              } else {
                statusClass = "opacity-50 border-gray-100";
              }
            }

            return (
              <button
                key={idx}
                disabled={isLocked}
                onClick={() => handleOptionClick(idx)}
                className={`p-4 rounded-xl border-2 text-left font-medium transition-all flex justify-between items-center ${statusClass}`}
              >
                {option}
                {isLocked && idx === currentQuestion.correctAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                )}
                {isLocked &&
                  selectedOpt === idx &&
                  idx !== currentQuestion.correctAnswer && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
              </button>
            );
          })}
        </div>

        {isLocked && (
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg animate-in slide-in-from-top-2">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <span className="font-bold text-gray-900 dark:text-white">
                Explanation:
              </span>{" "}
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          {!isLocked ? (
            <Button
              disabled={selectedOpt === null}
              onClick={handleVerify}
              className="w-full md:w-auto"
            >
              Check Answer
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 gap-2"
            >
              {currentQ === questions.length - 1
                ? "Finish Quiz"
                : "Next Question"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default DynamicQuiz;
