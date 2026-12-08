// Gun Milan Below 18 — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/GunMilanBelow18Article.tsx (in-app article view).

export const GUN_MILAN_BELOW_18_PATH = '/gun-milan-below-18';
export const GUN_MILAN_BELOW_18_TITLE =
  'Gun Milan Below 18: Can We Still Marry? What to Check Before Deciding';
export const GUN_MILAN_BELOW_18_DESCRIPTION =
  'Gun milan below 18: can you still marry? Which dosha zeros can be cancelled, the Nadi and Bhakoot checks, and what to check before deciding on marriage.';
export const GUN_MILAN_BELOW_18_HEADING =
  'Gun Milan Below 18: Can We Still Marry? What to Check Before Deciding';

export const GUN_MILAN_BELOW_18_HERO_IMAGE = {
  src: '/images/gun-milan-below-18-couple-holding-hands.webp',
  alt: 'A couple holding hands under marigold garlands — gun milan below 18 does not have to end a match',
  width: 1200,
  height: 800
};

export const GUN_MILAN_BELOW_18_CONTENT_HTML = `
      <article>
        <p><strong>The short answer:</strong> yes, a marriage can still go ahead with a gun milan score below 18 — it happens, and published astrological guidance is consistent that a score under 18 is <strong>not a verdict</strong>. 18 is the traditional minimum, so a lower score means the guna count alone does not support the match. What decides the question is <em>why</em> the score is low: if the missing points sit in one heavy koota — Nadi (8 points) or Bhakoot (7 points) — and that dosha is <strong>cancelled</strong> under the traditional exceptions, the picture changes completely. If the shortfall is spread thinly with no cancellation in play, tradition asks for the full charts — the 7th house, Manglik, the Navamsa — to be read before deciding. This page walks through those checks in order, calmly, so a number on a report does not make the decision for you.</p>
        <img src="/images/gun-milan-below-18-couple-holding-hands.webp" alt="A couple holding hands under marigold garlands — gun milan below 18 does not have to end a match" width="1200" height="800" decoding="async">
        <p><em>Last updated: November 2026</em></p>
        <p>If you first want the bands themselves explained, start with <a href="/kundli-matching-score-meaning">Kundli Matching Score Meaning</a>. This page assumes you already have your score — and that it came in under 18.</p>

        <h2>Step 0: before anything else, check the inputs</h2>
        <p>A below-18 score built on wrong details is not a low score at all. Three mundane checks come before any astrological one, and published matching guides list them for a reason:</p>
        <ol>
          <li><strong>Are both birth times accurate?</strong> Every koota is read from the Moon's sign and nakshatra. The Moon changes nakshatra roughly once a day and pada roughly every six hours, so a birth time that is off by a few hours — or a date recorded wrongly — can move Tara, Yoni, Gana and Nadi at once.</li>
          <li><strong>Were the bride's and groom's details entered the right way round?</strong> Some kootas are not symmetrical; swapping the two sides can change the result.</li>
          <li><strong>Is the shortfall in one place, or everywhere?</strong> Losing 15 points to Nadi and Bhakoot while the other six kootas are nearly full is a completely different situation from being slightly short in all eight. The first pattern has a specific, checkable cause. The second is a genuinely weak guna picture, and the full charts matter even more.</li>
        </ol>
        <p>Only after these three does the astrological checking begin.</p>

        <h2>Step 1: find which koota took the points</h2>
        <p>Below 18 almost always means at least one heavy koota scored zero or near-zero. The eight kootas carry 1, 2, 3, 4, 5, 6, 7 and 8 points (full table in <a href="/kundli-matching-score-meaning">the score-meaning guide</a>), so work down from the heavy end:</p>
        <table>
          <thead>
            <tr><th>If the zero / near-zero is in…</th><th>Points at stake</th><th>What it is called</th><th>Cancellation exists?</th></tr>
          </thead>
          <tbody>
            <tr><td>Nadi</td><td>8</td><td>Nadi dosha — both birth stars in the same nadi (Adi, Madhya or Antya)</td><td>Yes — several classical exceptions; see Step 2</td></tr>
            <tr><td>Bhakoot</td><td>7</td><td>Bhakoot dosha — Moon signs 2/12, 5/9 or 6/8 from each other</td><td>Yes — same-lord and friendly-lord exceptions; see Step 3</td></tr>
            <tr><td>Gana</td><td>6</td><td>Gana dosha — a Deva–Rakshasa temperament clash scoring 0–1</td><td>No single formal cancellation; traditionally softened by other factors; see Step 4</td></tr>
            <tr><td>Graha Maitri</td><td>5</td><td>Moon-sign lords are enemies</td><td>Not a named dosha; read as part of the whole picture</td></tr>
            <tr><td>Varna, Vashya, Tara, Yoni</td><td>1–4 each</td><td>Ordinary shortfalls</td><td>Not doshas; rarely decisive on their own</td></tr>
          </tbody>
        </table>
        <p>A worked example — illustrative, not a real couple. A report totals <strong>14/36</strong>: Varna 1, Vashya 1, Tara 0, Yoni 2, Graha Maitri 2, Gana 1, Bhakoot 7, <strong>Nadi 0</strong>. The frightening number is 14, but the breakdown tells a narrower story: Bhakoot is full, and the single largest loss is the Nadi zero — 8 of the 22 missing points in one line. Everything now hangs on Step 2: is that Nadi dosha cancelled?</p>

        <h2>Step 2: the Nadi check — the commonest reason, and the most cancellable</h2>
        <p>Nadi dosha arises when both partners' nakshatras fall in the <strong>same nadi</strong> — Adi, Madhya or Antya — and the koota scores 0 of 8. It is the single heaviest loss in the system, and on its own it can pull an otherwise decent match under 18.</p>
        <p>The classical tradition, however, does not leave it there. The exceptions most consistently published — traced by several sources to the marriage chapter of <em>Muhurta Chintamani</em> — are:</p>
        <ul>
          <li><strong>Same nakshatra, different padas.</strong> Both Moons in the same birth star, but in different quarters (padas) of it.</li>
          <li><strong>Same nakshatra, different Moon signs.</strong> Possible for stars that straddle a sign boundary (for example Krittika, which sits in both Aries and Taurus) — in practice this overlaps with the different-pada case.</li>
          <li><strong>Same Moon sign, different nakshatras.</strong> Both Moons in one rashi, but in two different stars of the same nadi.</li>
        </ul>
        <p>If any of these applies, the dosha is traditionally treated as <strong>cancelled</strong> — the flag is set aside, even though the raw Nadi line still shows 0 in most reports. Some sources publish further exceptions (certain named nakshatras exempted; friendly Moon-sign lords), but published lists differ on those, so treat anything beyond the three above as a question for the astrologer reading your charts, not as a rule to rely on from a webpage. The full Nadi picture — which star belongs to which nadi, and each exception worked through — is in <a href="/nadi-dosha-meaning-cancellation">Nadi Dosha: Meaning and Cancellation</a>.</p>
        <p><em>One honest caution:</em> tools differ on what a cancellation does to the number. Some restore the points into an adjusted total; others keep the raw score and annotate "dosha present but cancelled". Both are reporting the same traditional reading — do not let a tool's display choice confuse the underlying point, which is whether the exception applies to your pair.</p>

        <h2>Step 3: the Bhakoot check</h2>
        <p>Bhakoot dosha arises when the two Moon signs stand <strong>2nd/12th, 5th/9th or 6th/8th</strong> from each other (counted both ways, the pair always sums to the same three patterns), and the koota scores 0 of 7. Tradition associates the three patterns with different areas — 2/12 with finances, 5/9 with children, 6/8 with health and friction — which is why astrologers ask <em>which</em> pattern it is, not just that Bhakoot is zero.</p>
        <p>Its classical exceptions are narrower than Nadi's, and the published sources agree on the core of them:</p>
        <ul>
          <li><strong>Same lord.</strong> Both Moon signs are ruled by the same planet. Of the dosha pairs, this rescues exactly three: Aries–Scorpio (both Mars) and Taurus–Libra (both Venus), which are 6/8 pairs, and Capricorn–Aquarius (both Saturn), a 2/12 pair.</li>
          <li><strong>Friendly lords.</strong> The two sign lords are mutual friends. (Some sources add a condition that Nadi should not also be in dosha for this exception to be applied — published readings differ here, which is one more reason the pair of charts, not a single rule, decides.)</li>
        </ul>
        <p>If neither applies, the Bhakoot zero stands as a genuine caution in the traditional reading — not a prohibition, but a factor a careful astrologer weighs against the rest of both charts. Each pattern is explained combination-by-combination in <a href="/bhakoot-dosha-meaning">Bhakoot Dosha: Meaning</a>.</p>

        <h2>Step 4: the Gana check — no formal cancellation, but not read alone</h2>
        <p>A Deva–Rakshasa pairing can score 0 or 1 of Gana's 6 points, and Manushya–Rakshasa also scores low. Unlike Nadi and Bhakoot, Gana has no single classical cancellation verse that sources agree on. What published guidance does agree on is that practitioners traditionally soften a Gana clash when:</p>
        <ul>
          <li><strong>Graha Maitri is strong</strong> — the Moon-sign lords are friends, so the mental-compatibility koota argues against the temperament clash;</li>
          <li>the two Moon signs are the <strong>same</strong>, or their lords are friends;</li>
          <li>the rest of the breakdown and the full charts are supportive.</li>
        </ul>
        <p>Treat this honestly: a softened Gana is a judgement call by the person reading the charts, not a rule that erases the zero. If a below-18 score is mostly a Gana zero with everything else reasonable, that is precisely the kind of case families take to a trusted astrologer rather than deciding from the number.</p>

        <h2>Step 5: the full-chart checks the score never made</h2>
        <p>Gun milan compares two Moon positions. It never looked at the rest of either chart — and published guidance on low scores is uniform that these checks come next:</p>
        <img src="/images/gun-milan-below-18-pandit-consultation.webp" alt="A family pandit calmly discussing both birth charts with a couple — the checks to run when the guna score is below 18" width="1200" height="800" loading="lazy" decoding="async">
        <ul>
          <li><strong>The 7th house in both charts</strong> — the house of marriage: its lord, the planets in it, and the aspects on it. A well-supported 7th house in both charts materially changes the reading of a low guna score; an afflicted one adds caution to any score, high or low.</li>
          <li><strong>Manglik (Mangal) dosha</strong> — Mars in the 1st, 2nd, 4th, 7th, 8th or 12th house. It is <strong>not part of the 36 points</strong> and must be checked separately for both partners, including its own well-known cancellations (for example, both partners being Manglik, or Mars in its own sign).</li>
          <li><strong>The Navamsa (D9) chart</strong> — the divisional chart traditionally read for marriage and the spouse.</li>
          <li><strong>Venus and Jupiter</strong> in both charts, and the <strong>dashas</strong> each person is running and will run after marriage.</li>
        </ul>
        <p>This is the real answer to "can we still marry?": a below-18 score with a cancelled heavy dosha and supportive 7th houses is, in traditional practice, a workable match. A below-18 score with no cancellation and difficult 7th houses is where tradition itself advises the most care. The score starts the enquiry; it does not finish it.</p>

        <h2>When families traditionally proceed — the decision table</h2>
        <img src="/images/nadi-bhakoot-dosha-cancellation-diya-hope.webp" alt="Two lit brass diyas with marigold and rose petals — checking dosha cancellations calmly before deciding" width="1200" height="800" loading="lazy" decoding="async">
        <table>
          <thead>
            <tr><th>Your situation after Steps 0–5</th><th>Traditional reading</th></tr>
          </thead>
          <tbody>
            <tr><td>Score low because of a Nadi or Bhakoot zero, and the dosha is cancelled under a classical exception; 7th houses reasonable</td><td>Families commonly proceed. The low number was one flag, and the flag was set aside by the tradition's own rules</td></tr>
            <tr><td>Score low mainly on a Gana clash, with strong Graha Maitri and supportive charts</td><td>Commonly proceeded with, on an astrologer's reading — a judgement call, openly</td></tr>
            <tr><td>Score low, spread across many kootas, no single dosha to cancel, charts otherwise supportive</td><td>A genuinely weak guna picture; many families still proceed on the strength of the full charts and the couple themselves — the score is one input, not the decision</td></tr>
            <tr><td>Score low with an <strong>uncancelled</strong> Nadi or Bhakoot dosha and afflicted 7th houses</td><td>The case tradition treats most cautiously. This is where families traditionally pause, take a second reading, or decide not to proceed</td></tr>
            <tr><td>Birth details uncertain (time approximate, date from memory)</td><td>Fix the details first — a rectified or corrected time can change the score itself, before any of the above</td></tr>
          </tbody>
        </table>
        <p>No row of this table is a guarantee, in either direction. It summarises how the tradition itself reads these situations; the decision belongs to the couple and their families.</p>

        <h2>What not to do with a below-18 score</h2>
        <ul>
          <li><strong>Do not decide on the total alone</strong> — the whole point of the breakdown is that one number hides where the points went.</li>
          <li><strong>Do not shop for a tool that gives a higher score.</strong> Different tools apply cancellations differently, so totals vary; a friendlier display is not a better match.</li>
          <li><strong>Do not accept a remedy as a fix-all.</strong> Where a dosha is genuinely uncancelled, astrologers may suggest traditional remedies; no remedy changes the score, and none can honestly be promised to guarantee an outcome. If you choose to follow one, let it be for peace of mind, with that understanding.</li>
          <li><strong>Do not hide the report from the other family</strong> and hope the subject goes away — the checks above are the tradition's own way of handling exactly this situation, and they work openly.</li>
        </ul>

        <h2>FAQ</h2>

        <h3>Gun milan below 18 — can we marry?</h3>
        <p>Traditionally, yes, it is possible — the score is a threshold for the guna count, not a verdict on the marriage. Check first whether the low score comes from a Nadi or Bhakoot zero that is cancelled under the classical exceptions, and have both full charts (especially the 7th house and Manglik) read before deciding.</p>

        <h3>Kundli matching score less than 18 — what to do?</h3>
        <p>In order: verify both birth times and that the details were entered correctly; find which koota took the points; check that koota's cancellations (Nadi and Bhakoot have classical exceptions); then have the 7th house, Manglik status and Navamsa read in both charts. Decide on all of that together, not on the number.</p>

        <h3>Is 17 gun milan acceptable?</h3>
        <p>17 is just below the traditional minimum, and it is read the same way as any below-18 score: the breakdown and cancellations decide. A 17 with a cancelled Nadi dosha is a different case from a 17 that is thin everywhere.</p>

        <h3>Can Nadi dosha be cancelled?</h3>
        <p>Yes, under specific classical exceptions — most consistently: the same nakshatra in different padas, the same nakshatra in different Moon signs, or the same Moon sign with different nakshatras. If none applies, the dosha stands in the traditional reading.</p>

        <h3>We scored below 18 but both families want to proceed. Is that common?</h3>
        <p>Yes. Published guidance notes that families regularly proceed after the cancellation and full-chart checks come back supportive — and also that some couples with high scores struggle. The score is one traditional input into a decision that also belongs to the two people involved.</p>

        <h3>Does a low score mean the marriage will fail?</h3>
        <p>No. No published, responsible source treats the guna score as a prediction of an individual marriage's outcome. It is a traditional compatibility checklist based only on the two Moon positions at birth.</p>

        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> work the steps in order — verify the birth details, read the breakdown in <a href="/kundli-matching-score-meaning">Kundli Matching Score Meaning</a>, then check <a href="/nadi-dosha-meaning-cancellation">Nadi Dosha</a> and <a href="/bhakoot-dosha-meaning">Bhakoot Dosha</a> if those kootas are your zeros. For each partner's own chart, our free <a href="/">Kundli Yog Calculator</a> shows which yogas the chart carries — one part of the full-chart picture an astrologer will weigh alongside the score.</p>
        <p><em>One honest note about this site: kundliyogcalculator.com's homepage tool is a Kundli <strong>Yog</strong> Calculator — it analyses yogas in a single chart. This site does not run gun milan matching, and nothing on this page should be read as this site scoring or clearing a match: the checks above are the traditional method, for use with your matching report and, where the score is low, with an astrologer you trust.</em></p>
      </article>
`;
