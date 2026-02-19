import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, ShieldCheck, FileCheck, AlertCircle, ArrowRight } from "lucide-react";

export default function AIVerification() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (f) => {
    if (!f) return;
    const valid = f.type === "application/pdf" || f.name?.toLowerCase().endsWith(".pdf");
    if (valid) {
      setFile(f);
      setResult(null);
      setVerificationComplete(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleChange = (e) => handleFile(e.target.files?.[0]);

  const runVerification = () => {
    if (!file) return;
    setIsVerifying(true);
    setResult(null);
    setVerificationComplete(false);
    setTimeout(() => {
      setResult({
        success: true,
        message: "Verification Successful",
        details: ["Document type: Identity/Income certificate", "Format: Valid", "Signature: Verified", "No tampering detected"],
      });
      setIsVerifying(false);
      setVerificationComplete(true);
    }, 3500);
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
          AI Verification
        </h1>
        <p className="text-slate-600">
          Upload your document (PDF) to verify authenticity. We run a dummy check to confirm format, signatures, and that documents are correct.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 sm:p-6 md:p-8">
          <div
            className="relative"
          >
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-10 text-center transition ${
              dragActive ? "border-primary bg-primary/5" : "border-slate-200 bg-slate-50/50"
            }`}
          >
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="font-medium text-slate-700">Drop your PDF here or click to browse</p>
            <p className="text-sm text-slate-500 mt-1">Supported: PDF only, max 10 MB</p>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          </div>

          {file && (
            <div className="mt-4 flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-100">
              <div className="flex items-center gap-2 min-w-0">
                <FileCheck className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium text-slate-700 truncate">{file.name}</span>
              </div>
              <button
                type="button"
                onClick={() => { setFile(null); setResult(null); setVerificationComplete(false); }}
                className="text-sm text-slate-500 hover:text-red-600 font-medium"
              >
                Remove
              </button>
            </div>
          )}

          <button
            onClick={runVerification}
            disabled={!file || isVerifying}
            className="mt-6 w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition"
          >
            {isVerifying ? (
              <>
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Verifying Documents...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Verify with AI
              </>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div
          className={`mt-6 p-5 rounded-xl border ${
            result.success ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"
          }`}
        >
          <div className="flex items-start gap-3">
            {result.success ? (
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`font-semibold ${result.success ? "text-emerald-800" : "text-amber-800"}`}>
                {result.message}
              </p>
              {result.details && result.details.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-slate-700">
                  {result.details.map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {verificationComplete && (
        <div className="mt-8 pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={() => navigate("/process")}
            className="w-full sm:w-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition"
          >
            Next: View Process Status
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
