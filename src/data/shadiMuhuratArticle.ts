// Shadi Muhurat 2027 — editorial guide page (first long-form article on KundliYog).
// Date list basis: North Indian panchang calculated for New Delhi, as published by
// Drik Panchang and cross-checked against independent reproductions (Nov 2026).
// Consumed by scripts/prerender.ts (static SEO route + sitemap/feed generation)
// and src/components/ShadiMuhuratArticle.tsx (in-app article view).

export const SHADI_MUHURAT_PATH = '/shadi-muhurat-2027';
export const SHADI_MUHURAT_TITLE =
  'Shadi Muhurat 2027: Auspicious Hindu Wedding Dates (Month-Wise Vivah Muhurat List)';
export const SHADI_MUHURAT_DESCRIPTION =
  'Shadi Muhurat 2027: all 96 auspicious Hindu wedding dates month by month, Kharmas and Chaturmas no-wedding dates, plus how to match your kundli first.';
export const SHADI_MUHURAT_HEADING =
  'Shadi Muhurat 2027: All Auspicious Hindu Wedding Dates, Month by Month';

export const SHADI_MUHURAT_HERO_IMAGE = {
  src: '/images/shadi-muhurat-2027-wedding-mandap-couple.webp',
  alt: 'Bride and groom exchanging marigold garlands under a decorated mandap — a shubh vivah muhurat wedding in 2027',
  width: 1200,
  height: 800
};

