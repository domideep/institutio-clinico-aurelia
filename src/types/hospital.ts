export type ScreenId =
  | 'overview'
  | 'departments'
  | 'specialists'
  | 'portal'
  | 'booking';

export type DepartmentCategory = 'surgical' | 'critical-care' | 'diagnostics';

export interface DepartmentProtocol {
  code: string;
  title: string;
  duration: string;
  stay: string;
  tariffRange: string;
  description: string;
}

export interface Department {
  id: string;
  name: string;
  category: DepartmentCategory;
  categoryLabel: string;
  accreditation: string;
  headOfDepartment: string;
  capabilityMetric: string;
  secondaryMetric: string;
  summary: string;
  clinicalNarrative: string;
  imageUrl: string;
  imageAlt: string;
  equipment: string[];
  preparationGuidelines: string[];
  protocols: DepartmentProtocol[];
}

export interface SpecialistSlotGroup {
  date: string;
  label: string;
  times: string[];
}

export interface Specialist {
  id: string;
  name: string;
  credentials: string;
  role: string;
  departmentId: string;
  departmentName: string;
  subSpecialties: string[];
  boardRegistration: string;
  languages: string[];
  availableToday: boolean;
  nextAvailableLabel: string;
  availableSlots: SpecialistSlotGroup[];
  consultationFee: string;
  annualProcedures: string;
  portraitUrl: string;
  biography: string;
  publications: string[];
}

export interface ClinicalOutcomeMetric {
  id: string;
  metric: string;
  label: string;
  benchmark: string;
  timeframe: string;
  department: string;
}

export interface ConsultationBooking {
  id: string;
  referenceCode: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  dateOfBirth: string;
  coverageType: string;
  urgency: string;
  departmentId: string;
  departmentName: string;
  specialistId: string;
  specialistName: string;
  specialistBoard: string;
  date: string;
  time: string;
  clinicalNotes: string;
  status: string;
  createdAt: string;
}

export interface DiagnosticMeasurement {
  parameter: string;
  value: string;
  referenceRange: string;
  flag: string;
}

export interface DiagnosticStudy {
  id: string;
  studyCode: string;
  title: string;
  modality: string;
  performedDate: string;
  reportingConsultant: string;
  status: string;
  summaryFinding: string;
  measurements: DiagnosticMeasurement[];
}
