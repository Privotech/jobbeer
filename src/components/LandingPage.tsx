'use client';

import React from 'react';
import { Job, Role } from '@/lib/types';
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Globe2,
  Heart,
  Layout,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Users,
  Video,
} from 'lucide-react';
import PredictiveSearchBar from './PredictiveSearchBar';
import {
  MARKETPLACE_IMAGES,
  formatStartingPrice,
  getDisplayRating,
  getDisplayReviews,
  getJobThumbnail,
} from '@/lib/jobMedia';

interface LandingPageProps {
  featuredJobs: Job[];
  onOpenAuth: (mode: 'signin' | 'signup', role?: Role) => void;
  onExploreJobs: (filterQuery?: string) => void;
  onSelectJob: (job: Job) => void;
  onOpenPricing?: () => void;
  onOpenAiAssistant?: () => void;
}

const SUBNAV_CATEGORIES = [
  { label: 'Full-Stack Dev', query: 'Next.js' },
  { label: 'AI & ML', query: 'AI' },
  { label: 'Cloud & DevOps', query: 'Cloud' },
  { label: 'Backend & Data', query: 'MySQL' },
  { label: 'Frontend & UI', query: 'TypeScript' },
  { label: 'Freelance Contracts', query: 'Freelance' },
  { label: 'Remote Worldwide', query: '' },
];

const CATEGORY_TILES = [
  { label: 'Programming & Tech', query: 'Next.js', icon: Code2 },
  { label: 'AI & Machine Learning', query: 'AI', icon: Brain },
  { label: 'Cloud & DevOps', query: 'Cloud', icon: Cloud },
  { label: 'Backend & Data', query: 'MySQL', icon: Database },
  { label: 'UI Architecture', query: 'TypeScript', icon: Layout },
  { label: 'Freelance Gigs', query: 'Freelance', icon: Briefcase },
  { label: 'Security & Trust', query: 'Security', icon: ShieldCheck },
];

const POPULAR_TAGS = [
  { label: 'Next.js Development', query: 'Next.js' },
  { label: 'Cloud DevOps', query: 'Cloud' },
  { label: 'AI Engineering', query: 'AI' },
  { label: 'Freelance Contracts', query: 'Freelance' },
];

const VALUE_POINTS = [
  {
    icon: Users,
    title: 'Verified global talent',
    desc: 'Browse remote roles and independent contractors vetted for stack depth and delivery history.',
  },
  {
    icon: SlidersHorizontal,
    title: '4-factor match scoring',
    desc: 'Every opening transparently ranks skill overlap, timezone hours, seniority, and work mode.',
  },
  {
    icon: CheckCircle2,
    title: '0% freelance commission',
    desc: 'Negotiate hourly or fixed-scope milestones directly with teams and keep what you earn.',
  },
  {
    icon: Video,
    title: 'Built-in ATS & interviews',
    desc: 'Shortlist ranked applicants and send calendar-ready Google Meet invites in one workspace.',
  },
];

const TRUSTED_BRANDS = ['CloudScale', 'NordicPay', 'HeliosAI', 'VectorLabs', 'GridWorks'];

