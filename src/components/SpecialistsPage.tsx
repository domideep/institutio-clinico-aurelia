import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Globe,
  Search,
  X,
} from 'lucide-react';
import { DEPARTMENTS, SPECIALISTS } from '../data/hospitalData';
import { Specialist } from '../types/hospital';
import { ResilientImage } from './ResilientImage';

interface SpecialistsPageProps {
  onBookSpecialist: (
    specialistId: string,
    date?: string,
    time?: string
  ) => void;
}

export const SpecialistsPage: React.FC<SpecialistsPageProps> = ({
  onBookSpecialist,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [availableTodayOnly, setAvailableTodayOnly] = useState(false);
  const [activeDossier, setActiveDossier] = useState<Specialist | null>(null);

  const filteredSpecialists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIALISTS.filter((doc) => {
      if (departmentFilter !== 'all' && doc.departmentId !== departmentFilter) {
        return false;
      }
      if (availableTodayOnly && !doc.availableToday) {
        return false;
      }
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.departmentName.toLowerCase().includes(q) ||
        doc.boardRegistration.toLowerCase().includes(q) ||
        doc.subSpecialties.some((s) => s.toLowerCase().includes(q)) ||
        doc.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, departmentFilter, availableTodayOnly]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-10 md:py-14 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
          Albo del Comitato Medico
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#121D25] tracking-tight">
          Primari e Consulenti Specialisti Europei
        </h1>
        <p className="text-base text-[#3E4949] leading-relaxed">
          Tutti i medici curanti possiedono iscrizione verificata agli Albi
          italiani (OMCEO) ed europei e guidano percorsi multidisciplinari di
          degenza a Milano.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="clinical-card rounded-lg p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B7C8C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cerca specialista, disciplina, lingua o n. OMCEO"
            aria-label="Cerca consulenti medici"
            className="clinical-input w-full pl-10 pr-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filtra per dipartimento"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="clinical-input px-3.5 py-2.5 text-sm font-medium text-[#12304A]"
          >
            <option value="all">Tutti i Dipartimenti</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setAvailableTodayOnly((prev) => !prev)}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-[4px] border transition-colors whitespace-nowrap cursor-pointer ${
              availableTodayOnly
                ? 'bg-[#EAF5EE] border-[#00843D] text-[#00843D]'
                : 'bg-white border-[#DCE4EC] text-[#12304A] hover:bg-[#E8F2F7]'
            }`}
          >
            Solo Disponibili Oggi
          </button>
        </div>
      </div>

      {/* Directory Grid */}
      {filteredSpecialists.length === 0 ? (
        <div className="clinical-card rounded-lg p-12 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-[#121D25]">
            Nessuno specialista corrisponde ai criteri selezionati
          </p>
          <p className="text-sm text-[#5A6B7B]">
            Ripristina il filtro dipartimento o cancella il termine di ricerca
            per visualizzare tutti i primari.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setDepartmentFilter('all');
              setAvailableTodayOnly(false);
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
          >
            Ripristina Filtri
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSpecialists.map((doc) => (
            <article
              key={doc.id}
              className="clinical-card clinical-card-interactive rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 aspect-[4/5] sm:aspect-auto sm:h-full bg-[#E8F2F7] border-b sm:border-b-0 sm:border-r border-[#DCE4EC] overflow-hidden">
                <ResilientImage
                  src={doc.portraitUrl}
                  alt={`${doc.name} — ${doc.role}`}
                  fallbackTitle={doc.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#168C91]">
                      {doc.departmentName}
                    </span>
                    {doc.availableToday ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#EAF5EE] text-[#00843D] text-[11px] font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        Disponibile Oggi
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#E8F2F7] text-[#12304A] text-[11px] font-medium">
                        {doc.nextAvailableLabel}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#121D25]">
                      {doc.name}
                    </h2>
                    <p className="text-xs font-medium text-[#5A6B7B] mt-0.5">
                      {doc.credentials}
                    </p>
                    <p className="text-sm text-[#3E4949] mt-1.5">{doc.role}</p>
                  </div>

                  <div className="pt-2 border-t border-[#DCE4EC] space-y-1.5 text-xs text-[#3E4949]">
                    <p className="font-mono text-[#12304A]">
                      {doc.boardRegistration}
                    </p>
                    <p className="flex items-center gap-1.5 text-[#5A6B7B]">
                      <Globe className="w-3.5 h-3.5 text-[#168C91] shrink-0" />
                      <span>{doc.languages.join(' · ')}</span>
                    </p>
                    <p className="text-[#5A6B7B]">
                      Ambito: {doc.subSpecialties.slice(0, 2).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DCE4EC] flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <span className="block text-[11px] text-[#5A6B7B]">
                      Consulenza Privata
                    </span>
                    <span className="font-display text-base font-bold text-[#12304A] tabular-nums">
                      {doc.consultationFee}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveDossier(doc)}
                      className="px-3.5 py-2 text-xs font-semibold text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
                    >
                      Dossier Clinico
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookSpecialist(doc.id)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
                    >
                      Prenota Slot
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Slide-over Consultant Clinical Dossier Drawer */}
      {activeDossier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#12304A]/50 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto border-l border-[#DCE4EC] shadow-[0_20px_48px_-8px_rgba(18,48,74,0.16)] flex flex-col justify-between">
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DCE4EC]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#168C91]">
                    Dossier Clinico del Consulente
                  </p>
                  <h2
                    id="dossier-title"
                    className="font-display text-2xl font-bold text-[#121D25] mt-1"
                  >
                    {activeDossier.name}
                  </h2>
                  <p className="text-xs font-mono text-[#5A6B7B] mt-1">
                    {activeDossier.boardRegistration}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Chiudi dossier clinico"
                  onClick={() => setActiveDossier(null)}
                  className="p-2 rounded-[4px] border border-[#DCE4EC] text-[#12304A] hover:bg-[#E8F2F7] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-12 gap-5 items-center">
                <div className="col-span-4 aspect-[4/5] rounded-lg overflow-hidden border border-[#DCE4EC] bg-[#E8F2F7]">
                  <ResilientImage
                    src={activeDossier.portraitUrl}
                    alt={activeDossier.name}
                    fallbackTitle={activeDossier.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="col-span-8 space-y-2 text-sm">
                  <p className="font-semibold text-[#12304A]">
                    {activeDossier.role}
                  </p>
                  <p className="text-xs text-[#5A6B7B]">
                    {activeDossier.credentials}
                  </p>
                  <p className="text-xs text-[#00843D] font-semibold">
                    {activeDossier.annualProcedures}
                  </p>
                  <p className="text-xs text-[#3E4949]">
                    Lingue: {activeDossier.languages.join(', ')}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5A6B7B]">
                  Biografia Accademica e Clinica
                </h3>
                <p className="text-sm text-[#3E4949] leading-relaxed">
                  {activeDossier.biography}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5A6B7B]">
                  Procedure Sottospecialistiche
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeDossier.subSpecialties.map((sub) => (
                    <span
                      key={sub}
                      className="px-3 py-1.5 rounded-[4px] bg-[#E8F2F7] text-[#12304A] text-xs font-medium"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5A6B7B] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#168C91]" />
                  Pubblicazioni Recenti Peer-Reviewed
                </h3>
                <ul className="space-y-2 text-xs text-[#3E4949] leading-relaxed">
                  {activeDossier.publications.map((pub) => (
                    <li
                      key={pub}
                      className="p-3 rounded-[4px] bg-[#F4F6F8] border border-[#DCE4EC]"
                    >
                      {pub}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#DCE4EC]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#12304A] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#168C91]" />
                  Seleziona uno Slot Immediato
                </h3>
                <div className="space-y-3">
                  {activeDossier.availableSlots.map((slotGroup) => (
                    <div key={slotGroup.date} className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#3E4949]">
                        {slotGroup.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {slotGroup.times.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              const id = activeDossier.id;
                              setActiveDossier(null);
                              onBookSpecialist(id, slotGroup.date, t);
                            }}
                            className="px-3 py-1.5 text-xs font-mono font-medium text-[#12304A] bg-white border border-[#DCE4EC] hover:border-[#168C91] hover:bg-[#E8F2F7] rounded-[4px] transition-colors tabular-nums cursor-pointer"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#DCE4EC] bg-[#F4F6F8] flex items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] text-[#5A6B7B]">
                  Onorario Consulenza
                </span>
                <span className="font-display text-lg font-bold text-[#12304A] tabular-nums">
                  {activeDossier.consultationFee}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const id = activeDossier.id;
                  setActiveDossier(null);
                  onBookSpecialist(id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
              >
                Continua alla Prenotazione
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
