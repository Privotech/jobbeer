'use client';

import React, { useState } from 'react';
import { Job, Application, Company, ApplicationStatus } from '@/lib/types';
import {
  Plus,
  Briefcase,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  Video,
  ArrowRight,
  Filter,
  X,
} from 'lucide-react';

interface EmployerDashboardProps {
  company?: Company;
  jobs: Job[];
  applications: Application[];
  onPostJob: (jobData: Record<string, unknown>) => Promise<void>;
  onUpdateStatus: (applicationId: string, status: ApplicationStatus, notes?: string) => Promise<void>;
  onScheduleInterview: (data: {
    applicationId: string;
    scheduledAt: string;
    durationMinutes: number;
    timezone: string;
    meetingLink: string;
    meetingPlatform: string;
    notes?: string;
  }) => Promise<void>;
}

export default function EmployerDashboard({
  company,
  jobs,
  applications,
  onPostJob,
  onUpdateStatus,
  onScheduleInterview,
}: EmployerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'applicants' | 'postings'>('applicants');
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('ALL');
  const [isPostingModalOpen, setIsPostingModalOpen] = useState(false);
  const [schedulingApp, setSchedulingApp] = useState<Application | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('Engineering');
  const [newDesc, setNewDesc] = useState('');
  const [newSkills, setNewSkills] = useState('TypeScript, Next.js, MySQL');
  const [newSalaryMin, setNewSalaryMin] = useState(100000);
  const [newSalaryMax, setNewSalaryMax] = useState(130000);
  const [newExpLevel, setNewExpLevel] = useState('SENIOR');
  const [newTimezoneReq, setNewTimezoneReq] = useState('UTC-4 to UTC+3');
  const [isSubmittingJob, setIsSubmittingJob] = useState(false);

  const [interviewDate, setInterviewDate] = useState('2026-10-08T15:00');
  const [interviewDuration, setInterviewDuration] = useState(45);
  const [interviewTimezone, setInterviewTimezone] = useState('UTC+1 (BST)');
  const [interviewPlatform, setInterviewPlatform] = useState('Google Meet');
  const [interviewLink, setInterviewLink] = useState('https://meet.google.com/ais-hire-demo');
  const [interviewNotes, setInterviewNotes] = useState(
    'Technical deep dive & system architecture discussion'
  );
  const [isSubmittingInterview, setIsSubmittingInterview] = useState(false);

  const jobTemplates = [
    {
      label: 'Full-Stack Next.js Lead',
      title: 'Lead Full-Stack Engineer (Next.js & TypeScript)',
      dept: 'Core Web Platform',
      skills: 'TypeScript, Next.js, React, Node.js, Prisma, MySQL, Docker',
      exp: 'LEAD',
      salaryMin: 125000,
      salaryMax: 160000,
      desc: 'Lead the architecture of our cloud web console with Next.js, server actions, and high-performance relational data querying.',
    },
    {
      label: 'Cloud DevOps / SRE',
      title: 'Senior Cloud & Reliability Engineer',
      dept: 'Infrastructure',
      skills: 'Kubernetes, Docker, AWS, Terraform, Prometheus, Linux',
      exp: 'SENIOR',
      salaryMin: 110000,
      salaryMax: 145000,
      desc: 'Build global multi-region infrastructure pipelines with automated failover and high availability guarantees.',
    },
    {
      label: 'AI / ML Web Specialist',
      title: 'AI Interface & Systems Engineer',
      dept: 'Applied Intelligence',
      skills: 'Python, TypeScript, React, WebSockets, PyTorch, Docker',
      exp: 'MID',
      salaryMin: 95000,
      salaryMax: 130000,
      desc: 'Design real-time browser canvas interfaces for machine learning inference streaming and multimodal workflows.',
    },
  ];

  const handleApplyTemplate = (tmpl: (typeof jobTemplates)[0]) => {
    setNewTitle(tmpl.title);
    setNewDept(tmpl.dept);
    setNewSkills(tmpl.skills);
    setNewExpLevel(tmpl.exp);
    setNewSalaryMin(tmpl.salaryMin);
    setNewSalaryMax(tmpl.salaryMax);
    setNewDesc(tmpl.desc);
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingJob(true);
    try {
      await onPostJob({
        title: newTitle,
        department: newDept,
        description: newDesc,
        requirements: [
          'Strong engineering fundamentals and code quality discipline',
          'Demonstrated experience with production web systems',
          'Strong communication skills for asynchronous remote collaboration',
        ],
        skills: newSkills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        salaryMin: newSalaryMin,
        salaryMax: newSalaryMax,
        experienceLevel: newExpLevel,
        timezoneRequirement: newTimezoneReq,
        isRemote: true,
        location: 'Global Remote',
      });
      setIsPostingModalOpen(false);
      setNewTitle('');
      setNewDesc('');
    } finally {
      setIsSubmittingJob(false);
    }
  };

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulingApp) return;
    setIsSubmittingInterview(true);
    try {
      await onScheduleInterview({
        applicationId: schedulingApp.id,
        scheduledAt: new Date(interviewDate).toISOString(),
        durationMinutes: interviewDuration,
        timezone: interviewTimezone,
        meetingLink: interviewLink,
        meetingPlatform: interviewPlatform,
        notes: interviewNotes,
      });
      setSchedulingApp(null);
    } finally {
      setIsSubmittingInterview(false);
    }
  };

  const filteredApplications = applications.filter((app) => {
    if (selectedJobFilter !== 'ALL' && app.jobId !== selectedJobFilter) return false;
    return true;
  });

  const shortlistedCount = applications.filter((a) =>
    ['SHORTLISTED', 'INTERVIEW_SCHEDULED', 'HIRED'].includes(a.status)
  ).length;
  const interviewCount = applications.filter(
    (a) => a.status === 'INTERVIEW_SCHEDULED'
  ).length;

  return (
    <div className="space-y-6 pb-20">
      {/* Company Header + KPI Strip */}
      <div className="bg-white border border-[#e4e5e7] rounded-xl overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e4e5e7]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#003912] text-white flex items-center justify-center font-bold text-lg overflow-hidden shrink-0">
              {company?.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt={company.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{company?.name?.charAt(0) || 'C'}</span>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#222325] tracking-[-0.02em]">
                  {company?.name || 'CloudScale Labs'}
                </h1>
                <span className="text-xs font-semibold text-brand-primary">· Verified Employer</span>
              </div>
              <p className="text-xs sm:text-sm text-[#62646a] mt-0.5">
                {company?.industry || 'Cloud Infrastructure'} ·{' '}
                {company?.headquarters || 'London, UK'} · Team {company?.teamSize || '120-250'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsPostingModalOpen(true)}
            className="px-5 py-2.5 text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-md transition-colors inline-flex items-center gap-1.5 self-start md:self-auto whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Role</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[#e4e5e7]">
          {[
            { label: 'Active roles', value: jobs.length },
            { label: 'Applicants', value: applications.length },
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#e4e5e7]">
        <button
          onClick={() => setActiveTab('applicants')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'applicants'
              ? 'border-brand-primary text-[#222325]'
              : 'border-transparent text-[#62646a] hover:text-[#222325]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Applicants ({applications.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('postings')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'postings'
              ? 'border-brand-primary text-[#222325]'
              : 'border-transparent text-[#62646a] hover:text-[#222325]'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Open Postings ({jobs.length})</span>
        </button>
      </div>

      {/* APPLICANTS TAB */}
      {activeTab === 'applicants' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-white px-4 py-3 border border-neutral-200/90 rounded-2xl">
            <div className="flex items-center gap-2.5">
              <Filter className="w-3.5 h-3.5 text-neutral-400" />
              <select
                value={selectedJobFilter}
                onChange={(e) => setSelectedJobFilter(e.target.value)}
                className="text-xs py-1.5 px-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-hidden focus:border-brand-primary"
              >
                <option value="ALL">All open roles ({applications.length} applicants)</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>
            <span className="text-neutral-500">Ranked by compatibility score</span>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-14 text-center space-y-2">
              <Users className="w-8 h-8 text-neutral-300 mx-auto" />
              <h3 className="text-base font-semibold text-neutral-900">No applicants yet</h3>
              <p className="text-sm text-neutral-500">
                Candidate applications will appear here ranked by skill and timezone fit.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredApplications.map((app) => {
                const profile = app.seeker?.profile;
                return (
                  <article
                    key={app.id}
                    className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200">
                          <img
                            src={
                              profile?.avatarUrl ||
                              '/images/avatar_candidate_engineer_1790927054479.jpg'
                            }
                            alt={profile?.fullName || 'Candidate'}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <h4 className="text-sm font-bold text-neutral-950">
                              {profile?.fullName || 'Sarah Chen'}
                            </h4>
                            <span aria-hidden="true" className="text-neutral-300">
                              ·
                            </span>
                            <span className="text-xs text-neutral-500 font-mono">
                              {profile?.location || 'London, UK'} ({profile?.timezone || 'UTC+1'})
                            </span>
                          </div>
                          <p className="text-xs text-neutral-600 mt-0.5">
                            {profile?.headline || 'Senior Full-Stack Engineer'}
                          </p>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            Role:{' '}
                            <span className="font-semibold text-neutral-800">
                              {app.job?.title}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-start shrink-0 text-xs">
                        <span className="font-mono tabular-nums font-bold text-brand-primary">
                          {app.matchScore}% match
                        </span>
                        <span aria-hidden="true" className="text-neutral-300">
                          ·
                        </span>
                        <span className="font-medium text-neutral-700 capitalize">
                          {app.status.replace(/_/g, ' ').toLowerCase()}
                        </span>
                      </div>
                    </div>

                    {app.matchBreakdown && (
                      <div className="bg-neutral-50 px-4 py-3 rounded-xl text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tabular-nums text-[11px] text-neutral-600">
                          <span>Skills {app.matchBreakdown.skillScore}%</span>
                          <span>Overlap {app.matchBreakdown.overlapHours}h / day</span>
                          <span>Experience {app.matchBreakdown.experienceScore}%</span>
                        </div>
                        <p className="text-neutral-600 leading-relaxed">
                          {app.matchBreakdown.rationale}
                        </p>
                      </div>
                    )}

                    {app.coverLetter && (
                      <p className="text-xs text-neutral-600 leading-relaxed whitespace-pre-line pl-1">
                        {app.coverLetter}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-neutral-500 font-mono">
                        <FileText className="w-3.5 h-3.5 text-neutral-400" />
                        {profile?.resumeFileName || 'Resume.pdf'}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        {app.status !== 'SHORTLISTED' &&
                          app.status !== 'INTERVIEW_SCHEDULED' &&
                          app.status !== 'HIRED' && (
                            <button
                              onClick={() => onUpdateStatus(app.id, 'SHORTLISTED')}
                              className="px-3 py-1.5 font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors inline-flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Shortlist</span>
                            </button>
                          )}

                        <button
                          onClick={() => setSchedulingApp(app)}
                          className="px-3.5 py-1.5 font-semibold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-lg transition-colors inline-flex items-center gap-1.5"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Schedule Interview</span>
                        </button>

                        {app.status !== 'HIRED' && (
                          <button
                            onClick={() => onUpdateStatus(app.id, 'HIRED')}
                            className="px-3 py-1.5 font-medium text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors"
                          >
                            Extend Offer
                          </button>
                        )}

                        {app.status !== 'REJECTED' && (
                          <button
                            onClick={() => onUpdateStatus(app.id, 'REJECTED')}
                            className="p-1.5 text-neutral-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                            title="Decline applicant"
                            aria-label="Decline applicant"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* OPEN POSTINGS TAB */}
      {activeTab === 'postings' && (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-neutral-500">
                  <span className="font-semibold text-neutral-800">{job.department}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{job.employmentType.toLowerCase()}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums font-semibold text-neutral-800">
                    ${(job.salaryMin / 1000).toFixed(0)}k–${(job.salaryMax / 1000).toFixed(0)}k
                  </span>
                </div>
                <h3 className="text-base font-bold text-neutral-950">{job.title}</h3>
                <p className="text-xs text-neutral-500">
                  {job.location} · {job.timezoneRequirement || 'Flexible'}
                </p>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <div className="text-right">
                  <span className="text-xl font-bold font-mono tabular-nums text-neutral-950">
                    {applications.filter((a) => a.jobId === job.id).length}
                  </span>
                  <span className="text-[11px] text-neutral-500 block">Applicants</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedJobFilter(job.id);
                    setActiveTab('applicants');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>View candidates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* POST JOB MODAL */}
      {isPostingModalOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-neutral-950">Post a new role</h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Publish a global opening with skill and timezone requirements.
                </p>
              </div>
              <button
                onClick={() => setIsPostingModalOpen(false)}
                className="p-2 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3.5 bg-neutral-50 border-b border-neutral-100">
              <span className="text-[11px] font-medium text-neutral-500 block mb-2">
                Quick-start templates
              </span>
              <div className="flex flex-wrap gap-2">
                {jobTemplates.map((tmpl) => (
                  <button
                    key={tmpl.label}
                    type="button"
                    onClick={() => handleApplyTemplate(tmpl)}
                    className="px-3 py-1.5 bg-white border border-neutral-200 hover:border-brand-primary text-xs font-medium text-neutral-800 rounded-lg transition-colors"
                  >
                    + {tmpl.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCreateJob} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
              <div>
                <label className="block font-medium text-neutral-700 mb-1">Job title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer"
                  className="w-full p-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="w-full p-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Seniority</label>
                  <select
                    value={newExpLevel}
                    onChange={(e) => setNewExpLevel(e.target.value)}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary text-sm"
                  >
                    <option value="ENTRY">Entry (1-2 yrs)</option>
                    <option value="MID">Mid (3-4 yrs)</option>
                    <option value="SENIOR">Senior (5-7 yrs)</option>
                    <option value="LEAD">Lead / Staff (8+ yrs)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">
                  Required skills (comma-separated)
                </label>
                <input
                  type="text"
                  required
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="TypeScript, Next.js, MySQL, Docker"
                  className="w-full p-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary text-sm font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Min salary ($)</label>
                  <input
                    type="number"
                    step={5000}
                    value={newSalaryMin}
                    onChange={(e) => setNewSalaryMin(parseInt(e.target.value) || 0)}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono tabular-nums text-sm focus:outline-hidden focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Max salary ($)</label>
                  <input
                    type="number"
                    step={5000}
                    value={newSalaryMax}
                    onChange={(e) => setNewSalaryMax(parseInt(e.target.value) || 0)}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono tabular-nums text-sm focus:outline-hidden focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Timezone window</label>
                  <input
                    type="text"
                    value={newTimezoneReq}
                    onChange={(e) => setNewTimezoneReq(e.target.value)}
                    placeholder="UTC-4 to UTC+3"
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-sm focus:outline-hidden focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">Role description</label>
                <textarea
                  rows={4}
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe key responsibilities and impact..."
                  className="w-full p-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary text-sm"
                />
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsPostingModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingJob}
                  className="px-5 py-2 text-xs font-semibold bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl transition-colors disabled:opacity-50"
                >
                  {isSubmittingJob ? 'Publishing...' : 'Publish Role'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INTERVIEW SCHEDULER MODAL */}
      {schedulingApp && (
        <div className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-neutral-950">Schedule interview</h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {schedulingApp.seeker?.profile?.fullName || 'Candidate'} · {schedulingApp.job?.title}
                </p>
              </div>
              <button
                onClick={() => setSchedulingApp(null)}
                className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-medium text-neutral-700 mb-1">Date & time</label>
                <input
                  type="datetime-local"
                  required
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-sm focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Duration (min)</label>
                  <input
                    type="number"
                    value={interviewDuration}
                    onChange={(e) => setInterviewDuration(parseInt(e.target.value) || 45)}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono tabular-nums text-sm focus:outline-hidden focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">Timezone</label>
                  <input
                    type="text"
                    value={interviewTimezone}
                    onChange={(e) => setInterviewTimezone(e.target.value)}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">Platform</label>
                <select
                  value={interviewPlatform}
                  onChange={(e) => setInterviewPlatform(e.target.value)}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                >
                  <option value="Google Meet">Google Meet</option>
                  <option value="Zoom">Zoom</option>
                  <option value="Microsoft Teams">Microsoft Teams</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">Meeting link</label>
                <input
                  type="url"
                  required
                  value={interviewLink}
                  onChange={(e) => setInterviewLink(e.target.value)}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-sm focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">Agenda & notes</label>
                <textarea
                  rows={3}
                  value={interviewNotes}
                  onChange={(e) => setInterviewNotes(e.target.value)}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              <div className="pt-3 border-t border-neutral-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSchedulingApp(null)}
                  className="px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingInterview}
                  className="px-5 py-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-semibold disabled:opacity-50"
                >
                  {isSubmittingInterview ? 'Sending...' : 'Send Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
