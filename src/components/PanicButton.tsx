import React, { useState } from "react";
import { AlertCircle, HelpCircle, XCircle } from "lucide-react";

interface Props {
  onResolution: (success: boolean) => void;
}

const PanicButton: React.FC<Props> = ({ onResolution }) => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(0);

  const panicQuestions = [
    {
      q: "Este foame fizică (senzație în stomac) sau doar o poftă mentală?",
      options: ["E foame reală", "E doar o poftă"],
    },
    {
      q: "Care este obiectivul tău pe termen lung: să slăbești sau să te simți bine doar 10 minute?",
      options: ["Să slăbesc și să fiu sănătos", "Plăcere de moment"],
    },
    {
      q: "Vei regreta după ce vei termina de mâncat?",
      options: ["Categoric DA", "Nu cred"],
    },
    {
      q: "De obicei regreți după ce mănânci impulsiv, din poftă?",
      options: ["Da, mereu", "Nu mi s-a întâmplat"],
    },
  ];

  const handleOptionClick = (index: number) => {
    if (step < panicQuestions.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setShowModal(false);
      setStep(0);
      onResolution(true);
      alert(
        "Bravo! Ai trecut prin procesul de analiză. Senzația va trece în 10-15 minute. Bea un pahar cu apă!"
      );
    }
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-200 flex items-center justify-center gap-2 transition-transform active:scale-95"
      >
        <AlertCircle size={24} className="animate-pulse" />
        AM O POFTĂ INTENSĂ (PANICĂ)
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-1 bg-indigo-500 transition-all duration-300"
              style={{
                width: `${((step + 1) / panicQuestions.length) * 100}%`,
              }}
            />

            <div className="flex justify-between mb-6">
              <HelpCircle className="text-indigo-500" size={32} />
              <button onClick={() => setShowModal(false)}>
                <XCircle className="text-slate-300 hover:text-rose-500" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-6 leading-tight">
              {panicQuestions[step].q}
            </h3>

            <div className="space-y-3">
              {panicQuestions[step].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  className="w-full text-left p-4 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 font-medium transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PanicButton;
