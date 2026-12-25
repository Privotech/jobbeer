'use client';

import React, { useState } from 'react';
import { Job, Profile, MatchBreakdown } from '@/lib/types';
import JobCard from './JobCard';
import {
  Search,
  MapPin,
  Sparkles,
  Crown,
  SlidersHorizontal,
  LayoutGrid,
  List,
} from 'lucide-react';

interface JobSeekerDashboardProps {
  jobs: Array<Job & { matchBreakdown?: MatchBreakdown; matchScore?: number; isSaved?: boolean }>;
  profile?: Profile;
  initialSearchQuery?: string;
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
  onToggleSaveJob: (jobId: string) => void;
  onOpenProfile: () => void;
  onOpenAiAssistant?: (
    job?: Job,
    tab?: 'cv_optimizer' | 'cover_letter' | 'match_prep' | 'freelance_pitch'
  ) => void;
  onOpenPricing?: () => void;
}

const CATEGORY_QUICK = ['All', 'Next.js', 'Cloud', 'AI', 'TypeScript', 'MySQL', 'Freelance'];

export default function JobSeekerDashboard({
  jobs,
  profile,
  initialSearchQuery = '',
  onSelectJob,
  onApplyJob,
  onToggleSaveJob,
  onOpenProfile,
  onOpenAiAssistant,
  onOpenPricing,
}: JobSeekerDashboardProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [locationQuery, setLocationQuery] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterSegment, setFilterSegment] = useState<
    'all' | 'high_match' | 'freelance' | 'remote' | 'saved'
  >('all');
  const [selectedExpLevel, setSelectedExpLevel] = useState<string>('ALL');

  const isPro =
    profile?.subscriptionTier === 'PRO' || profile?.subscriptionTier === 'FREELANCE_PRO';
  const isFreelancePro = profile?.subscriptionTier === 'FREELANCE_PRO';

  const freelanceCount = jobs.filter(
    (j) =>
      j.isFreelanceGig ||
      j.employmentType === 'CONTRACT' ||
      j.employmentType === 'FREELANCE'
  ).length;
  const highMatchCount = jobs.filter(
    (j) => (j.matchScore ?? j.matchBreakdown?.overallScore ?? 0) >= 80
  ).length;
  const savedCount = jobs.filter((j) => j.isSaved).length;

  const filteredJobs = jobs.filter((job) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchDept = job.department.toLowerCase().includes(q);
      const matchComp = job.company?.name.toLowerCase().includes(q);
      const matchSkills = job.skills.some((s) => s.toLowerCase().includes(q));
      const matchType = job.employmentType.toLowerCase().includes(q);
      if (!matchTitle && !matchDept && !matchComp && !matchSkills && !matchType) return false;
    }

    if (locationQuery) {
      const lq = locationQuery.toLowerCase();
      if (!job.location.toLowerCase().includes(lq)) return false;
    }

    if (remoteOnly && !job.isRemote) return false;

    if (selectedExpLevel !== 'ALL' && job.experienceLevel !== selectedExpLevel) {
      return false;
    }

    if (filterSegment === 'high_match') {
      const score = job.matchScore ?? job.matchBreakdown?.overallScore ?? 0;
      if (score < 80) return false;
    } else if (filterSegment === 'freelance') {
      if (
        !job.isFreelanceGig &&
        job.employmentType !== 'CONTRACT' &&
        job.employmentType !== 'FREELANCE'
      ) {
        return false;
      }
    } else if (filterSegment === 'remote') {
      if (!job.isRemote) return false;
    } else if (filterSegment === 'saved') {
      if (!job.isSaved) return false;
    }

    return true;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setLocationQuery('');
    setRemoteOnly(false);
    setFilterSegment('all');
    setSelectedExpLevel('ALL');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Fiverr-style Category Quick Strip */}
      <div className="-mt-6 border-b border-[#e4e5e7] overflow-x-auto">
        <div className="flex items-center gap-6 py-3 min-w-max">
          {CATEGORY_QUICK.map((cat) => {
            const active =
              (cat === 'All' && !searchQuery) ||
              (cat !== 'All' && searchQuery.toLowerCase() === cat.toLowerCase());
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSearchQuery(cat === 'All' ? '' : cat)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 border-b-2 pb-1 -mb-[13px] transition-colors ${
                  active
                    ? 'text-[#222325] font-semibold border-brand-primary'
                    : 'text-[#62646a] hover:text-[#222325] border-transparent'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#62646a]">
            <span className="font-semibold text-[#222325]">
              {profile ? profile.fullName : 'Marketplace'}
            </span>
            {profile && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{profile.timezone}</span>
              </>
            )}
            {isPro && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-primary">
                  <Crown className="w-3.5 h-3.5" />
                  {isFreelancePro ? 'Freelance Pro' : 'Global Pro'}
                </span>
              </>
            )}
          </div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[#222325]">
            {searchQuery ? `Results for "${searchQuery}"` : 'Explore roles & contracts'}
          </h1>
          <p className="text-sm text-[#62646a]">
            {profile
              ? `Ranked by your ${profile.skills.length} skills, experience level, and timezone overlap.`
              : 'Browse full-time remote roles and freelance engineering contracts from verified teams.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onOpenAiAssistant && (
            <button
              type="button"
              onClick={() => onOpenAiAssistant(undefined, 'cv_optimizer')}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI CV Optimizer</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenProfile}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#222325] bg-white hover:bg-[#f5f5f5] border border-[#c5c6c9] rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Preferences</span>
          </button>
          {!isPro && onOpenPricing && (
            <button
              type="button"
              onClick={onOpenPricing}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#003912] bg-[#edfbf3] hover:bg-[#dbf7e7] border border-[#b8f0d0] rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Crown className="w-3.5 h-3.5 text-brand-primary" />
              <span>Pro</span>
            </button>
          )}
        </div>
      </section>

      {/* Clean Fiverr Search & Filter Row */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[#74767e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, skill, or company..."
              className="w-full text-sm pl-10 pr-4 py-2.5 bg-white border border-[#c5c6c9] rounded-md focus:outline-hidden focus:border-[#222325] transition-colors"
            />
          </div>

          <div className="md:col-span-4 relative">
            <MapPin className="w-4 h-4 text-[#74767e] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="City, country, or timezone..."
              className="w-full text-sm pl-10 pr-4 py-2.5 bg-white border border-[#c5c6c9] rounded-md focus:outline-hidden focus:border-[#222325] transition-colors"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedExpLevel}
              onChange={(e) => setSelectedExpLevel(e.target.value)}
              className="w-full text-sm px-3 py-2.5 bg-white border border-[#c5c6c9] rounded-md focus:outline-hidden focus:border-[#222325]"
            >
              <option value="ALL">All levels</option>
              <option value="ENTRY">Entry</option>
              <option value="MID">Mid</option>
              <option value="SENIOR">Senior</option>
              <option value="LEAD">Lead / Staff</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-[#e4e5e7]">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${jobs.length})` },
                { id: 'high_match', label: `Top Matches (${highMatchCount})` },
                { id: 'freelance', label: `Contracts (${freelanceCount})` },
                { id: 'remote', label: 'Remote' },
                { id: 'saved', label: `Saved (${savedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterSegment(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap font-mono tabular-nums ${
                  filterSegment === tab.id
                    ? 'bg-[#222325] text-white border-[#222325]'
                    : 'bg-white text-[#404145] border-[#dadbdd] hover:border-[#222325]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#404145] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                className="w-4 h-4 rounded border-[#c5c6c9] accent-[#1dbf73]"
              />
              <span>Remote only</span>
            </label>

            <div className="flex items-center border border-[#dadbdd] rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#222325] text-white'
                    : 'bg-white text-[#62646a] hover:text-[#222325]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#222325] text-white'
                    : 'bg-white text-[#62646a] hover:text-[#222325]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#62646a]">
        <span className="font-mono tabular-nums font-semibold">
          {filteredJobs.length} {filteredJobs.length === 1 ? 'listing available' : 'listings available'}
        </span>
        {(searchQuery || locationQuery || remoteOnly || filterSegment !== 'all' || selectedExpLevel !== 'ALL') ? (
          <button
            onClick={resetFilters}
            className="text-brand-primary font-semibold hover:underline"
          >
            Clear all filters
          </button>
        ) : (
          <span>Sort by: Match score & recency</span>
        )}
      </div>

      {/* Listings */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-[#e4e5e7] rounded-xl p-14 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#f5f5f5] text-[#74767e] mx-auto flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#222325]">
            No listings match your filters
          </h3>
          <p className="text-sm text-[#62646a] max-w-sm mx-auto">
            Try clearing your search term or widening your filter choices to explore all roles.
          </p>
          <button
            onClick={resetFilters}
            className="mt-2 px-5 py-2 text-xs font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {filteredJobs.map((job, idx) => (
            <JobCard
              key={job.id}
              job={job}
              index={idx}
              layout="grid"
              onSelect={onSelectJob}
              onApply={onApplyJob}
              onToggleSave={onToggleSaveJob}
              onOpenAiAssistant={(j, tab) => onOpenAiAssistant?.(j, tab)}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredJobs.map((job, idx) => (
            <JobCard
              key={job.id}
              job={job}
              index={idx}
              layout="list"
              onSelect={onSelectJob}
              onApply={onApplyJob}
              onToggleSave={onToggleSaveJob}
              onOpenAiAssistant={(j, tab) => onOpenAiAssistant?.(j, tab)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
