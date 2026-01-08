export default function Footer() {
  return (
    <footer className="mt-12 py-8 border-t border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Branding și Identitate */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-black text-slate-800 tracking-tight">
            Creat de{" "}
            <span className="text-indigo-600">Roșu Adrian Francois</span>
          </h4>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
            Psiholog & Psihoterapeut CBT • Nutriționist • Developer IT
          </p>
        </div>

        {/* Contact și Social */}
        <div className="flex flex-col items-center md:items-end gap-2 text-sm font-medium text-slate-600">
          <div className="flex items-center gap-4">
            <a
              href="mailto:psihoterapiieficiente@gmail.com"
              className="hover:text-indigo-600 transition-colors flex items-center gap-1"
            >
              <span className="text-indigo-500 font-bold">@</span>{" "}
              psihoterapiieficiente@gmail.com
            </a>
            <span className="text-slate-200">|</span>
            <a
              href="https://www.psihoterapie-nutritie.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 transition-colors"
            >
              www.psihoterapie-nutritie.ro
            </a>
            <span className="text-slate-200">|</span>
            <a
              href="https://apps4mind.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 transition-colors"
            >
              www.apps4mind.com
            </a>
          </div>
          <p className="text-[10px] text-slate-400 italic">
            © 2026 apps4mind - Tehnologie pentru echilibru mental și fizic.
          </p>
        </div>
      </div>
    </footer>
  );
}
