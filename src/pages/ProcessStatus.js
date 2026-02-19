import { useNavigate } from "react-router-dom";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";

const steps = [
  { id: "applied", label: "Applied", date: "Feb 10, 2025", done: true },
  { id: "verified", label: "Document Verified", date: "Feb 18, 2025", done: true },
  { id: "approval", label: "Approval Pending", date: "Mar 5, 2025", done: false },
];

export default function ProcessStatus() {
  const navigate = useNavigate();
  return (
    <div className="max-w-3xl">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">Process Status</h1>
        <p className="text-slate-600">
          Track your application progress from submission to estimated approval.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 md:p-8">
          {/* Horizontal progress bar */}
          <div className="relative mb-8 sm:mb-10 px-2">
            <div className="flex justify-between relative">
              {/* Background track */}
              <div className="absolute left-5 right-5 top-5 h-0.5 bg-slate-200 -translate-y-1/2 rounded-full" />
              <div
                className="absolute left-5 top-5 h-0.5 bg-primary -translate-y-1/2 rounded-full transition-all duration-500"
                style={{ width: "calc(66.66% - 20px)" }}
              />
              {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center relative z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${
                      step.done
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-slate-300 text-slate-400"
                    }`}
                  >
                    {step.done ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <span className="mt-2 text-sm font-medium text-slate-700 text-center max-w-[120px] break-words">
                    {step.label}
                  </span>
                  <span className="mt-1 text-xs text-slate-500">{step.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step details list */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    step.done ? "bg-primary text-white" : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Clock className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800">{step.label}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{step.date}</p>
                  {step.done && (
                    <p className="text-xs text-emerald-600 font-medium mt-1">Completed</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-200">
        <button
          type="button"
          onClick={() => navigate("/history")}
          className="w-full sm:w-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition"
        >
          Next: Activity History
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
