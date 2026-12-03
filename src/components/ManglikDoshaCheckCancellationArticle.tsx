import React from 'react';
import {
  MANGLIK_DOSHA_CHECK_CANCELLATION_HEADING,
  MANGLIK_DOSHA_CHECK_CANCELLATION_CONTENT_HTML
} from '../data/manglikDoshaCheckCancellationArticle';

/**
 * Manglik Dosha: How to Check Your Own Kundli, and the Full Cancellation Rules guide — in-app article view for the /manglik-dosha-check-cancellation route.
 * Article body lives in src/data/manglikDoshaCheckCancellationArticle.ts and is shared verbatim with
 * the static prerender (scripts/prerender.ts) so the SPA view and the crawler HTML
 * can never drift apart.
 */
export const ManglikDoshaCheckCancellationArticle: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-5xl font-extrabold font-cinzel tracking-tight mb-4 leading-tight text-[#003865]">
        {MANGLIK_DOSHA_CHECK_CANCELLATION_HEADING}
      </h1>
      <p className="text-sm text-[#828892] mb-8 font-normal">
        Published by KundliYog Classical Research Desk &bull; Updated November 2026
      </p>

      <div
        className="text-[#2C3138] text-sm sm:text-base font-normal
          [&_p]:mb-4 [&_p]:leading-relaxed
          [&_h2]:font-cinzel [&_h2]:font-bold [&_h2]:text-[#003865] [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:mt-10 [&_h2]:mb-4
          [&_h3]:font-cinzel [&_h3]:font-bold [&_h3]:text-[#003865] [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:mt-8 [&_h3]:mb-3
          [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2
          [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-2
          [&_li]:leading-relaxed
          [&_a]:text-[#003865] [&_a]:font-semibold [&_a]:underline [&_a]:decoration-[#FBAF3C] [&_a]:decoration-2 [&_a]:underline-offset-2 hover:[&_a]:text-[#002b4d]
          [&_img]:w-full [&_img]:h-auto [&_img]:rounded-2xl [&_img]:border [&_img]:border-[#E2DCB9] [&_img]:shadow-sm [&_img]:my-6
          [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:my-6 [&_table]:bg-white [&_table]:shadow-xs
          [&_th]:border [&_th]:border-[#E2DCB9] [&_th]:bg-[#FAF8F2] [&_th]:text-[#003865] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-bold
          [&_td]:border [&_td]:border-[#E2DCB9] [&_td]:px-3 [&_td]:py-2 [&_td]:align-top
          [&_hr]:my-8 [&_hr]:border-[#E2DCB9]"
        dangerouslySetInnerHTML={{ __html: MANGLIK_DOSHA_CHECK_CANCELLATION_CONTENT_HTML }}
      />

      <hr className="my-8 border-[#E2DCB9]" />
      <p className="text-sm text-[#828892]">
        <a href="/" className="text-[#003865] font-semibold hover:underline">
          &larr; Back to Free Kundli Yog Calculator
        </a>{' '}
        &bull;{' '}
        <a href="/sitemap" className="text-[#003865] font-semibold hover:underline">
          All Yogas Directory
        </a>{' '}
        &bull;{' '}
        <a href="/feed.xml" className="text-[#003865] font-semibold hover:underline">
          RSS Feed
        </a>
      </p>
    </section>
  );
};
