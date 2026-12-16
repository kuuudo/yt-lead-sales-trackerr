/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import Tree from './pages/Tree';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, Globe, Video, Library, Briefcase, Users, LogOut, Loader2, User as UserIcon, Settings as SettingsIcon, Menu, X, Star, MessageSquareText, ChevronDown, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTracker, useLanguage } from './lib/hooks';
import { AuthProvider, useAuth } from './lib/auth';
import { useAccessStatus } from './lib/useAccessStatus';
import { ALWAYS_ALLOWED_EMAILS } from './lib/accessConfig';
import { ViewingProvider, useViewing } from './lib/ViewingContext';
import { OnboardingOverlayProvider } from './lib/onboarding-overlay';
import { TutorialProvider } from './lib/tutorial-overlay';
import TutorialRunner from './components/tutorial/TutorialRunner';
import { useEffectiveIdentity } from './lib/useEffectiveIdentity';
import { useOnboardingHubIndicator } from './lib/onboardingHubIndicator';
import MobileRankingsButton from './components/MobileRankingsButton';
import OnboardingOverlay from './components/onboarding/OnboardingOverlay';
import OnboardingGate from './components/onboarding/OnboardingGate';
import LeaveTestimonialModal from './components/testimonial/LeaveTestimonialModal';
import Auth from './pages/Auth';
import ContinuationRelay from './pages/ContinuationRelay';
import PlatformContinuation from './pages/PlatformContinuation';
import { DrillDownProvider } from './lib/DrillDownContext';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import Videos from './pages/Videos';
import Analytics from './pages/Analytics';
import JourneyAnalytics from './pages/JourneyAnalytics';
import PartnerAnalytics from './pages/PartnerAnalytics';
import Installation from './pages/Installation';
import VideoDetail from './pages/VideoDetail';
import AssetDetail from './pages/AssetDetail';
import AssetAnalytics from './pages/AssetAnalytics';
import CampaignDetail from './pages/CampaignDetail';
import InDepthAnalytics from './pages/InDepthAnalytics';
import Track from './pages/Track';
import Settings from './pages/Settings';
import GettingStarted from './pages/GettingStarted';
import AnalyticsTest from './pages/AnalyticsTest';
import Pricing from './pages/Pricing';
import Upgrade from './pages/Upgrade';
import AdminBilling from './pages/AdminBilling';
import FloatingStatsControl from './pages/FloatingStatsControl';
import Workspace from './pages/Workspace';
import WorkspaceHub from './pages/WorkspaceHub';
import BoardPage from './pages/BoardPage';
import UnmappedVideos from './pages/UnmappedVideos';
import Assets from './pages/Assets';
import Marketplace from './pages/Marketplace';
import MarketerAnalytics from './pages/MarketerAnalytics';
import AssignmentDetail from './pages/AssignmentDetail';
import CreateAssignment from './pages/CreateAssignment';
import PromotionDetail from './pages/PromotionDetail';
import PromotionJourneyMap from './pages/PromotionJourneyMap';
import IndividualPromotionAnalytics from './pages/IndividualPromotionAnalytics';
import TrackingDomainDetail from './pages/TrackingDomainDetail';
import Overview from './pages/operator/Overview';
import Members from './pages/operator/Members';
import MemberDetail from './pages/operator/MemberDetail';
import InviteMember from './pages/operator/InviteMember';
import AcceptInvitation from './pages/operator/AcceptInvitation';
import TrackingDomains from './pages/TrackingDomains';
import AdminTestimonials from './pages/AdminTestimonials';
import Testimonials from './pages/Testimonials';
import Website from './pages/Website';
import PublicPlansPage from './pages/public/WebsitePricing/PublicPlansPage';
import FounderLifetimePage from './pages/public/WebsitePricing/FounderLifetimePage';
import FounderThankYouPage from './pages/public/WebsitePricing/FounderThankYouPage';
import CompetitionPage from './pages/public/competition/CompetitionPage';
import ParticipantPortal from './pages/public/competition/ParticipantPortal';
import AdminCompetition from './pages/public/competition/AdminCompetition';
import AllAssetsAnalytics from './pages/AllAssetsAnalytics';
import AllPromotionsAnalytics from './pages/AllPromotionsAnalytics';
import AllCampaignAnalytics from './pages/AllCampaignAnalytics';
import CampaignAnalytics from './pages/CampaignAnalytics';
import CampaignJourneyMap from './pages/CampaignJourneyMap';
import CampaignStructureMap from './pages/CampaignStructureMap';
import AssetAnalyticsMock from './pages/AssetAnalyticsMock';
import AdminCustomers from './pages/AdminCustomers';
import Team from './pages/Team';
import SponsorDemo from './pages/public/marketing/sponsor/SponsorDemo';
import SponsorLandingPage from './pages/public/marketing/sponsor/SponsorLandingPage';
import InterviewDemo from './pages/public/marketing/interviewmarketers/InterviewDemo';
import InterviewLandingPage from './pages/public/marketing/interviewmarketers/InterviewLandingPage';
import InterviewHub from './pages/public/marketing/freeContest/InterviewHub';
import DiyDemo from './pages/public/marketing/freeContest/DiyDemo';
import AgencyDemo from './pages/public/marketing/agency/AgencyDemo';
import AgencyLandingPage from './pages/public/marketing/agency/AgencyLandingPage';
import BusinessOwnerDemo from './pages/public/marketing/businessOwner/BusinessOwnerDemo';
import BusinessOwnerLandingPage from './pages/public/marketing/businessOwner/BusinessOwnerLandingPage';
import BusinessHireAgencyDemo from './pages/public/marketing/businessHireAgency/BusinessHireAgencyDemo';
import BusinessHireAgencyLandingPage from './pages/public/marketing/businessHireAgency/BusinessHireAgencyLandingPage';
import VSLPlayer from './pages/public/VSL/1ST/VSLPlayer';
import OnboardingFlow from './pages/onboardingFlow/OnboardingFlow';
import { useLinkOnboardingOnSignIn } from './lib/onboardingSync';
import { useMyTeam } from './lib/useMyTeam';
import { applyTheme, getStoredTheme } from './lib/theme';
// Top-level path segments that are "real" app pages (i.e. matched by an
// explicit <Route> before the catch-all "/:token" route). If a single-segment
// pathname is NOT in this set, react-router falls through to "/:token" and
// renders the Track relay page — which should never show the app chrome.
// Keep this in sync with the top-level routes registered in MainContent().
const KNOWN_APP_PATHS = new Set([
  'dashboard', 'tree', 'campaigns', 'videos', 'assets', 'unmapped-videos',
  'analytics', 'installation', 'settings', 'pricing', 'workspace',
  'marketplace', 'operator', 'testimonials', 'testimonialss', 'website',
  'analytics-test', 'team',
]);


