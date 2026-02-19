import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Gift, Sparkles } from "lucide-react";
import { getSchemeById } from "../data/schemes";

export default function SchemeDetail() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const scheme = getSchemeById(id);

  if (!scheme) {
    return (
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-6 text-center">
        <p className="text-amber-800 font-medium">Scheme not found.</p>
        <Link to="/profile" className="mt-4 inline-flex items-center gap-2 text-primary font-semibold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-primary font-medium mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to list
      </Link>

      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 sm:p-8 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
            {scheme.department}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
            {scheme.name}
          </h1>
          <p className="text-slate-600 mt-2">{scheme.shortDesc}</p>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <section>
            <h2 className="flex items-center gap-2 font-semibold text-slate-800 mb-3">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              Eligibility Rules
            </h2>
            <ul className="space-y-2">
              {scheme.displayRules.map((rule, i) => (
                <li key={i} className="flex gap-2 text-slate-700">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-semibold text-slate-800 mb-3">
              <Gift className="w-5 h-5 text-primary" />
              Key Benefits
            </h2>
            <ul className="space-y-2">
              {scheme.displayBenefits.map((benefit, i) => (
                <li key={i} className="flex gap-2 text-slate-700">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* NEW BUTTON: Leads back to Eligibility/Profile process instead of PDF Upload */}
      <div className="mt-8 flex justify-center mb-10">
        <button
          onClick={() => navigate('/profile')} 
          className="w-full sm:w-2/3 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark shadow-lg shadow-primary/20 transition"
        >
          <Sparkles className="w-5 h-5" />
          Check Eligibility Recommendation
        </button>
      </div>
    </div>
  );
}