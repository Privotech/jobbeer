'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { User, Profile, Company, Role } from '@/lib/types';
import {
  ChevronDown,
  Briefcase,
  UserCheck,
  ShieldCheck,
  Check,
  LogOut,
  Sparkles,
  Crown,
  Zap,
  User as UserIcon,
  Menu,
  X,
} from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import { useTheme, THEME_OPTIONS, ThemeColor } from '@/lib/ThemeContext';

interface NavbarProps {
  currentUser: User | null;
  profile?: Profile;
  company?: Company;
  activeView: 'landing' | 'jobs' | 'matches' | 'applications' | 'employer' | 'admin';
  setActiveView: (view: 'landing' | 'jobs' | 'matches' | 'applications' | 'employer' | 'admin') => void;
  onOpenProfile: () => void;
  onOpenAuth: (mode: 'signin' | 'signup', role?: Role) => void;
  onSwitchUser: (userId: string) => void;
  onLogout: () => void;
  onOpenAiAssistant?: () => void;
  onOpenPricing?: () => void;
}

export default function Navbar({
  currentUser,
  profile,
  company,
  activeView,
  setActiveView,
  onOpenProfile,
  onOpenAuth,
  onSwitchUser,
  onLogout,
  onOpenAiAssistant,
  onOpenPricing,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const demoPersonas = [
    {
      id: 'user_seeker_1',
      role: 'SEEKER' as Role,
      name: 'Sarah Chen',
      title: 'Candidate',
      icon: UserCheck,
    },
    {
      id: 'user_employer_1',
      role: 'EMPLOYER' as Role,
      name: 'CloudScale Labs',
      title: 'Employer',
      icon: Briefcase,
    },
    {
      id: 'user_admin_1',
      role: 'ADMIN' as Role,
      name: 'Dr. Elena Rostova',
      title: 'Admin',
      icon: ShieldCheck,
    },
  ];

  const isPro = profile?.subscriptionTier === 'PRO' || profile?.subscriptionTier === 'FREELANCE_PRO';

  const navItems: { label: string; view: NavbarProps['activeView'] }[] = [
    { label: 'Explore', view: 'jobs' },
  ];
  if (currentUser?.role === 'SEEKER') {
    navItems.push({ label: 'Matches', view: 'matches' });
    navItems.push({ label: 'Applications', view: 'applications' });
  } else if (currentUser?.role === 'EMPLOYER') {
    navItems.push({ label: 'Employer ATS', view: 'employer' });
  } else if (currentUser?.role === 'ADMIN') {
    navItems.push({ label: 'ATS', view: 'employer' });
    navItems.push({ label: 'Admin', view: 'admin' });
  }

  const displayName =
    profile?.fullName?.split(' ')[0] || company?.name || currentUser?.email.split('@')[0] || '';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#e4e5e7]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line Fiverr-style lowercase wordmark */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActiveView('landing');
            setMobileNavOpen(false);
          }}
          className="text-[26px] font-extrabold tracking-[-0.045em] text-[#222325] leading-none whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          globalhire<span className="text-brand-primary">.</span>
        </Link>

        {/* Zone 2: Minimal single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-semibold text-[#62646a] ml-auto">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => setActiveView(item.view)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-brand-primary' : 'hover:text-[#222325]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-[22px] left-0 right-0 h-[3px] bg-brand-primary" />
                )}
              </button>
            );
          })}

          {!currentUser && (
            <button
              onClick={() => onOpenAuth('signup', 'EMPLOYER')}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#222325] transition-colors"
            >
              Post a Role
            </button>
          )}

          {!currentUser && onOpenPricing && (
            <button
              onClick={onOpenPricing}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#222325] transition-colors"
            >
              Pricing
            </button>
          )}
        </nav>

        {/* Zone 3: Primary action / Account menu */}
        <div className="flex items-center gap-3 shrink-0">
          {!currentUser ? (
            <>
              <button
                onClick={() => onOpenAuth('signin')}
                className="px-2 py-1.5 text-[15px] font-semibold text-[#222325] hover:text-brand-primary transition-colors whitespace-nowrap shrink-0"
              >
                Sign in
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-1.5 text-sm font-bold text-brand-primary border border-brand-primary hover:bg-brand-primary hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Join
              </button>
              <ThemeSelector />
            </>
          ) : (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((open) => !open)}
                className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full border border-[#e4e5e7] hover:border-[#c5c6c9] bg-white transition-colors"
                aria-label="Account menu"
                aria-expanded={menuOpen}
              >
                <div className="w-8 h-8 rounded-full bg-[#222325] text-white flex items-center justify-center text-xs font-semibold overflow-hidden">
                  {profile?.avatarUrl || company?.logoUrl ? (
                    <img
                      src={profile?.avatarUrl || company?.logoUrl || '/images/avatar_candidate_engineer_1790927054479.jpg'}
                      alt={displayName}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span>{(profile?.fullName || company?.name || currentUser.email).charAt(0)}</span>
                  )}
                </div>
                <span className="hidden sm:inline text-sm font-semibold text-[#222325] max-w-[120px] truncate">
                  {displayName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#74767e]" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#e4e5e7] py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-[#e4e5e7]">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#222325] truncate">
                        {profile?.fullName || company?.name || currentUser.email.split('@')[0]}
                      </p>
                      {isPro && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-primary">
                          <Crown className="w-3 h-3" />
                          Pro
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#62646a] capitalize">
                      {currentUser.role.toLowerCase()}
                    </p>
                  </div>

                  <div className="py-1.5 px-1.5 border-b border-[#e4e5e7] space-y-0.5">
                    {currentUser.role === 'SEEKER' && (
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenProfile();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-[#404145] hover:bg-[#f5f5f5] hover:text-[#222325] rounded-md transition-colors"
                      >
                        <UserIcon className="w-4 h-4 text-[#74767e]" />
                        <span>Profile & CV</span>
                      </button>
                    )}

                    {onOpenAiAssistant && (
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenAiAssistant();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-[#404145] hover:bg-[#f5f5f5] hover:text-[#222325] rounded-md transition-colors"
                      >
                        <Sparkles className="w-4 h-4 text-brand-primary" />
                        <span>Career Assistant</span>
                      </button>
                    )}

                    {onOpenPricing && (
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenPricing();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-[#404145] hover:bg-[#f5f5f5] hover:text-[#222325] rounded-md transition-colors"
                      >
                        <Zap className="w-4 h-4 text-brand-primary" />
                        <span>{isPro ? 'Manage Pro Plan' : 'Upgrade to Pro'}</span>
                      </button>
                    )}
                  </div>

                  <div className="px-4 py-2.5 border-b border-[#e4e5e7] flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#62646a]">Theme</span>
                    <div className="flex items-center gap-1.5">
                      {(Object.keys(THEME_OPTIONS) as ThemeColor[]).map((key) => {
                        const opt = THEME_OPTIONS[key];
                        const selected = theme === key;
                        return (
                          <button
                            key={key}
                            onClick={() => setTheme(key)}
                            title={opt.name}
                            aria-label={`Set theme to ${opt.name}`}
                            className={`w-4 h-4 rounded-full transition-transform hover:scale-110 ${
                              selected ? 'ring-2 ring-offset-2 ring-[#222325]' : 'ring-1 ring-black/10'
                            }`}
                            style={{ backgroundColor: opt.colorHex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="py-1.5 px-1.5 border-b border-[#e4e5e7]">
                    <p className="px-2.5 pb-1 text-[11px] font-semibold text-[#74767e]">
                      Switch account
                    </p>
                    {demoPersonas.map((persona) => {
                      const isSelected = persona.id === currentUser.id;
                      const Icon = persona.icon;
                      return (
                        <button
                          key={persona.id}
                          onClick={() => {
                            onSwitchUser(persona.id);
                            setMenuOpen(false);
                            if (persona.role === 'SEEKER') setActiveView('jobs');
                            else if (persona.role === 'EMPLOYER') setActiveView('employer');
                            else if (persona.role === 'ADMIN') setActiveView('admin');
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 text-left rounded-md transition-colors ${
                            isSelected ? 'bg-[#f5f5f5]' : 'hover:bg-[#f5f5f5]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-[#62646a]" />
                            <span className="text-xs font-medium text-[#222325]">{persona.name}</span>
                            <span className="text-[11px] text-[#74767e]">{persona.title}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-brand-primary" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-1.5 px-1.5">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-2.5 py-2 text-xs text-red-600 hover:text-red-700 rounded-md hover:bg-red-50 flex items-center gap-2 font-medium transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileNavOpen((open) => !open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-md text-[#222325] hover:bg-[#f5f5f5] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="md:hidden border-t border-[#e4e5e7] bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => {
                  setActiveView(item.view);
                  setMobileNavOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-brand-light text-brand-primary'
                    : 'text-[#404145] hover:bg-[#f5f5f5]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {!currentUser && (
            <button
              onClick={() => {
                setMobileNavOpen(false);
                onOpenAuth('signup', 'EMPLOYER');
              }}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-[#404145] hover:bg-[#f5f5f5]"
            >
              Post a Role
            </button>
          )}
          {!currentUser && onOpenPricing && (
            <button
              onClick={() => {
                setMobileNavOpen(false);
                onOpenPricing();
              }}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-[#404145] hover:bg-[#f5f5f5]"
            >
              Pricing
            </button>
          )}
        </div>
      )}
    </header>
  );
}
