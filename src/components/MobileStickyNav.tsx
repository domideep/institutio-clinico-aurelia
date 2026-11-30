import React from 'react';
import {
  Building2,
  Calendar,
  FileText,
  LayoutGrid,
  Stethoscope,
} from 'lucide-react';
import { ScreenId } from '../types/hospital';

interface MobileStickyNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const MOBILE_ITEMS: {
  id: ScreenId;
  label: string;
  ariaLabel: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  isPrimary?: boolean;
}[] = [
  { id: 'overview', label: 'Home', ariaLabel: 'Panoramica', icon: Building2 },
  {
    id: 'departments',
    label: 'Reparti',
    ariaLabel: 'Dipartimenti',
    icon: LayoutGrid,
  },
  {
    id: 'specialists',
    label: 'Medici',
    ariaLabel: 'Specialisti',
    icon: Stethoscope,
  },
  {
    id: 'portal',
    label: 'Portale',
    ariaLabel: 'Portale Pazienti',
    icon: FileText,
  },
  {
    id: 'booking',
    label: 'Prenota',
    ariaLabel: 'Prenota Consulenza',
    icon: Calendar,
    isPrimary: true,
  },
];

export const MobileStickyNav: React.FC<MobileStickyNavProps> = ({
  activeScreen,
  onNavigate,
}) => {
  return (
    <nav
      aria-label="Navigazione mobile"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE4EC] shadow-[0_-4px_16px_rgba(18,48,74,0.06)]"
    >
      <div className="grid grid-cols-5 items-stretch h-16 px-1">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;

          if (item.isPrimary) {
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.ariaLabel}
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center justify-center min-h-[44px] px-1 py-1.5 cursor-pointer"
              >
                <span
                  className={`flex flex-col items-center justify-center w-full py-1.5 rounded-[4px] transition-colors ${
                    isActive
                      ? 'bg-[#12304A] text-white'
                      : 'bg-[#168C91] text-white hover:bg-[#127175]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span className="text-[10px] font-semibold leading-none mt-1 whitespace-nowrap">
                    {item.label}
                  </span>
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.ariaLabel}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center min-h-[44px] px-1 py-2 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#168C91]'
                  : 'text-[#3E4949] hover:text-[#12304A]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-2 right-2 h-[2px] bg-[#168C91]"
                />
              )}
              <Icon
                className="w-5 h-5 shrink-0"
                strokeWidth={isActive ? 2.2 : 1.75}
              />
              <span
                className={`text-[10px] leading-none mt-1.5 whitespace-nowrap truncate max-w-full ${
                  isActive ? 'font-semibold text-[#12304A]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
