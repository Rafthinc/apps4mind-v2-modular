import React, { useState } from "react";
import { Trash2, Search } from "lucide-react";
import { FoodItem, Macros } from "../types";
import { foodDatabase } from "../data";

interface Props {
  totalMacros: Macros;
  caloriesEaten: number;
  eatenFoods: FoodItem[];
  onAddFood: (food: FoodItem) => void;
  onReset: () => void;
}

const FoodTracker: React.FC<Props> = ({
  totalMacros,
  caloriesEaten,
  eatenFoods,
  onAddFood,
  onReset,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredFood = searchTerm
    ? foodDatabase.filter((f) =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="bg-white rounded-[2.5rem] p-6 shadow-md border border-slate-100 relative">
      <div className="relative mb-4">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
          size={18}
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-indigo-500 shadow-inner"
          placeholder="Scrie pui, ou..."
        />
        {searchTerm && filteredFood.length > 0 && (
          <div className="absolute z-50 w-full mt-2 bg-white shadow-2xl rounded-2xl border border-slate-100 max-h-60 overflow-y-auto">
            {filteredFood.map((food) => (
              <button
                key={food.id}
                onClick={() => {
                  onAddFood(food);
                  setSearchTerm("");
                }}
                className="w-full text-left px-4 py-4 hover:bg-indigo-50 flex justify-between items-center border-b border-slate-50 last:border-none"
              >
                <span className="font-bold text-slate-700 text-sm">
                  {food.name}
                </span>
                <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-black">
                  +{food.kcal}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {eatenFoods.length > 0 && (
        <div className="mb-4 space-y-2 max-h-32 overflow-y-auto pr-1">
          {eatenFoods.map((food, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center bg-slate-50/50 p-2 rounded-xl border border-slate-100 text-[11px]"
            >
              <span className="text-slate-600 truncate mr-2 font-medium">
                {food.name}
              </span>
              <span className="font-bold text-indigo-500">+{food.kcal}</span>
            </div>
          ))}
        </div>
      )}

      {/* Grid Nutrienți cu culori FIXATE pentru Tailwind */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-indigo-50/50 p-2 rounded-xl text-center border border-indigo-100">
          <p className="text-[8px] font-black text-indigo-500 uppercase">
            Calorii
          </p>
          <p className="text-sm font-black text-indigo-700">
            {(caloriesEaten || 0).toFixed(0)}
            <span className="text-[8px] ml-0.5">kcal</span>
          </p>
        </div>
        <div className="bg-blue-50/50 p-2 rounded-xl text-center border border-blue-100">
          <p className="text-[8px] font-black text-blue-500 uppercase">
            Proteine
          </p>
          <p className="text-sm font-black text-blue-700">
            {(totalMacros.p || 0).toFixed(0)}
            <span className="text-[8px] ml-0.5">g</span>
          </p>
        </div>
        <div className="bg-orange-50/50 p-2 rounded-xl text-center border border-orange-100">
          <p className="text-[8px] font-black text-orange-500 uppercase">
            Glucide
          </p>
          <p className="text-sm font-black text-orange-700">
            {(totalMacros.c || 0).toFixed(0)}
            <span className="text-[8px] ml-0.5">g</span>
          </p>
        </div>
        <div className="bg-yellow-50/50 p-2 rounded-xl text-center border border-yellow-100">
          <p className="text-[8px] font-black text-yellow-500 uppercase">
            Lipide
          </p>
          <p className="text-sm font-black text-yellow-700">
            {(totalMacros.f || 0).toFixed(0)}
            <span className="text-[8px] ml-0.5">g</span>
          </p>
        </div>
      </div>

      <button
        onClick={onReset}
        className="mt-4 w-full text-[10px] text-slate-300 hover:text-rose-400 font-bold uppercase flex justify-center items-center gap-1"
      >
        <Trash2 size={12} /> Reset Nutrienți
      </button>
    </div>
  );
};

export default FoodTracker;
