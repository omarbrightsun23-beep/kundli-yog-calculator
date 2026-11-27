// Nadi Dosha: Meaning and Cancellation — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/NadiDoshaArticle.tsx (in-app article view).

export const NADI_DOSHA_PATH = '/nadi-dosha-meaning-cancellation';
export const NADI_DOSHA_TITLE =
  'Nadi Dosha: What a 0 in Nadi Means, and When It Is Cancelled';
export const NADI_DOSHA_DESCRIPTION =
  'Nadi dosha in kundli matching: what a Nadi score of 0 means, the three nadis and their nakshatras, and the full cancellation rules that can set it aside.';
export const NADI_DOSHA_HEADING =
  'Nadi Dosha: What a 0 in Nadi Means, and When It Is Cancelled';

export const NADI_DOSHA_HERO_IMAGE = {
  src: '/images/nadi-dosha-moon-stars-temple-night.webp',
  alt: 'Full moon and stars over an ancient temple at night — the Moon\'s nakshatra decides the nadi in kundli matching',
  width: 1200,
  height: 800
};

export const NADI_DOSHA_CONTENT_HTML = `
      <article>
        <p><strong>The short answer:</strong> Nadi is the biggest of the eight Ashtakoota tests in kundli matching — <strong>8 of the 36 gun milan points</strong>. Every birth nakshatra belongs to one of three nadis: <strong>Adi (Vata), Madhya (Pitta) or Antya (Kapha)</strong>. If both partners' nakshatras fall in the <em>same</em> nadi, Nadi scores <strong>0 of 8</strong> and the match is said to carry Nadi dosha. If the nadis are different, Nadi scores the full 8. But a 0 is not the end of the reading: the classical texts themselves list cancellations — most importantly, <strong>the same nakshatra in different padas, and the same Moon sign (rashi) with different nakshatras</strong> — under which the dosha is treated as cancelled. This page gives the full nakshatra-to-nadi table, what the dosha is traditionally believed to affect, and every published cancellation rule, with the disagreements between sources marked honestly.</p>
        <img src="/images/nadi-dosha-moon-stars-temple-night.webp" alt="Full moon and stars over an ancient temple at night — the Moon's nakshatra decides the nadi in kundli matching" width="1200" height="800" decoding="async">
        <p><em>Last updated: November 2026</em></p>
        <p>Nadi and Bhakoot together carry 15 of the 36 points, which is why a single zero here frightens families more than any other line in a matching report. If you have just received a total score and want to understand what it means overall, start with our guide to <a href="/kundli-matching-score-meaning">kundli matching score meaning</a> — this page goes deep on the one koota that causes the most panic.</p>
        <h2>Where Nadi sits in gun milan</h2>
        <p>Gun milan (Ashtakoota milan) compares the bride's and groom's Moon charts across eight tests — Varna (1 point), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) and Nadi (8). Nadi is last and heaviest. It is read entirely from the <strong>janma nakshatra</strong> — the nakshatra the Moon occupied at each person's birth. Nothing else in the chart changes your nadi: not your lagna, not your Sun sign, not your name.</p>
        <p>That also means Nadi is all-or-nothing. There is no partial score. Two different nadis give 8; the same nadi gives 0. A couple can match beautifully on the other seven kootas and still lose more than a fifth of the total on this one line — which is exactly why the cancellation rules matter, and why they deserve a full page rather than the single paragraph most matching pages give them.</p>
        <h2>The three nadis — and which nakshatras fall in each</h2>
        <img src="/images/three-nadis-celestial-channels-artwork.webp" alt="Artwork of three glowing celestial channels flowing through a starry sky — Adi, Madhya and Antya, the three nadis of the 27 nakshatras" width="1200" height="1800" loading="lazy" decoding="async">
        <p>The word <em>nadi</em> means a channel or pulse. The three nadis borrow their names and natures from Ayurveda's three doshas: Adi is linked with <strong>Vata</strong> (air, movement), Madhya with <strong>Pitta</strong> (fire, heat, metabolism) and Antya with <strong>Kapha</strong> (water, structure, steadiness). The traditional idea behind the test is constitutional: two partners of the <em>same</em> constitution are believed to amplify the same imbalance, while different constitutions balance each other. Whether or not you accept that reasoning, it is the logic the scoring follows.</p>
        <p>Each nadi holds exactly nine of the 27 nakshatras. The assignment runs in a zigzag — Adi, Madhya, Antya, then Antya, Madhya, Adi — and repeats, which is why neighbouring stars sometimes share a nadi (Krittika and Rohini are both Antya, for example). The table below is the standard list, and it is one of the few things in this subject on which every published source we checked agrees, name for name:</p>
        <table>
          <thead>
            <tr><th>Nadi</th><th>Ayurvedic link</th><th>Its 9 nakshatras</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Adi</strong></td><td>Vata</td><td>Ashwini, Ardra, Punarvasu, Uttara Phalguni, Hasta, Jyeshtha, Mula, Shatabhisha, Purva Bhadrapada</td></tr>
            <tr><td><strong>Madhya</strong></td><td>Pitta</td><td>Bharani, Mrigashira, Pushya, Purva Phalguni, Chitra, Anuradha, Purva Ashadha, Dhanishtha, Uttara Bhadrapada</td></tr>
            <tr><td><strong>Antya</strong></td><td>Kapha</td><td>Krittika, Rohini, Ashlesha, Magha, Swati, Vishakha, Uttara Ashadha, Shravana, Revati</td></tr>
          </tbody>
        </table>
        <p><strong>How to find your own nadi:</strong> find the nakshatra of your Moon at birth (any kundli shows it, usually next to the Moon sign), then look it up in the table. Do the same for your partner. Same row = Nadi 0. Different rows = Nadi 8.</p>
        <p>A worked example: a groom born with the Moon in <strong>Hasta</strong> (Adi) and a bride born with the Moon in <strong>Chitra</strong> (Madhya) have different nadis — full 8 points, no dosha, nothing more to check. A groom in <strong>Ashwini</strong> (Adi) and a bride in <strong>Punarvasu</strong> (Adi) share a nadi — 0 points, Nadi dosha on paper, and the cancellation checks below become the whole question.</p>
        <h2>Why the same nadi scores 0</h2>
        <p>The scoring rule itself is mechanical, and <em>Muhurta Chintamani</em>, the classical muhurta text most North Indian matching follows, states the dosha in its marriage chapter (verse 34 in the editions our sources cite): marriage between two people of the same nadi is inauspicious. The same verse singles out the <strong>Madhya–Madhya</strong> pairing with stronger language than the other two — a point several modern commentaries repeat, and one reason Madhya Nadi dosha is often described as the most serious of the three. (Not every modern page agrees even on this: at least one widely read guide calls <em>Adi</em> the most severe. We flag the disagreement in the working notes; the classical verse our sources quote points to Madhya.)</p>
        <h2>What Nadi dosha is traditionally believed to affect</h2>
        <p>Read these as what the tradition <em>says</em>, not as predictions — no koota decides a marriage, and the classical authors themselves surrounded this dosha with exceptions. Across the classical verses as quoted by modern sources, and the standard modern summaries, an uncancelled Nadi dosha is traditionally associated with:</p>
        <ul>
          <li><strong>Health of the couple</strong> — Nadi is the koota assigned to health and constitution in the Ashtakoota scheme, so its zero is read first as a health warning.</li>
          <li><strong>Children (progeny)</strong> — difficulty conceiving, or health concerns for children, is the effect named most often after the couple's own health. This is the association that makes Nadi the most feared koota for families.</li>
          <li><strong>Marital harmony</strong> — recurring conflict, friction and, in the strongest classical language, separation.</li>
        </ul>
        <p>The older verses grade the three pairings differently — the versions quoted in the research literature attribute separation to Adi–Adi, the gravest outcome to Madhya–Madhya, and a miserable married life to Antya–Antya, with Vasishtha's version differing from Varahamihira's on which partner is affected. Modern summaries soften this into per-nadi themes: Adi pairings with nervous-system and early-marriage friction, Madhya pairings with intensity and ego clashes, Antya pairings with slowness, lethargy and children's health. Treat all of this as the tradition's vocabulary for "check this carefully", not as a verdict on any real couple — and note that one traditional framing (from the Vasishtha Samhita, as quoted by our sources) gives Nadi dosha its <em>primary</em> weight for Brahmin matches, with Bhakoot, Gana and Varna carrying the primary weight for other varnas. Many modern astrologers do not apply that distinction, but it is part of the published record.</p>
        <h2>The cancellation rules — when a Nadi 0 is set aside</h2>
        <p>This is the section most people arrive for. The cancellations are not modern inventions to make couples feel better: the core three appear in the same classical literature that defines the dosha (<em>Muhurta Chintamani</em> verse 36 and <em>Muhurta Martanda</em>, as cited by our sources). Check them in order.</p>
        <h3>The big three (agreed by every source we checked)</h3>
        <table>
          <thead>
            <tr><th>#</th><th>Cancellation</th><th>What it means in practice</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Same nakshatra, different pada (charana)</strong></td><td>Both Moons are in the same star — say, both in Rohini — but in different quarters of it (one in pada 1, the other in pada 3). Each nakshatra has 4 padas, and a different pada means a different navamsha placement, which the texts treat as a different enough signature to cancel the dosha.</td></tr>
            <tr><td>2</td><td><strong>Same nakshatra, different rashi</strong></td><td>Both Moons are in the same star, but the star straddles a sign boundary, so one Moon sits in one Moon sign and the other in the next. Nine nakshatras straddle two signs — Krittika, for instance, is pada 1 in Aries and padas 2–4 in Taurus. This is really a special case of rule 1 (the padas necessarily differ), and some sources list it separately, some fold it into rule 1.</td></tr>
            <tr><td>3</td><td><strong>Same rashi, different nakshatra</strong></td><td>Both Moons are in the same Moon sign, but in two different nakshatras of that sign — and, for the dosha to have arisen at all, those two nakshatras must be of the same nadi. This can only happen in six signs, listed in the next table.</td></tr>
          </tbody>
        </table>
        <p>Rule 3 is narrower than it first sounds. Most Moon signs contain parts of two or three nakshatras, but the two stars must be <em>same-nadi</em> stars for a Nadi 0 to exist in the first place. The six sign-pairs where that is possible:</p>
        <table>
          <thead>
            <tr><th>Both Moons in</th><th>The two nakshatras</th><th>Nadi</th></tr>
          </thead>
          <tbody>
            <tr><td>Taurus (Vrishabha)</td><td>Krittika (padas 2–4) and Rohini</td><td>Antya</td></tr>
            <tr><td>Gemini (Mithuna)</td><td>Ardra and Punarvasu (padas 1–3)</td><td>Adi</td></tr>
            <tr><td>Virgo (Kanya)</td><td>Uttara Phalguni (padas 2–4) and Hasta</td><td>Adi</td></tr>
            <tr><td>Libra (Tula)</td><td>Swati and Vishakha (padas 1–3)</td><td>Antya</td></tr>
            <tr><td>Capricorn (Makara)</td><td>Uttara Ashadha (padas 2–4) and Shravana</td><td>Antya</td></tr>
            <tr><td>Aquarius (Kumbha)</td><td>Shatabhisha and Purva Bhadrapada (padas 1–3)</td><td>Adi</td></tr>
          </tbody>
        </table>
        <p><strong>Worked example of a cancellation:</strong> the groom's Moon is in Taurus in <strong>Krittika pada 3</strong>; the bride's Moon is in Taurus in <strong>Rohini pada 2</strong>. Both nakshatras are Antya, so the raw Nadi score is 0. But both Moons share the same rashi with different nakshatras — rule 3 applies, and the dosha is traditionally treated as cancelled.</p>
        <p><strong>Worked example of no cancellation:</strong> the groom's Moon is in Aries in <strong>Ashwini</strong> (Adi) and the bride's Moon is in Gemini in <strong>Ardra</strong> (Adi). Same nadi, so 0 — but different nakshatra <em>and</em> different rashi, no shared sign, no shared star. None of the big three applies. (One source we found claims that "entirely different nakshatra and rashi" itself dissolves the dosha; that claim contradicts the big-three logic — under it, almost every same-nadi pair would be cancelled and the dosha would barely exist — so we do <strong>not</strong> present it as a rule. It is flagged in the working notes.)</p>
        <h3>The wider published exceptions (real, but less universally applied)</h3>
        <p>Beyond the big three, the published literature lists further exceptions. They appear in multiple sources, but not in all, and different matching tools apply different subsets — which is one reason two websites can give the same couple different answers.</p>
        <ul>
          <li><strong>Same rashi lord for both Moon signs.</strong> If the two Moon signs are different but ruled by the same planet (Aries and Scorpio, both Mars; Taurus and Libra, both Venus; and so on), AstroSage lists the dosha as nullified. Some classical compilations state a related rule for Nadi via the <em>Muhurta Ganapati</em> verse quoted by Online Jyotish: the dosha is cancelled when the two Moon-sign lords are <strong>mutual friends or equals</strong>, or when the navamsha lords are friendly and strong. Treat these lord-based rules as a second tier: genuinely published and classically sourced, but not applied by every calculator.</li>
          <li><strong>The exempt nakshatras.</strong> A traditional exception attributed to the Narada Samhita and the Piyushadhara commentary names specific nakshatras in which same-nadi pairing is said not to create the dosha: <strong>Rohini, Ardra, Magha, Vishakha, Pushya, Shravana, Bharani and Uttara Bhadrapada</strong>. ⚠️ The lists disagree at the edges — some versions add Mrigashira, Krittika or Revati, and the lists run to eight, nine or more names depending on the source. The eight above are the ones two independent sources give identically; if your star is on a longer list you found elsewhere, ask the astrologer or tool which list it is applying.</li>
          <li><strong>Nadi Paad Vedha.</strong> Some practitioners add a further check — whether the two Moons stand in a <em>vedha</em> (obstruction) relationship by pada. Where there is no paad vedha, some published astrologer answers treat the dosha as cancelled even outside the big three. This is a practitioner-level refinement, not a rule the standard texts state in the same breath as the big three, so we record it here as a published practice rather than a settled rule.</li>
        </ul>
        <h3>Does a cancellation give the 8 points back?</h3>
        <p>Here the sources genuinely split, and it changes your total — so we will not smooth it over. Some calculators (Kaala Panchang and Sri Mandir's engine, in our sources) <strong>restore the full 8 points</strong> when a big-three exception applies. At least one other careful source (Nidarshana Vedh) keeps the Nadi row at <strong>0 of 8</strong> and writes "present but cancelled" beside it, leaving the total unchanged. Both approaches agree on the traditional reading — <em>the dosha does not count against the match</em> — they differ only in the arithmetic display. When you compare two reports, check which convention each uses before you compare totals.</p>
        <h2>What to do if your Nadi score is 0</h2>
        <img src="/images/couple-moon-nakshatra-night-sky.webp" alt="A couple in traditional dress looking at the full moon and stars together — checking a Nadi dosha result before deciding" width="1200" height="800" loading="lazy" decoding="async">
        <ol>
          <li><strong>Confirm the inputs.</strong> Nadi depends on the exact Moon position, so a wrong birth time can put the Moon in the wrong pada — or even the wrong nakshatra — and manufacture a dosha that is not there. If either birth time is approximate, fix that first.</li>
          <li><strong>Run the big three, in order.</strong> Same star? Compare padas, then signs. Same sign? Compare stars against the six-sign table above.</li>
          <li><strong>Then the wider exceptions.</strong> Same or friendly rashi lords; an exempt nakshatra on both sides.</li>
          <li><strong>Read the total with the cancellation in mind.</strong> A match that scores, say, 26 of 36 with a <em>cancelled</em> Nadi zero is a very different picture from 26 with an active one. Our guide to <a href="/gun-milan-below-18">gun milan below 18</a> walks through how to weigh a low total, and the <a href="/kundli-matching-score-meaning">score meaning guide</a> explains every band.</li>
          <li><strong>Look at the whole charts, not one koota.</strong> The 7th house and its lord, Venus and Jupiter, and the navamsha (D9) chart all carry marriage weight that gun milan does not measure. You can check what combinations each chart carries with our free <a href="/">Kundli Yog Calculator</a> — it analyses the yogas in a single chart (please note: it is a yoga calculator, not a matching tool; the matching checks on this page you work through from the two Moon positions, as shown above).</li>
        </ol>
        <h2>FAQ</h2>
        <h3>What is nadi dosha in kundli matching?</h3>
        <p>It is the condition where both partners' birth nakshatras belong to the same nadi — Adi, Madhya or Antya. The Nadi koota then scores 0 of its 8 points, the largest single loss in gun milan.</p>
        <h3>Is nadi score 0 in gun milan a reason to reject a match?</h3>
        <p>Not on its own. First check the cancellations: same nakshatra in different padas, or the same Moon sign with different nakshatras, both cancel the dosha in the classical rules. Even an uncancelled zero is one koota of eight — astrologers weigh it with the total score and the full charts.</p>
        <h3>What is nadi dosha cancellation?</h3>
        <p>The classical exceptions under which a same-nadi zero is set aside. The three agreed ones are: same nakshatra, different pada; same nakshatra, different rashi; and same rashi, different nakshatra. Wider published exceptions include same or friendly Moon-sign lords and a list of exempt nakshatras.</p>
        <h3>Which nadi is the most serious in nadi dosha?</h3>
        <p>The classical verse most sources quote (Muhurta Chintamani 34) singles out Madhya–Madhya as the most serious. Some modern guides name Adi instead — the sources disagree, and either way a cancellation, if one applies, sets the dosha aside regardless of which nadi it is.</p>
        <h3>Can nadi dosha be cancelled if both have the same nakshatra?</h3>
        <p>Yes — that is the commonest cancellation of all. If the padas differ, or the shared nakshatra falls in two different rashis for the two partners, the dosha is treated as cancelled.</p>
        <h3>We have the same rashi but different nakshatra. Is nadi dosha cancelled?</h3>
        <p>If your two nakshatras are of the same nadi — which is the only way a Nadi 0 arises in one sign — then yes, this is cancellation rule 3. It can only occur in Taurus, Gemini, Virgo, Libra, Capricorn or Aquarius, with the star pairs listed in the table on this page.</p>
        <h3>Does a cancelled nadi dosha give back the 8 points?</h3>
        <p>It depends on the calculator. Some tools restore the full 8 points; others keep the row at 0 and mark the dosha "present but cancelled". The traditional reading is the same — the dosha does not count — but the displayed total differs, so check the convention before comparing two reports.</p>
        <h3>How can I check my nadi?</h3>
        <p>Find your Moon's nakshatra in your kundli and look it up in the three-nadi table on this page. Ashwini, Ardra, Punarvasu, Uttara Phalguni, Hasta, Jyeshtha, Mula, Shatabhisha and Purva Bhadrapada are Adi; Bharani, Mrigashira, Pushya, Purva Phalguni, Chitra, Anuradha, Purva Ashadha, Dhanishtha and Uttara Bhadrapada are Madhya; Krittika, Rohini, Ashlesha, Magha, Swati, Vishakha, Uttara Ashadha, Shravana and Revati are Antya.</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> if Nadi is not your only zero, read what a 0 in the second-biggest koota means in our Bhakoot dosha guide, check your overall band in the <a href="/kundli-matching-score-meaning">kundli matching score meaning</a> guide, and run each chart through the free <a href="/">Kundli Yog Calculator</a> to see the yogas it carries.</p>
      </article>
`;
