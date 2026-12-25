import { Job } from './types';

export const MARKETPLACE_IMAGES = {
  hero: '/images/fiverr_hero_banner_1798217128470.jpg',
  fullstack: '/images/gig_fullstack_web_1798217127270.jpg',
  cloud: '/images/gig_cloud_devops_1798217129414.jpg',
  ai: '/images/gig_ai_ml_1798217129280.jpg',
  backend: '/images/gig_backend_data_1798217129969.jpg',
  team: '/images/hero_global_workforce_1790927043519.jpg',
  candidateAvatar: '/images/avatar_candidate_engineer_1790927054479.jpg',
  employerAvatar: '/images/avatar_employer_lead_1790927065183.jpg',
};

const FALLBACK_POOL = [
  MARKETPLACE_IMAGES.fullstack,
  MARKETPLACE_IMAGES.backend,
  MARKETPLACE_IMAGES.cloud,
  MARKETPLACE_IMAGES.ai,
  MARKETPLACE_IMAGES.team,
];

export function getJobThumbnail(job: Job, indexFallback = 0): string {
  const haystack = `${job.title} ${job.department} ${job.skills.join(' ')}`.toLowerCase();

  if (haystack.includes('cloud') || haystack.includes('devops') || haystack.includes('kubernetes') || haystack.includes('aws') || haystack.includes('sre')) {
    return MARKETPLACE_IMAGES.cloud;
  }
  if (haystack.includes('ai') || haystack.includes('ml') || haystack.includes('machine learning') || haystack.includes('pytorch') || haystack.includes('llm')) {
    return MARKETPLACE_IMAGES.ai;
  }
  if (haystack.includes('backend') || haystack.includes('data') || haystack.includes('sql') || haystack.includes('mysql') || haystack.includes('postgres')) {
    return MARKETPLACE_IMAGES.backend;
  }
  if (haystack.includes('next') || haystack.includes('react') || haystack.includes('frontend') || haystack.includes('full-stack') || haystack.includes('full stack') || haystack.includes('ui')) {
    return MARKETPLACE_IMAGES.fullstack;
  }

  return FALLBACK_POOL[indexFallback % FALLBACK_POOL.length];
}

export function formatStartingPrice(job: Job): string {
  const symbol = job.currency === 'EUR' ? '€' : job.currency === 'GBP' ? '£' : '$';
  if (job.rateType === 'HOURLY') {
    return `From ${symbol}${job.hourlyRateMin || job.salaryMin}/hr`;
  }
  if (job.rateType === 'FIXED_PROJECT') {
    return `From ${symbol}${(job.salaryMin / 1000).toFixed(0)}k`;
  }
  return `From ${symbol}${(job.salaryMin / 1000).toFixed(0)}k/yr`;
}

export function formatCompRange(job: Job): string {
  const symbol = job.currency === 'EUR' ? '€' : job.currency === 'GBP' ? '£' : '$';
  if (job.rateType === 'HOURLY') {
    return `${symbol}${job.hourlyRateMin || job.salaryMin}–${symbol}${job.hourlyRateMax || job.salaryMax}/hr`;
  }
  if (job.rateType === 'FIXED_PROJECT') {
    return `${symbol}${(job.salaryMin / 1000).toFixed(0)}k–${symbol}${(job.salaryMax / 1000).toFixed(0)}k fixed`;
  }
  return `${symbol}${(job.salaryMin / 1000).toFixed(0)}k–${symbol}${(job.salaryMax / 1000).toFixed(0)}k/yr`;
}

export function getDisplayRating(job: Job & { matchScore?: number }): string {
  if (typeof job.matchScore === 'number' && job.matchScore > 0) {
    return (Math.min(5, 4.1 + (job.matchScore / 100) * 0.9)).toFixed(1);
  }
  // Stable deterministic rating based on job id characters
  const sum = job.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return (4.7 + (sum % 4) * 0.1).toFixed(1);
}

export function getDisplayReviews(job: Job): number {
  const sum = job.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return 18 + (sum % 140);
}
