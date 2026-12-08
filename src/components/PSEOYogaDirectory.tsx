import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { YOGA_ENCYCLOPEDIA, YogaArticle } from '../data/yogaEncyclopedia';

interface PSEOYogaDirectoryProps {
  onSelectYogaForTesting: (yogaName: string) => void;
  onScrollToCalculator: () => void;
  onSelectArticle: (article: YogaArticle) => void;
}

export const PSEOYogaDirectory: React.FC<PSEOYogaDirectoryProps> = ({
  onSelectYogaForTesting,
  onScrollToCalculator,
  onSelectArticle
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Raj Yoga', 'Panch Mahapurusha', 'Dhan Yoga', 'Intellect', 'Protective', 'Dosha'];

  const filteredArticles = YOGA_ENCYCLOPEDIA.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.sanskritName.includes(q) ||
      item.planetsInvolved.some((p) => p.toLowerCase().includes(q)) ||
      item.effects.some((e) => e.toLowerCase().includes(q)) ||
      item.searchIntentKeywords.some((k) => k.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="yoga-directory" className="max-w-6xl mx-auto px-4 py-16 border-t border-[#E2DCB9]">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-4xl font-bold font-cinzel text-[#003865] tracking-wide">
          Classical Kundli Yog Encyclopedia &amp; Guide
        </h2>
        <p className="text-xs sm:text-sm text-[#828892] mt-2 font-normal max-w-2xl mx-auto leading-relaxed">
          Comprehensive Parashari scriptural reference. Explore how royal Raj Yog, Mahapurusha alignments, and generational Dhan Yog combinations are formed, cancelled, and activated.
        </p>
      </div>

      {/* Zodiac sign wheel — start of the encyclopedia section, before the yoga guides list */}
      <figure className="mb-10 text-center">
        <img
          src="/images/zodiac-signs-wheel-vedic-astrology.webp"
          alt="Zodiac sign wheel (Rashi Chakra) of Vedic astrology showing the 12 signs from Aries to Pisces with their sign numbers 1 to 12"
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="w-full max-w-md mx-auto rounded-2xl border border-[#E2DCB9] shadow-xs"
        />
      </figure>

      {/* Search and Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#828892] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="yoga-search-input"
            type="text"
            placeholder="Search yoga by name, planet, or benefit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#E2DCB9] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#003865] placeholder-[#828892] focus:outline-none focus:border-[#003865] focus:ring-1 focus:ring-[#003865] transition shadow-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`p-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#003865] text-white shadow-xs'
                  : 'bg-[#FAF8F2] text-[#003865] hover:bg-[#EFE6C8] border border-[#E2DCB9] shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Encyclopedia Articles — each card links to the yoga's own
          standalone page at /yoga/<slug> (no modal over the homepage). */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredArticles.map((article) => (
          <article
            key={article.slug}
            id={`encyclopedia-card-${article.slug}`}
            className="bg-white border border-[#E2DCB9] hover:border-[#003865] rounded-2xl p-5 transition flex flex-col justify-between shadow-xs hover:shadow-md group"
          >
            <div>
              <div className="flex justify-between items-start gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF8F2] text-[#003865] border border-[#E2DCB9]">
                  {article.category}
                </span>
                <span className="text-[11px] text-[#828892] font-serif">{article.sanskritName}</span>
              </div>

              <h3 className="text-lg font-bold text-[#003865] font-cinzel mt-1 group-hover:text-[#002b4d] transition">
                {article.name}
              </h3>

              <p className="text-xs text-[#2C3138] leading-relaxed font-normal mt-2 line-clamp-3">
                {article.formationRule}
              </p>

              <div className="mt-3 pt-3 border-t border-[#E2DCB9] text-[11px] text-[#828892] space-y-1">
                <div>
                  <strong className="text-[#003865]">Planets:</strong> {article.planetsInvolved.join(', ')}
                </div>
                <div>
                  <strong className="text-[#003865]">Source:</strong> {article.classicalSource}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2DCB9] flex items-center justify-between">
              <a
                id={`read-article-${article.slug}`}
                href={`/yoga/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(article);
                }}
                className="text-xs font-bold text-[#003865] hover:text-[#002b4d] flex items-center space-x-1 cursor-pointer"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FBAF3C]" />
              </a>
              <button
                id={`check-yoga-btn-${article.slug}`}
                onClick={onScrollToCalculator}
                className="text-[11px] text-[#003865] hover:text-[#002b4d] font-semibold transition cursor-pointer"
              >
                Check in Kundli
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
