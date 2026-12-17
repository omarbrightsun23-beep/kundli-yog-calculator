// Raj Yoga strengthened guide — full upgraded content for the EXISTING
// /yoga/raj-yoga encyclopedia page (no new URL).
// Consumed by scripts/prerender.ts (static SEO route content for this slug)
// and src/components/YogaArticlePage.tsx (in-app article view for this slug),
// so the SPA view and the crawler HTML can never drift apart.
// Meta title/description stay in src/data/yogaEncyclopedia.ts (Dec 2026 meta
// fix: title 60 chars, description 152 chars).

export const RAJ_YOGA_HEADING =
  'Raj Yoga in Kundli — Formation, Meaning & Activation';

export const RAJ_YOGA_HERO_IMAGE = {
  src: '/images/raj-yoga-royal-crown-celestial-throne.webp',
  alt: 'Golden royal crown above a throne under a starry sky with planets — Raj Yoga, the combination of status and authority in a kundli',
  width: 1200,
  height: 1600
};

export const RAJ_YOGA_CONTENT_HTML = `
      <article>
        <p><strong>The quick answer:</strong> Raj Yoga forms when the <strong>lord of a kendra house (1st, 4th, 7th, 10th) connects with the lord of a trikona house (1st, 5th, 9th)</strong> — by conjunction, mutual aspect, or sign exchange (parivartana). If you have a Raj Yoga and nothing seems to be happening, the tradition gives two usual explanations, and neither is "the yoga was fake": <strong>(1) one or both forming planets are weakened or cancelled</strong> — debilitated (neecha), combust, placed in a dusthana (6th, 8th, 12th), or unsupported by a weak Lagna lord; or <strong>(2) the timing has not come</strong> — Raj Yoga is traditionally said to give its results mainly in the <strong>mahadasha or antardasha of the planets that form it</strong>, and if those periods have not run yet, or ran very early in life, the yoga is read as dormant, not absent. This page keeps the classical formation and effects, and adds a full diagnostic section and a dasha-timing section so you can check both explanations on your own chart.</p>
        <img src="/images/raj-yoga-royal-crown-celestial-throne.webp" alt="Golden royal crown above a throne under a starry sky with planets — Raj Yoga, the combination of status and authority in a kundli" width="1200" height="1600" decoding="async">
        <h2>Classical Parashari overview</h2>
        <ul>
          <li><strong>Category:</strong> Raj Yoga</li>
          <li><strong>Scriptural source:</strong> Brihat Parashara Hora Shastra (BPHS), Raj Yoga Adhyaya &amp; Phaladeepika</li>
          <li><strong>Planets involved:</strong> Kendra Lords (1st, 4th, 7th, 10th), Trikona Lords (1st, 5th, 9th)</li>
        </ul>
        <h2>Formation rule</h2>
        <p>Connection (conjunction, mutual 7th drishti aspect, or Parivartana sign exchange) between the rulers of the Kendra houses (Vishnu sthanas of action) and Trikona houses (Lakshmi sthanas of fortune).</p>
        <img src="/images/raj-yoga-formation-in-kundli-chart.webp" alt="North Indian kundli chart showing Raj Yoga formation — the 10th lord Saturn and 9th lord Jupiter conjunct in the 10th house of an Aries ascendant chart" width="1200" height="1200" loading="lazy" decoding="async">
        <p>Not every kendra–trikona link is rated equal. The 9th–10th link (the Dharma-Karma connection) is traditionally rated the highest, and the strongest single-planet form is the <strong>yogakaraka</strong> — one planet that rules both a kendra and a trikona for its Lagna (for example Saturn for Taurus and Libra Lagna, Mars for Cancer and Leo Lagna, Venus for Capricorn and Aquarius Lagna), which can produce Raj Yoga results on its own when well placed. Our dedicated page explains the 9th–10th form in full: <a href="/yoga/dharma-karma-adhipati-raj-yoga">Dharma-Karma Adhipati Raj Yoga</a>.</p>
        <h2>Philosophical meaning &amp; shloka summary</h2>
        <p>Unification of divine luck (Trikona) with worldly power, kingdom, and administrative authority (Kendra). Elevated status, royal honor, and career supremacy.</p>
        <h2>Core life effects &amp; auspicious manifestations</h2>
        <p><em>These are the effects the classical texts traditionally attribute to this yoga — descriptions of the tradition, not promises. Whether a given chart is said to show them depends on the strength of the forming planets and on dasha timing, covered below.</em></p>
        <ul>
          <li>Confers high social status, leadership dignity, executive command, and public prominence.</li>
          <li>Elevates the native above peers, creating opportunities for rapid socio-economic advancement.</li>
          <li>Protects during organizational disputes and grants authority in corporate or government realms.</li>
          <li>Ensures continuous upward career momentum when energized by favorable Mahadashas.</li>
        </ul>
        <h2>Why your Raj Yoga is not giving results</h2>
        <img src="/images/raj-yoga-not-giving-results-shadowed-crown.webp" alt="A golden crown dimmed by dark clouds and an eclipsing sun — the factors that weaken or cancel a Raj Yoga in a kundli" width="1200" height="800" loading="lazy" decoding="async">
        <p>This is the question readers write to us with, and the classical framework answers it with a checklist, not a mystery. Work through these seven factors on your own chart. Any one of them is traditionally read as shrinking, delaying or switching off the yoga's results; several together explain most "I have Raj Yoga but nothing happened" charts.</p>
        <table>
          <thead>
            <tr><th>#</th><th>Factor</th><th>How to check it on your chart</th><th>What the tradition says it does</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>A forming planet is debilitated (neecha)</strong></td><td>Is either the kendra lord or the trikona lord in its debilitation sign (e.g. Jupiter in Capricorn, Saturn in Aries, Venus in Virgo)?</td><td>A debilitated lord is read as too weak to deliver the yoga's promise — <strong>unless</strong> the debilitation is cancelled (Neech Bhanga, factor 7 below)</td></tr>
            <tr><td>2</td><td><strong>A forming planet is combust</strong></td><td>Is either lord very close to the Sun in the same sign?</td><td>Combustion is traditionally treated as burning the planet's strength, much like debilitation. Sources disagree on the exact degree orb (see the note under this table) — treat "in the same sign and close to the Sun" as the practical test</td></tr>
            <tr><td>3</td><td><strong>A forming planet sits in a dusthana</strong></td><td>Is either lord placed in the 6th, 8th or 12th house from the Lagna?</td><td>Placement in a dusthana is read as burying the yoga: results are said to come late, after struggle, or in reduced form</td></tr>
            <tr><td>4</td><td><strong>The Lagna and Lagna lord are weak</strong></td><td>Is the Lagna lord debilitated, combust, in a dusthana, or heavily afflicted?</td><td>The Lagna is the chart's foundation. A weak Lagna lord is traditionally read as reducing even strong combinations, because the person lacks the base strength to carry the rise</td></tr>
            <tr><td>5</td><td><strong>Malefic affliction without benefic support</strong></td><td>Are the forming lords conjoined or aspected by Saturn, Mars, Rahu or Ketu, with no aspect from Jupiter or another benefic to balance it?</td><td>Heavy affliction is read as distorting or blocking the yoga's results; benefic support is read as protecting them</td></tr>
            <tr><td>6</td><td><strong>The yoga does not repeat in the Navamsa (D9)</strong></td><td>Check the same two lords in your D9 chart: are they well placed there too?</td><td>Traditional practice confirms a yoga in the Navamsa. A yoga that is strong in the D1 but falls apart in the D9 is read as weaker and less reliable</td></tr>
            <tr><td>7</td><td><strong>The debilitation is NOT cancelled — or it is</strong></td><td>If a lord is debilitated, check the Neech Bhanga conditions: is the debilitated planet's sign lord, or its exaltation lord, placed in a kendra from the Lagna or the Moon?</td><td>If yes, the weakness is traditionally said to be cancelled and can even convert into a <a href="/yoga/neech-bhanga-raj-yoga">Neech Bhanga Raj Yoga</a> — a self-made rise after difficulty. If no, factor 1 stands at full force</td></tr>
          </tbody>
        </table>
        <p><em>A note on combustion degrees, honestly:</em> published sources do not agree on one figure. This site's own pages have used different orbs in different sections (under 6° in one place, within 3° in another), and external authorities likewise vary by planet. Rather than print a single number as if it were settled, this page uses the practical test — same sign as the Sun and close to it — and flags the disagreement here, as our working notes record.</p>
        <p><strong>And the factor that is not in the table, because it is the biggest one: timing.</strong> A perfectly strong Raj Yoga whose forming planets' dashas never run during your working life is traditionally read as a promise that stays on paper. That is the next section.</p>
        <h2>When does Raj Yoga give results? (Dasha timing)</h2>
        <img src="/images/raj-yoga-dasha-timing-sunrise-palace.webp" alt="Sunrise over palace rooftops with planets in the morning sky — Raj Yoga is traditionally said to give results in the dasha of its forming planets" width="1200" height="800" loading="lazy" decoding="async">
        <p>The classical position, agreed across the published guides, is simple to state:</p>
        <ul>
          <li><strong>A yoga describes what a chart is capable of; the dasha decides when that capacity switches on.</strong> Raj Yoga is traditionally said to give its fullest results during the <strong>mahadasha (major period) or antardasha (sub-period) of the planets that form it</strong> — the kendra lord, the trikona lord, or both together.</li>
          <li><strong>The sharpest window</strong> is read as the period of one forming planet running inside the period of the other (for example, trikona lord's mahadasha with the kendra lord's antardasha inside it), or the mahadasha of a yogakaraka planet.</li>
          <li><strong>If the dasha comes late, the results are read as coming late.</strong> A Raj Yoga formed by two planets whose mahadashas only arrive after age 60 may stay quiet through most of a working life — the tradition reads that as delay, not cancellation. Equally, a modest yoga whose dasha runs at 30 can show more visible results than a grand one timed at 70.</li>
          <li><strong>Supportive transits can underline a dasha window</strong> — major Jupiter or Saturn transits touching the relevant houses are traditionally read as amplifying a period that the dasha has already switched on, not as switching it on by themselves.</li>
          <li>The existing page's classical note is kept: the yoga "activates during the conjoined Mahadasha or Antardasha of the Kendra and Trikona rulers. Peak manifestation typically between ages 28 and 48." Read that age band as this site's traditional framing, not a rule — what decides your case is when <em>your</em> forming planets' periods actually fall, which your chart's Vimshottari dasha timeline shows.</li>
        </ul>
        <p>So the honest answer to "when does Raj Yoga give results?" is: <strong>in the periods of its own planets, at whatever age those periods happen to run — provided the planets are strong enough to deliver.</strong> Strength first, timing second; check both before concluding anything about your chart.</p>
        <h2>Yoga bhanga (cancellation &amp; invalidation factors)</h2>
        <ul>
          <li>Combustion of participating lords by proximity to the Sun (&lt;6°).</li>
          <li>Affliction by placement in Dusthana houses (6th, 8th, 12th) without cancellation.</li>
          <li>Debility of Kendra or Trikona lords without Neech Bhanga.</li>
          <li>Severe malefic aspect from Rahu or Saturn without Jupiterian intervention.</li>
        </ul>
        <h2>Notable historical &amp; contemporary horoscopes</h2>
        <p>Mahatma Gandhi, Barack Obama, Indira Gandhi, Narendra Modi, Abraham Lincoln</p>
        <h2>Related classical yogas in Vedic astrology</h2>
        <p>Explore complementary planetary combinations and auspicious yogas:</p>
        <ul>
          <li><a href="/yoga/gajakesari-yoga">Gajakesari Yoga</a> — Jupiter in a kendra from the Moon, the most famous single Raj Yoga family member</li>
          <li><a href="/yoga/dharma-karma-adhipati-raj-yoga">Dharma-Karma Adhipati Raj Yoga</a> — the 9th–10th lord connection, traditionally rated the highest Raj Yoga</li>
          <li><a href="/yoga/neech-bhanga-raj-yoga">Neech Bhanga Raj Yoga</a> — when a debilitated planet's weakness is cancelled and converted into strength</li>
          <li>Dhan Yoga (Wealth Combinations)</li>
        </ul>
        <p><strong>Calculate this yoga in your personal Janam Kundli with our Free <a href="/">Kundli Yog Calculator</a> →</strong></p>
        <h2>Frequently asked questions</h2>
        <h3>What is a Kundli Yog and how do I check my Kundli Yog?</h3>
        <p>In Vedic Astrology (Jyotish), a Kundli Yog is a specific astrological alignment or combination of planets, zodiac signs, and houses (Bhavas) in your birth chart (Janam Kundli). Classical texts like Brihat Parashara Hora Shastra state that a Kundli Yog determines authority, wealth (Dhan Yog), intellectual status (Budhaditya Yog), and life success. You can check all Kundli Yog combinations in your chart for free by entering your date of birth, time, and city in our Kundli Yog Calculator.</p>
        <h3>How do I find out if I have Raj Yoga in my Kundli?</h3>
        <p>To identify a Raj Yoga in your Kundli, examine the relationship between the lords of the Kendra houses (1st, 4th, 7th, 10th) and Trikona houses (1st, 5th, 9th). When a Kendra lord and Trikona lord conjunct, aspect each other mutually, or exchange signs, a Parashari Raj Yoga is formed. You can check this instantly by entering your birth date, time, and city in our free Kundli Yog Calculator.</p>
        <h3>Why raj yoga is not giving results in my kundli?</h3>
        <p>Traditionally, one of seven reasons: a forming planet is debilitated without Neech Bhanga, combust, or placed in the 6th, 8th or 12th house; the Lagna lord is weak; the forming lords are heavily afflicted by malefics without benefic support; the yoga does not hold up in the Navamsa (D9); or — most commonly — the mahadasha/antardasha of the forming planets has not run yet. The diagnostic table on this page walks through each check.</p>
        <h3>When does raj yoga give results?</h3>
        <p>Mainly during the mahadasha or antardasha of the planets that form it — the kendra lord and trikona lord — and most sharply when one forming planet's sub-period runs inside the other's major period, or in a yogakaraka planet's period. The age at which this happens depends entirely on your own dasha sequence.</p>
        <h3>What cancels a Raj Yoga (Yoga Bhanga)?</h3>
        <p>A Raj Yoga is canceled or significantly weakened if one of the participating planets is deeply debilitated without Neech Bhanga, placed in dusthana houses (6th, 8th, or 12th), deeply combust, or if the Lagna lord lacks strength.</p>
        <h3>Why have my detected Raj Yogas not materialized yet?</h3>
        <p>Yogas require the active planetary period (Mahadasha or Antardasha) of their constituent lord planets to manifest. Combustion by the Sun, debility without cancellation, or dusthana placement can also delay manifestations until mature life phases (typically ages 28 to 36).</p>
        <h3>What is Neech Bhanga Raj Yoga (Cancellation of Debility)?</h3>
        <p>When a debilitated planet has its sign dispositor or exaltation lord placed in a Kendra from the Lagna or Moon, its weakness is transformed into exceptional resilience and self-made high achievement. Full explanation: <a href="/yoga/neech-bhanga-raj-yoga">Neech Bhanga Raj Yoga</a>.</p>
        <h3>Which houses and planets form Gajakesari Yoga?</h3>
        <p>Gajakesari Yoga is formed by Jupiter (Guru) and the Moon (Chandra) when Jupiter occupies a Kendra house (1st, 4th, 7th, or 10th) from the natal Moon. It is traditionally associated with intellectual brilliance, social prestige and lasting legacy — see the full <a href="/yoga/gajakesari-yoga">Gajakesari Yoga</a> page for its strength test and dasha timing.</p>
        <h3>Dhan Yoga vs Raj Yoga: what is the difference?</h3>
        <p>Raj Yoga connects Kendra (action) and Trikona (fortune) houses, elevating your public authority, dignity, title, and societal influence. Dhan Yoga specifically connects the 2nd house (treasury) and 11th house (profits) with 1st, 5th, or 9th houses for liquid wealth and cash flow.</p>
        <h3>Kundli me rajyog kaise dekhe aur kab banta hai? (कुंडली में राजयोग कैसे देखें?)</h3>
        <p>वैदिक ज्योतिष के अनुसार जब केंद्र भावों (1, 4, 7, 10) और त्रिकोण भावों (1, 5, 9) के स्वामी आपस में युति या दृष्टि संबंध बनाते हैं, तब राजयोग बनता है।</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> run your chart through the free <a href="/">Kundli Yog Calculator</a> to confirm which Raj Yogas it detects, then work down the diagnostic table above. If a forming planet is debilitated, read <a href="/yoga/neech-bhanga-raj-yoga">Neech Bhanga Raj Yoga</a> before concluding the yoga is cancelled — and check the most-checked member of this family, <a href="/yoga/gajakesari-yoga">Gajakesari Yoga</a>.</p>
        <p><em>Last updated: November 2026</em></p>
      </article>
`;
