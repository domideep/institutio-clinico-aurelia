import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { DEPARTMENTS, SPECIALISTS } from '../data/hospitalData';
import { DepartmentCategory } from '../types/hospital';
import { ResilientImage } from './ResilientImage';

interface DepartmentsPageProps {
  selectedDepartmentId: string;
  onSelectDepartment: (departmentId: string) => void;
  onBookDepartment: (departmentId: string, specialistId?: string) => void;
}

const FILTER_TABS: { id: 'all' | DepartmentCategory; label: string }[] = [
  { id: 'all', label: 'Tutti i Centri Clinici' },
  { id: 'surgical', label: 'Istituti Chirurgici' },
  { id: 'critical-care', label: 'Terapia Intensiva' },
  { id: 'diagnostics', label: 'Diagnostica' },
];

const DEPT_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  orthopaedics: Stethoscope,
  cardiothoracic: HeartPulse,
  'critical-care': Activity,
  'diagnostic-imaging': ScanLine,
};

export const DepartmentsPage: React.FC<DepartmentsPageProps> = ({
  selectedDepartmentId,
  onSelectDepartment,
  onBookDepartment,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<
    'all' | DepartmentCategory
  >('all');

  const visibleDepartments =
    categoryFilter === 'all'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((d) => d.category === categoryFilter);

  const activeDept =
    visibleDepartments.find((d) => d.id === selectedDepartmentId) ||
    visibleDepartments[0] ||
    DEPARTMENTS[0];

  const leadSpecialist = SPECIALISTS.find(
    (s) => s.departmentId === activeDept.id
  );
  const ActiveIcon = DEPT_ICONS[activeDept.id] || Activity;

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-10 md:py-14 space-y-10">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE4EC]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
            Centri Clinici e Protocolli Chirurgici
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#121D25] tracking-tight">
            Dipartimenti Ospedalieri e Tariffario Privato
          </h1>
          <p className="text-base text-[#3E4949] leading-relaxed">
            Esplora le capacità chirurgiche accreditate, le tecnologie
            intraoperatorie, le linee guida di preparazione pre-visita e le
            fasce tariffarie private trasparenti.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtra dipartimenti clinici"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DCE4EC] rounded-lg self-start lg:self-auto"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => {
                  setCategoryFilter(tab.id);
                  const first =
                    tab.id === 'all'
                      ? DEPARTMENTS[0]
                      : DEPARTMENTS.find((d) => d.category === tab.id);
                  if (first) onSelectDepartment(first.id);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-[4px] transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#12304A] text-white'
                    : 'text-[#3E4949] hover:bg-[#E8F2F7] hover:text-[#12304A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Department Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleDepartments.map((dept) => {
          const Icon = DEPT_ICONS[dept.id] || Activity;
          const isSelected = dept.id === activeDept.id;
          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => onSelectDepartment(dept.id)}
              className={`text-left p-5 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#168C91] shadow-[0_8px_24px_-4px_rgba(18,48,74,0.06)]'
                  : 'bg-white/75 border-[#DCE4EC] hover:bg-white hover:border-[#B8C8D8]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <Icon
                  className={`w-5 h-5 ${
                    isSelected ? 'text-[#168C91]' : 'text-[#46617D]'
                  }`}
                  strokeWidth={1.75}
                />
                <span className="text-[11px] font-medium text-[#5A6B7B]">
                  {dept.categoryLabel}
                </span>
              </div>
              <h2 className="font-display text-base font-semibold text-[#121D25]">
                {dept.name}
              </h2>
              <p className="text-xs text-[#5A6B7B] mt-1">
                {dept.capabilityMetric}
              </p>
            </button>
          );
        })}
      </div>

      {/* Department Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="clinical-card rounded-lg p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[4px] bg-[#E8F2F7] flex items-center justify-center shrink-0">
                <ActiveIcon className="w-5 h-5 text-[#168C91]" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#168C91]">
                  {activeDept.categoryLabel}
                </p>
                <h2 className="font-display text-xl font-semibold text-[#121D25]">
                  {activeDept.name}
                </h2>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#DCE4EC] text-sm">
              <div>
                <p className="text-xs text-[#5A6B7B]">Direttore di Servizio</p>
                <p className="font-semibold text-[#12304A] mt-0.5">
                  {activeDept.headOfDepartment}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A6B7B]">
                  Accreditamento Istituzionale
                </p>
                <p className="inline-flex items-center gap-1.5 font-medium text-[#00843D] mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                  {activeDept.accreditation}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A6B7B]">Capacità Clinica</p>
                <p className="font-medium text-[#121D25] mt-0.5">
                  {activeDept.capabilityMetric}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE4EC] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#12304A] flex items-center gap-1.5">
                <ClipboardList className="w-3.5 h-3.5 text-[#168C91]" />
                Preparazione Pre-Visita
              </p>
              <ul className="space-y-2.5 text-xs text-[#3E4949] leading-relaxed">
                {activeDept.preparationGuidelines.map((guide, idx) => (
                  <li key={guide} className="flex items-start gap-2">
                    <span className="font-mono text-[#168C91] font-semibold mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{guide}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onBookDepartment(activeDept.id, leadSpecialist?.id)
              }
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
            >
              Prenota Consulenza di Reparto
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="clinical-card rounded-lg overflow-hidden">
            <div className="aspect-[16/9] bg-[#E8F2F7] border-b border-[#DCE4EC]">
              <ResilientImage
                src={activeDept.imageUrl}
                alt={activeDept.imageAlt}
                fallbackTitle={activeDept.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#121D25]">
                Ambito Clinico e Percorso Chirurgico
              </h3>
              <p className="text-base text-[#3E4949] leading-relaxed">
                {activeDept.clinicalNarrative}
              </p>

              <div className="pt-4 border-t border-[#DCE4EC]">
                <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5A6B7B] mb-3">
                  Dotazione Tecnologica e Diagnostica Dedicata
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDept.equipment.map((eq) => (
                    <div
                      key={eq}
                      className="flex items-start gap-2.5 p-3 rounded-[4px] bg-[#F4F6F8] border border-[#DCE4EC] text-xs font-medium text-[#12304A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00843D] shrink-0 mt-0.5" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#121D25]">
                Procedure Standardizzate e Tariffario Privato
              </h3>
              <span className="text-xs text-[#5A6B7B]">
                Include chirurgo, sala operatoria, anestesia e degenza
              </span>
            </div>

            <div className="space-y-4">
              {activeDept.protocols.map((proc) => (
                <div
                  key={proc.code}
                  className="clinical-card rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B7B]">
                      <span className="font-mono font-semibold text-[#12304A]">
                        {proc.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Durata: {proc.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proc.stay}</span>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-[#121D25]">
                      {proc.title}
                    </h4>
                    <p className="text-sm text-[#3E4949] leading-relaxed">
                      {proc.description}
                    </p>
                  </div>

                  <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#DCE4EC]">
                    <div className="text-left md:text-right">
                      <span className="block text-[11px] text-[#5A6B7B]">
                        Tariffa Indicativa
                      </span>
                      <span className="font-display text-lg font-bold text-[#12304A] tabular-nums">
                        {proc.tariffRange}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onBookDepartment(activeDept.id, leadSpecialist?.id)
                      }
                      className="px-4 py-2 text-xs font-semibold text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Richiedi Valutazione
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
