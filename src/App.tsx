import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { BirthForm } from './components/BirthForm';
import { OverviewBanner } from './components/OverviewBanner';
import { YogasGrid } from './components/YogasGrid';
import { KundliChart } from './components/KundliChart';
import { DashaTimeline } from './components/DashaTimeline';
import { PlanetaryTable } from './components/PlanetaryTable';
import { PSEOYogaDirectory } from './components/PSEOYogaDirectory';
import { SemanticYogaGuide } from './components/SemanticYogaGuide';
import { ShadiMuhuratArticle } from './components/ShadiMuhuratArticle';
import {
  SHADI_MUHURAT_PATH,
  SHADI_MUHURAT_TITLE,
  SHADI_MUHURAT_DESCRIPTION
} from './data/shadiMuhuratArticle';
import { KundliMatchingScoreArticle } from './components/KundliMatchingScoreArticle';
import {
  KUNDLI_MATCHING_SCORE_PATH,
  KUNDLI_MATCHING_SCORE_TITLE,
  KUNDLI_MATCHING_SCORE_DESCRIPTION
} from './data/kundliMatchingScoreArticle';
import { GunMilanBelow18Article } from './components/GunMilanBelow18Article';
import {
  GUN_MILAN_BELOW_18_PATH,
  GUN_MILAN_BELOW_18_TITLE,
  GUN_MILAN_BELOW_18_DESCRIPTION
} from './data/gunMilanBelow18Article';
import { KundliMatchingWithoutExactBirthTimeArticle } from './components/KundliMatchingWithoutExactBirthTimeArticle';
import {
  KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_PATH,
  KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_TITLE,
  KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_DESCRIPTION
} from './data/kundliMatchingWithoutExactBirthTimeArticle';
import { ManglikDoshaCheckCancellationArticle } from './components/ManglikDoshaCheckCancellationArticle';
import {
  MANGLIK_DOSHA_CHECK_CANCELLATION_PATH,
  MANGLIK_DOSHA_CHECK_CANCELLATION_TITLE,
  MANGLIK_DOSHA_CHECK_CANCELLATION_DESCRIPTION
} from './data/manglikDoshaCheckCancellationArticle';
import { CanManglikMarryNonManglikArticle } from './components/CanManglikMarryNonManglikArticle';
import {
  CAN_MANGLIK_MARRY_NON_MANGLIK_PATH,
  CAN_MANGLIK_MARRY_NON_MANGLIK_TITLE,
  CAN_MANGLIK_MARRY_NON_MANGLIK_DESCRIPTION
} from './data/canManglikMarryNonManglikArticle';
import { KaalSarpDoshaTypesArticle } from './components/KaalSarpDoshaTypesArticle';
import {
  KAAL_SARP_DOSHA_TYPES_PATH,
  KAAL_SARP_DOSHA_TYPES_TITLE,
  KAAL_SARP_DOSHA_TYPES_DESCRIPTION
} from './data/kaalSarpDoshaTypesArticle';
import { BhakootDoshaArticle } from './components/BhakootDoshaArticle';
import {
  BHAKOOT_DOSHA_PATH,
  BHAKOOT_DOSHA_TITLE,
  BHAKOOT_DOSHA_DESCRIPTION
} from './data/bhakootDoshaArticle';
import { NadiDoshaArticle } from './components/NadiDoshaArticle';
import {
  NADI_DOSHA_PATH,
  NADI_DOSHA_TITLE,
  NADI_DOSHA_DESCRIPTION
} from './data/nadiDoshaArticle';
import { YogaArticlePage } from './components/YogaArticlePage';
import { Footer } from './components/Footer';
import { BirthInput, ChartAnalysis, DashaPeriod } from './types/astrology';
import { useTheme } from './context/ThemeContext';
import { YOGA_ENCYCLOPEDIA, YogaArticle } from './data/yogaEncyclopedia';
import { updatePageSEO, DEFAULT_SEO, DOMAIN, yogaDocumentTitle } from './utils/seo';
import {
  getJulianDay,
  calculatePlanetaryPositions,
  analyzeChart,
  calculateDashaSchedule
} from './utils/astronomy';
import { Compass, BookOpen, Clock, ShieldCheck, Download } from 'lucide-react';

