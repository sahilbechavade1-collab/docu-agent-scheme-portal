import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function History() {
  const navigate = useNavigate();
  const { activityHistory } = useApp();

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">Activity History</h1>
        <p className="text-slate-600">Record of your actions for the current session.</p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="space-y-2">
            {activityHistory.length > 0 ? (
              activityHistory.map((log, i) => (
                <div
                  key={i}
                  className="flex flex-wrap gap-2 py-3 border-b border-slate-100 last:border-0 text-sm"
                >
                  <span className="font-medium text-slate-500 shrink-0">{log.time}</span>
                  <span className="text-slate-700">{log.action}</span>
                </div>
              ))
            ) : (
              <p className="text-slate-500 py-4">No activity recorded yet.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition"
          >
            Go to Dashboard for New Scheme
          </button>
        </div>
      </div>
    </div>
  );
}
