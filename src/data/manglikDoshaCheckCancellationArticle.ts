// Manglik Dosha: How to Check Your Own Kundli, and the Full Cancellation Rules — editorial guide page.
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/ManglikDoshaCheckCancellationArticle.tsx (in-app article view).

export const MANGLIK_DOSHA_CHECK_CANCELLATION_PATH = '/manglik-dosha-check-cancellation';
export const MANGLIK_DOSHA_CHECK_CANCELLATION_TITLE =
  'Manglik Dosha: How to Check Your Own Kundli, and the Full Cancellation Rules';
export const MANGLIK_DOSHA_CHECK_CANCELLATION_DESCRIPTION =
  'Manglik dosha how to check: Mars in houses 1, 2, 4, 7, 8, 12 from Lagna, Moon and Venus, a worked sample chart, and every cancellation rule explained.';
export const MANGLIK_DOSHA_CHECK_CANCELLATION_HEADING =
  'Manglik Dosha: How to Check Your Own Kundli, and the Full Cancellation Rules';

export const MANGLIK_DOSHA_CHECK_CANCELLATION_HERO_IMAGE = {
  src: '/images/manglik-dosha-mars-red-planet-temple.webp',
  alt: 'The red planet Mars glowing above a temple at dawn — Mangal, the planet behind Manglik dosha',
  width: 1200,
  height: 1600
};

