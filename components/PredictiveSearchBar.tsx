'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Job } from '@/lib/types';
import {
  Search,
  X,
  Layers,
  Cloud,
  Brain,
  Database,
  Layout,
  Briefcase,
  MapPin,
} from 'lucide-react';

interface JobCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string[];
  description: string;
}

const POPULAR_CATEGORIES: JobCategory[] = [
  {
    id: 'fullstack',
    name: 'Full-Stack & Web Engineering',
    icon: Layers,
    keywords: ['Next.js', 'TypeScript', 'React', 'Node.js', 'Full-Stack', 'Full Stack', 'Web'],
    description: 'App Router, APIs, and responsive design systems',
  },
  {
    id: 'cloud-devops',
    name: 'Cloud, Infrastructure & DevOps',
    icon: Cloud,
    keywords: ['DevOps', 'Cloud', 'Kubernetes', 'Docker', 'AWS', 'SRE', 'Infrastructure'],
    description: 'Containers, CI/CD automation, and reliability',
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    icon: Brain,
    keywords: ['AI', 'Machine Learning', 'Python', 'LLM', 'PyTorch', 'FastAPI', 'Neural'],
    description: 'Applied models, LLM workflows, and inference UIs',
  },
  {
    id: 'distributed-backend',
    name: 'Backend & Data Engineering',
    icon: Database,
    keywords: ['Backend', 'MySQL', 'Prisma', 'PostgreSQL', 'Redis', 'Database', 'SQL'],
    description: 'Distributed APIs, SQL modeling, and pipelines',
  },
  {
    id: 'frontend-design',
    name: 'Frontend & UI Architecture',
    icon: Layout,
    keywords: ['Frontend', 'UI', 'Tailwind', 'CSS', 'JavaScript', 'Design Systems'],
    description: 'Accessible interfaces and component libraries',
  },
  {
    id: 'freelance-contract',
    name: 'Freelance & Contract Gigs',
    icon: Briefcase,
    keywords: ['Freelance', 'Contract', 'Gig', 'Contractor', 'Hourly', 'Consulting'],
    description: 'Hourly consulting and fixed-scope milestones',
  },
];

const QUICK_FILTERS = ['Next.js', 'TypeScript', 'Cloud DevOps', 'AI Engineer', 'Freelance'];

interface PredictiveSearchBarProps {
  jobs: Job[];
  onSearch: (query: string) => void;
  onSelectJob?: (job: Job) => void;
  className?: string;
  variant?: 'hero' | 'default';
}

