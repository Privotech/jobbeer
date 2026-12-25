'use client';

import React from 'react';
import { Application, Job } from '@/lib/types';
import { Calendar, Video, Clock, FileText, ArrowUpRight } from 'lucide-react';

interface ApplicationsTrackerProps {
  applications: Application[];
  onSelectJob: (job: Job) => void;
}

export default function ApplicationsTracker({
  applications,
  onSelectJob,
}: ApplicationsTrackerProps) {
  const getStatusMeta = (status: Application['status']) => {
    switch (status) {
      case 'SUBMITTED':
        return { label: 'Submitted', tone: 'text-neutral-700' };
      case 'UNDER_REVIEW':
        return { label: 'Under review', tone: 'text-brand-primary' };
      case 'SHORTLISTED':
        return { label: 'Shortlisted', tone: 'text-emerald-700' };
      case 'INTERVIEW_SCHEDULED':
        return { label: 'Interview scheduled', tone: 'text-indigo-700' };
      case 'HIRED':
        return { label: 'Offer extended', tone: 'text-emerald-700 font-semibold' };
      case 'REJECTED':
        return { label: 'Closed', tone: 'text-neutral-500' };
      default:
        return { label: status, tone: 'text-neutral-700' };
    }
  };

  const stages: Application['status'][] = [
    'SUBMITTED',
    'UNDER_REVIEW',
    'SHORTLISTED',
    'INTERVIEW_SCHEDULED',
  ];

  const getStageIndex = (status: Application['status']) => {
    switch (status) {
      case 'SUBMITTED':
        return 0;
      case 'UNDER_REVIEW':
        return 1;
      case 'SHORTLISTED':
        return 2;
      case 'INTERVIEW_SCHEDULED':
        return 3;
      case 'HIRED':
        return 4;
      default:
        return 0;
    }
  };

  const shortlistedCount = applications.filter((a) =>
    ['SHORTLISTED', 'INTERVIEW_SCHEDULED', 'HIRED'].includes(a.status)
  ).length;
  const interviewCount = applications.filter(
    (a) => a.status === 'INTERVIEW_SCHEDULED' || (a.interviews && a.interviews.length > 0)
  ).length;

  return (
    <div className="space-y-6 pb-20">
      {/* Header + Summary Strip */}
      <div className="bg-white border border-[#e4e5e7] rounded-xl overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e4e5e7]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#222325] tracking-[-0.025em]">
              My applications
            </h1>
            <p className="text-sm text-[#62646a] mt-1">
              Track review progress, match breakdowns, and upcoming interviews.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#e4e5e7]">
          {[
            { label: 'Total sent', value: applications.length },
            { label: 'Shortlisted', value: shortlistedCount },
            { label: 'Interviews', value: interviewCount },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-4">
              <p className="text-xs font-medium text-[#62646a]">{stat.label}</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#222325] mt-0.5">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="bg-white border border-[#e4e5e7] rounded-xl p-14 text-center space-y-2.5">
          <div className="w-10 h-10 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-neutral-900">
            No applications yet
          </h3>
          <p className="text-sm text-neutral-500 max-w-sm mx-auto">
            Browse open positions, review your match breakdown, and apply directly in one click.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const statusMeta = getStatusMeta(app.status);
            const currentStageIdx = getStageIndex(app.status);

            return (
              <article
                key={app.id}
                className="bg-white border border-neutral-200/90 rounded-2xl p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500">
                      <span className="font-semibold text-neutral-900">
                        {app.job?.company?.name || 'Employer'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{app.job?.department}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Applied {new Date(app.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3
                      onClick={() => app.job && onSelectJob(app.job)}
                      className="text-lg font-bold text-neutral-950 hover:text-brand-primary cursor-pointer transition-colors"
                    >
                      {app.job?.title || 'Open Position'}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-0.5">
                      <span className={`font-semibold ${statusMeta.tone}`}>
                        {statusMeta.label}
                      </span>
                      <span aria-hidden="true" className="text-neutral-300">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-neutral-600">
                        {app.matchScore}% match
                      </span>
                    </div>
                  </div>

                  {app.job && (
                    <button
                      onClick={() => onSelectJob(app.job!)}
                      className="px-3.5 py-2 text-xs font-medium text-neutral-700 hover:text-neutral-950 border border-neutral-200 hover:border-neutral-300 rounded-xl transition-colors self-start inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>View role</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Clean 4-stage progress stepper */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {stages.map((stage, idx) => {
                    const isComplete = app.status !== 'REJECTED' && currentStageIdx >= idx;
                    const isCurrent = app.status !== 'REJECTED' && currentStageIdx === idx;
                    const labels = ['Submitted', 'In review', 'Shortlisted', 'Interview'];
                    return (
                      <div key={stage} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            isComplete ? 'bg-brand-primary' : 'bg-neutral-200'
                          }`}
                        />
                        <p
                          className={`text-[11px] ${
                            isCurrent
                              ? 'font-semibold text-neutral-950'
                              : isComplete
                              ? 'text-neutral-600'
                              : 'text-neutral-400'
                          }`}
                        >
                          {labels[idx]}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Upcoming interview panel */}
                {app.interviews && app.interviews.length > 0 && (
                  <div className="p-4 sm:p-5 bg-neutral-50 border border-neutral-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 text-xs">
                      <p className="font-semibold text-neutral-950 inline-flex items-center gap-2">
                        <Video className="w-4 h-4 text-brand-primary" />
                        <span>Interview scheduled · {app.interviews[0].meetingPlatform}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-neutral-600">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                          {new Date(app.interviews[0].scheduledAt).toLocaleString(undefined, {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-neutral-400" />
                          {app.interviews[0].durationMinutes} min · {app.interviews[0].timezone}
                        </span>
                      </div>
                      {app.interviews[0].notes && (
                        <p className="text-neutral-500">{app.interviews[0].notes}</p>
                      )}
                    </div>

                    <a
                      href={app.interviews[0].meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-semibold text-xs transition-colors inline-flex items-center gap-1.5 self-start sm:self-center whitespace-nowrap shrink-0"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Join meeting</span>
                    </a>
                  </div>
                )}

                {app.matchBreakdown && (
                  <div className="text-xs text-neutral-500 border-t border-neutral-100 pt-3 flex flex-wrap items-center justify-between gap-2">
                    <span>{app.matchBreakdown.rationale}</span>
                    <span className="font-mono tabular-nums text-neutral-700 font-medium">
                      {app.matchBreakdown.overlapHours}h daily overlap
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
