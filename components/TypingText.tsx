'use client';

import { useEffect, useState } from 'react';

const roles = [
  'Full-Stack Developer',
  'UI/UX Enthusiast',
  'Open Source Contributor',
  'Problem Solver',
];

export default function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1400);
      return () => clearTimeout(t);
    }

    const current = roles[roleIndex];

    if (!deleting && displayed.length < current.length) {
      const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      return () => clearTimeout(t);
    }

    if (!deleting && displayed.length === current.length) {
      setPaused(true);
      setDeleting(true);
      return;
    }

    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      return () => clearTimeout(t);
    }

    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
  }, [displayed, deleting, paused, roleIndex]);

  return (
    <span className="text-zinc-900 dark:text-zinc-100">
      {displayed}
      <span className="ml-0.5 inline-block w-[3px] animate-pulse rounded-full bg-zinc-900 align-middle dark:bg-zinc-100" style={{ height: '0.9em' }} />
    </span>
  );
}
