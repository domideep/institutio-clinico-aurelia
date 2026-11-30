import React, { useState } from 'react';
import {
  AlertTriangle,
  Ambulance,
  CheckCircle2,
  PhoneCall,
  X,
} from 'lucide-react';
import {
  EMERGENCY_PHONE_DISPLAY,
  EMERGENCY_PHONE_RAW,
} from '../data/hospitalData';

export const EmergencyBar: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [protocol, setProtocol] = useState('Dolore Toracico Acuto / Cardiologico');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !phone.trim()) {
      setError(
        'Inserisci il tuo indirizzo attuale a Milano o le coordinate e un numero diretto per essere richiamato.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSubmitted(false);
    setError('');
  };

  return (
    <>
      <div className="bg-[#12304A] text-white border-b-2 border-[#D40311]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs md:text-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#D40311] text-white font-semibold tracking-wide whitespace-nowrap shrink-0">
              <Ambulance className="w-3.5 h-3.5" />
              Emergenze e Traumi 24/7
            </span>
            <span className="text-[#E8F2F7] font-normal leading-snug">
              Triage Diretto Ictus, Cardiologia e Ortopedia · Via Melchiorre
              Gioia 48, Milano
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 text-xs md:text-sm shrink-0">
            <a
              href={`tel:${EMERGENCY_PHONE_RAW}`}
              className="inline-flex items-center gap-1.5 min-h-[36px] font-mono font-medium text-white hover:text-[#90F2F7] transition-colors whitespace-nowrap tabular-nums"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D40311]" />
              {EMERGENCY_PHONE_DISPLAY}
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="px-3 py-1.5 min-h-[36px] rounded-[4px] border border-white/25 text-white hover:bg-white/10 font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              Richiedi Triage Rapido
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-dispatch-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12304A]/60 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg bg-white rounded-xl border border-[#DCE4EC] shadow-[0_20px_48px_-8px_rgba(18,48,74,0.16)] overflow-hidden">
            <div className="px-6 py-4 bg-[#FFF1F2] border-b border-[#FECDD3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-[#D40311]" />
                <h2
                  id="emergency-dispatch-title"
                  className="font-display text-lg font-semibold text-[#121D25]"
                >
                  Centrale Operativa Emergenze 24/7
                </h2>
              </div>
              <button
                type="button"
                aria-label="Chiudi finestra triage di emergenza"
                onClick={handleClose}
                className="p-1.5 rounded-[4px] text-[#3E4949] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-lg bg-[#EAF5EE] border border-[#B7E1C7]">
                  <CheckCircle2 className="w-5 h-5 text-[#00843D] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#121D25]">
                    <p className="font-semibold">Centrale Triage Allertata</p>
                    <p className="text-[#3E4949] mt-1">
                      Il nostro medico d’urgenza di turno sta chiamando il numero{' '}
                      <span className="font-mono font-medium">{phone}</span>{' '}
                      in questo momento. Per arresto o pericolo immediato di vita,
                      comporre anche il Numero Unico di Emergenza Europeo{' '}
                      <span className="font-mono font-semibold">112</span>.
                    </p>
                  </div>
                </div>
                <div className="text-xs text-[#5A6B7B] space-y-1">
                  <p>
                    Protocollo Attivato:{' '}
                    <span className="font-medium text-[#121D25]">
                      {protocol}
                    </span>
                  </p>
                  <p>
                    Punto di Prelievo / Arrivo:{' '}
                    <span className="font-medium text-[#121D25]">
                      {location}
                    </span>
                  </p>
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#1B4265] rounded-[4px] transition-colors cursor-pointer"
                  >
                    Torna al Portale Ospedaliero
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <p className="text-sm text-[#3E4949] leading-relaxed">
                  Collegati direttamente con l’Area Emergenze e Traumi dell’Istituto
                  Clinico Aurelia a Porta Nuova per l’invio di ambulanza privata o
                  la predisposizione della sala critica pre-arrivo.
                </p>

                <div>
                  <label
                    htmlFor="emergency-category"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Protocollo di Triage Primario
                  </label>
                  <select
                    id="emergency-category"
                    value={protocol}
                    onChange={(e) => setProtocol(e.target.value)}
                    className="clinical-input w-full px-3 py-2.5 text-sm"
                  >
                    <option>Dolore Toracico Acuto / Cardiologico</option>
                    <option>Deficit Neurologico Improvviso / Ictus</option>
                    <option>Trauma Ortopedico Maggiore / Frattura</option>
                    <option>Trasferimento Interospedaliero in Terapia Intensiva</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="emergency-location"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Posizione del Paziente o Orario Stimato di Arrivo
                  </label>
                  <input
                    id="emergency-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="es. Via Brera 14, Milano — oppure Trasferimento Privato tra 15 min"
                    className="clinical-input w-full px-3 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="emergency-phone"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Telefono Diretto per Richiamata
                  </label>
                  <input
                    id="emergency-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 244 000 0000"
                    className="clinical-input w-full px-3 py-2.5 text-sm font-mono"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#D40311] bg-[#FFF1F2] px-3 py-2 rounded-[4px] border border-[#FECDD3]">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#DCE4EC]">
                  <a
                    href={`tel:${EMERGENCY_PHONE_RAW}`}
                    className="text-xs font-semibold text-[#D40311] hover:underline font-mono"
                  >
                    Chiama {EMERGENCY_PHONE_DISPLAY}
                  </a>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 py-2 text-sm font-medium text-[#12304A] border border-[#DCE4EC] rounded-[4px] hover:bg-[#E8F2F7] transition-colors cursor-pointer"
                    >
                      Annulla
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-semibold text-white bg-[#D40311] hover:bg-[#B0020E] rounded-[4px] transition-colors cursor-pointer"
                    >
                      Allerta Centrale Triage
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
