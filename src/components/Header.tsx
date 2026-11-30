import React from 'react';
import { ScreenId } from '../types/hospital';

interface HeaderProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'overview', label: 'Panoramica' },
  { id: 'departments', label: 'Dipartimenti' },
  { id: 'specialists', label: 'Specialisti' },
  { id: 'portal', label: 'Portale Pazienti' },
];

export const Header: React.FC<HeaderProps> = ({ activeScreen, onNavigate }) => {
  return (
    <header className="md:sticky md:top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#DCE4EC]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 h-14 md:h-16 flex items-center justify-center md:justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-display text-lg md:text-xl font-bold tracking-tight text-[#12304A] whitespace-nowrap shrink-0 text-center md:text-left cursor-pointer hover:text-[#168C91] transition-colors"
        >
          Istituto Clinico Aurelia
        </button>

        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3E4949]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#12304A] font-semibold'
                    : 'text-[#3E4949] hover:text-[#12304A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#168C91] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Prenota Consulenza
          </button>
        </div>
      </div>
    </header>
  );
};
