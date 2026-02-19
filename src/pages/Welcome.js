import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight, FileCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

const upcomingEvents = [
  { title: "Scheme Awareness Webinar", date: "Mar 5, 2025", time: "11:00 AM", type: "Online" },
  { title: "Document Verification Drive", date: "Mar 12, 2025", time: "9:00 AM", type: "Regional Office" },
  { title: "Eligibility Helpline Open Day", date: "Mar 20, 2025", time: "2:00 PM", type: "Online" },
];

const importantDates = [
  { label: "Application window opens", date: "Mar 1, 2025" },
  { label: "Last date to submit documents", date: "Mar 31, 2025" },
  { label: "Verification result declaration", date: "Apr 15, 2025" },
];

export default function Welcome() {
  const { username } = useApp();

  return (
    <div className="max-w-4xl">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
          Welcome, {username || "User"}!
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Government Docu-Agent is your single window to discover, check eligibility, and apply for government schemes. 
          We use transparent criteria and AI-backed document verification so you can track your application from submission to approval. 
          Browse schemes, verify your documents, and stay updated with important deadlines—all in one place.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-10">
        <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Upcoming events
            </h2>
          </div>
          <ul className="divide-y divide-slate-100">
            {upcomingEvents.map((event, i) => (
              <li key={i} className="px-6 py-4">
                <p className="font-medium text-slate-800">{event.title}</p>
                <p className="text-sm text-slate-500 mt-0.5">
                  {event.date} · {event.time}
                </p>
                <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-primary">
                  <MapPin className="w-3.5 h-3.5" /> {event.type}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-primary" />
              Important dates
            </h2>
          </div>
          <ul className="divide-y divide-slate-100">
            {importantDates.map((item, i) => (
              <li key={i} className="px-6 py-4 flex justify-between items-start gap-4">
                <span className="text-slate-700">{item.label}</span>
                <span className="text-sm font-medium text-slate-600 shrink-0">{item.date}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Link
        to="/schemes"
        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition shadow-sm"
      >
        Next: Schemes
        <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  );
}
