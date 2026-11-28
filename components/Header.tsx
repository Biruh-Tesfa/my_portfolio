'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';
import headerIcon from '../lib/1bcc2a6d-b066-4d74-a066-8dec61c098d0.webp';

const navItems = [
  {
    label: 'Home',
    href: '#introduction',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: 'Work',
    href: '#projects',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    label: 'About',
    href: '#about',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: 'Skills',
    href: '#skills',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    label: 'Contact',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('introduction');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 10); if (window.scrollY > 10) setIsOpen(false); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((n) => n.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-zinc-200 bg-[var(--background)]/80 shadow-sm backdrop-blur-md dark:border-zinc-800'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:py-4">

          {/* Logo */}
          <Link
            href="#introduction"
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-2 font-bold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-white shadow transition-transform duration-200 group-hover:scale-110 sm:h-9 sm:w-9">
              <Image
                src={headerIcon}
                alt="Biruh Tesfa portfolio"
                width={36}
                height={36}
                className="h-full w-full scale-[2.2] object-cover"
                priority
              />
            </span>
            <span className="text-sm sm:text-base lg:text-lg">Biruh Tesfa</span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex lg:items-center lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 font-[family-name:var(--font-montenegrin)] tracking-wide ${
                    isActive
                      ? 'bg-hope-50 text-hope-600 dark:bg-hope-900/30 dark:text-hope-400'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: theme toggle + tablet hamburger */}
          <div className="flex items-center gap-0.5">
            <ThemeToggle />
            <button
              type="button"
              className="hidden rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-2 dark:text-zinc-300 dark:hover:bg-zinc-800 lg:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((v) => !v)}
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                {isOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Floating dropdown — tablet only, overlays content */}
        {isOpen && (
          <nav className="absolute left-0 right-0 top-full z-40 mx-3 overflow-hidden rounded-2xl border border-hope-200 bg-[var(--background)]/95 shadow-2xl backdrop-blur-md lg:hidden dark:border-zinc-800">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors font-[family-name:var(--font-montenegrin)] tracking-wide ${
                    isActive
                      ? 'bg-hope-50 text-hope-600 dark:bg-hope-900/30 dark:text-hope-400'
                      : 'text-zinc-700 hover:bg-hope-50/50 dark:text-zinc-300 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Bottom tab bar — all non-desktop devices */}
      <nav
        aria-label="Bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-zinc-200 bg-[var(--background)]/90 backdrop-blur-md lg:hidden dark:border-zinc-800"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.href.replace('#', '');
          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors duration-150 font-[family-name:var(--font-montenegrin)] tracking-wide ${
                isActive
                  ? 'text-hope-600 dark:text-hope-400'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <span className={`transition-transform duration-150 ${isActive ? 'scale-110' : ''}`}>
                {item.icon}
              </span>
              {item.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
