import React from 'react';
import { BlogPost } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { X, BookOpen, Clock, ShieldAlert, HeartPulse, Share2 } from 'lucide-react';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onBookAppointment: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose, onBookAppointment }) => {
  const { language, t, isRTL } = useLanguage();

  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#171541] via-[#073F82] to-[#0B74C9] text-white p-6 sm:p-8 relative">
          <button
            id="close-blog-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2 max-w-lg">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/30 text-teal-200 border border-teal-400/30">
                {post.category[language]}
              </span>
              <span className="text-xs text-blue-200 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
              {post.title[language]}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-5 max-h-[65vh] overflow-y-auto">
          {post.content[language].map((paragraph, idx) => (
            <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {paragraph}
            </p>
          ))}

          {/* Educational Disclaimer Banner */}
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200/90 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="block font-bold">
                {isRTL ? 'طبی دستبرداری (ڈسکلیمر)' : 'Medical Guidance Notice:'}
              </strong>
              <p className="leading-relaxed">
                {t.blog.educationalDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            id="close-blog-btn-bottom"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-200 cursor-pointer"
          >
            {isRTL ? 'بند کریں' : 'Close Article'}
          </button>

          <button
            id="blog-book-consultation-btn"
            onClick={() => {
              onClose();
              onBookAppointment();
            }}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] shadow cursor-pointer"
          >
            {t.nav.bookAppointment}
          </button>
        </div>

      </div>
    </div>
  );
};
