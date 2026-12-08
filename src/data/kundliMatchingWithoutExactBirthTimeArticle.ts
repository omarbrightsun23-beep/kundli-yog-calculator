// Kundli Matching Without an Exact Birth Time — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/KundliMatchingWithoutExactBirthTimeArticle.tsx (in-app article view).

export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_PATH = '/kundli-matching-without-exact-birth-time';
export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_TITLE =
  'Kundli Matching Without an Exact Birth Time: What Still Works, What Moves, and Honest Limits';
export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_DESCRIPTION =
  'Kundli matching without exact birth time: what the Moon still gives you today, what needs the Lagna, and how to read a score as a range, not a fixed point.';
export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_HEADING =
  'Kundli Matching Without an Exact Birth Time: What Still Works, What Moves, and Honest Limits';

export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_HERO_IMAGE = {
  src: '/images/kundli-matching-birth-time-unknown-chart.webp',
  alt: 'A printed Vedic birth chart beside an old family notebook and a clock in warm lamplight',
  width: 1200,
  height: 800
};

export const KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_CONTENT_HTML = `
      <article>
        <p><strong>Quick answer:</strong> yes — a useful part of kundli matching can still be done without an exact birth time, because tradition holds that Ashtakoota gun milan is read mainly from the Moon, whose nakshatra (birth star) usually stays the same for most of a birth date. What you cannot honestly produce is a single fixed score plus a full chart reading: the Lagna (ascendant), the Navamsa (D9) chart and dasha timing all depend on the time, so those parts stay provisional. The honest method is: recover any time window you can, run the matching at the edges of that window, and report the result as a <strong>range</strong> — for example "19–27 out of 36, depending on the time within the day" — with the unchecked parts named plainly.</p>
        <img src="/images/kundli-matching-birth-time-unknown-chart.webp" alt="A printed Vedic birth chart beside an old family notebook and a clock in warm lamplight" width="1200" height="800" decoding="async">
        <p><em>Last updated: November 2026</em></p>
        <p>A missing birth time is common, not exceptional: older births were recorded at home, registers were rounded to the hour, and many families kept the date carefully but the time loosely — "in the morning", "just after the evening aarti". Families in this position are often told that nothing can be done, or that a score from a guessed noon time settles the matter. In the traditional method, neither is true: part of the matching is recoverable from the date alone, part is not, and a careful reading keeps the two separate. The score bands and below-18 checks themselves live in <a href="/kundli-matching-score-meaning">Kundli Matching Score Meaning</a> and <a href="/gun-milan-below-18">Gun Milan Below 18</a>; this page answers the narrower question that comes first — what a date-only matching can actually claim.</p>
        <h2>Why most of gun milan is Moon-based</h2>
        <p>In classical practice, the eight kootas are not read from the whole chart. Tradition holds that each koota is computed from the <strong>Moon's position</strong> in the two birth charts — its nakshatra, its rashi (sign), or the lord of that sign:</p>
        <table>
          <thead>
            <tr><th>Basis in the traditional method</th><th>Kootas read from it</th><th>Points involved</th></tr>
          </thead>
          <tbody>
            <tr><td>Moon's nakshatra (birth star)</td><td>Tara, Yoni, Gana, Nadi</td><td>3 + 4 + 6 + 8 = 21 of 36</td></tr>
            <tr><td>Moon's rashi (sign)</td><td>Varna, Vashya, Bhakoot</td><td>1 + 2 + 7 = 10 of 36</td></tr>
            <tr><td>Lord of the Moon's rashi</td><td>Graha Maitri</td><td>5 of 36</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>All eight kootas</strong></td><td><strong>36 of 36</strong></td></tr>
          </tbody>
        </table>
        <p>That is why a date-only matching is possible at all: <strong>none of the eight kootas is read from the Lagna or the time-sensitive houses.</strong> The Moon is also slow in the way that matters here — it stays in one nakshatra for roughly a day, and in one rashi for roughly two and a quarter days. So on most birth dates the Moon spent the entire date inside a single nakshatra and rashi, and tradition holds that the koota scores are the same whatever hour the birth happened: the total does not move with the missing time.</p>
        <img src="/images/moon-nakshatra-night-sky-temple.webp" alt="Bright Moon in a night sky over a temple silhouette" width="1200" height="800" loading="lazy" decoding="async">
        <h2>Which parts can still shift: the boundary problem</h2>
        <p>"Most dates" is not "all dates". The Moon crosses a nakshatra boundary roughly once a day, so there is a real chance the crossing fell <em>inside</em> a given birth date. If it did, an early-hours birth and a late-hours birth on that date carry <strong>different nakshatras</strong> — and every nakshatra-based koota must be recomputed.</p>
        <table>
          <thead>
            <tr><th>What might have changed during the birth date</th><th>How often it changes</th><th>Which kootas can move if it changed that day</th></tr>
          </thead>
          <tbody>
            <tr><td>Nakshatra (birth star)</td><td>Roughly once a day</td><td>Tara (3), Yoni (4), Gana (6), Nadi (8) — up to 21 points in play</td></tr>
            <tr><td>Pada (quarter of a nakshatra)</td><td>Roughly every six hours</td><td>Does not change the koota scores, but matters for some dosha-cancellation checks — for example the Nadi exceptions in <a href="/nadi-dosha-meaning-cancellation">Nadi Dosha: Meaning and Cancellation</a></td></tr>
            <tr><td>Rashi (Moon sign)</td><td>Roughly every 2.25 days</td><td>Varna (1), Vashya (2), Bhakoot (7), and Graha Maitri (5) through the sign lord — up to 15 points in play</td></tr>
          </tbody>
        </table>
        <p>Two consequences follow. <strong>A date in the middle of a nakshatra and a rashi is stable</strong> — its score can be reported as a single number. <strong>A date that contains a boundary is not stable, and no single number is honest for it</strong> — the matching must be run at both the start and the end of the date. Picking noon and reporting only that run does not fix a boundary date: it is one possibility inside the range, not a replacement for it.</p>
        <h2>What genuinely needs the time</h2>
        <p>Gun milan is the forgiving part. The rest of a traditional matching is not, because it is built on the <strong>Lagna — the sign rising at the moment of birth — which changes roughly every two hours.</strong> Over a day all twelve signs rise in turn, so a chart cast without a time has no reliable Lagna, and everything read from it is out of reach:</p>
        <table>
          <thead>
            <tr><th>Check</th><th>Needs the exact time?</th><th>Why, in the traditional method</th></tr>
          </thead>
          <tbody>
            <tr><td>Ashtakoota gun milan (the 36 points)</td><td>Usually no — see the boundary section</td><td>Read from the Moon's nakshatra and rashi, which are date-stable on most dates</td></tr>
            <tr><td>Mangal (Manglik) check <strong>from the Moon</strong></td><td>No</td><td>In classical practice Mars is also assessed from the Moon sign (Chandra Lagna); that version remains computable from the date</td></tr>
            <tr><td>Mangal (Manglik) check <strong>from the Lagna</strong></td><td>Yes</td><td>Mars's house is counted from the ascendant, which cannot be fixed without a time</td></tr>
            <tr><td>Navamsa (D9) chart</td><td>Yes</td><td>The D9 ascendant and placements turn on small movements of the birth moment; tradition reads D9 for marriage, so this is a real loss</td></tr>
            <tr><td>Dasha start timing</td><td>Yes, for precision</td><td>The Vimshottari sequence is counted from the Moon's exact position inside its nakshatra. The <em>order</em> of periods follows from the nakshatra, but how much of the first period remains at birth — and so the dates later periods begin — shifts with the time</td></tr>
            <tr><td>Houses, 7th-house reading, Lagna-based yogas</td><td>Yes</td><td>All house counts begin at the Lagna</td></tr>
          </tbody>
        </table>
        <p>In short: <strong>the guna score mostly survives a missing time; the chart reading mostly does not.</strong> A report giving a confident Lagna-based Manglik verdict, a D9 reading or exact dasha dates from a date alone claims more than the traditional method itself supports.</p>
        <h2>Report a range, not a point: the method</h2>
        <p>Where the birth date contains a boundary — or the family has only a window such as "morning, we think" — the careful approach is to run the matching more than once:</p>
        <ol>
          <li><strong>Fix the window.</strong> The full birth date if nothing else is known, or the family's best-estimate window ("between 6 a.m. and noon").</li>
          <li><strong>Run the matching at both edges of the window</strong>, and at any boundary moment inside it.</li>
          <li><strong>Report the results as a range</strong>, naming which koota changed between the runs and why.</li>
          <li><strong>Read the range against the bands in <a href="/kundli-matching-score-meaning">Kundli Matching Score Meaning</a></strong> — and if even the top of the range sits below 18, work through <a href="/gun-milan-below-18">Gun Milan Below 18</a> before drawing any conclusion, as you would for a single low score.</li>
        </ol>
        <h3>A worked example — fictional, built to show the arithmetic</h3>
        <p>The following pair is invented for this page; it is not a real couple's report. The groom's time is known. The bride's date is known, her time is not — and on her date, the Moon crossed from one nakshatra into the next during the day.</p>
        <table>
          <thead>
            <tr><th>Koota</th><th>Max</th><th>Run A — bride at start of her date</th><th>Run B — bride at end of her date</th><th>What changed</th></tr>
          </thead>
          <tbody>
            <tr><td>Varna</td><td>1</td><td>1</td><td>1</td><td>—</td></tr>
            <tr><td>Vashya</td><td>2</td><td>1</td><td>1</td><td>—</td></tr>
            <tr><td>Tara</td><td>3</td><td>2</td><td>2</td><td>—</td></tr>
            <tr><td>Yoni</td><td>4</td><td>3</td><td>3</td><td>—</td></tr>
            <tr><td>Graha Maitri</td><td>5</td><td>4</td><td>4</td><td>—</td></tr>
            <tr><td>Gana</td><td>6</td><td>6</td><td>6</td><td>—</td></tr>
            <tr><td>Bhakoot</td><td>7</td><td>2</td><td>2</td><td>—</td></tr>
            <tr><td>Nadi</td><td>8</td><td>0</td><td>8</td><td>The bride's nakshatra changed during her date: in Run A both stars fall in the same nadi, in Run B they do not</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>36</strong></td><td><strong>19</strong></td><td><strong>27</strong></td><td><strong>One boundary flip moved the total by 8 points</strong></td></tr>
          </tbody>
        </table>
        <p>Read honestly, this match is not "19" and it is not "27". It is <strong>19–27 out of 36, depending on the bride's birth time within her birth date</strong>. A guessed time landing in Run B's nakshatra would report a comfortable 27 and hide the Nadi zero entirely; one landing in Run A would report 19 alongside a Nadi flag that may not belong to this bride at all. (If a Nadi flag appears in either run, its traditional cancellations are checked as usual — see <a href="/nadi-dosha-meaning-cancellation">Nadi Dosha: Meaning and Cancellation</a>.) Wider ranges are possible — if a date contains <em>both</em> a nakshatra and a rashi boundary, Bhakoot can flip as well as Nadi and the spread can reach double figures. That breadth is information, not failure.</p>
        <h2>The practical ladder: what to do, in order</h2>
        <p><strong>Step 1 — Recover any recorded window before accepting "unknown".</strong> Times survive in more places than families expect: hospital registers, municipal birth records, a relative's diary, a horoscope made in childhood, or family memory anchored to an event — a train caught, a power cut, a festival meal. An anchored window of even four to six hours often excludes the day's boundary moment and collapses the range to a single score.</p>
        <img src="/images/family-checking-birth-records-home.webp" alt="An Indian family at home looking through old family records and photographs together" width="1200" height="800" loading="lazy" decoding="async">
        <p><strong>Step 2 — Match on the Moon-only kootas, and label what is provisional.</strong> If no window can be recovered, proceed as above: a single score if the date is boundary-free, a range if it is not. Write the provisional items into the report itself — Lagna-based Manglik, the D9 chart and dasha dates marked "not assessed: birth time unknown" — so nobody later mistakes a partial matching for a complete one.</p>
        <p><strong>Step 3 — Know that birth-time rectification exists, and treat it calmly.</strong> Rectification is a traditional service in which an astrologer works backwards from dated life events to estimate a birth time that fits them. Named here neutrally, because families will be offered it: it is interpretive, not a recovery of a recorded fact; it is never required for the Moon-based matching above; different practitioners can reach different estimates; and it is never a reason to pay under pressure or out of fear about a score. If chosen freely, the rectified time should still be labelled as estimated wherever it is used.</p>
        <h2>Honest limits: what a date alone cannot give back</h2>
        <blockquote>
        <p><strong>The honest-limits box — read this before trusting any date-only report:</strong></p>
        <ul>
        <li>No astrologer, tool or method can recover an unrecorded birth time from the birth date alone. A date fixes the Moon's <em>neighbourhood</em>, not the moment of birth.</li>
        <li>A Lagna cannot be chosen by likelihood. All twelve signs rise during a day; picking the "most probable" one is guessing.</li>
        <li>A range is the true result for a boundary date. Collapsing it into one number without new information removes information.</li>
        <li>Dasha <em>dates</em> from a date-only chart are approximate; treat any exact-looking dasha start date in such a report as provisional.</li>
        <li>A traditional matching, complete or partial, is a traditional reading — not a prediction. No score, single or ranged, guarantees any outcome for a marriage.</li>
        </ul>
        </blockquote>
        <h2>FAQ</h2>
        <h3>Can gun milan be done without a birth time?</h3>
        <p>Largely yes, in the traditional method — all eight kootas are read from the Moon's nakshatra and rashi, which usually stay the same for most of a birth date. The exception is a date in which the Moon changed nakshatra or rashi during the day; then the honest result is a range.</p>
        <h3>Is a matching done from a guessed noon time valid?</h3>
        <p>It is one run inside the possible range, presented as the whole answer. On a boundary-free date it gives the same score as any other time that day; on a boundary date it can hide a flipped koota — including a Nadi or Bhakoot zero. Ask for the edge runs instead.</p>
        <h3>Can Manglik dosha be checked without a birth time?</h3>
        <p>Partly, in classical practice: Mars from the Moon sign remains computable, because the Moon sign is usually date-stable. Mars from the Lagna cannot be checked — the Lagna changes roughly every two hours. A date-only report should say which version it assessed.</p>
        <h3>Does a missing birth time affect the wedding date we choose?</h3>
        <p>It narrows the precision, not the process. Families shortlist generally auspicious dates first — the list is in <a href="/shadi-muhurat-2027">Shadi Muhurat 2027</a> — and a pandit fixes the final ceremony lagna for the wedding day and city, which depends on the wedding date, not on a partner's birth time.</p>
        <h3>Should we pay for birth-time rectification before matching?</h3>
        <p>It is not required for the Moon-based matching on this page, and never something to buy under pressure. Rectification is a traditional, interpretive estimate from life events; some families value it for the Lagna-based readings, others proceed with a labelled partial matching.</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> if you already have a score — single or ranged — read it properly in <a href="/kundli-matching-score-meaning">Kundli Matching Score Meaning</a>; if any run falls below 18, work through <a href="/gun-milan-below-18">Gun Milan Below 18</a> before deciding anything; and if a Nadi flag appears in any run, check its traditional cancellations in <a href="/nadi-dosha-meaning-cancellation">Nadi Dosha: Meaning and Cancellation</a>. For each partner's own chart, our free <a href="/">Kundli Yog Calculator</a> shows which yogas a single chart carries — bearing in mind that Lagna-based yogas need a reliable birth time. Once the matching picture is as clear as the records allow, shortlist your wedding dates in <a href="/shadi-muhurat-2027">Shadi Muhurat 2027</a>.</p>
        <p><em>One honest note about this site: kundliyogcalculator.com's homepage tool is a Kundli <strong>Yog</strong> Calculator — it analyses yogas in one chart. This site does not run gun milan matching, and this article does not pretend otherwise: the range method above is the traditional approach, for use with whatever matching report you already have.</em></p>
      </article>
`;
