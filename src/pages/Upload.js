import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Upload() {
  const navigate = useNavigate();
  const { uploadProgress, isUploading, handleFileUpload } = useApp();
  const [hasFile, setHasFile] = useState(false);

  const onFileChange = (e) => {
    handleFileUpload(e);
    if (e.target.files?.[0]) setHasFile(true);
  };

  const canGoNext = hasFile || uploadProgress === 100;

  return (
    <div className="max-w-2xl">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">Upload PDF</h1>
        <p className="text-slate-600">Upload your document to complete the process.</p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 md:p-8">
          <label className="block">
            <span className="sr-only">Choose PDF</span>
            <input
              type="file"
              accept=".pdf"
              onChange={onFileChange}
              className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary file:text-white file:font-semibold hover:file:bg-primary-dark"
            />
          </label>

          {isUploading && (
            <div className="mt-6">
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-center font-semibold text-slate-700 mt-2">{uploadProgress}% Processing…</p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate("/verify")}
              disabled={!canGoNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 bg-primary text-white hover:bg-primary-dark"
            >
              Next: AI Verification
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
