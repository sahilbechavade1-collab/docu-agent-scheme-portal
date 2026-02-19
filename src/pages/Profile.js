import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Sparkles, FileText, CheckCircle, CheckCircle2, Gift } from "lucide-react";
import { useApp } from "../context/AppContext";
import { getAllSchemes } from "../data/schemes";

const STEPS = [
  { id: 1, title: "Age", field: "age", label: "What is your age?" },
  { id: 2, title: "Annual Income", field: "income", label: "What is your annual income (₹)?" },
  { id: 3, title: "Category", field: "category", label: "Select your category" },
];

const CATEGORIES = [
  { value: "SC", label: "SC" },
  { value: "ST", label: "ST" },
  { value: "OBC", label: "OBC" },
  { value: "General", label: "General" },
];

export default function Profile() {
  const navigate = useNavigate();
  const { setScheme, setIncome, setCaste } = useApp();
  
  const [step, setStep] = useState(1);
  const [age, setAge] = useState("");
  const [income, setIncomeLocal] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [viewingScheme, setViewingScheme] = useState(null);

  const recommended = useMemo(() => {
    const schemes = getAllSchemes();
    const incomeNum = Number(income) || 0;
    return schemes.filter((s) => {
      const incomeOk = s.incomeLimit == null || s.incomeLimit === 0 || incomeNum <= s.incomeLimit;
      const categoryOk = s.casteRequired == null || s.casteRequired === category;
      return incomeOk && categoryOk;
    });
  }, [age, income, category]);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      setLoading(true);
      setTimeout(() => {
        setIncome(income);
        setCaste(category === "General" ? "" : category);
        setLoading(false);
        setShowRecommendations(true);
      }, 2000);
    }
  };

  const canProceed = () => {
    if (step === 1) return age !== "" && Number(age) >= 0;
    if (step === 2) return income !== "" && Number(income) >= 0;
    if (step === 3) return category !== "";
    return false;
  };

  // --- 1. SCHEME DETAIL VIEW ---
  if (viewingScheme) {
    return (
      <div className="max-w-2xl mx-auto p-4 animate-in fade-in duration-300">
        <button onClick={() => setViewingScheme(null)} className="flex items-center gap-2 text-primary font-bold mb-6 hover:underline">
          <ArrowLeft className="w-5 h-5" /> Back to Recommendations
        </button>
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h1 className="text-3xl font-black text-slate-800 mb-4 leading-tight">{viewingScheme.name}</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">{viewingScheme.shortDesc}</p>
          
          <div className="space-y-6 mb-8">
            <section>
              <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-3 text-lg">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Eligibility Rules
              </h3>
              {viewingScheme.displayRules?.map((r, i) => (
                <p key={i} className="p-3 bg-slate-50 rounded-xl text-slate-700 text-sm font-medium mb-2">• {r}</p>
              ))}
            </section>

            <section>
              <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-3 text-lg">
                <Gift className="w-5 h-5 text-primary" /> Key Benefits
              </h3>
              {viewingScheme.displayBenefits?.map((b, i) => (
                <p key={i} className="p-3 bg-primary/5 rounded-xl text-primary text-sm font-bold mb-2 tracking-tight">• {b}</p>
              ))}
            </section>
          </div>

          <button onClick={() => { setScheme(viewingScheme.id); navigate("/upload"); }} className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition active:scale-95">
            PROCEED TO UPLOAD PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 font-sans">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Eligibility</h1>
        <p className="text-slate-500 mt-2 font-medium">Answer 3 simple questions to find your match.</p>
      </div>

      {!showRecommendations ? (
        // --- 2. QUIZ VIEW ---
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex gap-2 mb-8">
            {STEPS.map((s) => (
              <div key={s.id} className={`h-1.5 flex-1 rounded-full ${s.id <= step ? "bg-primary" : "bg-slate-100"}`} />
            ))}
          </div>

          {loading ? (
             <div className="py-12 text-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="font-bold text-slate-800 tracking-tight italic">AI is matching schemes for you...</p>
             </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">{STEPS.find(s => s.id === step).label}</h2>
              
              <div className="min-h-[120px]">
                {/* Age & Income Inputs - Normal Font for numbers */}
                {(step === 1 || step === 2) && (
                  <input 
                    type="number" 
                    value={step === 1 ? age : income} 
                    onChange={(e) => step === 1 ? setAge(e.target.value) : setIncomeLocal(e.target.value)} 
                    placeholder={step === 1 ? "e.g. 25" : "e.g. 150000"} 
                    className="w-full p-4 border-2 border-slate-100 rounded-2xl focus:border-primary outline-none font-normal text-lg text-slate-700" 
                    autoFocus 
                  />
                )}
                {step === 3 && (
                  <div className="grid gap-3">
                    {CATEGORIES.map(c => (
                      <button key={c.value} onClick={() => setCategory(c.value)} className={`p-4 border-2 rounded-2xl text-left font-bold transition-all ${category === c.value ? "border-primary bg-primary/5 text-primary scale-[1.01]" : "border-slate-50 hover:border-slate-200 text-slate-600"}`}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-10 flex gap-4">
                {step > 1 && <button onClick={() => setStep(step - 1)} className="px-8 py-4 bg-slate-100 rounded-2xl font-bold text-slate-500 hover:bg-slate-200 transition">Back</button>}
                <button onClick={handleNext} disabled={!canProceed()} className="flex-1 py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition active:scale-95">
                  {step === 3 ? "FIND MY SCHEMES" : "NEXT STEP"}
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        // --- 3. RECOMMENDATIONS LIST ---
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2 italic uppercase tracking-tighter">
              <Sparkles className="text-primary w-6 h-6" /> AI Recommended
            </h2>
            <button onClick={() => {setShowRecommendations(false); setStep(1);}} className="text-xs font-black text-primary underline decoration-2 underline-offset-4">RETAKE QUIZ</button>
          </div>

          <div className="grid gap-6">
            {recommended.map((s) => (
              <div key={s.id} className="bg-white rounded-[2rem] border-2 border-slate-100 shadow-sm overflow-hidden hover:border-primary/40 transition-all group">
                <div onClick={() => setViewingScheme(s)} className="p-7 cursor-pointer hover:bg-slate-50/50">
                  <div className="flex items-center gap-2 mb-3 text-emerald-600 font-black text-[10px] tracking-widest uppercase italic bg-emerald-50 w-fit px-3 py-1 rounded-lg">
                    <CheckCircle className="w-4 h-4" /> 100% Match
                  </div>
                  <h3 className="text-xl font-black text-slate-800 leading-tight group-hover:text-primary transition-colors">{s.name}</h3>
                  
                  {/* Full description display */}
                  <p className="text-slate-500 mt-3 font-medium text-sm leading-relaxed">{s.shortDesc}</p>
                </div>
                
                <div className="px-6 pb-6">
                  <button onClick={() => { setScheme(s.id); navigate("/upload"); }} className="w-full py-4.5 bg-slate-900 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-primary transition shadow-xl active:scale-95">
                    <FileText className="w-5 h-5" /> UPLOAD PDF & APPLY
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}