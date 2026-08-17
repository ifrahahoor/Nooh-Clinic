import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { ShieldCheck, Lock, FileText, CheckCircle2, Phone } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'پرائیویسی پالیسی' : 'Privacy & Confidentiality'}
        title={t.footer.privacyPolicy}
        subtitle={isRTL ? 'ڈاکٹر نوح کلینک میں مریض کے ڈیٹا اور پرائیویسی کا تحفظ' : 'How Dr Nooh Clinic protects patient confidentiality and communication records.'}
        breadcrumbs={[{ label: t.footer.privacyPolicy }]}
        bgImage={IMAGES.aboutHero}
      />

      {/* Policy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#073F82] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#171541]">
                  {isRTL ? 'مریض کی رازداری کا عہد' : 'Patient Privacy & Record Confidentiality'}
                </h2>
                <span className="text-xs text-slate-500">
                  DR NOOH CLINIC • ALLAMA IQBAL TOWN, LAHORE
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '1. ہم کونسی معلومات اکٹھی کرتے ہیں؟' : '1. Information We Collect'}
              </h3>
              <p>
                {isRTL
                  ? 'جب آپ ہماری ویب سائٹ یا فون/واٹس ایپ کے ذریعے رابطہ کرتے ہیں یا اپائنٹمنٹ بک کرواتے ہیں، ہم بنیادی معلومات جیسے نام، فون نمبر، اور معائنے کا مقصد حاصل کرتے ہیں تاکہ آپ کو بروقت طبی سروس فراہم کی جا سکے۔'
                  : 'When you submit an appointment request or contact Dr Nooh Clinic via phone, WhatsApp, or online form, we collect essential identifying details including your name, contact phone number, preferred visit timing, and appointment reason.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '2. معلومات کا استعمال' : '2. How Information is Used'}
              </h3>
              <p>
                {isRTL
                  ? 'آپ کی فراہم کردہ معلومات صرف کلینک کے اندر اپائنٹمنٹ کی تصدیق، ڈاکٹر کے مشورے کے انتظام اور ضروری طبی رابطے کے لیے استعمال ہوتی ہے۔'
                  : 'Your information is strictly utilized for clinic administration, appointment verification, scheduling with Dr. Muhammad Nooh or Dr. Zuha Sana, and clinical record keeping.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '3. تیسرے فریق کے ساتھ اشتراک سے مکمل گریز' : '3. No Third-Party Data Sharing'}
              </h3>
              <p>
                {isRTL
                  ? 'ڈاکٹر نوح کلینک آپ کی ذاتی معلومات یا فون نمبر کسی بھی تیسرے فریق کو فروخت یا شیئر نہیں کرتا۔'
                  : 'We never sell, rent, or trade patient personal information to commercial third parties, marketers, or external advertisers.'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#171541]">
                {isRTL ? '4. سوالات اور رابطہ' : '4. Inquiries & Contact'}
              </h3>
              <p>
                {isRTL
                  ? 'پرائیویسی سے متعلق کسی بھی سوال کے لیے آپ کلینک کے فون نمبر 0320-6455077 پر رابطہ فرما سکتے ہیں۔'
                  : 'For questions regarding clinic data protection, contact our administration at 0320-6455077 or visit 136-A, Hunza Block, Allama Iqbal Town, Lahore.'}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              <Link to="/" className="text-xs font-bold text-[#073F82] hover:underline">
                ← {isRTL ? 'مرکزی صفحہ' : 'Return to Home'}
              </Link>
              <span className="text-xs text-slate-400">
                Last updated: 2025
              </span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
