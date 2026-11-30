import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { DIAGNOSTIC_STUDIES } from '../data/hospitalData';
import { ConsultationBooking, DiagnosticStudy } from '../types/hospital';

interface PatientPortalPageProps {
  consultations: ConsultationBooking[];
  onCancelConsultation: (id: string) => void;
  onNewBooking: () => void;
}

const PRE_VISIT_CHECKLIST = [
  {
    id: 'prep-1',
    text: 'Documento di identità / Passaporto UE e lettera di garanzia assicurativa',
  },
  {
    id: 'prep-2',
    text: 'Archivio DICOM RM 1.5T/3T precedente o referti radiografici',
  },
  {
    id: 'prep-3',
    text: 'Elenco terapie farmacologiche in corso e dichiarazione allergie',
  },
];

export const PatientPortalPage: React.FC<PatientPortalPageProps> = ({
  consultations,
  onCancelConsultation,
  onNewBooking,
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'diagnostics'>(
    'appointments'
  );
  const [activeReport, setActiveReport] = useState<DiagnosticStudy | null>(
    null
  );
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({
    'prep-1': true,
    'prep-2': false,
    'prep-3': false,
  });

  const toggleChecklist = (id: string) => {
    setChecklistState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-8 xl:px-12 py-10 md:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCE4EC]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
            Portale Pazienti e Medici Invianti
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#121D25] tracking-tight">
            Visite Cliniche e Dossier Diagnostico
          </h1>
          <p className="text-base text-[#3E4949]">
            Consulta gli appuntamenti programmati con i consulenti di Milano,
            verifica le istruzioni pre-operatorie e accedi ai referti RM 3T e di
            laboratorio validati.
          </p>
        </div>

        <button
          type="button"
          onClick={onNewBooking}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Prenota Nuova Consulenza
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Sezioni del portale"
        className="inline-flex items-center gap-1 p-1 bg-white border border-[#DCE4EC] rounded-lg"
      >
        <button
          role="tab"
          aria-selected={activeTab === 'appointments'}
          type="button"
          onClick={() => setActiveTab('appointments')}
          className={`px-4 py-2 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer ${
            activeTab === 'appointments'
              ? 'bg-[#12304A] text-white'
              : 'text-[#3E4949] hover:bg-[#E8F2F7]'
          }`}
        >
          Consulenze Programmate ({consultations.length})
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'diagnostics'}
          type="button"
          onClick={() => setActiveTab('diagnostics')}
          className={`px-4 py-2 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer ${
            activeTab === 'diagnostics'
              ? 'bg-[#12304A] text-white'
              : 'text-[#3E4949] hover:bg-[#E8F2F7]'
          }`}
        >
          Referti Diagnostici e di Laboratorio ({DIAGNOSTIC_STUDIES.length})
        </button>
      </div>

      {activeTab === 'appointments' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {consultations.length === 0 ? (
              <div className="clinical-card rounded-lg p-12 text-center space-y-3">
                <p className="font-display text-lg font-semibold text-[#121D25]">
                  Nessuna consulenza specialistica attiva in programma
                </p>
                <p className="text-sm text-[#5A6B7B]">
                  Utilizza la procedura guidata di prenotazione per riservare
                  uno slot specialistico a Milano.
                </p>
                <button
                  type="button"
                  onClick={onNewBooking}
                  className="mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
                >
                  Prenota Consulenza
                </button>
              </div>
            ) : (
              consultations.map((item) => (
                <article
                  key={item.id}
                  className="clinical-card rounded-lg p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#12304A]">
                          {item.referenceCode}
                        </span>
                        <span aria-hidden="true" className="text-[#BDC9C9]">
                          ·
                        </span>
                        <span className="text-[#168C91] font-semibold">
                          {item.departmentName}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#121D25] mt-1">
                        {item.specialistName}
                      </h2>
                      <p className="text-xs font-mono text-[#5A6B7B]">
                        {item.specialistBoard}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#EAF5EE] text-[#00843D] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#DCE4EC] text-xs">
                    <div>
                      <p className="text-[#5A6B7B]">Paziente</p>
                      <p className="font-semibold text-[#121D25] mt-0.5">
                        {item.patientName}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#5A6B7B]">Data e Ora Programmate</p>
                      <p className="font-mono font-semibold text-[#12304A] mt-0.5 tabular-nums flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#168C91]" />
                        {item.date} · {item.time} CET
                      </p>
                    </div>
                    <div>
                      <p className="text-[#5A6B7B]">Modalità di Regolamento</p>
                      <p className="font-semibold text-[#121D25] mt-0.5">
                        {item.coverageType}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#3E4949] bg-[#F4F6F8] border border-[#DCE4EC] p-3 rounded-[4px]">
                    Quesito Clinico: {item.clinicalNotes}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#5A6B7B]">
                      Padiglione Porta Nuova · Via Melchiorre Gioia 48
                    </span>

                    {confirmCancelId === item.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#D40311] font-medium">
                          Annullare questo appuntamento?
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onCancelConsultation(item.id);
                            setConfirmCancelId(null);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#D40311] hover:bg-[#B0020E] rounded-[4px] cursor-pointer"
                        >
                          Conferma Annullamento
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(null)}
                          className="px-3 py-1.5 text-xs font-medium text-[#12304A] border border-[#DCE4EC] rounded-[4px] cursor-pointer"
                        >
                          Mantieni
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5A6B7B] hover:text-[#D40311] border border-[#DCE4EC] hover:border-[#FECDD3] rounded-[4px] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Annulla Appuntamento
                      </button>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>

          <aside className="lg:col-span-4 clinical-card rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-[#168C91]" />
              <h2 className="font-display text-lg font-semibold text-[#121D25]">
                Preparazione Pre-Visita
              </h2>
            </div>
            <p className="text-xs text-[#5A6B7B] leading-relaxed">
              Completa questi adempimenti prima del tuo arrivo a Milano per
              evitare ritardi negli accertamenti diagnostici.
            </p>
            <div className="space-y-3 pt-2">
              {PRE_VISIT_CHECKLIST.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-3 p-3 rounded-[4px] bg-[#F4F6F8] border border-[#DCE4EC] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={!!checklistState[item.id]}
                    onChange={() => toggleChecklist(item.id)}
                    className="mt-0.5 h-4 w-4 rounded border-[#DCE4EC] text-[#168C91] focus:ring-[#168C91]"
                  />
                  <span
                    className={`text-xs leading-relaxed ${
                      checklistState[item.id]
                        ? 'line-through text-[#6B7C8C]'
                        : 'text-[#121D25] font-medium'
                    }`}
                  >
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </aside>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {DIAGNOSTIC_STUDIES.map((study) => (
            <article
              key={study.id}
              className="clinical-card rounded-lg p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5A6B7B]">
                    <span className="font-mono font-semibold text-[#12304A]">
                      {study.studyCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{study.modality}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#121D25] mt-1">
                    {study.title}
                  </h2>
                  <p className="text-xs text-[#5A6B7B] mt-1">
                    Eseguito il {study.performedDate} · Refertato da{' '}
                    {study.reportingConsultant}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#EAF5EE] text-[#00843D] text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {study.status}
                </span>
              </div>

              <p className="text-sm text-[#3E4949] leading-relaxed bg-[#F4F6F8] border border-[#DCE4EC] p-4 rounded-[4px]">
                {study.summaryFinding}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#DCE4EC] text-[#5A6B7B]">
                      <th className="py-2 pr-3 font-semibold">Parametro</th>
                      <th className="py-2 px-3 font-semibold">Risultato</th>
                      <th className="py-2 px-3 font-semibold">Riferimento</th>
                      <th className="py-2 pl-3 font-semibold text-right">
                        Stato
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE4EC]">
                    {study.measurements.map((m) => (
                      <tr key={m.parameter}>
                        <td className="py-2.5 pr-3 font-medium text-[#121D25]">
                          {m.parameter}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#12304A] tabular-nums">
                          {m.value}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[#5A6B7B] tabular-nums">
                          {m.referenceRange}
                        </td>
                        <td className="py-2.5 pl-3 text-right font-semibold text-[#00843D]">
                          {m.flag}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveReport(study)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#168C91]" />
                  Apri Referto Clinico Firmato
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Signed Clinical Report Modal */}
      {activeReport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signed-report-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12304A]/60 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-2xl bg-white rounded-xl border border-[#DCE4EC] shadow-[0_20px_48px_-8px_rgba(18,48,74,0.16)] overflow-hidden">
            <div className="px-6 py-4 bg-[#F4F6F8] border-b border-[#DCE4EC] flex items-center justify-between">
              <div>
                <p className="text-[11px] font-mono text-[#168C91] font-semibold">
                  {activeReport.studyCode} · REFERTO CLINICO EUROPEO FIRMATO
                </p>
                <h3
                  id="signed-report-title"
                  className="font-display text-lg font-bold text-[#121D25]"
                >
                  {activeReport.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Chiudi finestra referto"
                onClick={() => setActiveReport(null)}
                className="p-1.5 rounded-[4px] border border-[#DCE4EC] bg-white text-[#12304A] hover:bg-[#E8F2F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-[#3E4949]">
              <div className="flex flex-wrap justify-between gap-2 text-xs border-b border-[#DCE4EC] pb-3">
                <span>
                  Istituto:{' '}
                  <strong className="text-[#121D25]">
                    Istituto Clinico Aurelia
                  </strong>
                </span>
                <span>
                  Consulente:{' '}
                  <strong className="text-[#121D25]">
                    {activeReport.reportingConsultant}
                  </strong>
                </span>
              </div>
              <p className="leading-relaxed">{activeReport.summaryFinding}</p>
              <div className="p-3 rounded-[4px] bg-[#EAF5EE] text-xs text-[#00843D] font-medium">
                Firmato elettronicamente e verificato secondo il Controllo
                Qualità Diagnostica UNI EN ISO 9001.
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F4F6F8] border-t border-[#DCE4EC] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 text-xs font-semibold text-[#12304A] border border-[#DCE4EC] bg-white hover:bg-[#E8F2F7] rounded-[4px] cursor-pointer"
              >
                Stampa Dossier
              </button>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#12304A] hover:bg-[#1B4265] rounded-[4px] cursor-pointer"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
