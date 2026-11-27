// Bhakoot Dosha: Meaning — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/BhakootDoshaArticle.tsx (in-app article view).

export const BHAKOOT_DOSHA_PATH = '/bhakoot-dosha-meaning';
export const BHAKOOT_DOSHA_TITLE =
  'Bhakoot Dosha: What 0 in Bhakoot Means (6/8, 9/5, 12/8 Explained)';
export const BHAKOOT_DOSHA_DESCRIPTION =
  'Bhakoot dosha in kundli matching: what a Bhakoot score of 0 means, the 6/8, 9/5 and 12/8 Moon-sign pairs explained, and the cancellation rules that apply.';
export const BHAKOOT_DOSHA_HEADING =
  'Bhakoot Dosha: What 0 in Bhakoot Means (6/8, 9/5, 12/8 Explained)';

export const BHAKOOT_DOSHA_HERO_IMAGE = {
  src: '/images/bhakoot-dosha-two-moons-zodiac-wheel.webp',
  alt: 'Two moons on opposite sides of a zodiac wheel over temple rooftops — Bhakoot compares the distance between the two Moon signs',
  width: 1200,
  height: 800
};

export const BHAKOOT_DOSHA_CONTENT_HTML = `
      <article>
        <p><strong>The short answer:</strong> Bhakoot is the second-biggest test in kundli matching — <strong>7 of the 36 gun milan points</strong> — and it looks at one thing only: the distance between the two partners' <strong>Moon signs (rashis)</strong>. Count from one partner's Moon sign to the other's, then count back. If the pair comes out <strong>6/8 (Shadashtaka), 9/5 (Nav Pancham) or 12/8 — written 2/12 (Dwi Dwadasha)</strong> — Bhakoot scores <strong>0 of 7</strong> and the match is said to carry Bhakoot dosha. Every other pairing — same sign (1/1), 3/11, 4/10 or opposite signs (7/7) — scores the full 7. There is no middle score. And as with Nadi, the classical texts list cancellations: a 0 is set aside when the two Moon signs <strong>share the same lord</strong> or their lords are <strong>mutual friends</strong>. This page explains each of the three dosha combinations one by one — what the pair means, what it is traditionally believed to affect, and exactly which pairs the cancellation rules rescue.</p>
        <img src="/images/bhakoot-dosha-two-moons-zodiac-wheel.webp" alt="Two moons on opposite sides of a zodiac wheel over temple rooftops — Bhakoot compares the distance between the two Moon signs" width="1200" height="800" decoding="async">
        <p><em>Last updated: November 2026</em></p>
        <p>Bhakoot and Nadi together carry 15 of the 36 points — over 40% of the whole score — which is why these two zeros decide so many matching reports. If you are reading a full result, our <a href="/kundli-matching-score-meaning">kundli matching score meaning</a> guide explains every score band; this page is the deep dive on Bhakoot alone, and its companion covers <a href="/nadi-dosha-meaning-cancellation">Nadi dosha and its cancellations</a>.</p>
        <h2>How Bhakoot is counted</h2>
        <img src="/images/bhakoot-rashi-chart-brass-lamp-study.webp" alt="A brass astrolabe and palm-leaf star chart by oil-lamp light — the traditional tools for counting Moon-sign distance in Bhakoot" width="1200" height="800" loading="lazy" decoding="async">
        <p>You need only two facts: each partner's Moon sign. Then:</p>
        <ol>
          <li><strong>Count forward</strong> from partner A's Moon sign to partner B's Moon sign, counting A's sign itself as 1.</li>
          <li><strong>Count forward again</strong>, this time from B's sign back to A's.</li>
          <li>Unless both Moons are in the same sign, <strong>the two numbers always add up to 14</strong> — a quick check that you have counted correctly.</li>
        </ol>
        <p><strong>Worked example:</strong> the groom's Moon is in Leo and the bride's Moon is in Capricorn. From Leo: Leo 1, Virgo 2, Libra 3, Scorpio 4, Sagittarius 5, Capricorn 6 — her sign is <strong>6th</strong> from his. From Capricorn back to Leo: Capricorn 1, Aquarius 2, Pisces 3, Aries 4, Taurus 5, Gemini 6, Cancer 7, Leo 8 — his sign is <strong>8th</strong> from hers. 6 + 8 = 14 ✓. This is a 6/8 pair: Bhakoot 0.</p>
        <p>The full scoring table has only seven possible outcomes:</p>
        <table>
          <thead>
            <tr><th>Moon-sign relationship</th><th>Traditional name</th><th>Bhakoot points</th></tr>
          </thead>
          <tbody>
            <tr><td>1/1 (same sign)</td><td>—</td><td>7</td></tr>
            <tr><td>2/12</td><td><strong>Dwi Dwadasha</strong></td><td><strong>0 — dosha</strong></td></tr>
            <tr><td>3/11</td><td>—</td><td>7</td></tr>
            <tr><td>4/10</td><td>—</td><td>7</td></tr>
            <tr><td>5/9</td><td><strong>Nav Pancham</strong></td><td><strong>0 — dosha</strong></td></tr>
            <tr><td>6/8</td><td><strong>Shadashtaka</strong></td><td><strong>0 — dosha</strong></td></tr>
            <tr><td>7/7 (opposite signs)</td><td>—</td><td>7</td></tr>
          </tbody>
        </table>
        <p>One honesty note before we go further: this table is the standard one, published identically by the great majority of sources we checked. A single source we found scores the table differently (it gives 5/9 the full 7 and 3/11 a zero). We follow the majority and the classical verse behind it, and we flag the outlier in the working notes rather than hide it — if a calculator ever gives you a different Bhakoot result for a 5/9 or 3/11 pair, that difference of convention is probably why.</p>
        <h2>The three dosha combinations, one by one</h2>
        <p>The classical source, <em>Muhurta Chintamani</em> (marriage chapter, verse 31 in the editions our sources cite), attaches a different traditional concern to each pair. We give the verse's own associations first — they are stated in strong old language — and then the softer form in which modern astrologers usually discuss them. Read both as what the tradition says, not as a forecast for any couple: a published field study of 200 married couples with these combinations, carried in an astrological research journal, found their reported married life was generally good, which is a fair reminder that one koota is one input among many.</p>
        <h3>6/8 — Shadashtaka: the sixth-and-eighth pair</h3>
        <p><strong>How it forms:</strong> one partner's Moon sign is 6th from the other's, and therefore 8th counting back. Example pairs: Aries–Virgo, Leo–Capricorn, Taurus–Sagittarius.</p>
        <p><strong>What the tradition associates with it:</strong> the 6th house signifies conflict, illness and opposition, and the 8th signifies sudden upheaval — so this pair carries the strongest language of the three. The classical verse associates 6/8 with danger to life and health; modern summaries discuss it in terms of friction and misunderstanding, health concerns for one or both partners, and a feeling of working against each other. It is generally treated as the most serious of the three Bhakoot combinations.</p>
        <p><strong>Cancellations that apply:</strong> two of the most famous cancelled pairs in all of matching are 6/8 pairs — <strong>Aries–Scorpio</strong> (both ruled by Mars) and <strong>Taurus–Libra</strong> (both ruled by Venus) are cancelled by the same-lord rule below, and pairs whose lords are mutual friends (for example Leo–Pisces, Sun and Jupiter) are cancelled by the friendship rule. What remains genuinely uncancelled is the 6/8 pair whose lords are neither the same nor friends — Aries–Virgo (Mars and Mercury) is the standard example.</p>
        <h3>9/5 — Nav Pancham: the ninth-and-fifth pair</h3>
        <p><strong>How it forms:</strong> one Moon sign is 5th from the other, and 9th counting back. Example pairs: Aries–Sagittarius, Leo–Aries, Gemini–Libra. (Written 9/5 or 5/9 depending on which partner you count from — it is the same pair.)</p>
        <p><strong>What the tradition associates with it:</strong> the 5th house governs children and the 9th governs fortune and dharma, and the classical verse associates this pair with <strong>loss or delay of progeny</strong>. Modern summaries add differences of belief and outlook, and disagreements over children's upbringing, and generally treat Nav Pancham as the <strong>mildest</strong> of the three — a concern mainly about children and shared direction, not about the couple's bond itself.</p>
        <p><strong>An honest complication:</strong> the 5/9 relationship is a trine relationship, which most of Vedic astrology considers harmonious, and the research literature quotes a traditional statement that in one direction — the bride's sign 5th from the groom's, the groom's 9th from the bride's — the pairing is actually spoken of favourably for children. Practice varies: most matching software scores every 5/9 pair 0 regardless of direction, while some astrologers read the direction. We report both because both are genuinely published; if your pair is 5/9, this is worth one direct question to whoever reads your charts.</p>
        <h3>12/8 — no: 2/12 — Dwi Dwadasha: the second-and-twelfth pair</h3>
        <p><strong>How it forms:</strong> the two Moon signs are next to each other — one is 2nd from the other and 12th counting back. Example pairs: Aries–Taurus, Taurus–Gemini, Capricorn–Aquarius. (You will see this pair written 12/8 in some article titles and searches; that is a mix-up with the 6/8 numbers. The pair itself is <strong>2 and 12</strong> — second and twelfth.)</p>
        <p><strong>What the tradition associates with it:</strong> the 2nd house governs family wealth and the 12th governs expenditure and loss, and the classical verse associates this pair with <strong>poverty</strong> — in modern language, financial instability: expenses that outrun income, difficulty accumulating, and stress over resources. Of the three, this is the pair whose traditional concern is money rather than health or children.</p>
        <p><strong>Cancellations that apply:</strong> <strong>Capricorn–Aquarius</strong> is 2/12 and both signs are ruled by Saturn, so the same-lord rule cancels it. Neighbouring-sign pairs whose lords are mutual friends are likewise rescued by the friendship rule.</p>
        <h2>The cancellation rules — when a Bhakoot 0 is set aside</h2>
        <p>The cancellations sit in the verses immediately after the one that defines the dosha (<em>Muhurta Chintamani</em> verses 32–33, under a heading that translates as "the removal of bad Bhakoot"). They are chart conditions, not rituals — the text prescribes no ceremony for Bhakoot; it simply withdraws the dosha when the chart conditions are met.</p>
        <p><strong>Rule 1 — the same lord (ekadhipatya).</strong> If both Moon signs are ruled by the same planet, the dosha is cancelled. Only three dosha pairs can qualify, and all three do:</p>
        <table>
          <thead>
            <tr><th>Dosha pair</th><th>Relationship</th><th>Shared lord</th></tr>
          </thead>
          <tbody>
            <tr><td>Aries – Scorpio</td><td>6/8</td><td>Mars</td></tr>
            <tr><td>Taurus – Libra</td><td>6/8</td><td>Venus</td></tr>
            <tr><td>Capricorn – Aquarius</td><td>2/12</td><td>Saturn</td></tr>
          </tbody>
        </table>
        <p>(The other two same-lord sign pairs — Gemini–Virgo and Sagittarius–Pisces — sit 4/10 from each other and score 7 anyway, so they never need the rule.)</p>
        <p><strong>Rule 2 — mutual friendly lords.</strong> If the two Moon-sign lords are <strong>natural friends of each other — in both directions</strong> — the dosha is cancelled. The "both directions" detail matters: planetary friendship is not always mutual. The Moon counts Jupiter as a neutral while Jupiter counts the Moon as a friend, so *<em>Cancer–Sagittarius (a 6/8 pair) is </em>not<em> cancelled</em>* by this rule, even though one side of the friendship exists. Genuine mutual-friend examples that do cancel include Leo–Pisces (Sun–Jupiter) and Aries–Pisces (Mars–Jupiter).</p>
        <p><strong>Rule 3 — the wider verse conditions.</strong> Verse 32, as published in the sources we checked, adds: the two <strong>navamsha lords</strong> being mutual friends or strong, and <strong>tara shuddhi</strong> (a clean Tara count between the birth stars). These are applied less uniformly by calculators than rules 1 and 2.</p>
        <p><strong>The attached condition — Nadi.</strong> The Piyushadhara commentary on the cancellation verse, as read by two of our sources, attaches a condition to these cancellations: <strong>they hold when Nadi is clean</strong> — that is, when the couple does not also carry an uncancelled Nadi dosha. Not every source repeats this condition, and not every calculator applies it; we state it because two independent sources publish it and it can change the answer for a couple who has both zeros. If both your Nadi and Bhakoot are 0, ask specifically whether the reader you consult applies the Nadi condition.</p>
        <p><strong>How much difference do the cancellations make?</strong> A great deal. One source counts 17 of the 36 possible Bhakoot dosha sign-pairs as carrying same or friendly lords; another, counting at pada level through its matching engine, found just under half of all Bhakoot dosha cases cleared by the classical exemptions. Either way, a Bhakoot 0 that nobody has checked against rules 1 and 2 is an unfinished reading, not a final one.</p>
        <h2>Bhakoot next to Nadi: reading the two big zeros together</h2>
        <table>
          <thead>
            <tr><th></th><th>Nadi</th><th>Bhakoot</th></tr>
          </thead>
          <tbody>
            <tr><td>Points</td><td>8 of 36</td><td>7 of 36</td></tr>
            <tr><td>Read from</td><td>Birth nakshatra (Moon's star)</td><td>Moon sign (rashi)</td></tr>
            <tr><td>Zero when</td><td>Both nakshatras in the same nadi</td><td>Moon signs are 6/8, 9/5 or 2/12 apart</td></tr>
            <tr><td>Main cancellations</td><td>Same star/different pada; same sign/different star</td><td>Same rashi lord; mutual friendly lords</td></tr>
          </tbody>
        </table>
        <p>A couple can have either zero, both, or neither. Because the Bhakoot cancellations may be conditioned on Nadi being clean (see above), the two should always be read together — the full working is in our <a href="/nadi-dosha-meaning-cancellation">Nadi dosha guide</a>. And a low total built from these zeros belongs in context: the <a href="/kundli-matching-score-meaning">score meaning guide</a> shows what each total band is traditionally taken to mean.</p>
        <h2>What to do if your Bhakoot score is 0</h2>
        <img src="/images/couple-temple-steps-dawn-marriage.webp" alt="A couple in traditional dress on temple steps at dawn — a Bhakoot zero is a check to work through, not a verdict" width="1200" height="800" loading="lazy" decoding="async">
        <ol>
          <li><strong>Name your exact pair.</strong> 6/8, 9/5 or 2/12 — the three carry different traditional concerns and different cancellation chances.</li>
          <li><strong>Check the lords.</strong> Same lord? Cancelled. Mutual friends? Cancelled. One-way friendship or neutral/enemy lords? Not cancelled by rules 1–2.</li>
          <li><strong>Check Nadi alongside.</strong> If Nadi is also 0 and uncancelled, the stricter reading questions whether the Bhakoot cancellation holds — get both readings stated openly rather than accepting a single unexplained verdict.</li>
          <li><strong>Weigh the whole match.</strong> The total score, the 7th house and its lord in both charts, and the navamsha chart all sit outside this one koota. You can explore what combinations each individual chart carries with our free <a href="/">Kundli Yog Calculator</a> — it analyses yogas in a single chart (please note: it is a yoga calculator, not a matching tool; the Bhakoot count itself you can work through by hand from the two Moon signs, exactly as shown on this page).</li>
        </ol>
        <h2>FAQ</h2>
        <h3>What is bhakoot dosha in kundli matching?</h3>
        <p>It is the condition where the two partners' Moon signs stand 6/8, 9/5 or 2/12 from each other. The Bhakoot koota then scores 0 of its 7 points in gun milan.</p>
        <h3>What does bhakoot score 0 meaning actually change?</h3>
        <p>It removes 7 of the 36 points and flags the traditional concern attached to your specific pair — health and friction for 6/8, children for 9/5, finances for 2/12 — unless a cancellation applies. It is one koota of eight, not a verdict on the match.</p>
        <h3>Which is the worst bhakoot dosha — 6/8, 9/5 or 12/8?</h3>
        <p>6/8 (Shadashtaka) is traditionally treated as the most serious, and 9/5 (Nav Pancham) as the mildest. The third pair is correctly written 2/12 (Dwi Dwadasha), not 12/8 — it concerns finances. In all three cases, check the cancellations before weighing severity: Aries–Scorpio and Taurus–Libra are 6/8 pairs that the same-lord rule cancels outright.</p>
        <h3>Is bhakoot dosha cancelled if both rashis have the same lord?</h3>
        <p>Yes. Aries–Scorpio (Mars), Taurus–Libra (Venus) and Capricorn–Aquarius (Saturn) are the three dosha pairs with a shared lord, and the classical cancellation verse sets the dosha aside for all of them.</p>
        <h3>Our rashi lords are friends. Is bhakoot dosha cancelled?</h3>
        <p>Only if the friendship is mutual — each lord must count the other as a friend in the natural friendship table. A one-way friendship is not enough: Cancer–Sagittarius stays uncancelled because the Moon treats Jupiter as neutral, even though Jupiter treats the Moon as a friend.</p>
        <h3>Can we marry with bhakoot dosha?</h3>
        <p>That decision belongs to the couple and their families, not to one koota. The traditional process is: confirm the pair, apply the cancellations honestly, read Nadi alongside (its state can condition the Bhakoot cancellation), and weigh the full charts and total score. Many couples with a Bhakoot 0 find it cancelled by the lord rules once those are actually checked.</p>
        <h3>How is bhakoot calculated?</h3>
        <p>Count from one partner's Moon sign to the other's, counting the starting sign as 1, then count back the other way. The two numbers add to 14. Pairs of 6/8, 5/9 or 2/12 score 0; 1/1, 3/11, 4/10 and 7/7 score the full 7.</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> check the bigger koota too — our <a href="/nadi-dosha-meaning-cancellation">Nadi dosha guide</a> gives its table and cancellations — place your total in its band with the <a href="/kundli-matching-score-meaning">kundli matching score meaning</a> guide, and run each chart through the free <a href="/">Kundli Yog Calculator</a> to see the yogas it carries.</p>
      </article>
`;
