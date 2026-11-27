'use client';

import Image from 'next/image';
import { useEffect } from 'react';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  color: string;
  live?: string;
  repo?: string;
  images?: ProjectImage[];
  problem?: string;
  architecture?: string;
  challenges?: string[];
  outcome?: string;
}

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center" role="dialog" aria-modal aria-label={project.title}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-[var(--background)] shadow-2xl dark:bg-zinc-900">
        {/* Gradient header */}
        <div className={`relative h-32 shrink-0 bg-gradient-to-br ${project.color}`}>
          <button type="button" onClick={onClose} aria-label="Close"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/20 text-white transition-colors hover:bg-black/40">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <h2 className="mb-1 text-2xl font-black">{project.title}</h2>
          <p className="mb-4 text-zinc-500 dark:text-zinc-400">{project.desc}</p>

          <div className="mb-6 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full bg-hope-50 px-2.5 py-0.5 text-xs font-medium text-hope-700 dark:bg-hope-900/30 dark:text-hope-400">
                {t}
              </span>
            ))}
          </div>

          {project.images && project.images.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-zinc-400">From the app</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.images.map((image) => (
                  <div key={image.src} className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800">
                    <div className="relative h-12 w-12">
                      <Image src={image.src} alt={image.alt} fill sizes="48px" className="object-contain" />
                    </div>
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">{image.caption}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {[
            { key: 'problem', label: 'The Problem', value: project.problem },
            { key: 'architecture', label: 'Architecture', value: project.architecture },
            { key: 'outcome', label: 'Outcome', value: project.outcome },
          ].map(({ key, label, value }) => value ? (
            <div key={key} className="mb-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-zinc-400">
                <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />{label}<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{value}</p>
            </div>
          ) : null)}

          {project.challenges && project.challenges.length > 0 && (
            <div className="mb-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-zinc-400">
                <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />Key Challenges<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
              </h3>
              <ul className="space-y-1.5">
                {project.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hope-500" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-3 border-t border-zinc-100 pt-5 dark:border-zinc-800">
            {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-hope-600 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-hope-500">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              Live Demo
            </a>
            )}
            {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2.5 text-sm font-semibold text-zinc-600 transition-all hover:border-hope-300 hover:text-hope-700 dark:border-zinc-700 dark:text-zinc-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              View Source
            </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
