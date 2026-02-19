import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, FileText, ArrowRight } from "lucide-react";
import { getAllSchemes } from "../data/schemes";

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const allSchemes = useMemo(() => getAllSchemes(), []);

  const filteredSchemes = useMemo(() => {
    if (!searchQuery.trim()) return allSchemes;
    const q = searchQuery.toLowerCase().trim();
    return allSchemes.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.shortDesc && s.shortDesc.toLowerCase().includes(q)) ||
        (s.department && s.department.toLowerCase().includes(q))
    );
  }, [allSchemes, searchQuery]);

  return (
    <div className="min-h-full">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
          Government Schemes
        </h1>
        <p className="text-slate-600">
          Browse and explore all available government schemes. Click on a scheme for full details.
        </p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search schemes by name, description, or department..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm transition"
        />
      </div>

      {filteredSchemes.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-slate-50 border border-slate-100">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-medium">No schemes match your search.</p>
          <p className="text-slate-500 text-sm mt-1">Try a different keyword.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {filteredSchemes.map((scheme) => (
            <Link
              key={scheme.id}
              to={`/scheme/${scheme.id}`}
              className="group block p-5 rounded-xl bg-white border border-slate-200 hover:border-primary/30 hover:shadow-lg transition-all duration-200 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 group-hover:text-primary transition">
                    {scheme.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                    {scheme.shortDesc}
                  </p>
                  {scheme.department && (
                    <span className="inline-block mt-2 text-xs font-medium text-primary/80">
                      {scheme.department}
                    </span>
                  )}
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary group-hover:translate-x-1 shrink-0 transition" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-slate-200">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition"
        >
          Next: Eligibility
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
