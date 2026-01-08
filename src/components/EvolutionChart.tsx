import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface Props {
  chartData: any[];
  caloriesEaten: number;
  offset: number;
}

const EvolutionChart: React.FC<Props> = ({
  chartData,
  caloriesEaten,
  offset,
}) => {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-xl h-full flex flex-col min-h-[450px]">
      <div className="flex justify-between items-start mb-10">
        <h3 className="font-black text-2xl tracking-tight text-slate-800">
          Evoluția Zilei
        </h3>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="99%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="splitColor" x1="0" y1="1" x2="0" y2="0">
                {/* Roșu sub linia de mâncare (Stocare), Verde deasupra (Slăbire) */}
                <stop offset={offset} stopColor="#f43f5e" stopOpacity={0.6} />
                <stop offset={offset} stopColor="#22c55e" stopOpacity={0.6} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f1f5f9"
            />

            <XAxis
              dataKey="ora"
              fontSize={11}
              stroke="#94a3b8"
              tickMargin={10}
            />

            <YAxis
              fontSize={11}
              stroke="#94a3b8"
              tickFormatter={(value) => `${value}`}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const burnedAtHour = Number(payload[0].value);
                  const netBalance = caloriesEaten - burnedAtHour;
                  const grams = (Math.abs(netBalance) / 7.7).toFixed(1);
                  const isDeficit = netBalance <= 0;

                  return (
                    <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[180px]">
                      <p className="text-xs font-black text-slate-400 mb-2 underline decoration-indigo-200">
                        STATUS ORA {label}
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-700">
                          Ardere: {burnedAtHour} kcal
                        </p>
                        <div
                          className={`text-[11px] font-black p-2 rounded-lg ${
                            isDeficit
                              ? "bg-green-50 text-green-600"
                              : "bg-rose-50 text-rose-600"
                          }`}
                        >
                          {isDeficit
                            ? `⬇️ Eliminare: ${grams}g grăsime`
                            : `⬆️ Stocare: ${grams}g grăsime`}
                        </div>
                        <p className="text-[9px] text-slate-400 italic mt-1">
                          {isDeficit
                            ? "Corpul consumă din rezerve"
                            : "Excesul se depune acum"}
                        </p>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Area
              name="Ardere Naturală"
              type="monotone"
              dataKey="ConsumNatural"
              stroke="#4f46e5"
              fill="url(#splitColor)"
              strokeWidth={4}
              animationDuration={1500}
            />

            <ReferenceLine
              y={caloriesEaten}
              stroke="#f97316"
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{
                position: "right",
                fill: "#f97316",
                value: "MÂNCARE",
                fontSize: 10,
                fontWeight: "bold",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EvolutionChart;
