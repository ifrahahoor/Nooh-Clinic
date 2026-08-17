import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Doctor } from '../types';
import { DOCTORS } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { DoctorModal } from './DoctorModal';
import { Stethoscope, Calendar, ArrowRight, UserCheck, CheckCircle2, ShieldAlert } from 'lucide-react';

interface DoctorsSectionProps {
  onBookDoctor?: (doctorName: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onBookDoctor }) => {
  const { language, t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const handleBook = (doctorName: string) => {
    if (onBookDoctor) {
      onBookDoctor(doctorName);
    } else {
      navigate('/appointment', { state: { preferredDoctor: doctorName } });
    }
  };

  return (
    <section id="doctors" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#073F82] border border-blue-200">
            <UserCheck className="w-3.5 h-3.5 text-[#0B74C9]" />
            <span>{t.doctors.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.doctors.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.doctors.subheading}
          </p>
        </div>

        {/* 2 Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {DOCTORS.map((doctor) => (
            <div
              key={doctor.id}
              id={`doctor-card-${doctor.id}`}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl border border-slate-200/90 hover:border-[#0B74C9]/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-6">
                {/* Doctor Header Badge */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#171541] to-[#0B74C9] p-0.5 shadow-md flex items-center justify-center shrink-0">
                    <div className="w-full h-full bg-[#171541] rounded-[14px] flex items-center justify-center text-teal-300">
                      <Stethoscope className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#073F82] border border-blue-200 mb-1.5">
                      {doctor.specialty[language]}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#171541] tracking-tight">
                      <Link to={`/doctors#${doctor.id}`} className="hover:underline">
                        {doctor.name[language]}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B74C9] mt-0.5">
                      {doctor.qualifications}
                    </p>
                  </div>
                </div>

                {/* Role tags */}
                <div className="flex flex-wrap gap-1.5">
                  {doctor.roles[language].map((role, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                {/* Focus Highlights */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    {isRTL ? 'کلینیکل فوکس' : 'Clinical Focus'}
                  </span>
                  <div className="space-y-1.5">
                    {doctor.focusAreas[language].slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#159A8A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/doctors"
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#073F82] bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t.doctors.viewProfile}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>

                <button
                  id={`book-with-doc-btn-${doctor.id}`}
                  onClick={() => handleBook(doctor.name.en)}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0B74C9] to-[#159A8A] hover:from-[#159A8A] hover:to-[#0B74C9] shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.doctors.bookAppointment}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Doctors button */}
        <div className="mt-12 text-center">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-300 hover:border-[#0B74C9] text-[#073F82] hover:text-[#0B74C9] font-bold text-xs sm:text-sm shadow-xs hover:shadow transition-all"
          >
            <span>{isRTL ? 'ڈاکٹرز کے مکمل پروفائلز دیکھیں' : 'View Full Doctor Credentials & Practice Focus'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        {/* Modal Popup */}
        <DoctorModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onBookAppointment={(name) => handleBook(name)}
        />

      </div>
    </section>
  );
};
