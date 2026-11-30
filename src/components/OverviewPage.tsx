import React from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  CAPACITY_METRICS,
  CLINICAL_OUTCOMES,
  DEPARTMENTS,
  HOSPITAL_IMAGES,
  SPECIALISTS,
} from '../data/hospitalData';
import { ScreenId } from '../types/hospital';
import { ResilientImage } from './ResilientImage';

interface OverviewPageProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectDepartment: (departmentId: string) => void;
  onBookWithSpecialist: (specialistId: string) => void;
}

const DEPT_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  orthopaedics: Stethoscope,
  cardiothoracic: HeartPulse,
  'critical-care': Activity,
  'diagnostic-imaging': ScanLine,
};

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onNavigate,
  onSelectDepartment,
  onBookWithSpecialist,
}) => {
  return (
    <div className="space-y-16 md:space-y-24 pb-8">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3E4949]">
                <span className="inline-flex items-center gap-1.5 text-[#00843D] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  Ospedale Privato Accreditato JCI
                </span>
                <span aria-hidden="true">·</span>
                <span>Porta Nuova, Milano</span>
                <span aria-hidden="true">·</span>
                <span>UNI EN ISO 9001</span>
              </div>

              <h1
                className="font-display font-bold text-[#121D25] tracking-[-0.025em] leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Chirurgia di Precisione e Governance Clinica Europea.
              </h1>

              <p className="text-base md:text-lg text-[#3E4949] leading-relaxed max-w-xl">
                L’Istituto Clinico Aurelia riunisce i primari chirurgici di
                Milano, sale operatorie a flusso laminare ISO Classe 5 e terapia
                intensiva di Livello 3 h24 per pazienti privati europei e
                internazionali.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Prenota Consulenza Specialistica
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('departments')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#1B4265] rounded-[4px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Esplora i Centri Clinici
                </button>
              </div>

              <div className="pt-4 border-t border-[#DCE4EC] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5A6B7B]">
                <span>Valutazione chirurgica in settimana</span>
                <span aria-hidden="true">·</span>
                <span>Fatturazione diretta assicurazioni UE e Svizzera</span>
                <span aria-hidden="true">·</span>
                <span>Refertazione RM specialistica entro 4 ore</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#DCE4EC] bg-white">
              <ResilientImage
                src={HOSPITAL_IMAGES.architectureUrl}
                alt="Padiglione ospedaliero Istituto Clinico Aurelia a Porta Nuova, Milano"
                fallbackTitle="Istituto Clinico Aurelia — Campus Porta Nuova"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Capacity Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CAPACITY_METRICS.map((item) => (
            <div
              key={item.label}
              className="clinical-card rounded-lg p-5 flex flex-col justify-between"
            >
              <span className="font-display text-2xl font-bold text-[#12304A] tracking-tight tabular-nums">
                {item.value}
              </span>
              <div className="mt-2">
                <p className="text-sm font-semibold text-[#121D25]">
                  {item.label}
                </p>
                <p className="text-xs text-[#5A6B7B] mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tertiary Clinical Institutes */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
              Istituti Clinici Terziari
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#121D25] tracking-tight">
              Centri Dedicati di Chirurgia, Terapia Intensiva e Diagnostica
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('departments')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168C91] hover:text-[#127175] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            Visualizza tutti i protocolli di reparto
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEPARTMENTS.map((dept) => {
            const Icon = DEPT_ICONS[dept.id] || Activity;
            return (
              <article
                key={dept.id}
                className="clinical-card clinical-card-interactive rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-[4px] bg-[#E8F2F7] flex items-center justify-center shrink-0">
                      <Icon
                        className="w-5 h-5 text-[#168C91]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#5A6B7B] text-right">
                      {dept.accreditation}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#5A6B7B]">
                      {dept.categoryLabel}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#121D25] mt-1">
                      {dept.name}
                    </h3>
                    <p className="text-sm text-[#3E4949] leading-relaxed mt-2">
                      {dept.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DCE4EC] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#12304A] font-medium">
                    <span>{dept.capabilityMetric}</span>
                    <span
                      className="mx-2 text-[#BDC9C9]"
                      aria-hidden="true"
                    >
                      /
                    </span>
                    <span className="text-[#5A6B7B]">
                      {dept.secondaryMetric}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(dept.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168C91] hover:text-[#127175] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Esplora Protocolli
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Verified Clinical Outcomes */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12">
        <div className="bg-white border border-[#DCE4EC] rounded-lg p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#EAF5EE] text-[#00843D] text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Esiti Clinici Certificati
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#121D25] tracking-tight">
                Governance Clinica Europea Trasparente
              </h2>
              <p className="text-sm text-[#3E4949] leading-relaxed">
                Ogni dipartimento chirurgico pubblica annualmente gli audit su
                morbilità aggiustata per rischio, sorveglianza infettiva e
                tempi di refertazione diagnostica verificati dal Comitato
                Medico indipendente.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
              >
                Accedi al Portale Diagnostico
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CLINICAL_OUTCOMES.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-lg bg-[#F4F6F8] border border-[#DCE4EC] space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-3xl font-bold text-[#00843D] tabular-nums">
                      {item.metric}
                    </span>
                    <span className="text-[11px] font-mono text-[#5A6B7B]">
                      {item.benchmark}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#121D25]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#5A6B7B]">
                    {item.department} · {item.timeframe}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Attending European Consultants */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
              Comitato Medico e Primari
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#121D25] tracking-tight">
              Consulenti Specialisti Europei
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('specialists')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168C91] hover:text-[#127175] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            Tutti gli specialisti medici
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPECIALISTS.map((doc) => (
            <article
              key={doc.id}
              className="clinical-card clinical-card-interactive rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/5] bg-[#E8F2F7] overflow-hidden border-b border-[#DCE4EC]">
                  <ResilientImage
                    src={doc.portraitUrl}
                    alt={`${doc.name}, ${doc.role}`}
                    fallbackTitle={doc.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#5A6B7B] truncate">
                      {doc.boardRegistration.split('·')[0].trim()}
                    </span>
                    {doc.availableToday ? (
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#EAF5EE] text-[#00843D] text-[11px] font-semibold whitespace-nowrap">
                        Disponibile Oggi
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#E8F2F7] text-[#12304A] text-[11px] font-medium whitespace-nowrap">
                        Prossimo: Gio 26 Nov
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#121D25]">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-medium text-[#168C91]">
                      {doc.credentials}
                    </p>
                    <p className="text-xs text-[#3E4949] mt-1 line-clamp-2">
                      {doc.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#DCE4EC] flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#12304A] tabular-nums">
                  {doc.consultationFee}
                </span>
                <button
                  type="button"
                  onClick={() => onBookWithSpecialist(doc.id)}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Prenota Slot
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