// True for any route that is part of the external redirect/relay flow
// (kaksidigitals.com/1234 -> vstrk.com/123 -> final destination):
// /r/platform, /r/:relayToken, /track/:token, and the bare /:token
// fallback. These are intentionally chrome-less — no nav bar, no banner.
function isRelayRoute(pathname: string): boolean {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return false;

  if (segments[0] === 'r') return true; // /r/platform, /r/:relayToken
  if (segments[0] === 'track') return true; // /track/:token

  // Bare single-segment path that isn't a known app route -> caught by
  // the "/:token" fallback route (Track).
  return segments.length === 1 && !KNOWN_APP_PATHS.has(segments[0]);
}

// Public, login-free sponsor demo (shareable link). Full-screen, so the app
// nav bar is hidden here. Registered in BOTH the logged-out and logged-in
// route tables below; it renders only static presentation content.
const SPONSOR_DEMO_PATHS = ['/insights/1e'];
function isSponsorDemoRoute(pathname: string): boolean {
  return SPONSOR_DEMO_PATHS.includes(pathname.replace(/\/+$/, ''));
}

// Standalone public sponsor landing page (shareable link: vstrk.com/1y).
// Same rules as the demo: registered in BOTH route tables, chrome hidden.
// NOTE: do NOT add '1y' to KNOWN_APP_PATHS. As a bare single-segment path it
// is treated by isRelayRoute() as chrome-less + exempt from the access gate,
// which is exactly what a public marketing page needs.
const SPONSOR_LANDING_PATHS = ['/1y'];
function isSponsorLandingRoute(pathname: string): boolean {
  return SPONSOR_LANDING_PATHS.includes(pathname.replace(/\/+$/, ''));
}

// Public "companies hiring marketing talent" pages (separate copy of the sponsor set).
//   landing: vstrk.com/2x           demo: vstrk.com/insights/2u
// Same rules as the sponsor pages: registered in BOTH route tables, chrome hidden.
// NOTE: do NOT add '2x' to KNOWN_APP_PATHS (same reason as '1y' above).
const INTERVIEW_DEMO_PATHS = ['/insights/2u'];
const INTERVIEW_LANDING_PATHS = ['/2x'];
// Free-marketing-contest hub (two options: free contest / DIY -> the 2u demo). Same rules as above.
const FREE_CONTEST_PATHS = ['/insights/2f'];
// Simplified DIY walkthrough (Start Here + Landing Page). The hub's DIY card links here.
const DIY_PATHS = ['/insights/2d'];
function isInterviewRoute(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '');
  return INTERVIEW_DEMO_PATHS.includes(p) || INTERVIEW_LANDING_PATHS.includes(p) || FREE_CONTEST_PATHS.includes(p) || DIY_PATHS.includes(p);
}

// Public "agencies and multi-client operators" pages (copy of the interview set).
//   landing: vstrk.com/4n           demo: vstrk.com/insights/4c
// Same rules as above: registered in BOTH route tables, chrome hidden.
// NOTE: do NOT add '4n' to KNOWN_APP_PATHS (same reason as '1y' above).
const AGENCY_DEMO_PATHS = ['/insights/4c'];
const AGENCY_LANDING_PATHS = ['/4n'];
function isAgencyRoute(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '');
  return AGENCY_DEMO_PATHS.includes(p) || AGENCY_LANDING_PATHS.includes(p);
}

