import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { ShieldAlert, AlertTriangle, Phone, Stethoscope, ArrowLeft } from 'lucide-react';

export const DisclaimerPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'طبی اعلامیہ' : 'Medical Disclaimer'}
        title={t.footer.medicalDisclaimer}
        subtitle={isRTL ? 'ڈاکٹر نوح کلینک کی ویب سائٹ کے طبی مشمولات سے متعلق اہم اعلامیہ' : 'Important information regarding website contents, medical advice, and emergency protocols.'}
        breadcrumbs={[{ label: t.footer.medicalDisclaimer }]}
        bgImage={IMAGES.services.generalOpd}
      />

      {/* Main Disclaimer Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-amber-200 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            
            {/* Urgent Emergency Warning Box */}
            <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-900 space-y-3">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
                <h3 className="font-extrabold text-base sm:text-lg">
                  {isRTL ? 'ہنگامی طبی صورتحال کی صورت میں' : 'Emergency Situations & Acute Critical Care'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                {isRTL
                  ? 'ڈاکٹر نوح کلینک ایک آؤٹ پیشنٹ (OPD) پرائمری کیئر کلینک ہے۔ اگر آپ یا آپ کا کوئی عزیز شدید سینے میں درد، فالج کی علامات، سانس کی شدید بندش، یا شدید حادثے کا شکار ہے تو فوری طور پر ایمرجنسی 1122 پر کال کریں یا قریبی بڑے ہسپتال کے ایمرجنسی وارڈ سے رجوع فرمائیں۔'
                  : 'Dr Nooh Clinic provides primary outpatient (OPD) family medical consultations. In case of life-threatening emergencies, severe chest pain, sudden numbness/paralysis, severe shortness of breath, or trauma, please immediately dial Rescue 1122 or visit the nearest fully-equipped hospital emergency room.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '1. عمومی طبی آگاہی' : '1. General Educational Information'}
              </h3>
              <p>
                {isRTL
                  ? 'اس ویب سائٹ پر موجود تمام مضامین، علامات کی وضاحت، اور صحت کے گائیڈز صرف عام فہم معلومات کے لیے تیار کیے گئے ہیں۔ یہ کسی بھی صورت میں کوالیفائیڈ ڈاکٹر کے روبرو معائنے، تشخیص، یا علاج کی جگہ نہیں لے سکتے۔'
                  : 'All health articles, descriptions of services, and wellness guides provided on this website are for educational and informational purposes only. They are not intended to be a substitute for professional medical examination, formal clinical diagnosis, or individualized treatment.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '2. ڈاکٹر کے براہ راست معائنے کی ضرورت' : '2. Necessity of In-Person Consultation'}
              </h3>
              <p>
                {isRTL
                  ? 'کسی بھی دوا کا استعمال شروع کرنے یا تبدیل کرنے سے پہلے، یا کسی نئی علامت کے ظاہر ہونے پر ہمیشہ ڈاکٹر محمد نوح یا ڈاکٹر زہا ثناء سے کلینک میں بالمشافہ معائنہ کروائیں۔'
                  : 'Always seek the advice of Dr. Muhammad Nooh, Dr. Zuha Sana, or another qualified physician in person regarding any medical condition, symptom evaluation, or before starting or altering any medication.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '3. آن لائن معلومات اور خود علاجی سے پرہیز' : '3. Avoid Self-Medication'}
              </h3>
              <p>
                {isRTL
                  ? 'انٹرنیٹ پر موجود معلومات کو دیکھ کر خود سے ادویات یا اینٹی بائیوٹکس کا استعمال نہ کریں۔ درست تشخیص کے بعد ڈاکٹر کی لکھی گئی دوا ہی استعمال کریں۔'
                  : 'Never disregard professional medical advice or delay seeking it because of something you have read on this website. Avoid self-prescribing antibiotics or altering chronic medication dosages without formal physician review.'}
              </p>
            </div>

            {/* Back to home / appointment action */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#073F82] hover:underline"
              >
                <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                <span>{isRTL ? 'مرکزی صفحہ پر واپس جائیں' : 'Back to Home'}</span>
              </Link>

              <div className="flex items-center gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="px-4 py-2 rounded-xl bg-blue-50 text-[#073F82] font-bold text-xs hover:bg-blue-100"
                >
                  <Phone className="w-3.5 h-3.5 inline mr-1" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
                <Link
                  to="/appointment"
                  className="px-4 py-2 rounded-xl bg-[#073F82] text-white font-bold text-xs hover:bg-[#171541]"
                >
                  <span>{t.nav.bookAppointment}</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
