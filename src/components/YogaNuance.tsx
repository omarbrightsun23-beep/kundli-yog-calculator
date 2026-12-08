import React from 'react';

/**
 * "Astronomical & Parashari Nuance" note shown on every yoga guide.
 * Extracted verbatim from the former PSEOYogaDirectory article modal so the
 * standalone yoga article page (YogaArticlePage) is the single home for this
 * wording.
 */
export const YogaNuance: React.FC<{ slug: string }> = ({ slug }) => (
  <>
    {slug === 'gajakesari-yoga' && (
      <>Jupiter and Moon form Kendra angles (0°, 90°, or 180° angular separation). Full results materialize when Moon has Paksha Bala (Waxing/Shukla Paksha) and Jupiter is unafflicted by Rahu/Ketu.</>
    )}
    {slug === 'budhaditya-yoga' && (
      <>Combustion nuance: Mercury within 3° of the Sun enters deep combustion (Asta), causing restless speech. When Mercury sits between 3° and 12° from the Sun, it absorbs the solar brilliance to confer razor-sharp analytical genius.</>
    )}
    {slug === 'neech-bhanga-raj-yoga' && (
      <>Cancellation rule: Debility is not permanent. If the debilitated planet&apos;s sign lord or exaltation lord is in a Kendra from Lagna or Moon, initial struggles convert into late-life sovereign victory.</>
    )}
    {slug === 'kemdrum-yoga' && (
      <>Cancellation rule: If ANY planet occupies a Kendra from Lagna or Moon, or Jupiter casts drishti on Moon, Kemdrum Bhanga occurs, converting loneliness into exceptional self-reliance.</>
    )}
    {slug === 'raj-yoga' && (
      <>Parashari rule: Formed by lords of Kendra (1, 4, 7, 10 - Vishnu) and Trikona (1, 5, 9 - Lakshmi). Without supporting 2nd/11th house Dhan Yogas, high prestige can exist with modest liquid reserves.</>
    )}
    {slug === 'dhan-yoga' && (
      <>Wealth mechanics: Bridges the 2nd house of accumulated treasury and 11th house of ongoing cash flows with 1st, 5th, or 9th trines for perpetual economic prosperity.</>
    )}
    {!['gajakesari-yoga', 'budhaditya-yoga', 'neech-bhanga-raj-yoga', 'kemdrum-yoga', 'raj-yoga', 'dhan-yoga'].includes(slug) && (
      <>Requires verification of planet Shadbala (astronomical strength ratio &gt; 1.0) and uncombust planetary degrees in the Chitrapaksha (Lahiri) Nirayana chakra.</>
    )}
  </>
);