// Public "business owners promoting online" pages (copy of the interview set).
//   landing: vstrk.com/3b           demo: vstrk.com/insights/3o
// Same rules as above: registered in BOTH route tables, chrome hidden.
// NOTE: do NOT add '3b' to KNOWN_APP_PATHS (same reason as '1y' above).
const BUSINESS_OWNER_DEMO_PATHS = ['/insights/3o'];
const BUSINESS_OWNER_LANDING_PATHS = ['/3b'];
function isBusinessOwnerRoute(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '');
  return BUSINESS_OWNER_DEMO_PATHS.includes(p) || BUSINESS_OWNER_LANDING_PATHS.includes(p);
}

// Public "business hire agency" pages (copy of the interview set).
//   landing: vstrk.com/5q           demo: vstrk.com/insights/5x
// Same rules as above: registered in BOTH route tables, chrome hidden.
// NOTE: do NOT add '5q' to KNOWN_APP_PATHS (same reason as '1y' above).
const BUSINESS_HIRE_AGENCY_DEMO_PATHS = ['/insights/5x'];
const BUSINESS_HIRE_AGENCY_LANDING_PATHS = ['/5q'];

function isBusinessHireAgencyRoute(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '');
  return BUSINESS_HIRE_AGENCY_DEMO_PATHS.includes(p) || BUSINESS_HIRE_AGENCY_LANDING_PATHS.includes(p);
}

// Local-only VSL recording stage (no data, no auth). Registered in BOTH route tables.
// NOTE: do NOT add this to KNOWN_APP_PATHS. As a bare single-segment path,
// isRelayRoute() already treats it as chrome-less and exempt from the access gate.
const VSL_1ST_PATH = '/vsl1stversionanimation';
// Public pre-signup onboarding. Do NOT add 'start' to KNOWN_APP_PATHS (bare single-segment path = chrome-less + exempt from access gate).
const ONBOARDING_PATH = '/start';

// Founder Lifetime Access promo: public, full-screen, for any visitor (logged in or out).
// Handled by an early return in MainContent; no nav, no access gate, no overlays.
const FOUNDER_OFFER_PATHS = ['/m/founder', '/m/founder-thank-you'];
function isFounderOfferRoute(pathname: string): boolean {
  return FOUNDER_OFFER_PATHS.includes(pathname.replace(/\/+$/, '').toLowerCase());
}

// VSTRK Competition: public registration, private participant portal and admin dashboard.
// Everything lives under /m/, is full-screen (no nav, no access gate, no overlays) and is handled by an
// early return in MainContent, like the Founder pages. No VSTRK account is needed except for the admin page,
// which is protected in the database (RLS + is_competition_admin()), not by this route table.
//   /m/competition   /m/competition/portal/:token   /m/account/competition
function isCompetitionRoute(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '').toLowerCase();
  return p === '/m/competition' || p.startsWith('/m/competition/portal/') || p === '/m/account/competition';
}

// Renders the top nav + viewing banner everywhere EXCEPT the relay/token
// redirect routes, without touching in-app navigation at all.
function AppChrome() {
  const location = useLocation();
  if (isRelayRoute(location.pathname) || isSponsorDemoRoute(location.pathname) || isSponsorLandingRoute(location.pathname) || isInterviewRoute(location.pathname) || isAgencyRoute(location.pathname) || isBusinessOwnerRoute(location.pathname) || isBusinessHireAgencyRoute(location.pathname) || isFounderOfferRoute(location.pathname) || isCompetitionRoute(location.pathname)) return null;

  return (
    <>
      <Navigation />
      <ViewingBanner />
    </>
  );
}

// Applies the saved theme only inside the logged-in app. Public / relay /
// marketing pages and logged-out screens always stay on the default black.
function ThemeSync() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isPublic =
    !user ||
    isRelayRoute(pathname) ||
    isSponsorDemoRoute(pathname) ||
    isSponsorLandingRoute(pathname) ||
    isInterviewRoute(pathname) ||
    isAgencyRoute(pathname) ||
    isBusinessOwnerRoute(pathname) ||
    isBusinessHireAgencyRoute(pathname) ||
    isFounderOfferRoute(pathname) ||
    isCompetitionRoute(pathname) ||
    pathname === VSL_1ST_PATH;
  useEffect(() => {
    applyTheme(isPublic ? null : getStoredTheme());
  }, [isPublic]);
  return null;
}

const HUB_PATH = '/settings/getting-started';

function HubDot() {
  return <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.7)]" />;
}

