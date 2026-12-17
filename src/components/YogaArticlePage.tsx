import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ShieldAlert,
  Compass,
  ArrowRight,
  ArrowLeft,
  User
} from 'lucide-react';
import { YOGA_ENCYCLOPEDIA, YogaArticle } from '../data/yogaEncyclopedia';
import { FORMATION_IMAGE_ALT, formationImageSrc } from '../data/formationImages';
import {
  GAJAKESARI_YOGA_HEADING,
  GAJAKESARI_YOGA_CONTENT_HTML
} from '../data/gajakesariYogaArticle';
import {
  RAJ_YOGA_HEADING,
  RAJ_YOGA_CONTENT_HTML
} from '../data/rajYogaArticle';
import { YogaNuance } from './YogaNuance';

interface YogaArticlePageProps {
  article: YogaArticle;
  onNavigateToYoga: (slug: string) => void;
  onCheckInCalculator: () => void;
  onBackToDirectory: () => void;
}

/**
 * Related yogas for internal linking — same scoring as scripts/prerender.ts
 * (same category first, then shared planets) so the in-app page and the
 * prerendered crawler HTML recommend the same guides.
 */
export function getRelatedYogas(article: YogaArticle, count = 4): YogaArticle[] {
  return YOGA_ENCYCLOPEDIA
    .filter((other) => other.slug !== article.slug)
    .map((other) => {
      let score = 0;
      if (other.category === article.category) score += 4;
      const commonPlanets = other.planetsInvolved.filter((p) => article.planetsInvolved.includes(p));
      score += commonPlanets.length * 2;
      return { yoga: other, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((item) => item.yoga);
}

/**
 * Dedicated standalone page for a single classical yoga, rendered for the
 * /yoga/<slug> route. This replaces the old pattern where the full homepage
 * (calculator, sample report, directory, FAQs) rendered underneath a modal:
 * a direct visit to /yoga/<slug> now shows only this article, a compact
 * calculator entry point, and internal links to related yogas.
 */
export const YogaArticlePage: React.FC<YogaArticlePageProps> = ({
  article,
  onNavigateToYoga,
  onCheckInCalculator,
  onBackToDirectory
}) => {
  const relatedYogas = getRelatedYogas(article);
  // Short name for the calculator CTA heading: encyclopedia names already end
  // in "in Kundli" (e.g. "Raj Yoga in Kundli"), so appending "in Your Own
  // Kundli" read clumsily ("Check Raj Yoga in Kundli in Your Own Kundli").
  const ctaName = article.name.replace(/\s+in Kundli$/i, '');
  // Strengthened guides (Gajakesari, Raj Yoga) carry the full upgraded
  // article (quick answer, diagnostic/strength sections, dasha timing, FAQs)
  // instead of the generic encyclopedia sections; header, calculator CTA and
  // related-yoga cards stay identical to every other yoga page.
  const strengthened =
    article.slug === 'gajakesari-yoga'
      ? { heading: GAJAKESARI_YOGA_HEADING, html: GAJAKESARI_YOGA_CONTENT_HTML }
      : article.slug === 'raj-yoga'
        ? { heading: RAJ_YOGA_HEADING, html: RAJ_YOGA_CONTENT_HTML }
        : null;

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      {/* Back to the encyclopedia index */}
      <button
        type="button"
        onClick={onBackToDirectory}
        className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#003865] hover:text-[#002b4d] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-[#FBAF3C]" />
        <span>Back to All Classical Yogas</span>
      </button>

      <article>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#003865] font-bold mb-2">
          <span className="px-2 py-0.5 rounded bg-[#FAF8F2] border border-[#E2DCB9] uppercase tracking-wider text-[10px]">
            {article.category}
          </span>
          <span>•</span>
          <span>{article.classicalSource}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold font-cinzel tracking-tight mb-2 leading-tight text-[#003865]">
          {strengthened ? strengthened.heading : article.name}
        </h1>
        <div className="text-base text-[#828892] font-serif font-semibold mb-3">
          {article.sanskritName}
        </div>
        <p className="text-sm text-[#828892] mb-8 font-normal">
          Published by KundliYog Classical Research Desk &bull; Planets involved:{' '}
          {article.planetsInvolved.join(', ')}
        </p>

        {strengthened ? (
          <div
            className="text-[#2C3138] text-sm sm:text-base font-normal
              [&_p]:mb-4 [&_p]:leading-relaxed
              [&_h2]:font-cinzel [&_h2]:font-bold [&_h2]:text-[#003865] [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:mt-10 [&_h2]:mb-4
              [&_h3]:font-cinzel [&_h3]:font-bold [&_h3]:text-[#003865] [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:mt-8 [&_h3]:mb-3
              [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2
              [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-2
              [&_li]:leading-relaxed
              [&_a]:text-[#003865] [&_a]:font-semibold [&_a]:underline [&_a]:decoration-[#FBAF3C] [&_a]:decoration-2 [&_a]:underline-offset-2 hover:[&_a]:text-[#002b4d]
              [&_img]:w-full [&_img]:max-w-2xl [&_img]:mx-auto [&_img]:block [&_img]:h-auto [&_img]:rounded-2xl [&_img]:border [&_img]:border-[#E2DCB9] [&_img]:shadow-sm [&_img]:my-6
              [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:my-6 [&_table]:bg-white [&_table]:shadow-xs
              [&_th]:border [&_th]:border-[#E2DCB9] [&_th]:bg-[#FAF8F2] [&_th]:text-[#003865] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-bold
              [&_td]:border [&_td]:border-[#E2DCB9] [&_td]:px-3 [&_td]:py-2 [&_td]:align-top
              [&_hr]:my-8 [&_hr]:border-[#E2DCB9]"
            dangerouslySetInnerHTML={{ __html: strengthened.html }}
          />
        ) : (
        <>
        {/* Shloka summary quote */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F2] border-l-4 border-[#FBAF3C] mb-8 text-sm text-[#2C3138] italic">
          &ldquo;{article.shlokaSummary}&rdquo;
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#2C3138]">
          <div>
            <h2 className="font-bold text-[#003865] uppercase text-xs tracking-wider mb-2 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-[#FBAF3C]" />
              <span>Classical Formation Rule</span>
            </h2>
            <p className="font-normal leading-relaxed">{article.formationRule}</p>
          </div>

          {/* Formation chart image — end of the Formation Rule section */}
          {FORMATION_IMAGE_ALT[article.slug] && (
            <figure className="text-center">
              <img
                src={formationImageSrc(article.slug)}
                alt={FORMATION_IMAGE_ALT[article.slug]}
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
                className="w-full max-w-md mx-auto rounded-xl border border-[#E2DCB9]"
              />
              <figcaption className="text-[11px] text-[#828892] mt-1.5">
                {FORMATION_IMAGE_ALT[article.slug]}
              </figcaption>
            </figure>
          )}

          <div>
            <h2 className="font-bold text-[#003865] uppercase text-xs tracking-wider mb-2 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FBAF3C]" />
              <span>Key Positive Manifestations</span>
            </h2>
            <ul className="space-y-1.5 font-normal list-disc pl-5 text-[#2C3138]">
              {article.effects.map((eff, i) => (
                <li key={i}>{eff}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-[#003865] uppercase text-xs tracking-wider mb-2 flex items-center space-x-1.5">
              <ShieldAlert className="w-4 h-4 text-[#003865]" />
              <span>Cancellation &amp; Weakening Criteria</span>
            </h2>
            <ul className="space-y-1.5 font-normal list-disc pl-5 text-[#828892]">
              {article.invalidationConditions.map((cond, i) => (
                <li key={i}>{cond}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-[#003865] uppercase text-xs tracking-wider mb-2">
              Vimshottari Dasha Activation
            </h2>
            <p className="font-medium text-[#003865] leading-relaxed">{article.dashaActivation}</p>
          </div>

          {/* Astronomical & Combustion Nuance */}
          <div className="p-4 rounded-xl bg-[#FAF8F2] border border-[#E2DCB9]">
            <h2 className="font-bold text-[#003865] uppercase text-[11px] tracking-wider mb-1 flex items-center space-x-1.5">
              <Compass className="w-4 h-4 text-[#FBAF3C]" />
              <span>Astronomical &amp; Parashari Nuance</span>
            </h2>
            <p className="text-sm text-[#2C3138] font-normal leading-relaxed">
              <YogaNuance slug={article.slug} />
            </p>
          </div>

          {article.celebrityExamples.length > 0 && (
            <div>
              <h2 className="font-bold text-[#003865] uppercase text-xs tracking-wider mb-2 flex items-center space-x-1.5">
                <User className="w-4 h-4 text-[#003865]" />
                <span>Historical &amp; Celebrity Alignment</span>
              </h2>
              <div className="flex flex-wrap gap-2 mt-1">
                {article.celebrityExamples.map((celeb, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF8F2] border border-[#E2DCB9] text-[#003865] text-xs font-semibold"
                  >
                    {celeb}
                  </span>
                ))}
              </div>
            </div>
          )}

          {article.searchIntentKeywords && article.searchIntentKeywords.length > 0 && (
            <div>
              <h2 className="font-bold text-[#828892] uppercase text-[10px] tracking-wider mb-1.5">
                Related Searches &amp; Core Inquiries
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {article.searchIntentKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-[#FAF8F2] border border-[#E2DCB9] text-[11px] text-[#2C3138]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        </>
        )}

        {/* Compact calculator entry point — a clear call to the homepage
            calculator, NOT the full homepage rendered underneath. */}
        <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-white border border-[#E2DCB9] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#003865] font-cinzel">
              Check {ctaName} in Your Own Kundli
            </h2>
            <p className="text-xs sm:text-sm text-[#828892] mt-1 font-normal leading-relaxed">
              Enter your birth date, time, and place in the free Kundli Yog Calculator to see whether
              this combination is formed in your chart — and how strongly.
            </p>
          </div>
          <button
            type="button"
            onClick={onCheckInCalculator}
            className="w-full sm:w-auto shrink-0 px-5 py-3 rounded-xl bg-[#FBAF3C] hover:bg-[#e59f30] text-[#003865] border border-[#e59f30] font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
          >
            <span>Calculate in My Kundli</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#003865]" />
          </button>
        </div>

        {/* Related yogas — internal links */}
        {relatedYogas.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold font-cinzel text-[#003865] mb-4">
              Related Classical Yogas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedYogas.map((related) => (
                <article
                  key={related.slug}
                  className="bg-white border border-[#E2DCB9] hover:border-[#003865] rounded-2xl p-4 transition flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF8F2] text-[#003865] border border-[#E2DCB9]">
                        {related.category}
                      </span>
                      <span className="text-[11px] text-[#828892] font-serif">{related.sanskritName}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#003865] font-cinzel group-hover:text-[#002b4d] transition">
                      {related.name}
                    </h3>
                    <p className="text-xs text-[#2C3138] leading-relaxed font-normal mt-1.5 line-clamp-2">
                      {related.formationRule}
                    </p>
                  </div>
                  <a
                    href={`/yoga/${related.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateToYoga(related.slug);
                    }}
                    className="mt-3 text-xs font-bold text-[#003865] hover:text-[#002b4d] flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FBAF3C]" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}
      </article>

      <hr className="my-8 border-[#E2DCB9]" />
      <p className="text-sm text-[#828892]">
        <button
          type="button"
          onClick={onCheckInCalculator}
          className="text-[#003865] font-semibold hover:underline cursor-pointer"
        >
          &larr; Back to Free Kundli Yog Calculator
        </button>{' '}
        &bull;{' '}
        <button
          type="button"
          onClick={onBackToDirectory}
          className="text-[#003865] font-semibold hover:underline cursor-pointer"
        >
          All Yogas Directory
        </button>
      </p>
    </section>
  );
};
