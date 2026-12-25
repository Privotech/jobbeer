'use client';

import React from 'react';
import { Job, MatchBreakdown } from '@/lib/types';
import {
  BadgeCheck,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  formatCompRange,
  formatStartingPrice,
  getDisplayRating,
  getDisplayReviews,
  getJobThumbnail,
} from '@/lib/jobMedia';

interface JobCardProps {
  job: Job & { matchBreakdown?: MatchBreakdown; matchScore?: number; isSaved?: boolean };
  index?: number;
  layout?: 'grid' | 'list';
  onSelect: (job: Job) => void;
  onApply: (job: Job) => void;
  onToggleSave: (jobId: string) => void;
  onOpenAiAssistant?: (job: Job, tab: 'cover_letter' | 'freelance_pitch') => void;
}

export default function JobCard({
  job,
  index = 0,
  layout = 'grid',
  onSelect,
  onApply,
  onToggleSave,
  onOpenAiAssistant,
}: JobCardProps) {
  const match = job.matchBreakdown;
  const matchScore = job.matchScore ?? match?.overallScore;
  const isFreelance =
    job.isFreelanceGig || job.employmentType === 'CONTRACT' || job.employmentType === 'FREELANCE';
  const thumb = getJobThumbnail(job, index);
  const rating = getDisplayRating(job);
  const reviews = getDisplayReviews(job);

  if (layout === 'grid') {
    return (
      <article
        onClick={() => onSelect(job)}
        className="group cursor-pointer flex flex-col justify-between bg-white"
      >
        <div className="space-y-3">
          {/* Thumbnail */}
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f5f5f5] border border-[#e4e5e7]">
            <img
              src={thumb}
              alt={job.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(job.id);
              }}
              aria-label={job.isSaved ? 'Remove from saved' : 'Save role'}
              title={job.isSaved ? 'Remove from saved' : 'Save role'}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-xs transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${
                  job.isSaved ? 'fill-rose-500 text-rose-500' : 'text-[#404145]'
                }`}
              />
            </button>
          </div>

          {/* Seller / Company row */}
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
          <h3 className="text-[15px] font-medium text-[#222325] leading-snug line-clamp-2 group-hover:underline min-h-[42px]">
            {job.title}
          </h3>

          {/* Rating & match row */}
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
            <Star className="w-3.5 h-3.5 fill-[#222325] text-[#222325]" />
            <span className="font-bold font-mono tabular-nums text-[#222325]">{rating}</span>
            <span className="text-[#74767e] font-mono tabular-nums">({reviews})</span>
            {matchScore !== undefined && (
              <>
                <span aria-hidden="true" className="text-[#c5c6c9]">·</span>
                <span className="font-mono tabular-nums font-semibold text-brand-primary">
                  {matchScore}% match
                </span>
              </>
            )}
          </div>

          {/* Compact skill line */}
          <p className="text-xs text-[#62646a] font-mono truncate">
            {job.skills.slice(0, 3).join(' · ')}
          </p>
        </div>

        {/* Footer row */}
        <div className="mt-3 pt-2.5 border-t border-[#efeff0] flex items-center justify-between gap-2">
          <span className="text-[15px] font-bold font-mono tabular-nums text-[#222325]">
            {formatStartingPrice(job)}
          </span>

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {onOpenAiAssistant && (
              <button
                type="button"
                onClick={() => onOpenAiAssistant(job, isFreelance ? 'freelance_pitch' : 'cover_letter')}
                className="p-1.5 text-[#62646a] hover:text-brand-primary rounded-md hover:bg-[#f5f5f5] transition-colors"
                title={isFreelance ? 'Draft AI Pitch' : 'Draft Cover Letter'}
                aria-label={isFreelance ? 'Draft AI Pitch' : 'Draft Cover Letter'}
              >
                <Sparkles className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onApply(job)}
              className="px-3 py-1.5 text-xs font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors whitespace-nowrap"
            >
              {isFreelance ? 'Pitch' : 'Apply'}
            </button>
          </div>
        </div>
      </article>
    );
  }

  // List layout (clean Fiverr-styled horizontal row)
  return (
    <article
      onClick={() => onSelect(job)}
      className="group bg-white border border-[#e4e5e7] hover:border-brand-primary rounded-xl p-4 sm:p-5 transition-colors cursor-pointer flex flex-col sm:flex-row gap-5"
    >
      <div className="relative w-full sm:w-52 aspect-[4/3] rounded-lg overflow-hidden bg-[#f5f5f5] border border-[#e4e5e7] shrink-0">
        <img
          src={thumb}
          alt={job.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#62646a]">
            <span className="font-bold text-[#222325] inline-flex items-center gap-1">
              {job.company?.name || 'Global Employer'}
              {job.company?.verified && <BadgeCheck className="w-3.5 h-3.5 text-brand-primary" />}
            </span>
            <span aria-hidden="true">·</span>
            <span>{job.department}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3 h-3 fill-[#222325] text-[#222325]" />
              <span className="font-mono font-bold text-[#222325]">{rating}</span>
            </span>
            {matchScore !== undefined && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums font-semibold text-brand-primary">
                  {matchScore}% match
                </span>
              </>
            )}
          </div>

          <h3 className="text-lg font-bold text-[#222325] group-hover:underline">
            {job.title}
          </h3>

          <p className="text-sm text-[#62646a] line-clamp-2 leading-relaxed">
            {job.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#62646a] pt-0.5">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#74767e]" />
              {job.isRemote ? 'Remote worldwide' : job.location}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#74767e]" />
              {job.projectDuration || job.timezoneRequirement || 'Flexible hours'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{job.experienceLevel.toLowerCase()} level</span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#efeff0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold font-mono tabular-nums text-[#222325]">
              {formatCompRange(job)}
            </span>
            <span className="hidden md:inline text-xs font-mono text-[#74767e]">
              {job.skills.slice(0, 4).join(' / ')}
            </span>
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => onToggleSave(job.id)}
              className="p-2 text-[#404145] hover:text-rose-500 rounded-md hover:bg-[#f5f5f5] transition-colors"
              aria-label={job.isSaved ? 'Remove from saved' : 'Save role'}
            >
              <Heart className={`w-4 h-4 ${job.isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            {onOpenAiAssistant && (
              <button
                type="button"
                onClick={() => onOpenAiAssistant(job, isFreelance ? 'freelance_pitch' : 'cover_letter')}
                className="px-3 py-1.5 text-xs font-semibold text-[#222325] border border-[#dadbdd] hover:border-[#222325] rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
                <span>{isFreelance ? 'AI Pitch' : 'AI Letter'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onApply(job)}
              className="px-4 py-1.5 text-xs font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors whitespace-nowrap"
            >
              {isFreelance ? 'Send Proposal' : 'Apply Now'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
