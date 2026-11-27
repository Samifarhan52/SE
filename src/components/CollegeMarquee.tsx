import React from 'react';
import { ArrowUpRight, MapPin, Building2, ShieldCheck } from 'lucide-react';
import { PARTNER_COLLEGES, UI_COPY } from '../data/siteContent';
import { LanguageCode, PartnerCollege } from '../types';

interface CollegeMarqueeProps {
  lang: LanguageCode;
  onSelectCollege: (college: PartnerCollege) => void;
  onViewAllColleges: () => void;
}

const CollegeCard: React.FC<{
  college: PartnerCollege;
  onSelect: (c: PartnerCollege) => void;
}> = ({ college, onSelect }) => (
  <button
    onClick={() => onSelect(college)}
    className="group mx-2.5 shrink-0 w-80 bg-white hover:bg-[#EFF6FF]/60 border border-slate-200/90 hover:border-blue-600 rounded-2xl p-4 shadow-2xs hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-200 hover:-translate-y-1 text-left flex items-center gap-4 cursor-pointer"
  >
    {/* Official Campus Logo Frame */}
    <div
      className="w-14 h-14 rounded-2xl bg-white border flex items-center justify-center p-1.5 shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105"
      style={{ borderColor: `${college.accentColor}30` }}
    >
      {college.logo ? (
        <img
          src={college.logo}
          alt={college.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain rounded-lg"
        />
      ) : (
        <span className="font-display font-extrabold text-[11px]" style={{ color: college.accentColor }}>
          {college.shortName}
        </span>
      )}
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-1.5">
        <h4 className="font-display font-extrabold text-[13px] leading-snug text-[#0F294A] group-hover:text-blue-700 transition line-clamp-1">
          {college.name}
        </h4>
        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 mt-0.5 transition" />
      </div>
      <div className="text-[11px] font-medium text-slate-500 truncate mt-0.5">{college.category}</div>
      <div className="flex items-center justify-between gap-2 mt-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
          <MapPin className="w-2.5 h-2.5 shrink-0" />
          {college.city}
        </span>
        <span className="text-[10px] font-extrabold text-blue-700 group-hover:translate-x-0.5 transition-transform">
          Fees &amp; Apply →
        </span>
      </div>
    </div>
  </button>
);

export const CollegeMarquee: React.FC<CollegeMarqueeProps> = ({
  lang,
  onSelectCollege,
  onViewAllColleges,
}) => {
  const copy = UI_COPY[lang];
  const row1 = PARTNER_COLLEGES.filter((c) => c.row === 1);
  const row2 = PARTNER_COLLEGES.filter((c) => c.row === 2);

  return (
    <section className="py-12 sm:py-14 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF]/60 border-b border-blue-100/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-end justify-between gap-4 mb-7">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-700">
            <Building2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{copy.partnersBadge} · Official Partner Network</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F294A] tracking-tight">
            {copy.tagline} — Top Campuses &amp; Entrance Boards
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Click any university crest below to view accepted entrance tests, fee structures &amp; direct admission support.</span>
          </p>
        </div>

        <button
          onClick={onViewAllColleges}
          className="btn-sheen px-5 py-2.5 rounded-full bg-[#0F294A] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer shadow-sm"
        >
          View All 20+ Colleges Directory →
        </button>
      </div>

      {/* Dual-Row Hardware-Accelerated Official Logo Marquee */}
      <div className="marquee-group space-y-4 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="animate-marquee-left py-1">
            {[...row1, ...row1].map((college, idx) => (
              <CollegeCard key={`r1-${college.id}-${idx}`} college={college} onSelect={onSelectCollege} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right py-1">
            {[...row2, ...row2].map((college, idx) => (
              <CollegeCard key={`r2-${college.id}-${idx}`} college={college} onSelect={onSelectCollege} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
