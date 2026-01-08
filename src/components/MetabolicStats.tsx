import React from "react";
import { Clock } from "lucide-react";

interface Props {
  currentBalance: number;
}

const MetabolicStats: React.FC<Props> = ({ currentBalance }) => {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border-b-4 border-indigo-200">
      <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
        <Clock size={14} /> Proces Actual
      </h2>
      <div className="text-6xl font-black tabular-nums tracking-tighter mb-2 transition-all">
        <span
          className={currentBalance <= 0 ? "text-green-500" : "text-rose-500"}
        >
          {currentBalance <= 0 ? "" : "+"}
          {(currentBalance || 0).toFixed(2)}
        </span>
        <span className="text-xl text-slate-300 ml-2 italic font-light">
          kcal
        </span>
      </div>
      <p className="text-sm text-slate-500 font-medium">
        {currentBalance <= 0
          ? "Slăbesc chiar acum! Corpul meu consumă rezerve."
          : "Stocare energie. Aștept procesarea caloriilor."}
      </p>
    </div>
  );
};

export default MetabolicStats;
