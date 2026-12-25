'use client';

import React, { useState } from 'react';
import { Role } from '@/lib/types';
import { useTheme, THEME_OPTIONS, ThemeColor } from '@/lib/ThemeContext';
import { ArrowRight, Check, Mail, X } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'landing' | 'jobs' | 'matches' | 'applications' | 'employer' | 'admin') => void;
  onSearchJobs: (query: string) => void;
  onOpenAuth: (mode: 'signin' | 'signup', role?: Role) => void;
  onOpenProfile: () => void;
  onOpenPricing: () => void;
  onOpenAiAssistant: (tab: 'cv_optimizer' | 'cover_letter' | 'match_prep' | 'freelance_pitch') => void;
}

type InfoModalKey = 'privacy' | 'terms' | 'security' | null;

const INFO_CONTENT: Record<
  Exclude<InfoModalKey, null>,
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated December 2026',
    paragraphs: [
      'GlobalHire stores only the profile, resume, application, and preference details you submit to calculate match scores and connect you with hiring teams.',
      'Your contact information and resume are shared with an employer only when you submit an application or contract proposal to their listing.',
      'We do not sell candidate or employer data to third-party advertisers. You may update or remove your account details at any time from your profile preferences.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Updated December 2026',
    paragraphs: [
      'GlobalHire provides matching, application tracking, and communication workflows for full-time employment and independent contracting roles.',
      'Employers agree to publish accurate compensation ranges, timezone expectations, and legitimate openings subject to moderation review.',
      'Independent contractors retain full control of their rates and agreements. Freelance contracts submitted through the platform carry 0% platform commission.',
    ],
  },
  security: {
    title: 'Security & Trust',
    updated: 'Updated December 2026',
    paragraphs: [
      'All employer accounts and job listings pass moderation checks to reduce spam, misrepresentation, and unauthorized solicitations.',
      'Role-based access controls separate candidate data, employer ATS pipelines, and administrative moderation logs across all server API routes.',
      'Report suspicious listings or security concerns directly to security@globalhire.io for immediate review.',
    ],
  },
};