export const SHADI_MUHURAT_CONTENT_HTML = `
      <article>
        <p><strong>The short answer:</strong> the Hindu panchang gives <strong>96 shubh vivah muhurat dates in 2027</strong>. May is the fullest month with 18 dates, followed by June (16) and February (13). There are <strong>no wedding dates at all in August, September and October 2027</strong>, because of Chaturmas. Weddings are also avoided during Kharmas — <strong>16 December 2026 to 14 January 2027</strong>, <strong>15 March to about 13 April 2027</strong>, and again <strong>from 16 December 2027</strong>. The first wedding date of 2027 is <strong>Friday, 15 January</strong>, and the last is <strong>Tuesday, 14 December</strong>.</p>
        <img src="/images/shadi-muhurat-2027-wedding-mandap-couple.webp" alt="Bride and groom exchanging marigold garlands under a decorated mandap — a shubh vivah muhurat wedding in 2027" width="1200" height="800" decoding="async">
        <p>This page lists every vivah muhurat date of 2027 month by month, marks the no-wedding windows clearly, and then explains the step most date-list pages skip: a date only becomes <em>your</em> muhurat after it is checked against the bride's and groom's kundlis. Shortlist the dates here — then match first, and fix the final date and lagna (auspicious ascendant time) with your family pandit.</p>
        <p><em>One honest note before the list: muhurat dates are calculated for a place. The list below follows the North Indian panchang for New Delhi, the reference most families use. The exact auspicious time window on a date shifts with your wedding city, and regional panchangs (Bengali, Gujarati, Marathi, South Indian) can differ by a day here and there. Treat this list as your shortlist, not the final word.</em></p>

        <h2>Shadi Muhurat 2027 at a glance</h2>
        <table>
          <thead>
            <tr><th>Month</th><th>Wedding dates</th><th>Count</th></tr>
          </thead>
          <tbody>
            <tr><td>January 2027</td><td>15, 18, 19, 20, 24, 26, 27, 30, 31</td><td>9</td></tr>
            <tr><td>February 2027</td><td>2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28</td><td>13</td></tr>
            <tr><td>March 2027</td><td>1, 2, 3, 4, 9, 10, 14</td><td>7</td></tr>
            <tr><td>April 2027</td><td>18, 19, 21, 23, 24, 25, 26, 27, 28</td><td>9</td></tr>
            <tr><td>May 2027</td><td>4, 7, 9, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 31</td><td>18</td></tr>
            <tr><td>June 2027</td><td>1, 5, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 21, 26, 27, 28</td><td>16</td></tr>
            <tr><td>July 2027</td><td>1, 7, 8, 9, 11, 12</td><td>6</td></tr>
            <tr><td>August 2027</td><td>— none (Chaturmas)</td><td>0</td></tr>
            <tr><td>September 2027</td><td>— none (Chaturmas)</td><td>0</td></tr>
            <tr><td>October 2027</td><td>— none (Chaturmas)</td><td>0</td></tr>
            <tr><td>November 2027</td><td>10, 11, 15, 16, 20, 21, 23, 24, 25, 26, 29</td><td>11</td></tr>
            <tr><td>December 2027</td><td>2, 7, 8, 9, 12, 13, 14</td><td>7</td></tr>
            <tr><td><strong>Total</strong></td><td></td><td><strong>96</strong></td></tr>
          </tbody>
        </table>

        <h2>The no-wedding windows of 2027: Kharmas and Chaturmas</h2>
        <p>Before picking a date, block out the periods when Hindu weddings are traditionally not performed at all:</p>
        <table>
          <thead>
            <tr><th>Period</th><th>Dates</th><th>Why weddings stop</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Kharmas (Dhanu)</strong></td><td>16 December 2026 – 14 January 2027</td><td>The Sun passes through Sagittarius (Dhanu rashi). Auspicious ceremonies pause until Makar Sankranti. The first wedding date of 2027 is 15 January.</td></tr>
            <tr><td><strong>Kharmas (Meena)</strong></td><td>15 March – ~13 April 2027</td><td>The Sun passes through Pisces (Meena rashi). The last date before it is 14 March; weddings resume on 18 April, the first date after Kharmas with a suitable muhurat. (Some panchangs mark Kharmas as ending on 14 April — either way, no muhurat falls between 15 March and 17 April.)</td></tr>
            <tr><td><strong>Chaturmas</strong></td><td>14 July – 10 November 2027</td><td>The four holy months from Devshayani Ekadashi to Devutthana (Prabodhini) Ekadashi, when Lord Vishnu is said to rest. No vivah muhurats at all — this is why August, September and October are empty, and why the last July date is the 12th. Weddings reopen on Devutthana Ekadashi itself, 10 November. Venus (Shukra), the planet of marriage, is also combust during part of this stretch, a second reason pandits avoid these months.</td></tr>
            <tr><td><strong>Kharmas (Dhanu)</strong></td><td>16 December 2027 – 14 January 2028</td><td>The winter Kharmas returns. The last wedding date of 2027 is 14 December.</td></tr>
          </tbody>
        </table>
        <p>Two smaller cautions sit inside the wedding season: <strong>Holashtak</strong>, the eight days before Holi (falling in mid-March 2027, just as Kharmas begins), is avoided for weddings across much of North India; and individual dates can still be unsuitable for a particular couple even when the panchang lists them — which is what kundli matching is for.</p>

        <h2>Wedding dates still left in 2026</h2>
        <p>The current wedding season opened on Dev Uthani Ekadashi, 20 November 2026. If you are planning a wedding before the year turns, the panchang still offers: <strong>Saturday 21, Tuesday 24, Wednesday 25 and Thursday 26 November</strong>, and <strong>Wednesday 2, Thursday 3, Friday 4, Saturday 5, Sunday 6, Friday 11 and Saturday 12 December 2026</strong>. After 12 December, Kharmas (from 16 December) closes the calendar until 15 January 2027.</p>

        <h2>Month-wise Shadi Muhurat 2027 — the full list</h2>

        <h3>January 2027 — 9 dates</h3>
        <p>The season restarts the day after Makar Sankranti ends Kharmas.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>15 January</td><td>Friday</td></tr>
            <tr><td>18 January</td><td>Monday</td></tr>
            <tr><td>19 January</td><td>Tuesday</td></tr>
            <tr><td>20 January</td><td>Wednesday</td></tr>
            <tr><td>24 January</td><td>Sunday</td></tr>
            <tr><td>26 January</td><td>Tuesday</td></tr>
            <tr><td>27 January</td><td>Wednesday</td></tr>
            <tr><td>30 January</td><td>Saturday</td></tr>
            <tr><td>31 January</td><td>Sunday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Sunday 24, Saturday 30 and Sunday 31 January.</p>

        <h3>February 2027 — 13 dates</h3>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>2 February</td><td>Tuesday</td></tr>
            <tr><td>3 February</td><td>Wednesday</td></tr>
            <tr><td>9 February</td><td>Tuesday</td></tr>
            <tr><td>10 February</td><td>Wednesday</td></tr>
            <tr><td>11 February</td><td>Thursday</td></tr>
            <tr><td>14 February</td><td>Sunday</td></tr>
            <tr><td>15 February</td><td>Monday</td></tr>
            <tr><td>21 February</td><td>Sunday</td></tr>
            <tr><td>22 February</td><td>Monday</td></tr>
            <tr><td>25 February</td><td>Thursday</td></tr>
            <tr><td>26 February</td><td>Friday</td></tr>
            <tr><td>27 February</td><td>Saturday</td></tr>
            <tr><td>28 February</td><td>Sunday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Sundays 14, 21 and 28, and Saturday 27 February. The 14–15 February pair falls on Rohini nakshatra, one of the most favoured stars for marriage.</p>

        <h3>March 2027 — 7 dates, all before Kharmas</h3>
        <p>Every March date falls in the first half of the month. Kharmas begins on 15 March and Holashtak follows just before Holi, so after Sunday 14 March the calendar closes for a month.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>1 March</td><td>Monday</td></tr>
            <tr><td>2 March</td><td>Tuesday</td></tr>
            <tr><td>3 March</td><td>Wednesday</td></tr>
            <tr><td>4 March</td><td>Thursday</td></tr>
            <tr><td>9 March</td><td>Tuesday</td></tr>
            <tr><td>10 March</td><td>Wednesday</td></tr>
            <tr><td>14 March</td><td>Sunday</td></tr>
          </tbody>
        </table>

        <h3>April 2027 — 9 dates</h3>
        <p>Weddings resume on 18 April, once Kharmas has ended and a suitable muhurat returns.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>18 April</td><td>Sunday</td></tr>
            <tr><td>19 April</td><td>Monday</td></tr>
            <tr><td>21 April</td><td>Wednesday</td></tr>
            <tr><td>23 April</td><td>Friday</td></tr>
            <tr><td>24 April</td><td>Saturday</td></tr>
            <tr><td>25 April</td><td>Sunday</td></tr>
            <tr><td>26 April</td><td>Monday</td></tr>
            <tr><td>27 April</td><td>Tuesday</td></tr>
            <tr><td>28 April</td><td>Wednesday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Sunday 18, Saturday 24 and Sunday 25 April.</p>

        <h3>May 2027 — 18 dates, the fullest month of the year</h3>
        <p>May holds an unbroken run of muhurats from 13 to 25 May, and it contains <strong>Akshaya Tritiya on Sunday, 9 May</strong> — a day traditionally counted as auspicious in itself (an <em>abujha</em> muhurat), so it is prized even by families who could not find a personalised date.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>4 May</td><td>Tuesday</td></tr>
            <tr><td>7 May</td><td>Friday</td></tr>
            <tr><td>9 May</td><td>Sunday — Akshaya Tritiya</td></tr>
            <tr><td>13 May</td><td>Thursday</td></tr>
            <tr><td>14 May</td><td>Friday</td></tr>
            <tr><td>15 May</td><td>Saturday</td></tr>
            <tr><td>16 May</td><td>Sunday</td></tr>
            <tr><td>17 May</td><td>Monday</td></tr>
            <tr><td>18 May</td><td>Tuesday</td></tr>
            <tr><td>19 May</td><td>Wednesday</td></tr>
            <tr><td>20 May</td><td>Thursday</td></tr>
            <tr><td>21 May</td><td>Friday</td></tr>
            <tr><td>22 May</td><td>Saturday</td></tr>
            <tr><td>23 May</td><td>Sunday</td></tr>
            <tr><td>24 May</td><td>Monday</td></tr>
            <tr><td>25 May</td><td>Tuesday</td></tr>
            <tr><td>30 May</td><td>Sunday</td></tr>
            <tr><td>31 May</td><td>Monday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Sundays 9, 16, 23 and 30, and Saturdays 15 and 22 May. Expect these to be booked first — venues and vendors fill earliest for May weekends.</p>

        <h3>June 2027 — 16 dates</h3>
        <p>The last full month before Chaturmas, and the month with the most weekend choice of the year.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>1 June</td><td>Tuesday</td></tr>
            <tr><td>5 June</td><td>Saturday</td></tr>
            <tr><td>9 June</td><td>Wednesday</td></tr>
            <tr><td>10 June</td><td>Thursday</td></tr>
            <tr><td>11 June</td><td>Friday</td></tr>
            <tr><td>12 June</td><td>Saturday</td></tr>
            <tr><td>13 June</td><td>Sunday</td></tr>
            <tr><td>15 June</td><td>Tuesday</td></tr>
            <tr><td>16 June</td><td>Wednesday</td></tr>
            <tr><td>17 June</td><td>Thursday</td></tr>
            <tr><td>19 June</td><td>Saturday</td></tr>
            <tr><td>20 June</td><td>Sunday</td></tr>
            <tr><td>21 June</td><td>Monday</td></tr>
            <tr><td>26 June</td><td>Saturday</td></tr>
            <tr><td>27 June</td><td>Sunday</td></tr>
            <tr><td>28 June</td><td>Monday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Saturdays 5, 12, 19 and 26, and Sundays 13, 20 and 27 June.</p>

        <h3>July 2027 — 6 dates, then Chaturmas</h3>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>1 July</td><td>Thursday</td></tr>
            <tr><td>7 July</td><td>Wednesday</td></tr>
            <tr><td>8 July</td><td>Thursday</td></tr>
            <tr><td>9 July</td><td>Friday</td></tr>
            <tr><td>11 July</td><td>Sunday</td></tr>
            <tr><td>12 July</td><td>Monday</td></tr>
          </tbody>
        </table>
        <p>Sunday 11 July is the last weekend muhurat until November. Chaturmas begins on Devshayani Ekadashi, 14 July, and the wedding calendar stays closed for almost four months.</p>

        <h3>August, September, October 2027 — no wedding dates</h3>
        <p>There are no vivah muhurats in these three months. Chaturmas runs until Devutthana Ekadashi on 10 November, and traditional practice does not fix weddings while it lasts. Families who want a monsoon or autumn wedding either marry in the first twelve days of July or wait for November.</p>

        <h3>November 2027 — 11 dates</h3>
        <p>The calendar reopens on Devutthana Ekadashi itself — the same festival that opened the current season in November 2026.</p>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>10 November</td><td>Wednesday — Devutthana Ekadashi</td></tr>
            <tr><td>11 November</td><td>Thursday</td></tr>
            <tr><td>15 November</td><td>Monday</td></tr>
            <tr><td>16 November</td><td>Tuesday</td></tr>
            <tr><td>20 November</td><td>Saturday</td></tr>
            <tr><td>21 November</td><td>Sunday</td></tr>
            <tr><td>23 November</td><td>Tuesday</td></tr>
            <tr><td>24 November</td><td>Wednesday</td></tr>
            <tr><td>25 November</td><td>Thursday</td></tr>
            <tr><td>26 November</td><td>Friday</td></tr>
            <tr><td>29 November</td><td>Monday</td></tr>
          </tbody>
        </table>
        <p>Weekend picks: Saturday 20 and Sunday 21 November. A small honesty note: a few panchangs do not list the earliest November dates (10, 11, 15, 16) and start the season on 20 or 21 November instead — if your family follows one of those, your pandit will steer you to the later dates. The 15 November date falls on Rohini nakshatra.</p>

        <h3>December 2027 — 7 dates, before Kharmas returns</h3>
        <table>
          <thead>
            <tr><th>Date</th><th>Day</th></tr>
          </thead>
          <tbody>
            <tr><td>2 December</td><td>Thursday</td></tr>
            <tr><td>7 December</td><td>Tuesday</td></tr>
            <tr><td>8 December</td><td>Wednesday</td></tr>
            <tr><td>9 December</td><td>Thursday</td></tr>
            <tr><td>12 December</td><td>Sunday</td></tr>
            <tr><td>13 December</td><td>Monday</td></tr>
            <tr><td>14 December</td><td>Tuesday</td></tr>
          </tbody>
        </table>
        <p>Sunday 12 December is the only weekend muhurat of the month, and 12–13 December fall on Rohini nakshatra running into Purnima (the full moon). After 14 December, Kharmas begins on 16 December and the 2027 calendar closes.</p>

        <h2>How a wedding muhurat is chosen (in plain words)</h2>
        <p>A shubh muhurat is not picked from the calendar by habit. A pandit builds it from the five limbs of the panchang — tithi, nakshatra, yoga, karana and vaar (weekday) — and then tests the result against both birth charts. The basics:</p>
        <img src="/images/hindu-panchang-calendar-kalash-wedding-muhurat.webp" alt="Open Hindu panchang calendar with a brass kalash, coconut, marigold flowers, haldi and kumkum — the almanac used to find shadi muhurat dates" width="1200" height="800" loading="lazy" decoding="async">
        <ul>
          <li><strong>Tithi (lunar day).</strong> Some tithis are preferred for marriage — Dwitiya, Tritiya, Panchami, Saptami, Ekadashi, Dashami and Trayodashi are the usual set — while Rikta tithis (4th, 9th, 14th) and Amavasya are generally avoided.</li>
          <li><strong>Nakshatra (the Moon's star).</strong> Eleven nakshatras are counted favourable for vivah: <strong>Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada and Revati</strong>. Rohini is usually named first — a date is only a general muhurat if the Moon sits in one of these stars for a usable part of the day.</li>
          <li><strong>Yoga and karana.</strong> The day's yoga and karana are checked for dosha, and windows like Bhadra (Vishti karana) are kept out of the ceremony time.</li>
          <li><strong>Lagna (the rising sign at the ceremony).</strong> The date gives the day; the lagna gives the moment. A fixed (sthira) lagna — Taurus, Leo, Scorpio or Aquarius — is traditionally preferred for the wedding ritual itself, so the marriage "stays fixed". This is the part that depends on your city, because lagna times change with place.</li>
          <li><strong>Guru and Shukra bal (strength of Jupiter and Venus).</strong> Jupiter blesses the union and Venus <em>is</em> the planet of marriage, so weddings are avoided when either is combust (asta) — too close to the Sun — and their strength is checked in both charts.</li>
          <li><strong>Tara bal and Chandra bal.</strong> The day's nakshatra is counted from the bride's and groom's birth stars (janma nakshatra) to check Tara bal, and the Moon's sign on the day is checked against each partner's Moon sign for Chandra bal. A date that is perfect for the whole world can fail this personal test for one couple — which is why the general list is only step one.</li>
        </ul>

        <h2>First match the kundlis, then fix the date</h2>
        <p>Every list on the internet — including this one — gives <em>general</em> muhurats. The traditional order of work is the other way round from how most couples actually do it:</p>
        <img src="/images/hindu-wedding-invitation-mehndi-hands.webp" alt="Bride's mehndi-decorated hands holding a red and gold Hindu wedding invitation card" width="1200" height="800" loading="lazy" decoding="async">
        <ol>
          <li><strong>Match the kundlis first.</strong> Gun milan compares the bride's and groom's Moon charts across the eight Ashtakoota tests for a score out of 36, and the charts are checked for doshas such as Manglik. A high-scoring, dosha-clear match can use almost any date on the list; a match with a Nadi or Bhakoot zero needs more care in date selection, not less.</li>
          <li><strong>Shortlist 3–5 dates</strong> from the tables above that suit your families, venue and season.</li>
          <li><strong>Test the shortlist against both charts</strong> — Tara bal and Chandra bal for the couple, plus Guru and Shukra strength — and drop the dates that fail either partner.</li>
          <li><strong>Let your pandit fix the lagna</strong> on the surviving date for your wedding city. That final time window, not the date alone, is the actual muhurat.</li>
        </ol>
        <p>You can start step one right now: run both birth charts through our free <a href="/">Kundli Yog Calculator</a> to see which yogas each chart carries — a chart with strong marriage-supporting combinations such as <a href="/yoga/gajakesari-yoga">Gajakesari Yoga</a> (Jupiter in a kendra from the Moon) or a <a href="/yoga/raj-yoga">Raj Yoga</a> reads very differently from one without them, and it takes two minutes per chart.</p>

        <h2>FAQ</h2>

        <h3>How many shubh wedding dates are there in 2027?</h3>
        <p>96, on the North Indian (New Delhi) panchang: 9 in January, 13 in February, 7 in March, 9 in April, 18 in May, 16 in June, 6 in July, none in August–October, 11 in November and 7 in December. Other panchangs count slightly differently — some list around 87–91 of the same dates — because each applies its own strictness rules.</p>

        <h3>Which month has the most shadi muhurats in 2027?</h3>
        <p>May, with 18 dates, including an unbroken run from 13 to 25 May. June is second with 16.</p>

        <h3>Why are there no Hindu wedding dates in August, September and October 2027?</h3>
        <p>Because of Chaturmas, the four holy months from Devshayani Ekadashi (14 July 2027) to Devutthana Ekadashi (10 November 2027), during which weddings and other major auspicious ceremonies are traditionally not performed.</p>

        <h3>Can we get married during Kharmas?</h3>
        <p>Traditionally, no. Kharmas — when the Sun transits Sagittarius or Pisces — is kept for prayer and charity, not celebrations. In and around 2027 it falls on 16 December 2026–14 January 2027, 15 March–about 13 April 2027, and from 16 December 2027. A few modern families do hold civil ceremonies in Kharmas and the religious wedding later, but a pandit will not fix a vivah muhurat inside it.</p>

        <h3>Which is the best wedding date in 2027?</h3>
        <p>For the calendar alone, the most sought-after are Akshaya Tritiya (Sunday, 9 May), which is auspicious in itself, and the Rohini-nakshatra dates such as 14–15 February, 15 November and 12–13 December. But "best" is personal: the right answer is the listed date that also passes Tara bal and Chandra bal for both partners' charts.</p>

        <h3>Is 9 May 2027 (Akshaya Tritiya) a good day for marriage?</h3>
        <p>Yes — Akshaya Tritiya is counted among the <em>abujha</em> (self-auspicious) days that need no separate muhurat, and in 2027 it also appears in the panchang's vivah list. It falls on a Sunday, so expect heavy demand for venues.</p>

        <h3>Do shadi muhurat dates change from city to city?</h3>
        <p>The list of dates is broadly the same across North India, but the exact auspicious <em>time window</em> on each date depends on the city's sunrise and lagna timings, and regional panchangs sometimes shift a date by a day. Always have the final lagna fixed for your wedding city.</p>

        <h3>We don't have exact birth times. Can we still choose a muhurat?</h3>
        <p>Yes, with a small loss of precision. Families in this situation commonly match by name nakshatra (the star indicated by the first syllable of each name) and Moon sign, and pick a strong general date such as a Rohini date or Akshaya Tritiya. An exact birth time gives a proper gun milan and lagna check, so it is worth recovering from family records if you can.</p>

        <h3>What if none of the 2027 dates suit us?</h3>
        <p>Look at the edges first: the remaining dates of the current season (up to 12 December 2026) and the start of the next one — the 2028 season opens after Kharmas ends in mid-January 2028. Between those edges, a date that fails on paper sometimes becomes usable after dosha checks on the couple's charts, which is a question for your pandit, not for a list.</p>

        <hr style="margin: 24px 0; border: none; border-top: 1px solid #E2DCB9;" />
        <p><strong>Next steps:</strong> shortlist your dates above, then check both charts free with the <a href="/">Kundli Yog Calculator</a> — and explore what the combinations in each chart mean, starting with <a href="/yoga/raj-yoga">Raj Yoga</a> and <a href="/yoga/gajakesari-yoga">Gajakesari Yoga</a>.</p>
      </article>
`;
