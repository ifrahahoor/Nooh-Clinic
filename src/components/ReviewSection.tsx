import React from 'react';
import { Link } from 'react-router-dom';
import { PATIENT_REVIEWS, CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { Star, MessageCircle, ExternalLink, ShieldCheck, Quote, ArrowRight } from 'lucide-react';

export const ReviewSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <section id="reviews" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Rating Badge */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span>{t.reviews.ratingSummary} ({CLINIC_INFO.verifiedRating.reviewCount} Reviews)</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.reviews.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.reviews.subheading}
          </p>
        </div>

        {/* 3 Verified Google Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PATIENT_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-[#F5F8FC] rounded-3xl p-6 shadow-xs border border-slate-200/80 flex flex-col justify-between relative hover:border-[#0B74C9]/40 transition-all group"
            >
              <div className="space-y-3">
                {/* 5 Stars + Verified Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B74C9]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#159A8A]" />
                    <span>Google</span>
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium italic relative">
                  "{review.comment[language]}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">{review.author}</span>
                <span className="text-[11px]">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Link to all reviews */}
        <div className="mt-8 text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#073F82] hover:text-[#0B74C9] hover:underline"
          >
            <span>{isRTL ? 'تمام ریویوز اور ریٹنگ کی تفصیل دیکھیں' : 'Read All Patient Reviews & Feedback Details'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        {/* Visited Dr Nooh Clinic CTA Banner */}
        <div className="mt-10 max-w-4xl mx-auto bg-gradient-to-r from-blue-50 via-teal-50/50 to-blue-50 rounded-3xl p-6 sm:p-8 border border-blue-200/70 text-center space-y-4">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-xs text-[#0B74C9] flex items-center justify-center mx-auto">
            <MessageCircle className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#171541]">
              {t.reviewCta.heading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              {t.reviewCta.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              id="leave-google-review-btn"
              href={CLINIC_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow transition-all"
            >
              <span>{t.reviewCta.leaveBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 transition-colors"
            >
              <span>{t.reviewCta.viewAllBtn}</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
