import React, { useState } from "react";
import { Trash2, Search } from "lucide-react";
import { type FoodItem, type Macros } from "../types";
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
      <label className="text-xs font-bold text-slate-400 uppercase mb-3 block italic text-center">
        Caută un aliment (Baza apps4mind)
      </label>

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
          <Search size={18} />
        </div>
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
                className="w-full text-left px-4 py-4 hover:bg-indigo-50 transition-all flex justify-between items-center border-b border-slate-50 last:border-none"
              >
                <div>
                  <p className="font-bold text-slate-700 text-sm">
                    {food.name}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    P: {food.protein}g | G: {food.carbs}g | L: {food.fat}g
                  </p>
                </div>
                <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-black">
                  +{food.kcal}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Jurnal Alimente */}
      {eatenFoods.length > 0 && (
        <div className="mt-4 space-y-2 max-h-32 overflow-y-auto pr-1">
          <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
            Consumate recent:
          </p>
          {eatenFoods.map((food, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center bg-slate-50/50 p-2 rounded-xl border border-slate-100"
            >
              <span className="text-xs font-medium text-slate-600 truncate mr-2">
                {food.name}
              </span>
              <span className="text-[10px] font-bold text-indigo-400">
                +{food.kcal} kcal
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Rezumat Nutrienți */}
      <div className="mt-6 grid grid-cols-4 gap-2">
        <NutrientBox
          label="Calorii"
          value={caloriesEaten}
          unit="kcal"
          color="indigo"
        />
        <NutrientBox
          label="Proteine"
          value={totalMacros.p}
          unit="g"
          color="blue"
        />
        <NutrientBox
          label="Glucide"
          value={totalMacros.c}
          unit="g"
          color="orange"
        />
        <NutrientBox
          label="Lipide"
          value={totalMacros.f}
          unit="g"
          color="yellow"
        />
      </div>

      <button
        onClick={onReset}
        className="mt-6 w-full text-[10px] text-slate-300 hover:text-rose-400 font-bold uppercase flex items-center justify-center gap-1 transition-colors"
      >
        <Trash2 size={12} /> Resetează Nutrienții
      </button>
    </div>
  );
};

const NutrientBox = ({ label, value, unit, color }: any) => (
  <div
    className={`bg-${color}-50/50 p-2 rounded-xl text-center border border-${color}-100`}
  >
    <p
      className={`text-[8px] font-black text-${color}-500 uppercase tracking-tighter`}
    >
      {label}
    </p>
    <p className={`text-sm font-black text-${color}-700`}>
      {(Number(value) || 0).toFixed(0)}
      <span className="text-[8px] ml-0.5">{unit}</span>
    </p>
  </div>
);

export default FoodTracker;