export default function PredictiveSearchBar({
  jobs,
  onSearch,
  onSelectJob,
  className = '',
  variant = 'default',
}: PredictiveSearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const matchingCategories = useMemo(() => {
    if (!query.trim()) return POPULAR_CATEGORIES;
    const q = query.toLowerCase().trim();
    return POPULAR_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  const matchingJobs = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return jobs
      .filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.department.toLowerCase().includes(q) ||
          j.company?.name.toLowerCase().includes(q) ||
          j.skills.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 3);
  }, [query, jobs]);

  const getCategoryCount = (category: JobCategory) =>
    jobs.filter((j) =>
      category.keywords.some(
        (kw) =>
          j.title.toLowerCase().includes(kw.toLowerCase()) ||
          j.department.toLowerCase().includes(kw.toLowerCase()) ||
          j.skills.some((s) => s.toLowerCase().includes(kw.toLowerCase()))
      )
    ).length;

  const handleSelectCategory = (category: JobCategory) => {
    setQuery(category.name);
    setIsOpen(false);
    onSearch(category.keywords[0]);
  };

  const handleSelectKeyword = (keyword: string) => {
    setQuery(keyword);
    setIsOpen(false);
    onSearch(keyword);
  };

  const handleSelectSpecificJob = (job: Job) => {
    setIsOpen(false);
    if (onSelectJob) onSelectJob(job);
    else onSearch(job.title);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    onSearch(query);
  };

  const isHero = variant === 'hero';

  return (
    <div ref={containerRef} className={`relative w-full ${isHero ? 'max-w-[650px]' : 'max-w-xl'} ${className}`}>
      <form onSubmit={handleFormSubmit} className="relative z-30">
        <div
          className={`flex items-center bg-white rounded-lg overflow-hidden transition-all ${
            isHero
              ? 'h-14 pl-5 pr-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)]'
              : 'h-12 pl-4 pr-1 border border-[#c5c6c9] focus-within:border-[#222325]'
          }`}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!isOpen) setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search for any role, skill, or service..."
            className={`w-full pr-2 text-[#222325] placeholder:text-[#74767e] bg-transparent border-0 focus:outline-hidden focus:ring-0 ${
              isHero ? 'text-base' : 'text-sm'
            }`}
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(true);
              }}
              className="p-1.5 mr-1 text-[#74767e] hover:text-[#222325] rounded-md transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="submit"
            aria-label="Search roles"
            className={`flex items-center justify-center rounded-md text-white transition-colors shrink-0 ${
              isHero
                ? 'w-11 h-11 bg-[#003912] hover:bg-brand-primary'
                : 'px-4 h-10 bg-brand-primary hover:bg-brand-primary-hover text-sm font-semibold gap-1.5'
            }`}
          >
            <Search className={isHero ? 'w-5 h-5' : 'w-4 h-4'} />
            {!isHero && <span>Search</span>}
          </button>
        </div>
      </form>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 bg-white rounded-lg border border-[#e4e5e7] shadow-2xl overflow-hidden max-h-[420px] overflow-y-auto divide-y divide-[#efeff0]">
          <div className="p-2.5">
            <div className="flex items-center justify-between px-2.5 pb-1.5 text-xs font-semibold text-[#74767e]">
              <span>{query ? 'Matching categories' : 'Popular categories'}</span>
              <span className="font-mono tabular-nums">{matchingCategories.length}</span>
            </div>

            <div className="space-y-0.5">
              {matchingCategories.map((category) => {
                const Icon = category.icon;
                const count = getCategoryCount(category);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category)}
                    className="w-full text-left px-2.5 py-2 rounded-md hover:bg-[#f5f5f5] transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-md bg-[#f5f5f5] group-hover:bg-brand-light group-hover:text-brand-primary transition-colors flex items-center justify-center text-[#404145] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#222325] truncate">
                          {category.name}
                        </p>
                        <p className="text-[11px] text-[#62646a] truncate">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-[#74767e] pl-3 shrink-0">
                      {count} {count === 1 ? 'role' : 'roles'}
                    </span>
                  </button>
                );
              })}

              {matchingCategories.length === 0 && (
                <p className="py-4 px-2 text-center text-xs text-[#62646a]">
                  Press Enter to search for &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </div>

          {query.trim().length > 1 && matchingJobs.length > 0 && (
            <div className="p-2.5 bg-[#fafafa]">
              <p className="px-2.5 pb-1.5 text-xs font-semibold text-[#74767e]">
                Direct matches
              </p>
              <div className="space-y-1">
                {matchingJobs.map((job) => (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => handleSelectSpecificJob(job)}
                    className="w-full text-left px-3 py-2.5 bg-white rounded-md border border-[#e4e5e7] hover:border-brand-primary transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#222325] truncate">{job.title}</p>
                      <p className="text-[11px] text-[#62646a] inline-flex items-center gap-1.5 mt-0.5">
                        <span>{job.company?.name}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {job.isRemote ? 'Remote' : job.location}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#222325] shrink-0">
                      ${(job.salaryMin / 1000).toFixed(0)}k–${(job.salaryMax / 1000).toFixed(0)}k
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="text-[11px] text-[#74767e]">Popular:</span>
            {QUICK_FILTERS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => handleSelectKeyword(kw)}
                className="text-xs font-semibold text-[#404145] hover:text-brand-primary transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
