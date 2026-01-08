import React, { useState, useEffect, useMemo } from "react";
import { UserCog, Hourglass } from "lucide-react";
import FoodTracker from "./components/FoodTracker";
import MetabolicStats from "./components/MetabolicStats";
import EvolutionChart from "./components/EvolutionChart";
import PanicButton from "./components/PanicButton";
import { calculateMetabolism, getSecondsPassedToday } from "./utils/metabolism";
import { type UserProfile, type FoodItem, type Macros } from "./types";
import Footer from "./components/Footer";

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("apps4mind_profile_v1");
    return saved ? JSON.parse(saved) : null;
  });

  const [caloriesEaten, setCaloriesEaten] = useState(0);
  const [totalMacros, setTotalMacros] = useState<Macros>({ p: 0, c: 0, f: 0 });
  const [eatenFoods, setEatenFoods] = useState<FoodItem[]>([]);
  const [simulatedSport, setSimulatedSport] = useState(0);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const metabolism = useMemo(() => calculateMetabolism(profile), [profile]);
  const burnedLive =
    (getSecondsPassedToday() / 3600) *
    (metabolism.hourly + simulatedSport / 24);
  const currentBalance = caloriesEaten - burnedLive;
  const fatGrams = currentBalance < 0 ? Math.abs(currentBalance) / 7.7 : 0;
  const dailyForecast = Math.round(
    metabolism.dailyNeed + simulatedSport - caloriesEaten
  );

  const chartData = useMemo(() => {
    if (metabolism.dailyNeed === 0) return [];
    return Array.from({ length: 25 }, (_, i) => ({
      ora: `${i}:00`,
      ConsumNatural: Math.round(i * (metabolism.hourly + simulatedSport / 24)),
    }));
  }, [metabolism, simulatedSport]);

  const off = useMemo(() => {
    const maxVal = Math.max(
      ...chartData.map((d) => d.ConsumNatural),
      caloriesEaten
    );
    return maxVal === 0 ? 0 : caloriesEaten / maxVal;
  }, [chartData, caloriesEaten]);

  const handleAddFood = (food: FoodItem) => {
    setCaloriesEaten((prev) => prev + food.kcal);
    setTotalMacros((prev) => ({
      p: prev.p + food.protein,
      c: prev.c + food.carbs,
      f: prev.f + food.fat,
    }));
    setEatenFoods((prev) => [food, ...prev]);
  };

  const handleResetDay = () => {
    setCaloriesEaten(0);
    setTotalMacros({ p: 0, c: 0, f: 0 });
    setEatenFoods([]);
    setSimulatedSport(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900 overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex justify-between items-center">
          <h1 className="text-4xl font-black text-indigo-600 tracking-tighter">
            apps4mind
          </h1>
          <button className="p-3 bg-white rounded-2xl shadow-sm text-slate-400 hover:text-indigo-600">
            <UserCog size={24} />
          </button>
        </header>

        <PanicButton onResolution={() => {}} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-6">
            <MetabolicStats currentBalance={currentBalance} />
            <FoodTracker
              totalMacros={totalMacros}
              caloriesEaten={caloriesEaten}
              eatenFoods={eatenFoods}
              onAddFood={handleAddFood}
              onReset={handleResetDay}
            />
            <div className="bg-slate-900 rounded-[2.5rem] p-6 text-white shadow-xl">
              <h3 className="text-sm font-bold mb-4 text-indigo-300 uppercase italic">
                Simulator Sport
              </h3>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={simulatedSport}
                onChange={(e) => setSimulatedSport(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-400"
              />
              <p className="mt-4 text-green-400 font-black text-xl">
                +{simulatedSport} kcal
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <EvolutionChart
              chartData={chartData}
              caloriesEaten={caloriesEaten}
              offset={off}
            />

            {/* Card Statistici Finale Sub Grafic */}
            <div className="grid grid-cols-3 gap-4 bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <div className="text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex justify-center gap-1">
                  Grăsime topită{" "}
                  <Hourglass
                    size={12}
                    className="text-indigo-400 animate-spin-slow"
                  />
                </p>
                <p className="text-3xl font-black text-green-500 mt-1">
                  {fatGrams.toFixed(1)}g
                </p>
              </div>
              <div className="text-center border-x border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Viteză Ardere
                </p>
                <p className="text-3xl font-black text-slate-800 mt-1">
                  {Math.round(metabolism.hourly + simulatedSport / 24)}
                  <span className="text-xs">/h</span>
                </p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Prognoză Zi
                </p>
                <p className="text-3xl font-black text-indigo-600 mt-1">
                  {dailyForecast} <span className="text-xs">kcal</span>
                </p>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
