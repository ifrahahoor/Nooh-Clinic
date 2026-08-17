import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export type LegalModalType = 'privacy' | 'terms' | 'disclaimer' | null;

interface LegalModalsProps {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ type, onClose }) => {
  const { language, isRTL } = useLanguage();

  if (!type) return null;

  const contentMap = {
    privacy: {
      title: isRTL ? 'پرائیویسی پالیسی' : 'Privacy Policy',
      icon: ShieldCheck,
      body: isRTL ? (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>
            ڈاکٹر نوح کلینک آپ کی رازداری اور ذاتی معلومات کے تحفظ کا پورا احترام کرتا ہے۔ ویب سائٹ پر اپائنٹمنٹ کی درخواست کے لیے جمع کروایا گیا ڈیٹا صرف اور صرف کلینک کے اندرونی تصدیقی مقاصد کے لیے استعمال ہوتا ہے۔
          </p>
          <p>
            ہم آپ کا نام، فون نمبر یا طبی تفصیلات کسی بھی غیر متعلقہ فریق یا مارکیٹنگ کمپنی کے ساتھ ہرگز شیئر نہیں کرتے۔
          </p>
          <p>
            اگر آپ کو اپنے جمع کروائے گئے ڈیٹا سے متعلق کوئی سوال ہو تو آپ براہِ راست کلینک فون نمبر پر رابطہ کر سکتے ہیں۔
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>
            Dr Nooh Clinic values and respects your personal privacy. Information provided through our appointment request forms (such as your full name, phone number, preferred visit timing, and visit notes) is collected strictly to facilitate clinical scheduling.
          </p>
          <p>
            We do not sell, rent, or distribute personal health or contact information to third-party commercial organizations or external advertisers.
          </p>
          <p>
            If you have questions regarding our data practices, please contact our clinic reception directly at 0320-6455077.
          </p>
        </div>
      )
    },
    terms: {
      title: isRTL ? 'شرائط و ضوابط' : 'Terms & Conditions',
      icon: FileText,
      body: isRTL ? (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>
            ڈاکٹر نوح کلینک کی ویب سائٹ پر فراہم کردہ معلومات صرف معلوماتی اور رابطہ کے مقاصد کے لیے ہیں۔
          </p>
          <p>
            آن لائن فارم کے ذریعے بھیجی گئی درخواست حتمی بکنگ نہیں ہوتی بلکہ کلینک کا عملہ کال یا میسج کے ذریعے ڈاکٹر کی دستیابی کی تصدیق کرتا ہے۔
          </p>
          <p>
            کلینک کے اوقات میں قومی تعطیلات یا ہنگامی صورتحال کے باعث پیشگی اطلاع کے بغیر تبدیلی ہو سکتی ہے۔
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>
            By accessing the Dr Nooh Clinic website, you agree that website content is provided for informational and appointment inquiry purposes.
          </p>
          <p>
            Online appointment requests are subject to confirmation by the clinic reception team based on current physician schedules and patient flow.
          </p>
          <p>
            Clinic hours and physician availability may occasionally adjust due to emergency requirements or public holidays.
          </p>
        </div>
      )
    },
    disclaimer: {
      title: isRTL ? 'طبی دستبرداری (میڈیکل ڈسکلیمر)' : 'Medical Disclaimer',
      icon: AlertTriangle,
      body: isRTL ? (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p className="font-semibold text-red-700 bg-red-50 p-3 rounded-xl border border-red-200">
            ڈاکٹر نوح کلینک ایک جنرل او پی ڈی اور فیملی کلینک ہے۔ شدید ہنگامی صورتحال میں فوری طور پر ریسکیو 1122 یا قریبی ایمرجنسی ہسپتال سے رجوع فرمائیں۔
          </p>
          <p>
            اس ویب سائٹ پر شائع کردہ تمام مضامین اور طبی معلومات صرف عمومی تعلیمی آگاہی کے لیے ہیں۔ یہ کسی بیماری کی باقاعدہ تشخیص یا علاج کا متبادل نہیں ہیں۔
          </p>
          <p>
            کسی بھی دوا کے استعمال یا تبدیلی سے قبل مستند ڈاکٹر سے باقاعدہ معائنہ کروائیں۔
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p className="font-semibold text-red-700 bg-red-50 p-3 rounded-xl border border-red-200">
            Dr Nooh Clinic provides primary outpatient and family healthcare. In a life-threatening medical emergency, call emergency services (Rescue 1122) or visit the nearest hospital emergency room immediately.
          </p>
          <p>
            All health educational articles, service overviews, and answers provided on this website are for general educational purposes only. They do not constitute personalized medical advice, formal clinical diagnosis, or treatment guarantees.
          </p>
          <p>
            Always consult a qualified medical professional regarding specific symptoms or before starting or altering any medical treatment.
          </p>
        </div>
      )
    }
  };

  const current = contentMap[type];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#171541] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Icon className="w-5 h-5 text-teal-300" />
            <h3 className="font-bold text-base text-white">{current.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {current.body}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#073F82] hover:bg-[#171541] transition-colors cursor-pointer"
          >
            {isRTL ? 'ٹھیک ہے' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
};
