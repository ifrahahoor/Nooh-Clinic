import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Clock, ArrowRight, HeartPulse } from 'lucide-react';

interface BlogSectionProps {
  onOpenAppointment?: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <section id="health-wellness" className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#073F82] border border-blue-200 shadow-xs">
            <HeartPulse className="w-3.5 h-3.5 text-[#159A8A]" />
            <span>{t.blog.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.blog.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.blog.subheading}
          </p>
        </div>

        {/* 6 Educational Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(0, 6).map((post) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              className="bg-white rounded-3xl p-6 shadow-xs hover:shadow-lg border border-slate-200/80 flex flex-col justify-between group transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-[#073F82] border border-blue-100">
                    {post.category[language]}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#171541] group-hover:text-[#0B74C9] transition-colors leading-snug">
                  <Link to={`/blog/${post.slug}`} className="hover:underline">
                    {post.title[language]}
                  </Link>
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {post.excerpt[language]}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  id={`read-post-btn-${post.id}`}
                  to={`/blog/${post.slug}`}
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#073F82] bg-blue-50 hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>{t.blog.readArticle}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Articles link */}
        <div className="mt-12 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-300 hover:border-[#0B74C9] text-[#073F82] hover:text-[#0B74C9] font-bold text-xs sm:text-sm shadow-xs hover:shadow transition-all"
          >
            <span>{isRTL ? 'صحت و آگاہی کے تمام مضامین دیکھیں' : 'Explore All Health & Wellness Articles'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

      </div>
    </section>
  );
};
