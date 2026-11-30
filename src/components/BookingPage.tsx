import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {
  DEPARTMENTS,
  EMERGENCY_PHONE_DISPLAY,
  EMERGENCY_PHONE_RAW,
  SPECIALISTS,
} from '../data/hospitalData';
import { ConsultationBooking } from '../types/hospital';
import { ResilientImage } from './ResilientImage';

interface BookingPageProps {
  initialDepartmentId?: string;
  initialSpecialistId?: string;
  initialDate?: string;
  initialTime?: string;
  onCompleteBooking: (booking: ConsultationBooking) => void;
  onOpenPortal: () => void;
}

const STEPS = [
  { number: 1, title: '01. Bisogno Clinico e Triage' },
  { number: 2, title: '02. Selezione Specialista' },
  { number: 3, title: '03. Data e Copertura' },
  { number: 4, title: '04. Dossier Paziente' },
];

export const BookingPage: React.FC<BookingPageProps> = ({
  initialDepartmentId,
  initialSpecialistId,
  initialDate,
  initialTime,
  onCompleteBooking,
  onOpenPortal,
}) => {
  const defaultSpecialist =
    SPECIALISTS.find((s) => s.id === initialSpecialistId) || SPECIALISTS[0];
  const defaultDeptId = initialDepartmentId || defaultSpecialist.departmentId;

  const [step, setStep] = useState<number>(
    initialSpecialistId && initialDate ? 3 : 1
  );
  const [departmentId, setDepartmentId] = useState<string>(defaultDeptId);
  const [urgency, setUrgency] = useState<string>(
    'Visita Specialistica Ordinaria'
  );
  const [hasEmergencySymptom, setHasEmergencySymptom] = useState<boolean>(false);
  const [specialistId, setSpecialistId] = useState<string>(
    defaultSpecialist.id
  );
  const [date, setDate] = useState<string>(
    initialDate || defaultSpecialist.availableSlots[0].date
  );
  const [time, setTime] = useState<string>(
    initialTime || defaultSpecialist.availableSlots[0].times[0]
  );
  const [coverageType, setCoverageType] = useState<string>(
    'Assicurazione Privata Europea'
  );
  const [patientName, setPatientName] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [clinicalNotes, setClinicalNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConsultationBooking | null>(null);

  useEffect(() => {
    if (initialSpecialistId) {
      const found = SPECIALISTS.find((s) => s.id === initialSpecialistId);
      if (found) {
        setSpecialistId(found.id);
        setDepartmentId(found.departmentId);
        setDate(initialDate || found.availableSlots[0].date);
        setTime(initialTime || found.availableSlots[0].times[0]);
      }
    }
  }, [initialSpecialistId, initialDate, initialTime]);

  const activeSpecialist =
    SPECIALISTS.find((s) => s.id === specialistId) || SPECIALISTS[0];
  const activeDepartment =
    DEPARTMENTS.find((d) => d.id === departmentId) || DEPARTMENTS[0];

  const handleSelectSpecialist = (id: string) => {
    const found = SPECIALISTS.find((s) => s.id === id);
    if (found) {
      setSpecialistId(found.id);
      setDepartmentId(found.departmentId);
      setDate(found.availableSlots[0].date);
      setTime(found.availableSlots[0].times[0]);
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !patientName.trim() ||
      !patientEmail.trim() ||
      !patientPhone.trim() ||
      !dateOfBirth
    ) {
      setFormError(
        'Compila nome e cognome legali completi, indirizzo email, telefono diretto e data di nascita.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
      setFormError(
        'Inserisci un indirizzo email valido per la conferma dell’appuntamento.'
      );
      return;
    }

    setFormError('');
    const referenceCode = `ICA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: ConsultationBooking = {
      id: `cons-${Date.now()}`,
      referenceCode,
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim(),
      patientPhone: patientPhone.trim(),
      dateOfBirth,
      coverageType,
      urgency,
      departmentId: activeDepartment.id,
      departmentName: activeDepartment.name,
      specialistId: activeSpecialist.id,
      specialistName: activeSpecialist.name,
      specialistBoard: activeSpecialist.boardRegistration,
      date,
      time,
      clinicalNotes:
        clinicalNotes.trim() ||
        'Prima valutazione specialistica privata e revisione della documentazione clinica.',
      status: 'Confermato',
      createdAt: new Date().toISOString(),
    };

    onCompleteBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-[920px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="clinical-card rounded-lg overflow-hidden">
          <div className="bg-[#EAF5EE] border-b border-[#B7E1C7] px-6 md:px-8 py-6 flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-[#00843D] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00843D]">
                Consulenza Confermata
              </p>
              <h1 className="font-display text-2xl font-bold text-[#121D25] mt-1">
                Codice Prenotazione {confirmedBooking.referenceCode}
              </h1>
              <p className="text-sm text-[#3E4949] mt-1">
                Dossier di conferma inviato a{' '}
                <span className="font-medium text-[#121D25]">
                  {confirmedBooking.patientEmail}
                </span>{' '}
                e registrato nel tuo Portale Pazienti.
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1">
                <p className="text-xs text-[#5A6B7B]">Specialista Curante</p>
                <p className="font-semibold text-[#121D25]">
                  {confirmedBooking.specialistName}
                </p>
                <p className="text-xs font-mono text-[#5A6B7B]">
                  {confirmedBooking.specialistBoard}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#5A6B7B]">Centro Clinico</p>
                <p className="font-semibold text-[#121D25]">
                  {confirmedBooking.departmentName}
                </p>
                <p className="text-xs text-[#5A6B7B]">
                  Padiglione Porta Nuova, Piano 2
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#5A6B7B]">
                  Data e Ora Programmate
                </p>
                <p className="font-mono font-semibold text-[#12304A] tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.time} CET
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#5A6B7B]">Modalità di Copertura</p>
                <p className="font-semibold text-[#121D25]">
                  {confirmedBooking.coverageType}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-[4px] bg-[#F4F6F8] border border-[#DCE4EC] text-xs text-[#3E4949] space-y-1.5">
              <p className="font-semibold text-[#12304A]">
                Nota su Accoglienza e Diagnostica
              </p>
              <p>
                Si prega di presentarsi 20 minuti prima dell’orario previsto con
                un documento di identità valido ed eventuali CD DICOM di
                immagini precedenti o referti di laboratorio.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE4EC]">
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
              >
                Prenota un’Altra Visita
              </button>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
              >
                Apri Portale Pazienti
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-14 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#168C91]">
          Accettazione Clinica e Triage
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#121D25] tracking-tight">
          Prenota Consulenza Specialistica
        </h1>
        <p className="text-base text-[#3E4949]">
          Seleziona il centro clinico, il consulente certificato di riferimento
          e la fascia oraria preferita a Milano.
        </p>
      </div>

      {/* 4-Step Nav Bar */}
      <nav
        aria-label="Fasi di prenotazione"
        className="bg-white border border-[#DCE4EC] rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE4EC] overflow-hidden"
      >
        {STEPS.map((item) => {
          const isCurrent = step === item.number;
          const isCompleted = step > item.number;
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => {
                if (item.number <= step) setStep(item.number);
              }}
              className={`relative px-4 py-3.5 text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#F6FAFF] text-[#121D25]'
                  : isCompleted
                  ? 'bg-white text-[#00843D] hover:bg-[#F4F6F8]'
                  : 'bg-white text-[#6B7C8C]'
              }`}
            >
              <span className="block text-xs font-semibold whitespace-nowrap truncate">
                {item.title}
              </span>
              {isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#168C91]"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Wizard Card */}
        <div className="lg:col-span-8 clinical-card rounded-lg p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#121D25]">
                  Centro Clinico e Triage di Urgenza
                </h2>
                <p className="text-sm text-[#5A6B7B] mt-1">
                  Conferma che la tua richiesta riguarda una visita ambulatoriale
                  o una valutazione chirurgica programmata e non un’emergenza
                  medica acuta.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-[#DCE4EC] bg-[#F4F6F8] space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasEmergencySymptom}
                    onChange={(e) => setHasEmergencySymptom(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#DCE4EC] text-[#D40311] focus:ring-[#D40311]"
                  />
                  <span className="text-sm text-[#121D25]">
                    Il paziente presenta attualmente dolore toracico acuto,
                    debolezza improvvisa del volto o degli arti, emorragia
                    incontrollata o trauma grave.
                  </span>
                </label>

                {hasEmergencySymptom && (
                  <div className="p-4 rounded-[4px] bg-[#FFF1F2] border border-[#FECDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5 text-xs text-[#93000A]">
                      <AlertTriangle className="w-4 h-4 text-[#D40311] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#D40311]">
                          Non Attendere la Programmazione Ambulatoriale
                        </p>
                        <p className="mt-0.5">
                          Recati immediatamente presso la nostra Area Emergenze
                          e Traumi 24/7 a Porta Nuova oppure chiama la centrale
                          di triage.
                        </p>
                      </div>
                    </div>
                    <a
                      href={`tel:${EMERGENCY_PHONE_RAW}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D40311] hover:bg-[#B0020E] rounded-[4px] whitespace-nowrap shrink-0"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      {EMERGENCY_PHONE_DISPLAY}
                    </a>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#12304A]">
                  Seleziona Istituto Clinico
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DEPARTMENTS.map((dept) => {
                    const isSelected = departmentId === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setDepartmentId(dept.id);
                          const lead = SPECIALISTS.find(
                            (s) => s.departmentId === dept.id
                          );
                          if (lead) {
                            setSpecialistId(lead.id);
                            setDate(lead.availableSlots[0].date);
                            setTime(lead.availableSlots[0].times[0]);
                          }
                        }}
                        className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#168C91] bg-[#F6FAFF]'
                            : 'border-[#DCE4EC] bg-white hover:border-[#B8C8D8]'
                        }`}
                      >
                        <p className="text-[11px] font-semibold text-[#168C91]">
                          {dept.categoryLabel}
                        </p>
                        <p className="font-display text-base font-semibold text-[#121D25] mt-0.5">
                          {dept.name}
                        </p>
                        <p className="text-xs text-[#5A6B7B] mt-1">
                          {dept.capabilityMetric}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#12304A]">
                  Priorità della Consulenza
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Visita Specialistica Ordinaria',
                    'Valutazione Chirurgica Urgente',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setUrgency(option)}
                      className={`px-4 py-3 text-left rounded-[4px] border text-sm font-medium transition-colors cursor-pointer ${
                        urgency === option
                          ? 'border-[#168C91] bg-[#E8F2F7] text-[#12304A] font-semibold'
                          : 'border-[#DCE4EC] bg-white text-[#3E4949] hover:bg-[#F4F6F8]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-[#DCE4EC]">
                <button
                  type="button"
                  disabled={hasEmergencySymptom}
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] disabled:opacity-40 disabled:cursor-not-allowed rounded-[4px] transition-colors cursor-pointer"
                >
                  Continua alla Selezione Specialista
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#121D25]">
                  Seleziona il Consulente Medico Curante
                </h2>
                <p className="text-sm text-[#5A6B7B] mt-1">
                  Tutti i consulenti possiedono credenziali specialistiche
                  certificate OMCEO italiane ed europee.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SPECIALISTS.map((doc) => {
                  const isSelected = specialistId === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => handleSelectSpecialist(doc.id)}
                      className={`text-left rounded-lg border p-4 flex gap-4 items-start transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#168C91] bg-[#F6FAFF]'
                          : 'border-[#DCE4EC] bg-white hover:border-[#B8C8D8]'
                      }`}
                    >
                      <div className="w-20 aspect-[4/5] rounded-[4px] overflow-hidden border border-[#DCE4EC] bg-[#E8F2F7] shrink-0">
                        <ResilientImage
                          src={doc.portraitUrl}
                          alt={doc.name}
                          fallbackTitle={doc.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className="text-[11px] font-semibold text-[#168C91] truncate">
                          {doc.departmentName}
                        </p>
                        <p className="font-display text-base font-semibold text-[#121D25]">
                          {doc.name}
                        </p>
                        <p className="text-xs font-mono text-[#5A6B7B] truncate">
                          {doc.boardRegistration.split('·')[0].trim()}
                        </p>
                        <p className="text-xs font-semibold text-[#12304A] pt-1 tabular-nums">
                          {doc.consultationFee} ·{' '}
                          {doc.availableToday ? 'Oggi' : 'Prossimo: Gio'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#DCE4EC]">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Indietro
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
                >
                  Seleziona Data e Ora
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#121D25]">
                  Disponibilità Orarie e Modalità di Copertura
                </h2>
                <p className="text-sm text-[#5A6B7B] mt-1">
                  Agenda diretta delle disponibilità per {activeSpecialist.name}.
                </p>
              </div>

              <div className="space-y-4">
                {activeSpecialist.availableSlots.map((slotGroup) => (
                  <div
                    key={slotGroup.date}
                    className="p-4 rounded-lg border border-[#DCE4EC] bg-[#F4F6F8] space-y-2.5"
                  >
                    <p className="text-xs font-semibold text-[#12304A] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#168C91]" />
                      {slotGroup.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {slotGroup.times.map((t) => {
                        const isSelected = date === slotGroup.date && time === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setDate(slotGroup.date);
                              setTime(t);
                            }}
                            className={`px-4 py-2 text-xs font-mono font-semibold rounded-[4px] border transition-colors tabular-nums cursor-pointer ${
                              isSelected
                                ? 'bg-[#168C91] border-[#168C91] text-white'
                                : 'bg-white border-[#DCE4EC] text-[#12304A] hover:border-[#168C91]'
                            }`}
                          >
                            {t} CET
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#12304A]">
                  Copertura e Modalità di Regolamento
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    'Assicurazione Privata Europea',
                    'Solvenza Privata',
                    'Sportello Ambasciate / Internazionale',
                  ].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCoverageType(mode)}
                      className={`px-3.5 py-2.5 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                        coverageType === mode
                          ? 'border-[#168C91] bg-[#E8F2F7] text-[#12304A]'
                          : 'border-[#DCE4EC] bg-white text-[#3E4949] hover:bg-[#F4F6F8]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#DCE4EC]">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Indietro
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
                >
                  Continua al Dossier Paziente
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleConfirm} className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#121D25]">
                  Registrazione Paziente e Note Cliniche
                </h2>
                <p className="text-sm text-[#5A6B7B] mt-1">
                  Trasmissione crittografata conforme alla Governance Sanitaria
                  GDPR UE.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Nome e Cognome Legali del Paziente
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="es. Chiara Bellini"
                    className="clinical-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="patient-dob"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Data di Nascita
                  </label>
                  <input
                    id="patient-dob"
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="clinical-input w-full px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="patient-email"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Indirizzo Email
                  </label>
                  <input
                    id="patient-email"
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="nome@dominio.eu"
                    className="clinical-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="patient-phone"
                    className="block text-xs font-semibold text-[#12304A] mb-1.5"
                  >
                    Telefono Diretto
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+39 348 555 0192"
                    className="clinical-input w-full px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="clinical-notes"
                  className="block text-xs font-semibold text-[#12304A] mb-1.5"
                >
                  Quesito Clinico, Esami Precedenti o Medico Inviante
                  (Facoltativo)
                </label>
                <textarea
                  id="clinical-notes"
                  rows={3}
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  placeholder="Descrivi i sintomi, le date di precedenti RM/TC o il nominativo del medico inviante..."
                  className="clinical-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#D40311] bg-[#FFF1F2] border border-[#FECDD3] px-3.5 py-2.5 rounded-[4px]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-[#DCE4EC]">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#12304A] border border-[#DCE4EC] hover:bg-[#E8F2F7] rounded-[4px] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Indietro
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168C91] hover:bg-[#127175] rounded-[4px] transition-colors cursor-pointer"
                >
                  Conferma Prenotazione Consulenza
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Appointment Dossier Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 clinical-card rounded-lg p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#00843D]">
            <ShieldCheck className="w-4 h-4" />
            Riepilogo Dossier Appuntamento
          </div>

          <div className="flex items-center gap-4 pb-4 border-b border-[#DCE4EC]">
            <div className="w-16 aspect-[4/5] rounded-[4px] overflow-hidden border border-[#DCE4EC] bg-[#E8F2F7] shrink-0">
              <ResilientImage
                src={activeSpecialist.portraitUrl}
                alt={activeSpecialist.name}
                fallbackTitle={activeSpecialist.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-semibold text-[#121D25]">
                {activeSpecialist.name}
              </p>
              <p className="text-xs text-[#5A6B7B] truncate">
                {activeSpecialist.role}
              </p>
              <p className="text-[11px] font-mono text-[#12304A] mt-1">
                {activeSpecialist.boardRegistration.split('·')[0].trim()}
              </p>
            </div>
          </div>

          <dl className="space-y-3 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-[#5A6B7B]">Istituto</dt>
              <dd className="font-semibold text-[#121D25] text-right">
                {activeDepartment.name}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#5A6B7B]">Priorità Triage</dt>
              <dd className="font-medium text-[#12304A] text-right">
                {urgency}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#5A6B7B]">Data e Ora</dt>
              <dd className="font-mono font-semibold text-[#12304A] tabular-nums">
                {date} · {time}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#5A6B7B]">Copertura</dt>
              <dd className="font-medium text-[#121D25] text-right">
                {coverageType}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-3 border-t border-[#DCE4EC]">
              <dt className="text-[#5A6B7B]">Onorario Consulenza</dt>
              <dd className="font-display text-base font-bold text-[#12304A] tabular-nums">
                {activeSpecialist.consultationFee}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};