// Lazy-loaded non-critical components to optimize Core Web Vitals and initial bundle payload
const FAQSection = lazy(() => import('./components/FAQSection').then((m) => ({ default: m.FAQSection })));
const SitemapModal = lazy(() => import('./components/SitemapModal').then((m) => ({ default: m.SitemapModal })));
const PrivacyPolicyModal = lazy(() => import('./components/PrivacyPolicyModal').then((m) => ({ default: m.PrivacyPolicyModal })));
const TermsModal = lazy(() => import('./components/TermsModal').then((m) => ({ default: m.TermsModal })));
const DisclaimerModal = lazy(() => import('./components/DisclaimerModal').then((m) => ({ default: m.DisclaimerModal })));
const AboutModal = lazy(() => import('./components/AboutModal').then((m) => ({ default: m.AboutModal })));
const ContactModal = lazy(() => import('./components/ContactModal').then((m) => ({ default: m.ContactModal })));
const ShareModal = lazy(() => import('./components/ShareModal').then((m) => ({ default: m.ShareModal })));
const DownloadReportModal = lazy(() => import('./components/DownloadReportModal').then((m) => ({ default: m.DownloadReportModal })));

export default function App() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [inputState, setInputState] = useState<BirthInput>({
    userName: 'Alex Morgan',
    dob: '1996-07-15',
    tob: '10:45',
    cityValue: '40.7128,-74.0060,-5.0',
    lat: 40.7128,
    lon: -74.0060,
    tz: -5.0,
    chartStyle: 'north'
  });

  const [analysis, setAnalysis] = useState<ChartAnalysis | null>(null);
  const [dashaSchedule, setDashaSchedule] = useState<DashaPeriod[]>([]);
  const [activeTab, setActiveTab] = useState<'yogas' | 'chart' | 'dasha' | 'planets'>('yogas');

  // Active yoga article for deep-link / modal
  const [activeYogaArticle, setActiveYogaArticle] = useState<YogaArticle | null>(null);
  const [isNotFoundRoute, setIsNotFoundRoute] = useState<boolean>(false);
  const [isShadiMuhuratRoute, setIsShadiMuhuratRoute] = useState<boolean>(false);
  const [isKundliMatchingScoreRoute, setIsKundliMatchingScoreRoute] = useState<boolean>(false);
  const [isGunMilanBelow18Route, setIsGunMilanBelow18Route] = useState<boolean>(false);
  const [isKundliMatchingWithoutExactBirthTimeRoute, setIsKundliMatchingWithoutExactBirthTimeRoute] = useState<boolean>(false);
  const [isManglikDoshaCheckCancellationRoute, setIsManglikDoshaCheckCancellationRoute] = useState<boolean>(false);
  const [isCanManglikMarryNonManglikRoute, setIsCanManglikMarryNonManglikRoute] = useState<boolean>(false);
  const [isKaalSarpDoshaTypesRoute, setIsKaalSarpDoshaTypesRoute] = useState<boolean>(false);
  const [isBhakootDoshaRoute, setIsBhakootDoshaRoute] = useState<boolean>(false);
  const [isNadiDoshaRoute, setIsNadiDoshaRoute] = useState<boolean>(false);

  // Modals state
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState<boolean>(false);
  const [activePolicyModal, setActivePolicyModal] = useState<
    'privacy' | 'terms' | 'disclaimer' | 'about' | 'contact' | 'sitemap' | null
  >(null);

  const resultsRef = useRef<HTMLDivElement | null>(null);

  // Function to execute chart calculation
  const runCalculation = (input: BirthInput, shouldScroll = false) => {
    const [hour, min] = input.tob.split(':').map(Number);
    const birthDateObj = new Date(`${input.dob}T${input.tob}:00Z`);
    const utHours = hour + min / 60.0 - input.tz;

    const jd = getJulianDay(birthDateObj, utHours);
    const planets = calculatePlanetaryPositions(jd, input.lat, input.lon);
    const result = analyzeChart(planets);
    const dasha = calculateDashaSchedule(planets.Moon, birthDateObj);

    setInputState(input);
    setAnalysis(result);
    setDashaSchedule(dasha);

    if (shouldScroll && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  // Run initial calculation on load
  useEffect(() => {
    runCalculation(inputState, false);
  }, []);

  // Handle URL route inspection on load and history popstate
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;

      setIsShadiMuhuratRoute(path === SHADI_MUHURAT_PATH);
      setIsKundliMatchingScoreRoute(path === KUNDLI_MATCHING_SCORE_PATH);
      setIsGunMilanBelow18Route(path === GUN_MILAN_BELOW_18_PATH);
      setIsKundliMatchingWithoutExactBirthTimeRoute(path === KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_PATH);
      setIsManglikDoshaCheckCancellationRoute(path === MANGLIK_DOSHA_CHECK_CANCELLATION_PATH);
      setIsCanManglikMarryNonManglikRoute(path === CAN_MANGLIK_MARRY_NON_MANGLIK_PATH);
      setIsKaalSarpDoshaTypesRoute(path === KAAL_SARP_DOSHA_TYPES_PATH);
      setIsBhakootDoshaRoute(path === BHAKOOT_DOSHA_PATH);
      setIsNadiDoshaRoute(path === NADI_DOSHA_PATH);

      if (path.startsWith('/yoga/')) {
        const slug = path.replace('/yoga/', '').replace(/\/$/, '');
        const article = YOGA_ENCYCLOPEDIA.find((a) => a.slug === slug);
        if (article) {
          setIsNotFoundRoute(false);
          setActiveYogaArticle(article);
          updatePageSEO({
            title: yogaDocumentTitle(article),
            description: article.metaDescription,
            canonicalUrl: `${DOMAIN}/yoga/${article.slug}`,
            ogType: 'article'
          });
          return;
        } else {
          setIsNotFoundRoute(true);
          setActiveYogaArticle(null);
          setActivePolicyModal(null);
          updatePageSEO({
            title: '404 — Astrological Guide Not Found | KundliYog',
            description: 'The requested Kundli Yog guide does not exist in our classical encyclopedia.',
            noindex: true
          });
          return;
        }
      } else if (path === '/about-us') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('about');
        updatePageSEO({
          title: 'About KundliYog — Classical Vedic Astrology Heritage & Ephemeris',
          description: 'About KundliYog: a classical Vedic astrology project built on Parashari Jyotish principles, Chitrapaksha Lahiri ephemeris accuracy and full client-side privacy.',
          canonicalUrl: `${DOMAIN}/about-us`
        });
        return;
      } else if (path === '/privacy-policy') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('privacy');
        updatePageSEO({
          title: 'Privacy Policy — 100% Client-Side Ephemeris & Zero Storage | KundliYog',
          description: 'Read the KundliYog privacy policy: birth details never leave your browser, with zero database storage, zero tracking cookies and client-side calculations.',
          canonicalUrl: `${DOMAIN}/privacy-policy`
        });
        return;
      } else if (path === '/terms-and-conditions') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('terms');
        updatePageSEO({
          title: 'Terms & Conditions — KundliYog Vedic Astrology',
          description: 'Terms and conditions for using KundliYog free Vedic astrology services: calculator access, educational yoga analysis, ephemeris data and user responsibilities.',
          canonicalUrl: `${DOMAIN}/terms-and-conditions`
        });
        return;
      } else if (path === '/disclaimer') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('disclaimer');
        updatePageSEO({
          title: 'Astrological Guidance Disclaimer — KundliYog',
          description: 'Astrological guidance disclaimer for KundliYog: horoscope calculations and yoga evaluations offer guidance from classical texts, not professional advice.',
          canonicalUrl: `${DOMAIN}/disclaimer`
        });
        return;
      } else if (path === '/contact-us') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('contact');
        updatePageSEO({
          title: 'Contact Us — KundliYog Astrology Research & Support',
          description: 'Contact the KundliYog research and support team for classical Jyotish feedback, ephemeris questions, correction requests and educational collaborations.',
          canonicalUrl: `${DOMAIN}/contact-us`
        });
        return;
      } else if (path === '/sitemap') {
        setIsNotFoundRoute(false);
        setActivePolicyModal('sitemap');
        updatePageSEO({
          title: 'Complete Sitemap — KundliYog Vedic Astrology Directory',
          description: 'Browse the KundliYog sitemap directory: all classical yoga guides, dosha explainers, matching articles, ephemeris calculators and policy pages on the site.',
          canonicalUrl: `${DOMAIN}/sitemap`
        });
        return;
      } else if (path === SHADI_MUHURAT_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: SHADI_MUHURAT_TITLE,
          description: SHADI_MUHURAT_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${SHADI_MUHURAT_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === KUNDLI_MATCHING_SCORE_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: KUNDLI_MATCHING_SCORE_TITLE,
          description: KUNDLI_MATCHING_SCORE_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${KUNDLI_MATCHING_SCORE_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === GUN_MILAN_BELOW_18_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: GUN_MILAN_BELOW_18_TITLE,
          description: GUN_MILAN_BELOW_18_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${GUN_MILAN_BELOW_18_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_TITLE,
          description: KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${KUNDLI_MATCHING_WITHOUT_EXACT_BIRTH_TIME_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === MANGLIK_DOSHA_CHECK_CANCELLATION_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: MANGLIK_DOSHA_CHECK_CANCELLATION_TITLE,
          description: MANGLIK_DOSHA_CHECK_CANCELLATION_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${MANGLIK_DOSHA_CHECK_CANCELLATION_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === CAN_MANGLIK_MARRY_NON_MANGLIK_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: CAN_MANGLIK_MARRY_NON_MANGLIK_TITLE,
          description: CAN_MANGLIK_MARRY_NON_MANGLIK_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${CAN_MANGLIK_MARRY_NON_MANGLIK_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === KAAL_SARP_DOSHA_TYPES_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: KAAL_SARP_DOSHA_TYPES_TITLE,
          description: KAAL_SARP_DOSHA_TYPES_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${KAAL_SARP_DOSHA_TYPES_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === BHAKOOT_DOSHA_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: BHAKOOT_DOSHA_TITLE,
          description: BHAKOOT_DOSHA_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${BHAKOOT_DOSHA_PATH}`,
          ogType: 'article'
        });
        return;
      } else if (path === NADI_DOSHA_PATH) {
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO({
          title: NADI_DOSHA_TITLE,
          description: NADI_DOSHA_DESCRIPTION,
          canonicalUrl: `${DOMAIN}${NADI_DOSHA_PATH}`,
          ogType: 'article'
        });
        return;
      }

      if (path === '/' || path === '') {
        // Default home route
        setIsNotFoundRoute(false);
        setActiveYogaArticle(null);
        setActivePolicyModal(null);
        updatePageSEO(DEFAULT_SEO);
        return;
      }

      // Unrecognized route -> set 404 state and noindex
      setIsNotFoundRoute(true);
      setActiveYogaArticle(null);
      setActivePolicyModal(null);
      updatePageSEO({
        title: '404 — Page Not Found | KundliYog',
        description: 'The requested astrological resource could not be found.',
        noindex: true
      });
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Reset every route flag and return the URL to the homepage. Used whenever a
  // header/footer action targets a homepage section from another route
  // (a standalone yoga page, an editorial article, or a policy route).
  const resetToHomeRoute = () => {
    setIsNotFoundRoute(false);
    setActiveYogaArticle(null);
    setActivePolicyModal(null);
    setIsShadiMuhuratRoute(false);
    setIsKundliMatchingScoreRoute(false);
    setIsGunMilanBelow18Route(false);
    setIsKundliMatchingWithoutExactBirthTimeRoute(false);
    setIsManglikDoshaCheckCancellationRoute(false);
    setIsCanManglikMarryNonManglikRoute(false);
    setIsKaalSarpDoshaTypesRoute(false);
    setIsBhakootDoshaRoute(false);
    setIsNadiDoshaRoute(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    updatePageSEO(DEFAULT_SEO);
  };

  const scrollToElementById = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    if (window.location.pathname !== '/') {
      resetToHomeRoute();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToCalculator = () => {
    const needsHome = window.location.pathname !== '/';
    if (needsHome) resetToHomeRoute();
    setTimeout(() => scrollToElementById('calculator'), needsHome ? 100 : 0);
  };

  const handleScrollToYogaDirectory = () => {
    const needsHome = window.location.pathname !== '/';
    if (needsHome) resetToHomeRoute();
    setTimeout(() => scrollToElementById('yoga-directory'), needsHome ? 100 : 0);
  };

  const handleGoToSection = (sectionId: string) => {
    const needsHome = window.location.pathname !== '/';
    if (needsHome) resetToHomeRoute();
    setTimeout(() => scrollToElementById(sectionId), needsHome ? 100 : 0);
  };

  // Navigate to a yoga's dedicated standalone page at /yoga/<slug>. The full
  // homepage is NOT rendered underneath — App swaps <main> to YogaArticlePage.
  const handleNavigateToYogaSlug = (slug: string) => {
    const article = YOGA_ENCYCLOPEDIA.find((a) => a.slug === slug);
    if (!article) return;
    setIsNotFoundRoute(false);
    setActivePolicyModal(null);
    setActiveYogaArticle(article);
    window.history.pushState({}, '', `/yoga/${slug}`);
    updatePageSEO({
      title: yogaDocumentTitle(article),
      description: article.metaDescription,
      canonicalUrl: `${DOMAIN}/yoga/${article.slug}`,
      ogType: 'article'
    });
    window.scrollTo({ top: 0 });
  };

  // From a standalone yoga page: return to the homepage encyclopedia directory
  // (a deliberate landing section, not wherever the scroll position happened to be).
  const handleBackToYogaDirectory = () => {
    setActiveYogaArticle(null);
    if (window.location.pathname.startsWith('/yoga/')) {
      window.history.pushState({}, '', '/');
      updatePageSEO(DEFAULT_SEO);
    }
    setTimeout(() => scrollToElementById('yoga-directory'), 100);
  };

  // From a standalone yoga page: go to the homepage calculator.
  const handleCheckInCalculatorFromYoga = () => {
    setActiveYogaArticle(null);
    if (window.location.pathname.startsWith('/yoga/')) {
      window.history.pushState({}, '', '/');
      updatePageSEO(DEFAULT_SEO);
    }
    setTimeout(() => scrollToElementById('calculator'), 100);
  };

  const handleOpenPolicyModal = (
    type: 'privacy' | 'terms' | 'disclaimer' | 'about' | 'contact' | 'sitemap'
  ) => {
    setIsNotFoundRoute(false);
    // Policy pages are modals over the homepage — leave any standalone yoga
    // page so the modal never floats above the wrong route's content.
    setActiveYogaArticle(null);
    setActivePolicyModal(type);
    const pathMap: Record<string, string> = {
      about: '/about-us',
      contact: '/contact-us',
      privacy: '/privacy-policy',
      terms: '/terms-and-conditions',
      disclaimer: '/disclaimer',
      sitemap: '/sitemap'
    };

    const seoMap: Record<string, { title: string; description: string; canonicalUrl: string }> = {
      about: {
        title: 'About KundliYog — Classical Vedic Astrology Heritage & Ephemeris',
        description: 'About KundliYog: a classical Vedic astrology project built on Parashari Jyotish principles, Chitrapaksha Lahiri ephemeris accuracy and full client-side privacy.',
        canonicalUrl: `${DOMAIN}/about-us`
      },
      contact: {
        title: 'Contact Us — KundliYog Astrology Research & Support',
        description: 'Contact the KundliYog research and support team for classical Jyotish feedback, ephemeris questions, correction requests and educational collaborations.',
        canonicalUrl: `${DOMAIN}/contact-us`
      },
      privacy: {
        title: 'Privacy Policy — 100% Client-Side Ephemeris & Zero Storage | KundliYog',
        description: 'Read the KundliYog privacy policy: birth details never leave your browser, with zero database storage, zero tracking cookies and client-side calculations.',
        canonicalUrl: `${DOMAIN}/privacy-policy`
      },
      terms: {
        title: 'Terms & Conditions — KundliYog Vedic Astrology',
        description: 'Terms and conditions for using KundliYog free Vedic astrology services: calculator access, educational yoga analysis, ephemeris data and user responsibilities.',
        canonicalUrl: `${DOMAIN}/terms-and-conditions`
      },
      disclaimer: {
        title: 'Astrological Guidance Disclaimer — KundliYog',
        description: 'Astrological guidance disclaimer for KundliYog: horoscope calculations and yoga evaluations offer guidance from classical texts, not professional advice.',
        canonicalUrl: `${DOMAIN}/disclaimer`
      },
      sitemap: {
        title: 'Complete Sitemap — KundliYog Vedic Astrology Directory',
        description: 'Browse the KundliYog sitemap directory: all classical yoga guides, dosha explainers, matching articles, ephemeris calculators and policy pages on the site.',
        canonicalUrl: `${DOMAIN}/sitemap`
      }
    };

    const path = pathMap[type];
    if (path) {
      window.history.pushState({}, '', path);
      if (seoMap[type]) {
        updatePageSEO(seoMap[type]);
      }
    }
  };

  const handleClosePolicyModal = () => {
    setActivePolicyModal(null);
    if (
      ['/about-us', '/contact-us', '/privacy-policy', '/terms-and-conditions', '/disclaimer', '/sitemap'].includes(
        window.location.pathname
      )
    ) {
      resetToHomeRoute();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF8F2] text-[#003865] selection:bg-[#EFE6C8] selection:text-[#003865]">
      {/* HEADER */}
      <Header
        onGoHome={handleGoHome}
        onScrollToCalculator={handleScrollToCalculator}
        onScrollToYogaDirectory={handleScrollToYogaDirectory}
        onGoToSection={handleGoToSection}
        onOpenAbout={() => handleOpenPolicyModal('about')}
        onOpenContact={() => handleOpenPolicyModal('contact')}
      />

      <main className="flex-grow">
        {isNotFoundRoute ? (
          <div className="max-w-3xl mx-auto px-4 py-20 sm:py-28 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white border border-[#E2DCB9] flex items-center justify-center text-[#003865] shadow-sm">
              <Compass className="w-8 h-8 text-[#FBAF3C]" />
            </div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DCB9] text-[#003865] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span>HTTP 404 • Resource Not Found</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-cinzel text-[#003865] mb-4 tracking-tight">
              Astrological Guide Not Found
            </h1>
            <p className="text-sm sm:text-base text-[#828892] max-w-lg mx-auto mb-8 leading-relaxed font-normal">
              The requested Kundli Yog guide or page could not be located in our Parashari encyclopedia. You can calculate your birth chart or explore all classical yogas in the directory below.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  window.history.pushState({}, '', '/');
                  setIsNotFoundRoute(false);
                  updatePageSEO(DEFAULT_SEO);
                  setTimeout(() => handleScrollToCalculator(), 100);
                }}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-[#FBAF3C] hover:bg-[#e59f30] text-[#003865] border border-[#e59f30] transition shadow-xs cursor-pointer flex items-center space-x-2"
              >
                <Compass className="w-4 h-4" />
                <span>Go to Kundli Yog Calculator</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  window.history.pushState({}, '', '/sitemap');
                  setIsNotFoundRoute(false);
                  handleOpenPolicyModal('sitemap');
                }}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-white hover:bg-[#FAF8F2] text-[#003865] border border-[#E2DCB9] transition shadow-xs cursor-pointer flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Browse Full Sitemap</span>
              </button>
            </div>
          </div>
        ) : isShadiMuhuratRoute ? (
          <ShadiMuhuratArticle />
        ) : isKundliMatchingScoreRoute ? (
          <KundliMatchingScoreArticle />
        ) : isGunMilanBelow18Route ? (
          <GunMilanBelow18Article />
        ) : isKundliMatchingWithoutExactBirthTimeRoute ? (
          <KundliMatchingWithoutExactBirthTimeArticle />
        ) : isManglikDoshaCheckCancellationRoute ? (
          <ManglikDoshaCheckCancellationArticle />
        ) : isCanManglikMarryNonManglikRoute ? (
          <CanManglikMarryNonManglikArticle />
        ) : isKaalSarpDoshaTypesRoute ? (
          <KaalSarpDoshaTypesArticle />
        ) : isBhakootDoshaRoute ? (
          <BhakootDoshaArticle />
        ) : isNadiDoshaRoute ? (
          <NadiDoshaArticle />
        ) : activeYogaArticle ? (
          <YogaArticlePage
            article={activeYogaArticle}
            onNavigateToYoga={handleNavigateToYogaSlug}
            onCheckInCalculator={handleCheckInCalculatorFromYoga}
            onBackToDirectory={handleBackToYogaDirectory}
          />
        ) : (
          <>
            {/* HERO SECTION */}
            <section className="relative pt-12 pb-8 overflow-hidden">
              <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[280px] rounded-full blur-3xl bg-[#FBAF3C]/15"></div>
                <div className="absolute top-10 right-1/4 translate-x-1/2 w-[550px] h-[280px] rounded-full blur-3xl bg-[#003865]/10"></div>
                <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full blur-3xl bg-[#E2DCB9]/30"></div>
              </div>

              <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h1 className="text-3xl sm:text-5xl font-extrabold font-cinzel tracking-tight mb-3 leading-tight text-[#003865]">
                  <span className="text-[#FBAF3C]">Kundli Yog</span> Calculator &amp; Free Vedic Chart Analyzer
                </h1>

                <p className="text-base sm:text-lg font-cinzel font-semibold text-[#003865] mb-3">
                  Discover Every Auspicious Kundli Yog in Your Vedic Birth Chart
                </p>

                <p className="text-sm sm:text-base max-w-2xl mx-auto mb-8 font-normal leading-relaxed text-[#828892]">
                  Classical Vedic Astrology (Jyotish) reveals your destiny blueprint through planetary alignments. Calculate which powerful <strong className="text-[#003865] font-semibold">Kundli Yog</strong> combinations — including Raj Yog, Dhan Yog, and Panch Mahapurusha — are formed in your horoscope using Chitrapaksha Lahiri sidereal ephemeris.
                </p>

                {/* Hero example birth chart — below the H1 + intro, immediately above the calculator tool */}
                <figure className="mb-8">
                  <img
                    src="/images/kundli-yog-calculator-birth-chart-example.webp"
                    alt="Example Vedic birth chart (kundli) in North Indian diamond style from the Kundli Yog Calculator, with Gajakesari Yoga highlighted — Moon in Cancer in the ascendant and Jupiter in the 10th house"
                    width={1200}
                    height={1200}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full max-w-xl mx-auto rounded-2xl border border-[#E2DCB9] shadow-sm"
                  />
                </figure>

                {/* BIRTH FORM */}
                <BirthForm
                  initialValues={inputState}
                  onSubmit={(val) => runCalculation(val, true)}
                />
              </div>
            </section>

        {/* HOW IT WORKS / EDUCATIONAL SECTION */}
        <section id="how-it-works" className="max-w-5xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Warm Amber Gold */}
            <div className="bg-white border border-[#E2DCB9] hover:border-[#003865] rounded-2xl p-5 text-left shadow-xs transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F2] border border-[#E2DCB9] flex items-center justify-center text-[#FBAF3C] mb-3 shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#003865] font-cinzel mb-1">Lahiri Sidereal Precision</h3>
              <p className="text-xs text-[#2C3138] leading-relaxed font-normal">
                Calculates Julian Day and exact Chitrapaksha Ayanamsa to locate planetary constellations and the true Ascendant (Lagna).
              </p>
            </div>

            {/* Card 2: Deep Harbor Navy */}
            <div className="bg-white border border-[#E2DCB9] hover:border-[#003865] rounded-2xl p-5 text-left shadow-xs transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F2] border border-[#E2DCB9] flex items-center justify-center text-[#003865] mb-3 shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#003865] font-cinzel mb-1">Parashari Scriptural Principles</h3>
              <p className="text-xs text-[#2C3138] leading-relaxed font-normal">
                Cross-references Kendra-Trikona lordships, mutual aspects, dispositor alignments, and cancellation rules (Neech Bhanga).
              </p>
            </div>

            {/* Card 3: Amber & Navy */}
            <div className="bg-white border border-[#E2DCB9] hover:border-[#003865] rounded-2xl p-5 text-left shadow-xs transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F2] border border-[#E2DCB9] flex items-center justify-center text-[#FBAF3C] mb-3 shadow-xs">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#003865] font-cinzel mb-1">Dasha Activation Timeline</h3>
              <p className="text-xs text-[#2C3138] leading-relaxed font-normal">
                Computes the 120-year Vimshottari cycle from Moon’s exact nakshatra to reveal which yogas are currently triggered in your life.
              </p>
            </div>
          </div>
        </section>

        {/* RESULTS SECTION */}
        {analysis && (
          <section ref={resultsRef} id="results-section" className="max-w-6xl mx-auto px-4 py-8">
            {/* OVERVIEW HIGHLIGHT BANNER WITH DOWNLOAD KUNDLI BUTTON */}
            <OverviewBanner
              userName={inputState.userName}
              analysis={analysis}
              onOpenShareModal={() => setIsShareModalOpen(true)}
              onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
            />

            {/* TAB NAVIGATION */}
            <div className="flex border-b border-[#E2DCB9] mb-6 space-x-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                id="tab-btn-yogas"
                onClick={() => setActiveTab('yogas')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'yogas'
                    ? 'border-[#003865] text-[#003865] bg-white rounded-t-lg shadow-xs'
                    : 'border-transparent text-[#828892] hover:text-[#003865]'
                }`}
              >
                👑 Detected Kundli Yogas ({analysis.yogas.length})
              </button>
              <button
                id="tab-btn-chart"
                onClick={() => setActiveTab('chart')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'chart'
                    ? 'border-[#003865] text-[#003865] bg-white rounded-t-lg shadow-xs'
                    : 'border-transparent text-[#828892] hover:text-[#003865]'
                }`}
              >
                📜 Kundli Visual Chart
              </button>
              <button
                id="tab-btn-dasha"
                onClick={() => setActiveTab('dasha')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'dasha'
                    ? 'border-[#003865] text-[#003865] bg-white rounded-t-lg shadow-xs'
                    : 'border-transparent text-[#828892] hover:text-[#003865]'
                }`}
              >
                ⏳ Dasha Activation Timeline
              </button>
              <button
                id="tab-btn-planets"
                onClick={() => setActiveTab('planets')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'planets'
                    ? 'border-[#003865] text-[#003865] bg-white rounded-t-lg shadow-xs'
                    : 'border-transparent text-[#828892] hover:text-[#003865]'
                }`}
              >
                🪐 Planetary Coordinates
              </button>
            </div>

            {/* TAB CONTENTS */}
            <div className="transition-all duration-300">
              {activeTab === 'yogas' && (
                <YogasGrid
                  userName={inputState.userName}
                  chartScore={analysis.chartScore}
                  yogas={analysis.yogas}
                  onOpenShareModal={() => setIsShareModalOpen(true)}
                  onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
                />
              )}

              {activeTab === 'chart' && (
                <div id="chart-section">
                  <KundliChart
                    lagnaSign={analysis.lagnaSign}
                    planetData={analysis.planetData}
                    initialStyle={inputState.chartStyle}
                  />
                </div>
              )}

              {activeTab === 'dasha' && (
                <div id="dasha-section">
                  <DashaTimeline
                    dashaSchedule={dashaSchedule}
                    moonNakshatra={analysis.nakshatraName}
                    pada={analysis.nakshatraPada}
                  />
                </div>
              )}

              {activeTab === 'planets' && (
                <PlanetaryTable planetData={analysis.planetData} />
              )}
            </div>

            {/* QUICK ACTION BAR AT BOTTOM OF RESULTS */}
            <div className="mt-10 p-5 rounded-2xl bg-white border border-[#E2DCB9] flex flex-wrap items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center space-x-2 text-xs text-[#828892]">
                <ShieldCheck className="w-4 h-4 text-[#FBAF3C]" />
                <span>Complete Vedic horoscope and yoga report calculated for <strong className="text-[#003865]">{inputState.userName}</strong></span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  id="results-bottom-download-btn"
                  onClick={() => setIsDownloadModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#FBAF3C] hover:bg-[#e59f30] text-[#003865] border border-[#e59f30] text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Full Kundli Report</span>
                </button>
                <button
                  id="results-bottom-story-btn"
                  onClick={() => setIsShareModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#FAF8F2] hover:bg-[#EFE6C8] text-[#003865] text-xs font-bold transition border border-[#E2DCB9] cursor-pointer shadow-xs"
                >
                  Story Card
                </button>
              </div>
            </div>
          </section>
        )}

        {/* pSEO CLASSICAL YOGAS DIRECTORY & ENCYCLOPEDIA */}
        <PSEOYogaDirectory
          onSelectYogaForTesting={(yogaName) => handleScrollToCalculator()}
          onScrollToCalculator={handleScrollToCalculator}
          onSelectArticle={(art) => handleNavigateToYogaSlug(art.slug)}
        />

        {/* SEMANTIC YOGA KNOWLEDGE ARCHITECTURE & PROGRAMMATIC SILOS */}
        <SemanticYogaGuide
          onSelectYoga={(art) => handleNavigateToYogaSlug(art.slug)}
          onScrollToCalculator={handleScrollToCalculator}
        />

        {/* PROGRAMMATIC FAQ SECTION (Lazy-Loaded with low-profile skeleton) */}
        <Suspense
          fallback={
            <section className="max-w-4xl mx-auto px-4 py-16 text-center">
              <div className="h-6 w-48 bg-slate-200 rounded-md mx-auto mb-4 animate-pulse" />
              <div className="h-4 w-72 bg-slate-100 rounded-md mx-auto mb-8 animate-pulse" />
              <div className="space-y-3">
                <div className="h-14 bg-white border border-[#E2DCB9] rounded-xl animate-pulse" />
                <div className="h-14 bg-white border border-[#E2DCB9] rounded-xl animate-pulse" />
                <div className="h-14 bg-white border border-[#E2DCB9] rounded-xl animate-pulse" />
              </div>
            </section>
          }
        >
          <FAQSection />
        </Suspense>
          </>
        )}
      </main>

      {/* LAZY-LOADED OVERLAYS & MODALS (Loaded on-demand only when triggered) */}
      <Suspense fallback={null}>
        {analysis && isShareModalOpen && (
          <ShareModal
            isOpen={isShareModalOpen}
            onClose={() => setIsShareModalOpen(false)}
            userName={inputState.userName}
            analysis={analysis}
          />
        )}

        {analysis && isDownloadModalOpen && (
          <DownloadReportModal
            isOpen={isDownloadModalOpen}
            onClose={() => setIsDownloadModalOpen(false)}
            input={inputState}
            analysis={analysis}
            dashaSchedule={dashaSchedule}
          />
        )}

        {activePolicyModal === 'privacy' && (
          <PrivacyPolicyModal
            isOpen={true}
            onClose={handleClosePolicyModal}
          />
        )}

        {activePolicyModal === 'terms' && (
          <TermsModal
            isOpen={true}
            onClose={handleClosePolicyModal}
          />
        )}

        {activePolicyModal === 'disclaimer' && (
          <DisclaimerModal
            isOpen={true}
            onClose={handleClosePolicyModal}
          />
        )}

        {activePolicyModal === 'about' && (
          <AboutModal
            isOpen={true}
            onClose={handleClosePolicyModal}
          />
        )}

        {activePolicyModal === 'contact' && (
          <ContactModal
            isOpen={true}
            onClose={handleClosePolicyModal}
          />
        )}

        {activePolicyModal === 'sitemap' && (
          <SitemapModal
            isOpen={true}
            onClose={handleClosePolicyModal}
            onNavigateToYoga={handleNavigateToYogaSlug}
            onScrollToCalculator={handleScrollToCalculator}
            onOpenPolicy={handleOpenPolicyModal}
          />
        )}
      </Suspense>

      {/* FOOTER */}
      <Footer
        onOpenPolicy={handleOpenPolicyModal}
        onScrollToCalculator={handleScrollToCalculator}
        onScrollToYogaDirectory={handleScrollToYogaDirectory}
        onNavigateToYoga={handleNavigateToYogaSlug}
      />
    </div>
  );
}
