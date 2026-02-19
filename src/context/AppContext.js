import { createContext, useContext, useState } from "react";
import { schemeDatabase } from "../data/schemes";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [scheme, setScheme] = useState("");
  const [income, setIncome] = useState("");
  const [caste, setCaste] = useState("");
  const [education, setEducation] = useState("");
  const [validationStatus, setValidationStatus] = useState({ type: "", message: "" });
  const [activityHistory, setActivityHistory] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const addLog = (action) => {
    const timestamp = new Date().toLocaleString();
    setActivityHistory((prev) => [{ action, time: timestamp }, ...prev]);
  };

  const checkEligibilityUI = () => {
    if (!scheme || !income || !caste || !education) {
      setValidationStatus({ type: "error", message: "❌ MANDATORY: Please fill all fields to proceed." });
      return;
    }
    const selected = schemeDatabase[scheme];
    if (!selected) return;
    let errors = [];
    if (selected.incomeLimit > 0 && parseInt(income) > selected.incomeLimit) errors.push(`Income exceeds ₹${selected.incomeLimit}`);
    if (selected.casteRequired && caste !== selected.casteRequired) errors.push(`Caste must be ${selected.casteRequired}`);
    if (selected.eduRequired && education !== selected.eduRequired) errors.push(`Education must be ${selected.eduRequired}`);

    if (errors.length > 0) {
      setValidationStatus({ type: "error", message: `❌ NOT ELIGIBLE: ${errors.join(" | ")}` });
      addLog(`Checked eligibility for ${selected.name}: Result - Not Eligible.`);
    } else {
      setValidationStatus({ type: "success", message: "✅ CRITERIA MATCHED: You are eligible to upload documents." });
      addLog(`Checked eligibility for ${selected.name}: Result - Eligible.`);
    }
  };

  const handleFileUpload = (e) => {
    if (e.target.files?.[0]) {
      setIsUploading(true);
      setUploadProgress(0);
      const fileName = e.target.files[0].name;
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          addLog(`Uploaded document: ${fileName}`);
        }
      }, 100);
    }
  };

  const value = {
    isLoggedIn,
    setIsLoggedIn,
    username,
    setUsername,
    scheme,
    setScheme,
    income,
    setIncome,
    caste,
    setCaste,
    education,
    setEducation,
    validationStatus,
    setValidationStatus,
    activityHistory,
    addLog,
    uploadProgress,
    isUploading,
    handleFileUpload,
    checkEligibilityUI,
    schemeDatabase,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
