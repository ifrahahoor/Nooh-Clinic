import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_POSTS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  BookOpen,
  Clock,
  ArrowRight,
  HeartPulse,
  Calendar,
  Sparkles,
  Tag,
  Search
} from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: { en: 'All Articles', ur: 'تمام مضامین' } },
    { id: 'preventive', label: { en: 'Preventive Care', ur: 'حفاظتی نگہداشت' } },
    { id: 'cardio-diabetes', label: { en: 'BP & Diabetes', ur: 'بلڈ پریشر اور شوگر' } },
    { id: 'family-child', label: { en: 'Family & Child Health', ur: 'فیملی و بچوں کی صحت' } }
  ];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    let matchesCat = true;
    if (selectedCategory === 'preventive') {
      matchesCat = post.slug === 'general-health-checkup' || post.slug === 'importance-of-vaccination' || post.slug === 'home-first-aid';
    } else if (selectedCategory === 'cardio-diabetes') {
      matchesCat = post.slug === 'understanding-blood-pressure' || post.slug === 'diabetes-monitoring';
    } else if (selectedCategory === 'family-child') {
      matchesCat = post.slug === 'child-fever-management' || post.slug === 'family-medicine-explained';
    }

    const titleText = post.title[language].toLowerCase();
    const excerptText = post.excerpt[language].toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      titleText.includes(searchQuery.toLowerCase()) ||
      excerptText.includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'صحت و آگاہی' : 'Health & Wellness'}
        title={t.blog.heading}
        subtitle={t.blog.subheading}
        breadcrumbs={[{ label: t.nav.healthWellness }]}
        bgImage={IMAGES.blogHero}
      />

      {/* Main Blog List Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#073F82] text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.label[language]}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isRTL ? 'مضمون تلاش کریں...' : 'Search articles...'}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm focus:border-[#0B74C9] outline-none"
              />
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl border border-slate-200 flex flex-col justify-between group transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#073F82] border border-blue-100">
                      {post.category[language]}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#171541] group-hover:text-[#0B74C9] transition-colors leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:underline">
                      {post.title[language]}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt[language]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    Dr Nooh Clinic Care Guide
                  </span>
                  
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#073F82] group-hover:text-[#0B74C9] transition-colors"
                  >
                    <span>{t.blog.readArticle}</span>
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Emergency notice */}
      <EmergencyDisclaimer />

      {/* CTA section */}
      <CTASection />
    </div>
  );
};