function Navigation() {
  const { lang, toggleLanguage, t } = useLanguage();
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);

  // Same source Marketplace.tsx already uses for its organization id.
  const { organizationId: ownOrgId } = useEffectiveIdentity();
  const { viewingOrgId, isReadOnly: isViewingReadOnly } = useViewing();
  // Operator Mode: rankings must follow the viewed member's org, not the operator's own.
  const effectiveOrgId = isViewingReadOnly ? viewingOrgId : ownOrgId;

  // "Get Started" indicator dot (new user / 10+ days away / release-key bump).
  const { showDot: showHubDot } = useOnboardingHubIndicator();

  // Approved Team Owner? Used to show the Team nav link (desktop + mobile).
  const { customer: myTeamCustomer } = useMyTeam();

  // Contextual default for the global mobile Rankings modal.
  const rankingsDefault = location.pathname === '/assets' ? 'assets' : 'promotions';


  // True hover/pointer capability — NOT a screen-width guess. A narrow
  // touchscreen laptop and a wide touch tablet both get this right, where
  // a `md:` breakpoint check alone would get them wrong.
  const [supportsHover, setSupportsHover] = useState(true);
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    setSupportsHover(query.matches);
    const onChange = (e: MediaQueryListEvent) => setSupportsHover(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Which item's submenu is open — desktop and mobile are separate DOM
  // trees, so they get separate state. Only one open at a time in each.
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);

  const links = [
    { to: '/tree', icon: Globe, label: t.nav.tree || 'Tree' },
    { to: '/campaigns', icon: Briefcase, label: t.nav.campaigns },
    { to: '/videos', icon: Video, label: t.nav.videos, children: [
    { to: '/analytics/indepth', label: 'Content Analytics' },
      { to: '/dashboard', label: t.nav.dashboard },
    ] },
    { to: '/assets', icon: Library, label: t.nav.assets, children: [
      { to: '/assets/analytics', label: 'Asset Analytics' },
    ] },
    { to: '/marketplace', icon: Briefcase, label: t.nav.marketplace, children: [
      { to: '/analytics/partners', label: 'Partner Analytics' },
    ] },
    { to: '/operator', icon: Users, label: t.nav.operator },
    // Team link only for an approved Owner (RLS-backed via useMyTeam).
    ...(myTeamCustomer
      ? [{ to: '/team', icon: Users, label: t.nav.team || 'Team' }]
      : []),
    { to: '/workspace', icon: Briefcase, label: t.nav.workspace },
    { to: HUB_PATH, icon: Compass, label: 'Get Started' },
  ];


  // Close the drawer whenever the route changes (e.g. after clicking a link).
  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopMenu(null);
    setOpenMobileMenu(null);
  }, [location.pathname]);

  // Close on Escape while the drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