export const MANGLIK_DOSHA_CHECK_CANCELLATION_CONTENT_HTML = `
      <article>
        <p><strong>The quick answer:</strong> you are counted Manglik when Mars (Mangal) sits in the <strong>1st, 2nd, 4th, 7th, 8th or 12th house</strong> of your birth chart — and a proper check counts those houses <strong>three times: from the Lagna (ascendant), from the Moon, and from Venus</strong>. If Mars misses all six houses from all three points, you are not Manglik. If it hits even once, do not stop there: the same tradition that defines the dosha also cancels it in a long list of common situations — Mars in its own or exalted sign, Jupiter aspecting Mars, the sign exceptions for each house, and both partners being Manglik among them. Many charts labelled "Manglik" on a quick check are cancelled on a full check.</p>
        <img src="/images/manglik-dosha-mars-red-planet-temple.webp" alt="The red planet Mars glowing above a temple at dawn — Mangal, the planet behind Manglik dosha" width="1200" height="1600" decoding="async">
        <p><em>Last updated: November 2026</em></p>
        <p>This page walks the whole job in order: the three counts, a worked sample chart with every step shown, how full (purna) and partial (anshik) Manglik differ, and then the cancellation rules — including the places where respected sources honestly disagree, because on Manglik dosha they do.</p>
        <p><em>One honest note before the steps: there is no single agreed list. The oldest verse most astrologers cite — Brihat Parashara Hora Shastra, chapter 80 — names only five houses (1st, 4th, 7th, 8th, 12th) counted from the Lagna alone. The 2nd house and the Moon and Venus counts come from later texts and regional practice, and most present-day checkers (this page included) use the six-house, three-point version because that is what families will actually meet in matching. Where a rule below is disputed, the page says so instead of hiding it.</em></p>
        <h2>Why these six houses?</h2>
        <p>Mars is heat, speed and argument. The six houses are the ones that touch married life directly, or look straight at the house that does:</p>
        <table>
          <thead>
            <tr><th>Mars in</th><th>What the house covers</th><th>How Mars reaches married life</th></tr>
          </thead>
          <tbody>
            <tr><td>1st</td><td>Self and temperament</td><td>Mars here aspects the 7th house (the spouse) directly</td></tr>
            <tr><td>2nd</td><td>Family and speech</td><td>The household you build, and the words spoken inside it</td></tr>
            <tr><td>4th</td><td>Home and peace of mind</td><td>Mars here aspects the 7th house with its special 4th aspect</td></tr>
            <tr><td>7th</td><td>The partner and the marriage itself</td><td>Mars sits in the marriage house — the most direct placement</td></tr>
            <tr><td>8th</td><td>Longevity of the union, shared resources</td><td>Paired with the 2nd; sudden turns in shared life</td></tr>
            <tr><td>12th</td><td>Bed comforts, expenses, losses</td><td>Mars here aspects the 7th house with its special 8th aspect</td></tr>
          </tbody>
        </table>
        <p>Mars in the 3rd, 5th, 6th, 9th, 10th or 11th house does <strong>not</strong> create Manglik dosha, however strong it is. Half the chart is automatically clear — which is also why the label is so common: with six houses out of twelve counted from up to three points, a large minority of all charts pick up at least one hit before cancellations are even looked at.</p>
        <img src="/images/checking-kundli-mars-placement-family.webp" alt="A family checking a birth chart together with an astrologer to find the house placement of Mars" width="1200" height="800" loading="lazy" decoding="async">
        <h2>How to check Manglik dosha yourself, step by step</h2>
        <p>You need four things from your kundli: your <strong>Lagna sign</strong>, the <strong>sign the Moon is in</strong>, the <strong>sign Venus is in</strong>, and the <strong>sign Mars is in</strong>. Any printed or online kundli shows all four. Then:</p>
        <ol>
          <li><strong>Count from the Lagna.</strong> Treat the Lagna sign as house 1 and count forward, sign by sign, to the sign holding Mars. If the count lands on 1, 2, 4, 7, 8 or 12, mark a hit.</li>
          <li><strong>Count from the Moon.</strong> Now treat the Moon's sign as house 1 and count to Mars again. Mark a hit or a miss.</li>
          <li><strong>Count from Venus.</strong> Treat Venus's sign as house 1 and count to Mars a third time. Mark a hit or a miss.</li>
          <li><strong>Note the sign Mars sits in, and who is with it or looking at it.</strong> You will need Mars's sign for the cancellation table, and you will need to know whether Jupiter sits with Mars or aspects it.</li>
          <li><strong>Grade what you found</strong> (next section), then <strong>run the cancellation rules</strong> (the section after). The label is only final after step 5 — a check that stops at step 3 reports the raw flag, cancellations unexamined.</li>
        </ol>
        <p>No hits in any of the three counts: not Manglik, by every school. One or more hits: keep reading.</p>
        <h2>The worked example: one sample chart, checked in full</h2>
        <p><em>The chart below is invented for teaching — it is not a real person's kundli. The rules applied to it are the real, published rules.</em></p>
        <p><strong>Sample chart — "Example A"</strong></p>
        <table>
          <thead>
            <tr><th>Point</th><th>Sign</th></tr>
          </thead>
          <tbody>
            <tr><td>Lagna (ascendant)</td><td>Taurus (Vrishabh)</td></tr>
            <tr><td>Moon</td><td>Leo (Simha)</td></tr>
            <tr><td>Venus</td><td>Virgo (Kanya)</td></tr>
            <tr><td>Mars</td><td>Scorpio (Vrishchik)</td></tr>
            <tr><td>Jupiter</td><td>Gemini (Mithun)</td></tr>
          </tbody>
        </table>
        <p><strong>Step 1 — count from the Lagna (Taurus = 1).</strong> Taurus 1, Gemini 2, Cancer 3, Leo 4, Virgo 5, Libra 6, <strong>Scorpio 7</strong>. Mars is in the <strong>7th house</strong> from the Lagna. <strong>Hit</strong> — and the 7th is the most direct Manglik house of all.</p>
        <p><strong>Step 2 — count from the Moon (Leo = 1).</strong> Leo 1, Virgo 2, Libra 3, <strong>Scorpio 4</strong>. Mars is in the <strong>4th house</strong> from the Moon. <strong>Hit.</strong></p>
        <p><strong>Step 3 — count from Venus (Virgo = 1).</strong> Virgo 1, Libra 2, <strong>Scorpio 3</strong>. Mars is in the <strong>3rd house</strong> from Venus. <strong>Miss</strong> — the 3rd house never creates the dosha.</p>
        <p><strong>Step 4 — grade before cancellations.</strong> Two hits out of three, including one from the Lagna in the 7th house. On the grading most astrologers use (below), this chart would be read as <strong>full (purna) Manglik</strong> if nothing cancelled it. A check that stopped here would print exactly that.</p>
        <p><strong>Step 5 — run the cancellations.</strong> Mars sits in <strong>Scorpio — its own sign</strong>. The own-sign rule (Rule 1 below) cancels the dosha: a Mars placed in a sign it rules is read as disciplined rather than disruptive, and this is one of the most widely accepted cancellations in the literature. Check the house-sign table too: for the 7th house the listed exempt signs are Cancer and Capricorn, not Scorpio — so the table alone would <em>not</em> have saved this chart; the general own-sign rule is what does it. Jupiter in Gemini aspects Sagittarius, Libra and Aquarius — not Scorpio — so no Jupiter cancellation applies here, and none is needed.</p>
        <p><strong>Verdict for Example A: flagged Manglik on the raw count, cancelled on the full check.</strong> This is the single most common story in Manglik matching — and the reason this page exists. If you take one habit from it, take this one: never accept a "Manglik" result that has not been run through the cancellation rules.</p>
        <h2>Full (purna) vs partial (anshik) Manglik</h2>
        <p>Not every hit carries the same weight. The grading most practitioners use:</p>
        <table>
          <thead>
            <tr><th>Grade</th><th>How it arises</th><th>How it is usually treated</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Not Manglik</strong></td><td>No hit from Lagna, Moon or Venus</td><td>No issue at all</td></tr>
            <tr><td><strong>Anshik (partial) Manglik</strong></td><td>A hit from <strong>only one</strong> of the three points — commonly from the Moon or Venus alone, or a Lagna hit in a milder house such as the 2nd or 12th</td><td>Read as mild. Many astrologers treat an anshik dosha as no real bar to a match, especially with a decent guna score</td></tr>
            <tr><td><strong>Purna (full) Manglik</strong></td><td>Hits from <strong>two or three</strong> points, or Mars in the <strong>7th or 8th from the Lagna</strong></td><td>Taken seriously: cancellations and the partner's chart are checked carefully before any decision</td></tr>
          </tbody>
        </table>
        <p>Two honest cautions about this table. First, there is no single classical verse that defines "anshik" this way — it is a working convention of modern practice, and individual astrologers draw the line slightly differently (some also weigh a weak, combust or debilitated Mars as softening the grade). Second, the houses are not equal inside the grade: a lone hit in the 12th from the Moon is a very different thing from Mars in the 7th from both Lagna and Venus, even before cancellations.</p>
        <img src="/images/manglik-cancellation-wedding-ritual-items.webp" alt="Brass plate with kumkum, haldi, rice and marigold flowers — traditional wedding items beside a kundli reading" width="1200" height="800" loading="lazy" decoding="async">
        <h2>The cancellation rules (Manglik dosha bhanga)</h2>
        <p>Work through these in order. Any one of the strong rules can end the matter; the softer ones reduce the grade rather than erase it.</p>
        <h3>Rule 1 — Mars in its own sign or exalted</h3>
        <p>Mars rules <strong>Aries (Mesha)</strong> and <strong>Scorpio (Vrishchik)</strong>, and is exalted in <strong>Capricorn (Makara)</strong>. In any of the three, most schools treat the dosha as cancelled wherever Mars sits — the reasoning is dignity: a planet in its own or highest sign expresses its energy in a controlled way. When such a Mars also sits in a kendra (1st, 4th, 7th, 10th), it forms Ruchaka Yoga, one of the five Panch Mahapurusha yogas — a recognised strength, which is hard to square with calling the same placement a defect. <em>Source agreement: near-universal in practice. One modern source-critical reading notes the rule is not stated in the BPHS verse itself — it comes from the later matching literature — but no mainstream checker omits it.</em></p>
        <h3>Rule 2 — Jupiter aspects or joins Mars</h3>
        <p>Jupiter's aspect (drishti) on Mars, or Jupiter sitting in the same sign as Mars, is the classic softener and is accepted across virtually all schools — in the BPHS verse itself, the dosha is described as forming <em>without</em> a benefic aspecting or joining Mars, so a benefic's presence is built into the original definition. The Moon sitting with Mars (the Chandra-Mangal combination) is likewise read by many authorities, following B. V. Raman's list, as cancelling rather than merely softening.</p>
        <h3>Rule 3 — The house-by-house sign exceptions</h3>
        <p>Alongside the general rules, the manuals carry a specific table: for each Manglik house, certain signs of Mars are exempt.</p>
        <table>
          <thead>
            <tr><th>Mars in house</th><th>Dosha traditionally cancelled if Mars is in</th></tr>
          </thead>
          <tbody>
            <tr><td>1st</td><td>Aries</td></tr>
            <tr><td>2nd</td><td>Gemini or Virgo (Mercury's signs)</td></tr>
            <tr><td>4th</td><td>Aries or Scorpio</td></tr>
            <tr><td>7th</td><td>Capricorn or Cancer</td></tr>
            <tr><td>8th</td><td>Sagittarius or Pisces (Jupiter's signs)</td></tr>
            <tr><td>12th</td><td>Taurus or Libra (Venus's signs)</td></tr>
          </tbody>
        </table>
        <p>This table is reproduced, house for house and sign for sign, by multiple independent published sources, which is why it can be printed here with confidence. One extension appears in Raman's version and in some manuals but not others: Mars in <strong>Leo or Aquarius</strong> is said to give no dosha at all, in any house. Sources disagree on that extension — it is flagged here rather than presented as settled.</p>
        <h3>Rule 4 — Cancer or Leo Lagna: Mars as yogakaraka</h3>
        <p>For <strong>Cancer</strong> Lagna, Mars rules the 5th and 10th houses; for <strong>Leo</strong> Lagna, the 4th and 9th. In both charts Mars is a yogakaraka — a functional benefic carrying a trine and an angle — and many schools hold that its placement does not create the dosha, or creates it only in a much weakened form. <em>Source agreement: widely cited, though some checkers apply it as a full cancellation and others as a strong softening.</em></p>
        <h3>Rule 5 — Both partners are Manglik</h3>
        <p>The oldest cancellation of all, and the one stated in BPHS itself (verses 48–49): when both charts carry the dosha, it ceases to operate between them — the two Mars energies are read as matched rather than one-sided. In practice this is the rule families rely on most. A refinement most matchers add: the cancellation is cleanest when the two doshas are of similar grade; a full-with-partial pairing is still accepted by most astrologers. What this rule means for the mixed case — one Manglik, one not — is the whole subject of our companion guide, <a href="/can-manglik-marry-non-manglik">Can a Manglik Marry a Non-Manglik?</a></p>
        <h3>Rule 6 — Balancing placements in the partner's chart</h3>
        <p>Matching practice — as distinct from the single-chart texts — also accepts a balance when the <em>non-Manglik</em> partner's chart carries <strong>Saturn, Rahu or Ketu in one of the same six houses</strong> (1st, 2nd, 4th, 7th, 8th, 12th): a heavy malefic placement on the other side is read as answering Mars. <em>Source agreement: this is standard working practice in kundli matching and appears across matching guides and tools, but it is a matchers' convention rather than a verse rule, and a few stricter sources accept Saturn only. It is presented here as practice, not as classical text.</em></p>
        <h3>The age-28 tradition — a softening, not a cancellation</h3>
        <p>You will often hear that "Manglik dosha ends at 28." Handled honestly: this is a <strong>popular tradition, not a classical rule</strong>. Its reasoning is that Mars is said to mature around age 28, so its raw heat settles. Several published sources repeat it as a softening; others state plainly that it is not in Parashara and that a chart does not change on a birthday. This page's position, which matches the more careful sources: treat marriage after 28 as a factor that makes practitioners <em>more relaxed</em> about a mild or partial dosha — never as a switch that cancels a full, uncancelled one.</p>
        <h3>What does NOT cancel it</h3>
        <p>Just as useful: a good guna score does not cancel Manglik dosha (gun milan and Manglik are separate checks — the dosha carries no points in the 36), a remedy or puja is a religious practice rather than a chart cancellation, and Mars being strong in some other way (for example, in a friendly sign) is at most a softening in most schools. If a report tells you the dosha is "cancelled" without naming which rule above did it, ask for the rule.</p>
        <h2>Where the sources disagree — read this before you panic</h2>
        <ul>
          <li><strong>Five houses or six?</strong> The BPHS verse lists five (1, 4, 7, 8, 12). The 2nd house enters through the South Indian tradition Raman quotes, and most modern North Indian checkers include it — but some North Indian schools still leave the 2nd out, which is why one website can call you Manglik and another cannot, on the same chart.</li>
          <li><strong>One reference point or three?</strong> Strictly classical counting is from the Lagna. The Moon and Venus counts are later practice; Drik Panchang's widely used rule is that a person is non-Manglik only if <em>none</em> of the three is afflicted. A dosha that appears only from Venus is real in the three-point system and invisible in the one-point system.</li>
          <li><strong>How final is "cancelled"?</strong> For Rules 1, 2 and 5 the agreement is strong. For the Leo/Aquarius extension, the partner-malefic balance, and the age-28 tradition, honest sources differ — this page has flagged each one at the point where it appears.</li>
        </ul>
        <p>The practical conclusion is the tradition's own: Manglik is a flag to examine, not a verdict. Run the three counts, grade honestly, run the cancellations, and only then look at the match as a whole.</p>
        <h2>Check your own chart now</h2>
        <p>You can see the yogas and combinations your chart carries — including the Mars-related combinations that sit alongside a Manglik reading — with our free <a href="/">Kundli Yog Calculator</a>. Run your chart first, note your Lagna, Moon, Venus and Mars signs from it, and then work the five steps above on paper: the calculator gives you the chart facts, and this page gives you the check itself. If the question is a specific match, read the decision walk-through next: <a href="/can-manglik-marry-non-manglik">Can a Manglik Marry a Non-Manglik?</a></p>
        <h2>FAQ</h2>
        <h3>How to check manglik dosha in kundli?</h3>
        <p>Find the signs of your Lagna, Moon, Venus and Mars. Count the house of Mars from each of the three points in turn. If Mars falls in the 1st, 2nd, 4th, 7th, 8th or 12th house in any count, the chart is flagged Manglik — then check the cancellation rules before treating the flag as final.</p>
        <h3>What is manglik dosha cancellation?</h3>
        <p>Cancellation (bhanga) means a condition in the chart neutralises the dosha even though Mars sits in a Manglik house. The main rules: Mars in its own sign (Aries, Scorpio) or exalted (Capricorn), Jupiter aspecting or joining Mars, the house-by-house sign exceptions, a Cancer or Leo Lagna, and both partners being Manglik.</p>
        <h3>Is anshik manglik harmful?</h3>
        <p>Anshik (partial) Manglik — a hit from only one reference point, or in a milder house — is read as a weak form of the dosha. Most practitioners treat it as a minor factor that does not block a match on its own, particularly when the guna score and the 7th house are sound.</p>
        <h3>Does manglik dosha end after 28?</h3>
        <p>That is a popular tradition based on Mars "maturing" at about 28, not a classical rule, and not all astrologers accept it. The careful reading is that a mild dosha is worried about less after 28 — a full, uncancelled dosha is not switched off by age.</p>
        <h3>Which house is worst for manglik dosha?</h3>
        <p>Traditionally the 7th house from the Lagna — Mars sitting in the marriage house itself — is read as the strongest, with the 8th next. The 2nd and 12th are generally read as the mildest of the six.</p>
        <h3>Can a manglik marry a non manglik?</h3>
        <p>Often, yes — when the dosha is cancelled, partial, or balanced by the partner's chart, and the rest of the matching is sound. The full walk-through is in our companion article, "Can a Manglik Marry a Non-Manglik? The Decision Tree".</p>
        <h3>Do all astrologers agree on the manglik rules?</h3>
        <p>No. They agree on the core — the houses, the own-sign and Jupiter cancellations, and the both-partners rule — and disagree at the edges: whether the 2nd house counts, whether to count from the Moon and Venus at all, and rules like the age-28 softening. Any honest check tells you which version it used.</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> get your chart facts free with the <a href="/">Kundli Yog Calculator</a>, work the three counts on this page, and if a match is on the table, walk the decision tree in <a href="/can-manglik-marry-non-manglik">Can a Manglik Marry a Non-Manglik?</a></p>
        <p><em>One honest note about this site: kundliyogcalculator.com's homepage tool is a Kundli <strong>Yog</strong> Calculator — it analyses yogas in one chart. This site does not run gun milan matching, and this article does not pretend otherwise: the check above is the traditional approach, for use with whatever matching report you already have.</em></p>
      </article>
`;
