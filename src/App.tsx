/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookingPage } from './components/BookingPage';
import { DepartmentsPage } from './components/DepartmentsPage';
import { EmergencyBar } from './components/EmergencyBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileStickyNav } from './components/MobileStickyNav';
import { OverviewPage } from './components/OverviewPage';
import { PatientPortalPage } from './components/PatientPortalPage';
import { SpecialistsPage } from './components/SpecialistsPage';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { INITIAL_CONSULTATIONS } from './data/hospitalData';
import { ConsultationBooking, ScreenId } from './types/hospital';

const STORAGE_KEY = 'ica_consultations_v1';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('overview');
  const [selectedDepartmentId, setSelectedDepartmentId] =
    useState<string>('orthopaedics');
  const [bookingContext, setBookingContext] = useState<{
    departmentId?: string;
    specialistId?: string;
    date?: string;
    time?: string;
  }>({});

  const [consultations, setConsultations] = useState<ConsultationBooking[]>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ConsultationBooking[];
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // Fallback to initial seeded consultation
      }
      return INITIAL_CONSULTATIONS;
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consultations));
    } catch {
      // Ignore storage errors
    }
  }, [consultations]);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDepartment = (departmentId: string) => {
    setSelectedDepartmentId(departmentId);
    handleNavigate('departments');
  };

  const handleBookWithSpecialist = (
    specialistId: string,
    date?: string,
    time?: string
  ) => {
    setBookingContext({ specialistId, date, time });
    handleNavigate('booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#29343D] pb-16 md:pb-0">
      <Header activeScreen={activeScreen} onNavigate={handleNavigate} />
      <EmergencyBar />

      <main className="flex-1">
        {activeScreen === 'overview' && (
          <OverviewPage
            onNavigate={handleNavigate}
            onSelectDepartment={handleSelectDepartment}
            onBookWithSpecialist={handleBookWithSpecialist}
          />
        )}

        {activeScreen === 'departments' && (
          <DepartmentsPage
            selectedDepartmentId={selectedDepartmentId}
            onSelectDepartment={setSelectedDepartmentId}
            onBookDepartment={(departmentId, specialistId) => {
              setBookingContext({ departmentId, specialistId });
              handleNavigate('booking');
            }}
          />
        )}

        {activeScreen === 'specialists' && (
          <SpecialistsPage onBookSpecialist={handleBookWithSpecialist} />
        )}

        {activeScreen === 'booking' && (
          <BookingPage
            initialDepartmentId={bookingContext.departmentId}
            initialSpecialistId={bookingContext.specialistId}
            initialDate={bookingContext.date}
            initialTime={bookingContext.time}
            onCompleteBooking={(newBooking) => {
              setConsultations((prev) => [newBooking, ...prev]);
            }}
            onOpenPortal={() => handleNavigate('portal')}
          />
        )}

        {activeScreen === 'portal' && (
          <PatientPortalPage
            consultations={consultations}
            onCancelConsultation={(id) => {
              setConsultations((prev) => prev.filter((item) => item.id !== id));
            }}
            onNewBooking={() => {
              setBookingContext({});
              handleNavigate('booking');
            }}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <MobileStickyNav
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
      />
      <WhatsAppWidget />
    </div>
  );
}
