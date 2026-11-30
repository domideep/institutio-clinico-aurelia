import React, { useState } from 'react';

export const WhatsAppWidget: React.FC = () => {
  const [cardDismissed, setCardDismissed] = useState(false);

  return (
    <div
      id="whatsapp-floating-widget"
      className="fixed bottom-20 right-4 md:bottom-5 md:right-5 z-50 flex flex-col items-end gap-2.5 font-sans select-none group"
    >
      {!cardDismissed && (
        <div className="hidden sm:flex bg-white rounded-xl shadow-xl border border-[#DCE4EC] p-3.5 max-w-xs transition-all duration-300 items-start gap-3 relative">
          <div className="w-9 h-9 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-xl">chat</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#168C91]">
                Assistenza Internazionale
              </span>
            </div>
            <div className="text-xs font-bold text-[#121D25] leading-tight">
              Chatta su WhatsApp
            </div>
            <p className="text-xs text-[#46617d] leading-snug">
              Sportello dedicato per pazienti esteri, visti e appuntamenti.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px]">
              <span className="font-mono font-bold text-[#121D25]">
                +1 (224) 344-7253
              </span>
              <span className="text-[#D40311] font-semibold">
                (Solo WhatsApp)
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-[#46617d] mt-0.5">
              <span className="material-symbols-outlined text-xs text-[#00843D]">
                schedule
              </span>
              <span>Risposta tipica &lt; 10 min</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCardDismissed(true)}
            title="Chiudi scheda"
            className="text-[#6e797a] hover:text-[#121D25] transition-colors p-0.5 rounded ml-auto -mt-1 -mr-1 focus:outline-none cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      <a
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-lg hover:shadow-xl hover:brightness-105 transition-all group-hover:scale-105 focus:outline-none"
        href="https://wa.me/12243447253?text=Salve%20Istituto%20Clinico%20Aurelia%2C%20desidero%20informazioni%20per%20una%20consulenza%20specialistica"
        rel="noopener noreferrer"
        target="_blank"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.27-2.42 5.82a8.19 8.19 0 0 1-5.82 2.42c-1.46 0-2.88-.38-4.14-1.12l-.3-.18-3.08.81.82-3-.2-.31a8.21 8.21 0 0 1-1.26-4.44c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.64c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.28 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
        </svg>
        <span>Chat Rapida WhatsApp</span>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
      </a>
    </div>
  );
};
