// Kundli Matching Score Meaning — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/KundliMatchingScoreArticle.tsx (in-app article view).

export const KUNDLI_MATCHING_SCORE_PATH = '/kundli-matching-score-meaning';
export const KUNDLI_MATCHING_SCORE_TITLE =
  'Kundli Matching Score Meaning: Is 18/36 Good? Is 24/36 Good? Every Score Band Explained';
export const KUNDLI_MATCHING_SCORE_DESCRIPTION =
  'Kundli matching score meaning explained: is 18/36 good, is 24/36 good, every gun milan band, the 8 kootas, and where your lost points actually went today.';
export const KUNDLI_MATCHING_SCORE_HEADING =
  'Kundli Matching Score Meaning: Is 18/36 Good? Is 24/36 Good? Every Score Band Explained';

export const KUNDLI_MATCHING_SCORE_HERO_IMAGE = {
  src: '/images/kundli-matching-score-meaning-couple-checking-result.webp',
  alt: 'A couple checking their kundli matching result together at home — what does the gun milan score out of 36 mean?',
  width: 1200,
  height: 800
};

export const KUNDLI_MATCHING_SCORE_CONTENT_HTML = `
      <article>
        <p><strong>The short answer:</strong> in gun milan, the kundli matching score is read in four bands. <strong>Below 18</strong> is below the traditional minimum — not an automatic no, but a signal to look closer. <strong>18–24 is acceptable</strong>: 18 is exactly half of 36 and is the pass mark most families use. <strong>25–32 is very good</strong>, and <strong>33–36 is excellent</strong> and rare. So yes, 18/36 passes, and yes, 24/36 is a good, comfortable result. But the total alone never tells the whole story: a score built with a zero in Nadi or Bhakoot — the two heaviest kootas, worth 15 of the 36 points together — needs a second look at any score level. This page explains every band, shows where the points come from, and teaches you to read the breakdown, not just the number.</p>
        <img src="/images/kundli-matching-score-meaning-couple-checking-result.webp" alt="A couple checking their kundli matching result together at home — what does the gun milan score out of 36 mean?" width="1200" height="800" decoding="async">
        <p><em>Last updated: November 2026</em></p>

        <h2>The score bands at a glance</h2>
        <table>
          <thead>
            <tr><th>Score out of 36</th><th>Band</th><th>What it traditionally means</th><th>First thing to check</th></tr>
          </thead>
          <tbody>
            <tr><td>Below 18</td><td>Below the minimum</td><td>The match falls short on the guna count alone; tradition says examine the full charts before deciding either way</td><td>Is the shortfall one big zero (Nadi or Bhakoot), and is that dosha cancelled? See <a href="/gun-milan-below-18">Gun Milan Below 18</a></td></tr>
            <tr><td>18–24</td><td>Acceptable</td><td>Passes the traditional threshold; a workable match, and the band a large share of real marriages sit in</td><td>Which kootas lost points — light ones or heavy ones?</td></tr>
            <tr><td>25–32</td><td>Very good</td><td>Strong agreement across most kootas</td><td>Confirm Nadi and Bhakoot are not sitting at zero behind a good total</td></tr>
            <tr><td>33–36</td><td>Excellent</td><td>Near-complete agreement; uncommon</td><td>Nothing urgent — still read the dosha report, as always</td></tr>
          </tbody>
        </table>
        <p><em>An honest note on the edges:</em> published sources agree on the shape of this table but not on every boundary. Most use the bands above (18–24 / 25–32 / 33–36). A few shift an edge by one point — calling 24 itself "very good", or starting "excellent" at 32 instead of 33. That one-point difference is a labelling habit, not a disagreement about what the score means, and it is never a reason by itself to accept or reject a match.</p>

        <h2>Is 18 out of 36 good in kundli matching?</h2>
        <p>18 is the traditional minimum — exactly half the points. Families and pandits have long treated "at least half" as the line where a match may go ahead, so an 18 is a pass, not a failure.</p>
        <p>What 18 does <em>not</em> tell you is how the 18 was made. Two very different matches can both total 18:</p>
        <ul>
          <li><strong>18 spread evenly</strong> — most kootas partly matched, no single disaster. A steady, ordinary result.</li>
          <li><strong>18 with a hole in it</strong> — for example, full or near-full marks in the six lighter kootas but a zero in Nadi (8 points) or Bhakoot (7 points). The total is the same; the reading is not, because those two zeros carry named doshas that astrologers check separately for cancellations.</li>
        </ul>
        <p>So the honest answer to "is 18/36 good?" is: it is acceptable, and the breakdown decides how comfortable that "acceptable" is.</p>

        <h2>Is 24/36 good? Gun milan 24/36 meaning</h2>
        <p>Yes. 24 out of 36 is two-thirds of the maximum and sits at the top of the acceptable band — by the one-point labelling variation mentioned above, some sources already call 24 "very good". Either way, a 24 is a result most families are relieved to see.</p>
        <p>The same breakdown rule applies. A 24 that lost its 12 points across Varna, Vashya, Tara and Yoni is a different picture from a 24 that lost 8 of them to a single Nadi zero. In the second case the next step is not to celebrate or to worry — it is to check whether that Nadi dosha is cancelled (the cancellations are covered in our <a href="/gun-milan-below-18">gun milan below 18 guide</a>, because the same checks decide low scores too).</p>

        <h2>Where the 36 points come from: the 8 kootas</h2>
        <p>Gun milan — also called Ashtakoota milan, "the matching of the eight kootas" — compares the <strong>Moon's sign (rashi) and birth star (nakshatra)</strong> in the two charts. It does not use the Sun sign, and it does not read the whole chart. Each of the eight kootas tests one layer of compatibility and carries a fixed maximum. The maxima run 1 to 8 and add up to 36:</p>
        <img src="/images/ashtakoota-eight-kootas-gun-milan-thali.webp" alt="Brass thalis with kumkum, haldi, rice and marigold arranged in a circle — the eight kootas of Ashtakoota gun milan" width="1200" height="800" loading="lazy" decoding="async">
        <table>
          <thead>
            <tr><th>#</th><th>Koota</th><th>Max points</th><th>What it traditionally tests</th><th>Read from</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>Varna</td><td>1</td><td>Temperament and outlook — the "class" of the Moon sign</td><td>Moon sign</td></tr>
            <tr><td>2</td><td>Vashya</td><td>2</td><td>Mutual attraction and influence — who adjusts to whom</td><td>Moon sign</td></tr>
            <tr><td>3</td><td>Tara</td><td>3</td><td>Birth-star harmony, read for health and fortune</td><td>Nakshatra</td></tr>
            <tr><td>4</td><td>Yoni</td><td>4</td><td>Physical and instinctive compatibility, from each star's animal symbol</td><td>Nakshatra</td></tr>
            <tr><td>5</td><td>Graha Maitri</td><td>5</td><td>Mental friendship — whether the two Moon-sign lords are friends</td><td>Moon-sign lords</td></tr>
            <tr><td>6</td><td>Gana</td><td>6</td><td>Temperament type: Deva (gentle), Manushya (human), Rakshasa (intense)</td><td>Nakshatra</td></tr>
            <tr><td>7</td><td>Bhakoot</td><td>7</td><td>Emotional bond, family welfare and prosperity</td><td>Moon signs</td></tr>
            <tr><td>8</td><td>Nadi</td><td>8</td><td>Constitution and health, traditionally also linked to children</td><td>Nakshatra</td></tr>
            <tr><td></td><td><strong>Total</strong></td><td><strong>36</strong></td><td></td><td></td></tr>
          </tbody>
        </table>
        <p>Because every koota is read from the Moon, an accurate birth time matters: the Moon changes nakshatra roughly once a day and changes pada (quarter of a star) roughly every six hours, so a wrong time can move several kootas at once.</p>

        <h2>"Where did the points go?" — the diagnostic that matters more than the total</h2>
        <p>The weighting is deliberately uneven. The four light kootas (Varna, Vashya, Tara, Yoni) hold only 10 points between them. The heavy end — Gana 6, Bhakoot 7, Nadi 8 — holds 21. And <strong>Nadi + Bhakoot alone are 15 of the 36 points, over 40% of the whole score</strong>. That single fact explains most confusing results:</p>
        <ul>
          <li>A couple can match beautifully on temperament, attraction and mental friendship and still land below 18, if both heavy kootas score zero (15 points gone before anything else is counted).</li>
          <li>A couple can reach the mid-twenties and still carry one serious flag, if the zero is concentrated in Nadi.</li>
        </ul>
        <p>Here is a worked example — an illustrative breakdown, not a real couple's report:</p>
        <table>
          <thead>
            <tr><th>Koota</th><th>Max</th><th>Scored</th><th>Note</th></tr>
          </thead>
          <tbody>
            <tr><td>Varna</td><td>1</td><td>0</td><td>Mismatched</td></tr>
            <tr><td>Vashya</td><td>2</td><td>1</td><td>Partial</td></tr>
            <tr><td>Tara</td><td>3</td><td>3</td><td>Full</td></tr>
            <tr><td>Yoni</td><td>4</td><td>4</td><td>Full</td></tr>
            <tr><td>Graha Maitri</td><td>5</td><td>5</td><td>Sign lords are friends</td></tr>
            <tr><td>Gana</td><td>6</td><td>6</td><td>Same gana</td></tr>
            <tr><td>Bhakoot</td><td>7</td><td>7</td><td>No Bhakoot dosha</td></tr>
            <tr><td>Nadi</td><td>8</td><td>0</td><td>Same nadi — Nadi dosha flagged</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>36</strong></td><td><strong>26</strong></td><td></td></tr>
          </tbody>
        </table>
        <p>The headline says 26 — "very good". The breakdown says the entire serious shortfall is one item: the Nadi zero. Everything now depends on a single question — is that Nadi dosha cancelled under the traditional exceptions (for example, same nakshatra in different padas, or same Moon sign with different nakshatras)? If yes, the 26 stands comfortably. If no, a careful astrologer will want the full charts read before the total is trusted. <strong>Same number, two different matches — this is why the breakdown is the real result.</strong></p>
        <p>Use this three-step diagnostic on any score you receive:</p>
        <ol>
          <li><strong>Find the zeros.</strong> A zero in Nadi or Bhakoot is a named dosha flag, not just lost points. A zero in Varna costs 1 point and is rarely, on its own, a reason families stop a match.</li>
          <li><strong>Check for cancellations before concluding anything.</strong> Both Nadi and Bhakoot have classical exceptions (covered in detail in the linked guides below).</li>
          <li><strong>Only then read the band.</strong> Band first is the mistake; breakdown first is the method.</li>
        </ol>

        <h2>Every band, explained in plain words</h2>

        <h3>Below 18 — below the minimum, not a verdict</h3>
        <p>Tradition does not recommend proceeding on the guna count alone. But published guidance is consistent on this point: below 18 is a prompt to examine, not an instruction to walk away. The score may be low because of one cancelled dosha, one heavy zero, or a wrong birth time. What to do, step by step, is the whole subject of <a href="/gun-milan-below-18">Gun Milan Below 18: Can We Still Marry?</a></p>

        <h3>18–24 — acceptable</h3>
        <p>The working band. The match clears the traditional threshold; some kootas differ, which is normal for two different people. If Nadi and Bhakoot both carry points, most families proceed without further worry about the score itself. If one of them is zero, check its cancellation — the total passing does not cancel a dosha by itself.</p>

        <h3>25–32 — very good</h3>
        <p>Strong agreement across most layers, usually including at least one of the heavy kootas at full marks. The remaining checks are routine: the dosha report (a zero can still hide here — a score up to 28 can mathematically still contain a Nadi or a Bhakoot zero) and the Manglik check, which is not part of the 36 points at all and is always done separately.</p>

        <h3>33–36 — excellent</h3>
        <p>Near-total agreement, and genuinely uncommon. Even here, honest astrologers add the same footnote: the score describes how the two Moons compare. It is a strong traditional signal, not a promise about a marriage, and it does not replace reading the two charts.</p>

        <h2>What the score does not measure</h2>
        <p>Gun milan reads two Moon positions and nothing else. It says nothing about:</p>
        <img src="/images/moon-nakshatra-gun-milan-score-explained.webp" alt="Full moon and stars over a rooftop — gun milan is calculated from the Moon's sign and nakshatra in both birth charts" width="1200" height="800" loading="lazy" decoding="async">
        <ul>
          <li>the <strong>7th house</strong> of either chart (the house of marriage) or its lord;</li>
          <li><strong>Manglik (Mangal) dosha</strong> — Mars's placement is checked separately, outside the 36 points;</li>
          <li>the <strong>Navamsa (D9) chart</strong>, traditionally read for marriage;</li>
          <li><strong>Venus and Jupiter</strong> in either chart, or the <strong>dashas</strong> (planetary periods) each person is running.</li>
        </ul>
        <p>That is why a full matching always pairs the score with a chart reading — and why this site is careful about what its own tool does (see the note at the end of this page).</p>

        <h2>Score-by-score: the numbers people ask about most</h2>
        <ul>
          <li><strong>17 or 17.5/36</strong> — just below the line. Treat exactly like the below-18 band: check the breakdown and cancellations before any conclusion.</li>
          <li><strong>18/36</strong> — the pass mark. Acceptable; read the breakdown.</li>
          <li><strong>20/36</strong> — comfortably inside the acceptable band; a common, ordinary result.</li>
          <li><strong>22/36</strong> — acceptable and solidly above the midpoint.</li>
          <li><strong>24/36</strong> — top of acceptable; some sources label it very good. Good by any reading.</li>
          <li><strong>25–27/36</strong> — very good; confirm no heavy zero is hiding (at 25–27, one of Nadi/Bhakoot can still be zero).</li>
          <li><strong>28/36</strong> — very good; a Nadi or Bhakoot zero is still arithmetically possible, so the dosha check still applies.</li>
          <li><strong>30–32/36</strong> — very good verging on excellent (some sources say excellent from 32). At 30 and above, neither heavy koota can be zero — the maths no longer allows it.</li>
          <li><strong>33–36/36</strong> — excellent and rare. 36/36 requires full marks in all eight kootas and is not something to hold out for.</li>
        </ul>

        <h2>FAQ</h2>

        <h3>What is a good kundli matching score?</h3>
        <p>18 or more out of 36 is traditionally acceptable, 25–32 is very good, and 33–36 is excellent. Below 18 calls for a closer look at the koota breakdown and dosha cancellations, not an automatic rejection.</p>

        <h3>Is 18 out of 36 good in kundli matching?</h3>
        <p>It is the traditional minimum — a pass. Whether it is a <em>comfortable</em> pass depends on where the other 18 points went: an 18 with Nadi and Bhakoot scoring is read very differently from an 18 with a zero in one of them.</p>

        <h3>Gun milan 24/36 meaning — is it good?</h3>
        <p>Yes. 24 is two-thirds of the maximum, at the top of the acceptable band; some published tables already call it very good. Check the breakdown for a Nadi or Bhakoot zero, as with any score.</p>

        <h3>What does a kundli matching score of 20 mean?</h3>
        <p>A workable, acceptable match, above the 18-point threshold. Most published guidance treats the low twenties as the ordinary range for matches families go ahead with.</p>

        <h3>Is 36/36 possible?</h3>
        <p>In principle, yes — it needs full marks in all eight kootas, which is rare because some kootas pull against each other. It is not needed for a good match, and no score, high or low, guarantees an outcome.</p>

        <h3>Why did we score low when we get along well?</h3>
        <p>Because the score compares only the two Moon positions at birth — it does not measure the two people, their families or their circumstances. A low score concentrated in one heavy koota is the commonest pattern; check that koota and its cancellations first.</p>

        <h3>Does a high score cancel Nadi or Bhakoot dosha?</h3>
        <p>No. The total and the dosha flags are separate readings of the same breakdown. A high total can sit on top of an uncancelled Nadi zero (the worked example above scores 26 that way), which is why the breakdown must be read, not just the total.</p>

        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> read the breakdown behind your score first — then look at each person's own chart. Our free <a href="/">Kundli Yog Calculator</a> checks which yogas a single birth chart carries; run both charts through it to see the combinations each partner brings to the match. And if your score came in under 18, read <a href="/gun-milan-below-18">Gun Milan Below 18: Can We Still Marry?</a> before deciding anything.</p>
        <p><em>One honest note about this site: kundliyogcalculator.com's homepage tool is a Kundli <strong>Yog</strong> Calculator — it analyses yogas in one chart. This site does not run gun milan matching, and this article does not pretend otherwise: the score explanations above are the traditional reading, for use with whatever matching report you already have.</em></p>
      </article>
`;