// Close the desktop dropdown on outside click — only matters on
  // non-hover devices, where the dropdown is opened by a tap.
  useEffect(() => {
  if (!openDesktopMenu) return;

  const onPointerDownOutside = (e: PointerEvent) => {
    if (
      desktopNavRef.current &&
      !desktopNavRef.current.contains(e.target as Node)
    ) {
      setOpenDesktopMenu(null);
    }
  };

  document.addEventListener('pointerdown', onPointerDownOutside);

  return () => {
    document.removeEventListener('pointerdown', onPointerDownOutside);
  };
}, [openDesktopMenu]);

  // Prevent background scroll/overflow while the drawer is open on mobile.
  useEffect(() => {
    if (mobileOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-900/50 h-14 flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4 md:gap-10 min-w-0">
          {user && (
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="relative md:hidden -ml-1 w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors shrink-0"
            >
              <Menu size={20} />
              {showHubDot && (
                <span aria-hidden="true" className="absolute top-1 right-0.5 w-2 h-2 rounded-full bg-red-500" />
              )}
            </button>
          )}
          <Link to="/website" className="text-sm font-black uppercase tracking-[0.2em] text-white flex items-center gap-2 shrink-0">
            <div className="w-2 h-2 bg-red-600 rounded-sm shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
            Vstrk
          </Link>
          {user && (
            <div ref={desktopNavRef} className="hidden md:flex items-center gap-6">
              {links.map(({ to, icon: Icon, label, children }) => {
                const isActive =
                  location.pathname === to ||
                  (children?.some(child => child.to === location.pathname) ?? false);
                const hasChildren = !!children && children.length > 0;
                const isOpen = openDesktopMenu === to;
                return (
                  <div key={to} className="relative group">
                    <Link
                      to={to}
                      onClick={(e) => {
                        // Devices that can't hover: first tap opens the
                        // submenu instead of navigating. Hover-capable
                        // devices keep navigating immediately, unchanged.
                        if (hasChildren && !supportsHover) {
                          e.preventDefault();
                          setOpenDesktopMenu(isOpen ? null : to);
                        }
                      }}
                      className={`text-[10px] font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2 ${
                        isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {label}
                      {to === HUB_PATH && showHubDot && <HubDot />}
                    </Link>
                    {hasChildren && (
                      <div
                        className={`absolute left-0 top-full pt-3 z-50 ${
                          supportsHover ? 'hidden group-hover:block' : isOpen ? 'block' : 'hidden'
                        }`}
                      >
                        <div className="bg-zinc-950 border border-zinc-800 rounded-lg py-1.5 min-w-[180px] shadow-xl">
                          {children.map(child => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className={`block px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                                location.pathname === child.to
                                  ? 'text-white bg-zinc-900'
                                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage} style={{ display: 'none' }}
            className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-500 hover:text-zinc-300 transition-all text-[10px] font-bold uppercase tracking-widest"
          >
            <Globe size={11} />
            {lang === 'en' ? 'EN' : '中文'}
          </button>
          {user && (
            <div className="hidden md:flex items-center gap-4 pl-4 border-l border-zinc-900">
              <button
                onClick={() => setTestimonialModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-500 hover:text-white hover:border-zinc-700 transition-all text-[10px] font-bold uppercase tracking-widest"
              >
                <Star size={12} />
                Leave a Testimonial
              </button>
              <Link
                to="/settings"
                className={`w-8 h-8 rounded-full bg-zinc-900 border flex items-center justify-center transition-colors ${
                  location.pathname === '/settings'
                    ? 'border-violet-500 text-violet-400'
                    : 'border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <SettingsIcon size={14} />
              </Link>
              <button className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500">
                <UserIcon size={14} />
              </button>
              <button onClick={() => Promise.resolve(signOut()).finally(() => window.location.assign('/website'))} className="text-zinc-600 hover:text-red-500 transition-colors">
                <LogOut size={16} />
              </button>
            </div>
          )}
          {user && (
            <button
              className="md:hidden w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 shrink-0"
              aria-label="Account"
            >
              <UserIcon size={14} />
            </button>
          )}
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && user && (
          <React.Fragment key="mobile-nav">
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-nav-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed top-0 left-0 bottom-0 z-[70] w-72 max-w-[85vw] bg-zinc-950 border-r border-zinc-900/50 flex flex-col overflow-y-auto md:hidden"
            >
              <div className="flex items-center justify-between h-14 px-4 border-b border-zinc-900/50 shrink-0">
                <Link
                  to="/website"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-black uppercase tracking-[0.2em] text-white flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-red-600 rounded-sm shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                  Vstrk
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 flex flex-col gap-1 px-3 py-4">
                {links.map(({ to, icon: Icon, label, children }) => {
                  const isActive =
                    location.pathname === to ||
                    (children?.some(child => child.to === location.pathname) ?? false);
                  const hasChildren = !!children && children.length > 0;

                  if (!hasChildren) {
                    return (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                          isActive
                            ? 'text-white bg-zinc-900 border border-zinc-800'
                            : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                        }`}
                      >
                        <Icon size={15} className={isActive ? 'text-red-500' : ''} />
                        {label}
                        {to === HUB_PATH && showHubDot && <HubDot />}
                      </Link>
                    );
                  }

                  const isOpen = openMobileMenu === to;
                  return (
                    <div key={to}>
                      <button
                        type="button"
                        onClick={() => setOpenMobileMenu(isOpen ? null : to)}
                        aria-expanded={isOpen}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                          isActive
                            ? 'text-white bg-zinc-900 border border-zinc-800'
                            : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={15} className={isActive ? 'text-red-500' : ''} />
                          {label}
                        </span>
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="flex flex-col gap-1 pl-9 pt-1 pb-1">
                          <Link
                            to={to}
                            onClick={() => setMobileOpen(false)}
                            className={`px-3 py-2 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                              location.pathname === to
                                ? 'text-white bg-zinc-900 border border-zinc-800'
                                : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                            }`}
                          >
                            {label}
                          </Link>
                          {children.map(child => (
                            <Link
                              key={child.to}
                              to={child.to}
                              onClick={() => setMobileOpen(false)}
                              className={`px-3 py-2 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                                location.pathname === child.to
                                  ? 'text-white bg-zinc-900 border border-zinc-800'
                                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="px-3 py-4 border-t border-zinc-900/50 flex flex-col gap-1 shrink-0">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setTestimonialModalOpen(true);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 transition-all"
                >
                  <Star size={15} />
                  Leave a Testimonial
                </button>
                                <Link
                  to="/testimonials"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                    location.pathname === '/testimonials'
                      ? 'text-white bg-zinc-900 border border-zinc-800'
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                  }`}
                >
                  <MessageSquareText size={15} className={location.pathname === '/testimonials' ? 'text-red-500' : ''} />
                  Testimonials
                </Link>
                <button
                  onClick={toggleLanguage} style={{ display: 'none' }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 transition-all"
                >
                  <Globe size={15} />
                  {lang === 'en' ? 'EN' : '中文'}
                </button>
                <Link
                  to="/settings"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all ${
                    location.pathname === '/settings'
                      ? 'text-violet-400 bg-zinc-900 border border-zinc-800'
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                  }`}
                >
                  <SettingsIcon size={15} />
                  Settings
                </Link>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    Promise.resolve(signOut()).finally(() => window.location.assign('/website'));
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-[11px] font-bold uppercase tracking-widest text-zinc-600 hover:text-red-500 hover:bg-zinc-900/50 transition-all"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            </motion.div>
          </React.Fragment>
        )}
      </AnimatePresence>

      {user && (
        <LeaveTestimonialModal
          isOpen={testimonialModalOpen}
          onClose={() => setTestimonialModalOpen(false)}
        />
      )}

      {user && (
        <MobileRankingsButton organizationId={effectiveOrgId} defaultRanking={rankingsDefault} />
      )}
    </>
  );
}

function MainContent() {
const { user, loading } = useAuth();
useTracker();
const { pathname } = useLocation();

const isAlwaysAllowed = ALWAYS_ALLOWED_EMAILS.has(
  user?.email?.trim().toLowerCase() ?? ''
);

const access = useAccessStatus(user?.id);

  // Founder Lifetime Access promo pages: always public, before the loading spinner,
  // the access gate and the /pricing redirect. Only these two exact paths reach this.
  if (isFounderOfferRoute(pathname)) {
    return (
      <Routes>
        <Route path="/m/founder" element={<FounderLifetimePage />} />
        <Route path="/m/founder-thank-you" element={<FounderThankYouPage />} />
      </Routes>
    );
  }
  // VSTRK Competition pages (public, portal, admin): before the loading spinner, the access gate
  // and the /pricing redirect, so visitors without a VSTRK account can use them.
  if (isCompetitionRoute(pathname)) {
    return (
      <Routes>
        <Route path="/m/competition" element={<CompetitionPage />} />
        <Route path="/m/competition/portal/:token" element={<ParticipantPortal />} />
        <Route path="/m/account/competition" element={<AdminCompetition />} />
        <Route path="*" element={<Navigate to="/m/competition" replace />} />
      </Routes>
    );
  }
  if (
  loading ||
  (access === 'loading' && !isRelayRoute(pathname) && !isAlwaysAllowed)
) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="text-red-600 animate-spin" size={32} />
      </div>
    );
  }
// Access could not be determined (queries kept failing / new workspace never appeared).
// This is NOT "no access": do not send to Pricing and do not let the user through.
if (access === 'error' && !isRelayRoute(pathname) && !isAlwaysAllowed) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-sm font-bold text-white">
        無法確認帳號狀態，請重試
      </p>
      <p className="text-xs text-zinc-400">
        Unable to verify your account status. Please try again.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="bg-white text-zinc-950 h-11 px-6 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-200 transition-all"
      >
        重試 / Retry
      </button>
    </div>
  );
}
// Expired trial or no valid subscription → Pricing.
// Keep relay routes unaffected.
if (
  !isAlwaysAllowed &&
  access === 'pricing' &&
  pathname !== '/pricing' &&
  !isRelayRoute(pathname)
) {
  return <Navigate to="/pricing" replace />;
}
  
  if (!user) {
    // Allow public token redirects even when not logged in
    return (
    <Routes>
        <Route path="/testimonials" element={<PageWrapper><Testimonials /></PageWrapper>} />
        <Route path="/website" element={<PageWrapper><Website /></PageWrapper>} />
        {/* Public marketing pricing page. Bare single-segment path: do NOT add 'plans' to KNOWN_APP_PATHS. */}
        <Route path="/plans" element={<PublicPlansPage />} />
        {SPONSOR_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<SponsorDemo />} />
        ))}
        {SPONSOR_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<SponsorLandingPage />} />
        ))}
        {INTERVIEW_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewDemo />} />
        ))}
        {INTERVIEW_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewLandingPage />} />
        ))}
        {FREE_CONTEST_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewHub />} />
        ))}
        {DIY_PATHS.map(path => (
          <Route key={path} path={path} element={<DiyDemo />} />
        ))}
        {AGENCY_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<AgencyDemo />} />
        ))}
        {AGENCY_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<AgencyLandingPage />} />
        ))}
        {BUSINESS_OWNER_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessOwnerDemo />} />
        ))}
        {BUSINESS_OWNER_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessOwnerLandingPage />} />
        ))}
        {BUSINESS_HIRE_AGENCY_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessHireAgencyDemo />} />
        ))}
        {BUSINESS_HIRE_AGENCY_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessHireAgencyLandingPage />} />
        ))}
          <Route path={VSL_1ST_PATH} element={<VSLPlayer />} />
<Route path={ONBOARDING_PATH} element={<OnboardingFlow />} />

{/* Phase 1 continuation relay — infrastructure only. Must be above /:token,
    and /r/platform must be above /r/:relayToken or it never matches. */}
<Route path="/r/platform" element={<PlatformContinuation />} />
        <Route path="/r/:relayToken" element={<ContinuationRelay />} />
        <Route path="/track/:token" element={<Track />} />
        <Route path="/:token" element={<Track />} />
        <Route path="/" element={<PageWrapper><Website /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Auth /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><Auth /></PageWrapper>} />
      </Routes>
    );
  }

  return (
    <>
    {/* Post-signup onboarding for new accounts. Skipped on chrome-less token/relay routes. */}
    {!isRelayRoute(pathname) &&
  access !== 'pricing' &&
  <OnboardingGate />}
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/login" element={<Navigate to="/tree" replace />} />
        {SPONSOR_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<SponsorDemo />} />
        ))}
        {SPONSOR_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<SponsorLandingPage />} />
        ))}
        {INTERVIEW_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewDemo />} />
        ))}
        {INTERVIEW_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewLandingPage />} />
        ))}
        {FREE_CONTEST_PATHS.map(path => (
          <Route key={path} path={path} element={<InterviewHub />} />
        ))}
        {DIY_PATHS.map(path => (
          <Route key={path} path={path} element={<DiyDemo />} />
        ))}
        {AGENCY_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<AgencyDemo />} />
        ))}
        {AGENCY_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<AgencyLandingPage />} />
        ))}
        {BUSINESS_OWNER_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessOwnerDemo />} />
        ))}
        {BUSINESS_OWNER_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessOwnerLandingPage />} />
        ))}
        {BUSINESS_HIRE_AGENCY_DEMO_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessHireAgencyDemo />} />
        ))}
        {BUSINESS_HIRE_AGENCY_LANDING_PATHS.map(path => (
          <Route key={path} path={path} element={<BusinessHireAgencyLandingPage />} />
        ))}
        <Route path={VSL_1ST_PATH} element={<VSLPlayer />} />
        <Route path="/" element={<Navigate to="/tree" replace />} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/tree" element={<PageWrapper><Tree /></PageWrapper>} />
        <Route path="/tree/structure" element={<PageWrapper><CampaignStructureMap presentation="tree" /></PageWrapper>} />
        <Route path="/tree/journey" element={<PageWrapper><CampaignJourneyMap presentation="tree" /></PageWrapper>} />
        <Route path="/campaigns" element={<PageWrapper><Campaigns /></PageWrapper>} />
        <Route path="/videos" element={<PageWrapper><Videos /></PageWrapper>} />
        <Route path="/assets" element={<PageWrapper><Assets /></PageWrapper>} />
        <Route path="/unmapped-videos" element={<PageWrapper><UnmappedVideos /></PageWrapper>} />
        <Route path="/videos/:id" element={<PageWrapper><VideoDetail /></PageWrapper>} />
        <Route path="/assets/:id" element={<PageWrapper><AssetDetail /></PageWrapper>} />
        <Route path="/assets/:id/analytics" element={<PageWrapper><AssetAnalytics /></PageWrapper>} />
        <Route path="/assets/:id/analytics" element={<PageWrapper><AssetAnalytics /></PageWrapper>} />
        <Route path="/assets/analytics" element={<PageWrapper><AllAssetsAnalytics /></PageWrapper>} />
        <Route path="/campaigns/analytics" element={<PageWrapper><AllCampaignAnalytics /></PageWrapper>} />
        <Route path="/campaigns/:id" element={<PageWrapper><CampaignDetail /></PageWrapper>} />
        <Route path="/campaigns/:id/analytics" element={<PageWrapper><CampaignAnalytics /></PageWrapper>} />
        <Route path="/campaigns/:campaignId/campaignjourneymap" element={<PageWrapper><CampaignJourneyMap /></PageWrapper>} />
        <Route path="/analytics" element={<PageWrapper><Analytics /></PageWrapper>} />
        <Route path="/analytics/journey" element={<JourneyAnalytics />} />
        <Route path="/analytics/partners" element={<PageWrapper><PartnerAnalytics /></PageWrapper>} />
        <Route path="/analytics/indepth" element={<InDepthAnalytics />} />
        <Route path="/installation" element={<PageWrapper><Installation /></PageWrapper>} />
        <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
        <Route path="/settings/tracking-domains" element={<PageWrapper><TrackingDomains /></PageWrapper>} />
        <Route path="/settings/getting-started" element={<PageWrapper><GettingStarted /></PageWrapper>} />
        {/* Plan change for paying owners. Guarded in-page (Admin switch + owner + trusted paid)
            and again in the schedule-plan-change / cancel-pending-plan-change Edge Functions. */}
        <Route path="/settings/upgrade" element={<PageWrapper><Upgrade /></PageWrapper>} />
        {/* Phase 1 continuation relay — infrastructure only. Must be above /:token,
            and /r/platform must be above /r/:relayToken or it never matches. */}
        <Route path="/r/platform" element={<PlatformContinuation />} />
        <Route path="/r/:relayToken" element={<ContinuationRelay />} />
       <Route path="/track/:token" element={<Track />} />
<Route path={ONBOARDING_PATH} element={<Navigate to="/tree" replace />} />
<Route path="/:token" element={<Track />} />
        <Route path="*" element={<Navigate to="/tree" replace />} />
        <Route path="/analytics-test" element={<AnalyticsTest />} />
        <Route
  path="/pricing"
  element={
    isAlwaysAllowed
      ? <Navigate to="/tree" replace />
      : <PageWrapper><Pricing /></PageWrapper>
  }
/>
        <Route path="/workspace" element={<PageWrapper><Workspace /></PageWrapper>} />
        <Route path="/workspace/hub" element={<WorkspaceHub />} />
        <Route path="/workspace/:boardId" element={<BoardPage />} />
        <Route path="/marketplace" element={<PageWrapper><Marketplace /></PageWrapper>} />
        <Route path="/marketplace/marketer-analytics" element={<PageWrapper><MarketerAnalytics /></PageWrapper>} />
        <Route path="/marketplace/marketer-analytics" element={<PageWrapper><MarketerAnalytics /></PageWrapper>} />
        <Route path="/marketplace/promotions-analytics" element={<PageWrapper><AllPromotionsAnalytics /></PageWrapper>} />
        <Route path="/marketplace/assignments/new" element={<PageWrapper><CreateAssignment /></PageWrapper>} />
        <Route path="/marketplace/assignments/:assignmentId" element={<PageWrapper><AssignmentDetail /></PageWrapper>} />
        <Route path="/marketplace/promotions/:id" element={<PageWrapper><PromotionDetail /></PageWrapper>} />
        <Route path="/marketplace/promotions/:id/analytics" element={<PageWrapper><IndividualPromotionAnalytics /></PageWrapper>} />
        <Route path="/marketplace/promotions/:promotionId/journey" element={<PromotionJourneyMap />} />
                <Route path="/marketplace/campaigns/:campaignId/structure" element={<PageWrapper><CampaignStructureMap /></PageWrapper>} />
        <Route path="/marketplace/tracking-domains/:domainId" element={<PageWrapper><TrackingDomainDetail /></PageWrapper>} />
        <Route path="/operator" element={<PageWrapper><Overview /></PageWrapper>} />
        <Route path="/operator/members" element={<PageWrapper><Members /></PageWrapper>} />
        <Route path="/operator/members/:id" element={<PageWrapper><MemberDetail /></PageWrapper>} />
        <Route path="/operator/members/invite" element={<PageWrapper><InviteMember /></PageWrapper>} />
        <Route path="/invite/:token" element={<AcceptInvitation />} />
        {/* Private admin moderation inbox — AdminTestimonials itself checks
            user.email against ADMIN_EMAIL and blocks/redirects anyone else. */}
        <Route path="/testimonialss" element={<PageWrapper><AdminTestimonials /></PageWrapper>} />
                <Route path="/testimonials" element={<PageWrapper><Testimonials /></PageWrapper>} />
        <Route path="/website" element={<PageWrapper><Website /></PageWrapper>} />
        <Route path="/plans" element={<PublicPlansPage />} />
        <Route path="/assets/analytics" element={<PageWrapper><AssetAnalyticsMock /></PageWrapper>} />
        <Route path="/team" element={<PageWrapper><Team /></PageWrapper>} />
        <Route path="/admin/customers" element={<PageWrapper><AdminCustomers /></PageWrapper>} />
        <Route path="/admin/billing" element={<PageWrapper><AdminBilling /></PageWrapper>} />
        {/* Private founder-only control for Floating Stats metric visibility. Guarded in-page (user.id === KAKSI_UUID);
            registered ONLY in the logged-in table, so logged-out visitors fall through to Auth. */}
        <Route path="/admin/floating-stats" element={<PageWrapper><FloatingStatsControl /></PageWrapper>} />
      </Routes>

    </AnimatePresence>
    </>
  );
}

function ViewingBanner() {
  const { isReadOnly, viewingMemberName, exitViewing } = useViewing();

  if (!isReadOnly) return null;

  return (
    <div className="fixed top-14 left-0 right-0 z-40 bg-amber-500/10 border-b border-amber-500/30 text-amber-300 text-[10px] font-black uppercase tracking-widest text-center py-1.5 px-4">
      Viewing {viewingMemberName ?? 'member'} · Read-only ·{' '}
      <button
        onClick={exitViewing}
        className="underline hover:text-amber-100 transition-colors"
      >
        Exit
      </button>
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 pt-24 pb-20 w-full min-h-screen flex flex-col"
    >
      {children}
    </motion.main>
  );
}

// Same two overlays as before, just not rendered on the founder promo pages.
function RootOverlays() {
  const { pathname } = useLocation();
  if (isFounderOfferRoute(pathname) || isCompetitionRoute(pathname)) return null;
  return (
    <>
      <div data-theme-lock style={{ display: 'contents' }}><OnboardingOverlay /></div>
      <div data-theme-lock style={{ display: 'contents' }}><TutorialRunner /></div>
    </>
  );
}

export default function App() {
  useLinkOnboardingOnSignIn(); // links anonymous onboarding answers to the account after sign-up
  return (
    <Router>
      <AuthProvider>
        <ViewingProvider>
          <OnboardingOverlayProvider>
            <TutorialProvider>
              <DrillDownProvider>
                <div className="min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100 selection:bg-red-500/30 selection:text-white font-sans antialiased">
                  <ThemeSync />
                  <AppChrome />
                  <MainContent />
                  <RootOverlays />
                  
                </div>
              </DrillDownProvider>
            </TutorialProvider>
          </OnboardingOverlayProvider>
        </ViewingProvider>
      </AuthProvider>
    </Router>
  );
}