export default function Footer({
  onNavigate,
  onSearchJobs,
  onOpenAuth,
  onOpenProfile,
  onOpenPricing,
  onOpenAiAssistant,
}: FooterProps) {
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalKey>(null);

  const navigateAndScroll = (fn: () => void) => {
    fn();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="border-t border-[#e4e5e7] bg-white mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Multi-Column Grid */}
          <div className="py-12 sm:py-16 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-x-8 gap-y-10">
            {/* Brand + Newsletter */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-4 space-y-5 lg:pr-8">
              <button
                type="button"
                onClick={() => navigateAndScroll(() => onNavigate('landing'))}
                className="text-[26px] font-extrabold tracking-[-0.045em] text-[#404145] leading-none hover:opacity-85 transition-opacity"
              >
                globalhire<span className="text-brand-primary">.</span>
              </button>

              <p className="text-sm text-[#74767e] leading-relaxed max-w-sm">
                Cross-border engineering roles and independent contracts matched by real skill overlap, seniority, and shared working hours.
              </p>

              {/* Weekly Job Alerts Signup */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold text-[#404145]">Weekly role alerts</p>
                {subscribed ? (
                  <p className="text-xs font-semibold text-brand-text inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-brand-primary" />
                    <span>Subscribed. Fresh remote matches will arrive each Monday.</span>
                  </p>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-1.5" noValidate>
                    <div className="flex items-center gap-2 max-w-sm">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (newsletterError) setNewsletterError(null);
                        }}
                        placeholder="you@domain.com"
                        aria-label="Email address for weekly job alerts"
                        className="flex-1 min-w-0 px-3.5 py-2 text-xs text-[#222325] placeholder:text-[#95979d] bg-white border border-[#c5c6c9] rounded-md focus:outline-hidden focus:border-[#222325] transition-colors"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <span>Subscribe</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {newsletterError && (
                      <p className="text-[11px] text-red-600">{newsletterError}</p>
                    )}
                  </form>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#74767e]">
                <a
                  href="mailto:hello@globalhire.io"
                  className="inline-flex items-center gap-1.5 hover:text-[#222325] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#74767e]" />
                  <span>hello@globalhire.io</span>
                </a>
                <span aria-hidden="true" className="text-[#dadbdd]">·</span>
                <span>London & Remote Worldwide</span>
              </div>
            </div>

            {/* Column: Candidates */}
            <div className="col-span-1 lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-950">Candidates</h3>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onNavigate('jobs'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Explore jobs
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onNavigate('matches'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Smart matches
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('Freelance'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Freelance contracts
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onNavigate('applications'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    My applications
                  </button>
                </li>
                <li>
                  <button
                    onClick={onOpenProfile}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Profile & CV
                  </button>
                </li>
              </ul>
            </div>

            {/* Column: Categories */}
            <div className="col-span-1 lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-950">Categories</h3>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('Next.js'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Full-stack web
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('Cloud'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Cloud & DevOps
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('AI'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    AI & machine learning
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('MySQL'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Backend & data
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onSearchJobs('TypeScript'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    TypeScript & React
                  </button>
                </li>
              </ul>
            </div>

            {/* Column: AI Tools */}
            <div className="col-span-1 lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-950">Career Tools</h3>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <button
                    onClick={() => onOpenAiAssistant('cv_optimizer')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    AI CV optimizer
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAiAssistant('cover_letter')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Cover letter writer
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAiAssistant('match_prep')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Interview prep
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAiAssistant('freelance_pitch')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Contract pitch builder
                  </button>
                </li>
                <li>
                  <button
                    onClick={onOpenPricing}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Pro pricing
                  </button>
                </li>
              </ul>
            </div>

            {/* Column: Employers & Platform */}
            <div className="col-span-1 lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-neutral-950">Employers</h3>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onNavigate('employer'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Employer ATS
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAuth('signup', 'EMPLOYER')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Post a new role
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAuth('signin', 'EMPLOYER')}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Employer sign in
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateAndScroll(() => onNavigate('admin'))}
                    className="hover:text-neutral-950 transition-colors"
                  >
                    Admin console
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Theme Row */}
          <div className="py-6 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>© 2026 GlobalHire Technologies Inc.</span>
              <button
                onClick={() => setInfoModal('privacy')}
                className="hover:text-neutral-950 transition-colors"
              >
                Privacy
              </button>
              <button
                onClick={() => setInfoModal('terms')}
                className="hover:text-neutral-950 transition-colors"
              >
                Terms
              </button>
              <button
                onClick={() => setInfoModal('security')}
                className="hover:text-neutral-950 transition-colors"
              >
                Security
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[11px] text-neutral-400">Theme</span>
              <div className="flex items-center gap-1.5">
                {(Object.keys(THEME_OPTIONS) as ThemeColor[]).map((key) => {
                  const opt = THEME_OPTIONS[key];
                  const selected = theme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTheme(key)}
                      title={opt.name}
                      aria-label={`Set theme to ${opt.name}`}
                      className={`w-4 h-4 rounded-full transition-transform hover:scale-110 ${
                        selected ? 'ring-2 ring-offset-2 ring-neutral-900' : 'ring-1 ring-black/10'
                      }`}
                      style={{ backgroundColor: opt.colorHex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-950">
                  {INFO_CONTENT[infoModal].title}
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {INFO_CONTENT[infoModal].updated}
                </p>
              </div>
              <button
                onClick={() => setInfoModal(null)}
                className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3.5 text-sm text-neutral-600 leading-relaxed">
              {INFO_CONTENT[infoModal].paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 flex justify-end">
              <button
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-neutral-950 hover:bg-neutral-800 rounded-xl transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
