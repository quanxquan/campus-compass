import { BookOpen } from "lucide-react";

export function EmptyState() {
  return (
    <div className="min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 m-4">
      <div className="bg-white p-4 rounded-full shadow-sm mb-4">
        <BookOpen className="w-8 h-8 text-slate-300" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 font-serif">No Roadmap Found</h3>
      <p className="text-slate-500 max-w-sm mt-2">
        The enrollment guide hasn't been initialized yet. Please contact the administrator to seed the data.
      </p>
    </div>
  );
}