export default function LandingPage({
  featuredJobs,
  onOpenAuth,
  onExploreJobs,
  onSelectJob,
  onOpenPricing,
  onOpenAiAssistant,
}: LandingPageProps) {
  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Fiverr-style Category Browse Sub-Bar (non-sticky for low mobile chrome) */}
      <div className="-mt-6 border-b border-[#e4e5e7] overflow-x-auto">
        <div className="flex items-center justify-between gap-6 py-3 min-w-max">
          {SUBNAV_CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => onExploreJobs(cat.query)}
              className="text-sm font-medium text-[#62646a] hover:text-[#222325] transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-brand-primary pb-1 -mb-[13px]"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* HERO: Signature Full-Bleed Forest Green Fiverr Banner */}
      <section className="relative rounded-2xl overflow-hidden bg-[#003912] text-white min-h-[460px] lg:min-h-[520px] flex flex-col justify-between">
        {/* Background Editorial Photo */}
        <img
          src={MARKETPLACE_IMAGES.hero}
          alt="Software engineer working remotely inside a dark forest-green studio"
          className="absolute inset-0 w-full h-full object-cover object-right"
          referrerPolicy="no-referrer"
        />
        {/* Left-to-right Scrim for crisp WCAG AA readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#003912] via-[#003912]/90 to-[#003912]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#00280c]/80 via-transparent to-transparent"
        />

        <div className="relative z-10 px-6 sm:px-12 lg:px-16 pt-14 sm:pt-20 pb-10 max-w-3xl space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-white text-balance">
            Our talent will take it from here
          </h1>

          <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
            Find global engineering roles and freelance contracts ranked by real skill overlap and shared working hours.
          </p>

          <div className="pt-1">
            <PredictiveSearchBar
              jobs={featuredJobs}
              variant="hero"
              onSearch={(q) => onExploreJobs(q)}
              onSelectJob={(j) => onSelectJob(j)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="text-xs font-semibold text-white/80 mr-1">Popular:</span>
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag.label}
                type="button"
                onClick={() => onExploreJobs(tag.query)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-xs text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>{tag.label}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Trusted-By Strip */}
        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-5 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-2 text-white/70">
          <span className="text-xs font-medium text-white/60">Trusted by:</span>
          {TRUSTED_BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-sm font-bold tracking-tight text-white/80"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* CATEGORY TILE GRID (Iconic Fiverr Square Rounded Tiles) */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#222325]">
            Browse by specialty
          </h2>
          <button
            type="button"
            onClick={() => onExploreJobs('')}
            className="text-sm font-semibold text-[#404145] hover:text-brand-primary transition-colors inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>All categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {CATEGORY_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.label}
                type="button"
                onClick={() => onExploreJobs(tile.query)}
                className="group text-left bg-white border border-[#e4e5e7] hover:border-brand-primary rounded-2xl p-4 sm:p-5 h-[132px] flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.09)] transition-all"
              >
                <Icon className="w-6 h-6 text-[#222325] group-hover:text-brand-primary transition-colors stroke-[1.75]" />
                <span className="text-[13px] font-semibold text-[#222325] leading-snug">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* POPULAR ROLES & SERVICES (Fiverr Gig Card Grid!) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#222325]">
              Popular roles & contracts
            </h2>
            <p className="text-sm text-[#62646a]">
              Open positions and freelance gigs from verified hiring teams.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreJobs('')}
            className="text-sm font-semibold text-brand-primary hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Explore all {featuredJobs.length} listings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredJobs.slice(0, 8).map((job, idx) => {
            const thumb = getJobThumbnail(job, idx);
            const rating = getDisplayRating(job);
            const reviews = getDisplayReviews(job);
            const isFreelance =
              job.isFreelanceGig ||
              job.employmentType === 'CONTRACT' ||
              job.employmentType === 'FREELANCE';

            return (
              <article
                key={job.id}
                onClick={() => onSelectJob(job)}
                className="group cursor-pointer flex flex-col justify-between bg-white"
              >
                <div className="space-y-3">
                  {/* Gig Card Image */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f5f5f5] border border-[#e4e5e7]">
                    <img
                      src={thumb}
                      alt={job.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#404145] group-hover:text-rose-500 flex items-center justify-center shadow-xs transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Seller / Company Row */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-[#222325] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                        {(job.company?.name || 'G').charAt(0)}
                      </div>
                      <span className="font-bold text-[#222325] truncate">
                        {job.company?.name || 'Global Employer'}
                      </span>
                      {job.company?.verified && (
                        <BadgeCheck className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-[#62646a] shrink-0">
                      {isFreelance ? 'Contract' : 'Full-time'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[15px] font-medium text-[#222325] leading-snug line-clamp-2 group-hover:underline">
                    {job.title}
                  </h3>

                  {/* Rating + Match Row */}
                  <div className="flex items-center gap-1.5 text-xs">
                    <Star className="w-3.5 h-3.5 fill-[#222325] text-[#222325]" />
                    <span className="font-bold font-mono tabular-nums text-[#222325]">{rating}</span>
                    <span className="text-[#74767e] font-mono tabular-nums">({reviews})</span>
                    <span aria-hidden="true" className="text-[#c5c6c9]">·</span>
                    <span className="text-[#62646a] truncate">
                      {job.isRemote ? 'Remote' : job.location}
                    </span>
                  </div>
                </div>

                {/* Price Footer */}
                <div className="mt-3 pt-2.5 border-t border-[#efeff0] flex items-center justify-between">
                  <span className="text-[15px] font-bold font-mono tabular-nums text-[#222325]">
                    {formatStartingPrice(job)}
                  </span>
                  <span className="text-xs font-medium text-[#62646a]">
                    {job.experienceLevel.toLowerCase()}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* VALUE PROPS ("Make it all happen with GlobalHire") */}
      <section className="pt-8 border-t border-[#e4e5e7] space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#222325] max-w-md leading-tight">
            Make it all happen with GlobalHire
          </h2>
          <button
            type="button"
            onClick={() => onOpenAuth('signup', 'SEEKER')}
            className="px-6 py-2.5 rounded-md bg-[#222325] hover:bg-neutral-800 text-white text-sm font-semibold transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            Join now
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUE_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-3">
                <Icon className="w-8 h-8 text-[#222325] stroke-[1.5]" />
                <h3 className="text-base font-bold text-[#222325]">{item.title}</h3>
                <p className="text-sm text-[#62646a] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* DARK FOREST-GREEN PRO BANNER (Fiverr Pro Inspired!) */}
      <section className="rounded-2xl overflow-hidden bg-[#003912] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-2xl font-extrabold tracking-[-0.04em] text-white">
              globalhire<span className="text-brand-primary">.</span>{' '}
              <span className="font-normal text-white/85">pro</span>
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-white text-balance">
              The premier hiring suite for fast-moving teams and specialists
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              Unlock priority ATS visibility, unlimited AI resume tailoring, and zero-commission direct contract workflows.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                <span>Priority placement in employer pipelines</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                <span>Unlimited AI CV & cover letter tailoring</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                <span>Milestone contract pitch generator</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                <span>0% platform fee on freelance work</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenPricing && (
              <button
                type="button"
                onClick={onOpenPricing}
                className="px-6 py-2.5 rounded-md bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                Try GlobalHire Pro
              </button>
            )}
            {onOpenAiAssistant && (
              <button
                type="button"
                onClick={onOpenAiAssistant}
                className="px-5 py-2.5 rounded-md border border-white/35 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Open Career Assistant
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px]">
          <img
            src={MARKETPLACE_IMAGES.team}
            alt="Global engineering team collaborating across timezones"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* WORKSPACES STRIP (Clean 3-Column Market Portals) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#222325]">
            Built for every side of hiring
          </h2>
          <p className="text-sm text-[#62646a]">
            Jump directly into your dedicated workspace based on your role.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Candidates & Freelancers',
              desc: 'Discover matched roles, save openings, optimize your CV, and track every interview in one place.',
              cta: 'Start applying',
              role: 'SEEKER' as Role,
              mode: 'signup' as const,
              icon: Globe2,
              bg: 'bg-[#edfbf3]',
            },
            {
              title: 'Hiring Teams & Employers',
              desc: 'Publish openings from templates, review ranked applicants, and schedule Google Meet interviews.',
              cta: 'Open Employer ATS',
              role: 'EMPLOYER' as Role,
              mode: 'signin' as const,
              icon: Briefcase,
              bg: 'bg-[#f5f5f5]',
            },
            {
              title: 'Admin & Moderation',
              desc: 'Moderate submitted listings, manage account access, and inspect platform-wide audit history.',
              cta: 'Open Admin Console',
              role: 'ADMIN' as Role,
              mode: 'signin' as const,
              icon: ShieldCheck,
              bg: 'bg-[#f5f5f5]',
            },
          ].map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.title}
                className={`${portal.bg} rounded-2xl p-7 flex flex-col justify-between gap-6 border border-[#e4e5e7]/80`}
              >
                <div className="space-y-3">
                  <Icon className="w-7 h-7 text-[#222325] stroke-[1.6]" />
                  <h3 className="text-lg font-bold text-[#222325]">{portal.title}</h3>
                  <p className="text-sm text-[#62646a] leading-relaxed">{portal.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAuth(portal.mode, portal.role)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-bold text-[#222325] hover:text-brand-primary transition-colors"
                >
                  <span>{portal.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM FIVERR-STYLE CTA BANNER */}
      <section className="rounded-2xl bg-[#4d1727] text-white px-8 py-14 sm:px-14 sm:py-16 text-center space-y-5">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white text-balance">
          Engineering talent at your <span className="text-[#ff875b]">fingertips</span>
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto">
          Create a free account to browse matched roles, submit proposals, or publish your next opening.
        </p>
        <div className="pt-1">
          <button
            type="button"
            onClick={() => onOpenAuth('signup', 'SEEKER')}
            className="px-7 py-3 rounded-md bg-white hover:bg-neutral-100 text-[#222325] text-sm font-bold transition-colors"
          >
            Join GlobalHire
          </button>
        </div>
      </section>
    </div>
  );
}
