import React from 'react';
import {
  EMERGENCY_PHONE_DISPLAY,
  EMERGENCY_PHONE_RAW,
  INTERNATIONAL_DESK_PHONE_DISPLAY,
  INTERNATIONAL_DESK_PHONE_RAW,
} from '../data/hospitalData';
import { ScreenId } from '../types/hospital';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#12304A] text-white mt-20 border-t border-[#DCE4EC]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <p className="font-display text-lg font-bold tracking-tight text-white">
            Istituto Clinico Aurelia
          </p>
          <p className="text-sm text-[#C1DDFE] max-w-md leading-relaxed">
            Ospedale Privato Porta Nuova · Via Melchiorre Gioia 48, 20124
            Milano, Italia. Accreditato Joint Commission International (JCI)
            e Governance Clinica UNI EN ISO 9001.
          </p>
          <p className="text-xs text-[#ADC9EA] font-mono">
            Direttore Sanitario: Prof. Elias Fischer · Aut. Reg. Lombardia N.
            4418-MI
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <p className="font-display font-semibold text-white">
            Indice Clinico
          </p>
          <ul className="space-y-2 text-[#C1DDFE]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Panoramica Istituzionale
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('departments')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Centri Chirurgici e Diagnostici
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('specialists')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Primari e Consulenti Specialisti
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Portale Pazienti e Medici Invianti
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <p className="font-display font-semibold text-white">
            Sportelli Clinici Diretti
          </p>
          <div className="space-y-2 text-[#C1DDFE]">
            <p>
              Emergenze e Traumi 24/7:{' '}
              <a
                href={`tel:${EMERGENCY_PHONE_RAW}`}
                className="font-mono text-white hover:underline"
              >
                {EMERGENCY_PHONE_DISPLAY}
              </a>
            </p>
            <p>
              Sportello Pazienti Esteri:{' '}
              <a
                href={`tel:${INTERNATIONAL_DESK_PHONE_RAW}`}
                className="font-mono text-white hover:underline"
              >
                {INTERNATIONAL_DESK_PHONE_DISPLAY}
              </a>
            </p>
            <p className="text-xs text-[#ADC9EA] pt-1">
              Responsabile Protezione Dati Sanitari GDPR ·
              clinical-governance@aureliamedica.eu
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#ADC9EA]">
          <span>© 2026 Istituto Clinico Aurelia S.p.A. · Milano</span>
          <span>
            Sigillo d’Oro JCI · EuroSafe Imaging 5 Stelle · EndoCert Europe
          </span>
        </div>
      </div>
    </footer>
  );
};
