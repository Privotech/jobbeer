'use client';

import React, { useState } from 'react';
import { User, Job, AuditLog, ModerationStatus, UserStatus } from '@/lib/types';
import {
  CheckCircle,
  AlertTriangle,
  Trash2,
  Search,
} from 'lucide-react';

interface AdminDashboardProps {
  metrics: {
    totalJobs: number;
    activeJobs: number;
    totalApplications: number;
    totalInterviews: number;
    totalUsers: number;
    totalSeekers: number;
    totalEmployers: number;
    avgMatchScore: number;
    databaseType: string;
    systemHealth: string;
  };
  users: Array<User & { profile?: { fullName?: string }; company?: { name?: string } }>;
  jobs: Job[];
  auditLogs: AuditLog[];
  onModerateJob: (jobId: string, status: ModerationStatus) => Promise<void>;
  onUpdateUserStatus: (userId: string, status: UserStatus) => Promise<void>;
  onDeleteJob: (jobId: string) => Promise<void>;
}

export default function AdminDashboard({
  metrics,
  users,
  jobs,
  auditLogs,
  onModerateJob,
  onUpdateUserStatus,
  onDeleteJob,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'moderation' | 'users' | 'audit'>('moderation');
  const [searchAudit, setSearchAudit] = useState('');
  const [filterAction, setFilterAction] = useState('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    if (searchAudit) {
      const q = searchAudit.toLowerCase();
      const matchEmail = log.actorEmail.toLowerCase().includes(q);
      const matchAction = log.action.toLowerCase().includes(q);
      const matchEntity = log.entityType.toLowerCase().includes(q);
      if (!matchEmail && !matchAction && !matchEntity) return false;
    }
    if (filterAction !== 'ALL' && !log.action.includes(filterAction)) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header + Unified KPI Strip */}
      <div className="bg-white border border-[#e4e5e7] rounded-xl overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e4e5e7]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#222325] tracking-[-0.025em]">
              Admin & moderation
            </h1>
            <p className="text-sm text-[#62646a] mt-1">
              Manage job listings, account permissions, and platform audit logs.
            </p>
          </div>
          <p className="text-xs font-mono text-[#62646a]">
            {metrics.databaseType} · <span className="text-brand-primary font-semibold">{metrics.systemHealth}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[#e4e5e7]">
          {[
            { label: 'Active listings', value: metrics.activeJobs, sub: `of ${metrics.totalJobs} total` },
            { label: 'Candidates', value: metrics.totalSeekers, sub: `${metrics.totalEmployers} employers` },
            { label: 'Applications', value: metrics.totalApplications, sub: `${metrics.totalInterviews} interviews` },
            { label: 'Avg match score', value: `${metrics.avgMatchScore}%`, sub: 'Across all matches' },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-4">
              <p className="text-xs font-medium text-[#62646a]">{stat.label}</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#222325] mt-0.5">
                {stat.value}
              </p>
              <p className="text-[11px] text-[#74767e] mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#e4e5e7]">
        {(
          [
            { id: 'moderation', label: `Listings (${jobs.length})` },
            { id: 'users', label: `Accounts (${users.length})` },
            { id: 'audit', label: `Audit Log (${auditLogs.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap font-mono tabular-nums ${
              activeTab === tab.id
                ? 'border-brand-primary text-[#222325]'
                : 'border-transparent text-[#62646a] hover:text-[#222325]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MODERATION */}
      {activeTab === 'moderation' && (
        <div className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200/80 text-neutral-500 font-medium">
                <tr>
                  <th className="py-3 px-5">Role & company</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4 text-right">Salary band</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Review</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-neutral-950">{job.title}</div>
                      <div className="text-[11px] text-neutral-500">{job.company?.name || 'Company'}</div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600">
                      {job.isRemote ? 'Remote' : job.location}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-neutral-800 whitespace-nowrap">
                      ${(job.salaryMin / 1000).toFixed(0)}k–${(job.salaryMax / 1000).toFixed(0)}k
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 capitalize">
                      {job.status.toLowerCase()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-semibold capitalize ${
                          job.moderationStatus === 'APPROVED'
                            ? 'text-emerald-700'
                            : job.moderationStatus === 'FLAGGED'
                            ? 'text-red-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {job.moderationStatus.toLowerCase()}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {job.moderationStatus !== 'APPROVED' && (
                          <button
                            onClick={() => onModerateJob(job.id, 'APPROVED')}
                            className="p-1.5 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Approve listing"
                            aria-label="Approve listing"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {job.moderationStatus !== 'FLAGGED' && (
                          <button
                            onClick={() => onModerateJob(job.id, 'FLAGGED')}
                            className="p-1.5 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Flag for review"
                            aria-label="Flag for review"
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteJob(job.id)}
                          className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete listing"
                          aria-label="Delete listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ACCOUNTS */}
      {activeTab === 'users' && (
        <div className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200/80 text-neutral-500 font-medium">
                <tr>
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Joined</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-neutral-950">
                      {u.profile?.fullName || u.company?.name || u.email.split('@')[0]}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-600">{u.email}</td>
                    <td className="py-3.5 px-4 text-neutral-700 capitalize">
                      {u.role.toLowerCase()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-semibold capitalize ${
                          u.status === 'ACTIVE' ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {u.status.toLowerCase()}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-neutral-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      {u.status === 'ACTIVE' ? (
                        <button
                          onClick={() => onUpdateUserStatus(u.id, 'SUSPENDED')}
                          className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => onUpdateUserStatus(u.id, 'ACTIVE')}
                          className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                        >
                          Activate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT LOG */}
      {activeTab === 'audit' && (
        <div className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchAudit}
                onChange={(e) => setSearchAudit(e.target.value)}
                placeholder="Search actions, emails, or entities..."
                className="w-full text-xs pl-9 pr-3 py-2 bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary"
              />
            </div>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="text-xs px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-brand-primary"
            >
              <option value="ALL">All events</option>
              <option value="JOB">Job events</option>
              <option value="USER">User events</option>
              <option value="APPLICATION">Application events</option>
              <option value="INTERVIEW">Interview events</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 border-b border-neutral-200/80 text-neutral-500 font-medium">
                <tr>
                  <th className="py-3 px-4">Timestamp (UTC)</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Entity</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 px-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-mono text-[11px]">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center font-sans text-xs text-neutral-500">
                      No matching audit events found.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-neutral-50/70">
                      <td className="py-3 px-4 tabular-nums text-neutral-500 whitespace-nowrap">
                        {new Date(log.createdAt).toISOString().replace('T', ' ').substring(0, 19)}
                      </td>
                      <td className="py-3 px-4 font-semibold text-neutral-950">{log.action}</td>
                      <td className="py-3 px-4 text-neutral-600">
                        {log.entityType} ({log.entityId.substring(0, 10)})
                      </td>
                      <td className="py-3 px-4 text-neutral-700">{log.actorEmail}</td>
                      <td className="py-3 px-4 text-neutral-500 truncate max-w-xs">
                        {JSON.stringify(log.details || {})}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
