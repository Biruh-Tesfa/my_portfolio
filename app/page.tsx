'use client';

import { useState } from 'react';
import TypingText from '../components/TypingText';
import ScrollReveal from '../components/ScrollReveal';
import BackToTop from '../components/BackToTop';
import GitHubHeatmap from '../components/GitHubHeatmap';
import ProjectModal, { type Project } from '../components/ProjectModal';
import AiChat from '../components/AiChat';
import Link from 'next/link';
import Image from 'next/image';
import portraitImage from '../lib/photo_2026-11-25_20-08-50.jpg';

/* ─── data ──────────────────────────────────────────────── */
const projects: Project[] = [
  {
    title: 'Face Detection App',
    desc: 'A browser-based face-detection project with sign-in and account registration.',
    tags: ['Face Detection', 'React', 'Authentication'],
    color: 'from-sky-500 to-indigo-600',
    live: 'https://face-detection-app-v3.vercel.app/',
    problem: 'Make a face-detection experience available through a web app.',
    outcome: 'The deployed app opens with sign-in and registration options.',
  },
  {
    title: 'Mobile Subscription Tracker',
    desc: 'A mobile dashboard prototype for tracking recurring subscriptions, costs, and upcoming renewals.',
    tags: ['Expo', 'React Native', 'TypeScript', 'NativeWind'],
    color: 'from-hope-400 to-hope-600',
    repo: 'https://github.com/Biruh-Tesfa/trial.apk',
    images: [
      { src: '/projects/subscription-tracker/spotify.png', alt: 'Spotify subscription icon', caption: 'Spotify' },
      { src: '/projects/subscription-tracker/adobe.png', alt: 'Adobe subscription icon', caption: 'Adobe' },
      { src: '/projects/subscription-tracker/github.png', alt: 'GitHub subscription icon', caption: 'GitHub' },
      { src: '/projects/subscription-tracker/figma.png', alt: 'Figma subscription icon', caption: 'Figma' },
    ],
    problem: 'Keep recurring charges and renewal dates visible in one place.',
    architecture: 'Built with Expo and React Native. The home dashboard shows a balance summary, upcoming renewals, and expandable subscription cards.',
    challenges: [
      'Expandable cards reveal plan and category, payment method, billing cycle, renewal date, and status.',
      'A separate upcoming-renewals list helps make near-term subscription dates visible.',
    ],
    outcome: 'The repository currently demonstrates the home experience with sample subscription data; several other tabs are still in development.',
  },
  {
    title: 'Biruh Tesfa Portfolio',
    desc: 'This portfolio website, showcasing my projects, skills, GitHub activity, and contact options.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI'],
    color: 'from-dawn-500 to-dawn-600',
    live: '#introduction',
    problem: 'Give visitors a clear overview of my work and an easy way to get in touch.',
    architecture: 'A responsive Next.js site with project case studies, a GitHub activity heatmap, an AI portfolio assistant, and a contact form.',
    outcome: 'One place to explore my work and contact me.',
  },
];

const SHOW_EXPERIENCE = false;

const experience = [
  { role: 'Senior Full-Stack Developer', company: 'Company Name', period: '2023 – Present', desc: 'Led development of a customer-facing platform serving 50k+ users. Reduced load time by 40% through code splitting and edge caching.' },
  { role: 'Full-Stack Developer', company: 'Agency Name', period: '2021 – 2023', desc: 'Built and maintained 10+ client projects. Introduced TypeScript and automated testing that cut production bugs by 60%.' },
  { role: 'Junior Frontend Developer', company: 'Startup Name', period: '2019 – 2021', desc: 'Developed responsive React UIs, collaborated with designers, and contributed to a component library used across 5 products.' },
];

const skills = [
  {
    title: 'Frontend',
    color: 'from-hope-500 to-dawn-500',
    items: [
      {
        name: 'React',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="2"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeDasharray="4 2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>,
      },
      {
        name: 'Next.js',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.052.54-.052.479 0 .558.019.683.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0z"/></svg>,
      },
      {
        name: 'TypeScript',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg>,
      },
      {
        name: 'Tailwind CSS',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>,
      },
    ],
  },
  {
    title: 'Backend',
    color: 'from-hope-400 to-hope-600',
    items: [
      {
        name: 'Node.js',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.605.065-.037.151-.023.218.017l2.256 1.339c.082.045.198.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.19-.137-.242L11.994 1.6c-.081-.047-.189-.047-.271 0L2.931 6.679c-.085.052-.14.145-.14.242v10.15c0 .097.055.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.891V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.111.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L1.86 18.675C1.317 18.368 1 17.787 1 17.162V7.012c0-.625.317-1.208.861-1.513l8.798-5.082a1.792 1.792 0 0 1 1.843 0l8.797 5.082c.544.305.861.888.861 1.513v10.15c0 .624-.317 1.209-.861 1.512l-8.797 5.082A1.804 1.804 0 0 1 11.998 24z"/></svg>,
      },
      {
        name: 'Express.js',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 12h5M8 15h8"/></svg>,
      },
      {
        name: 'REST API',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="5" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="5" cy="12" r="2"/><line x1="12" y1="7" x2="19" y2="10"/><line x1="19" y1="14" x2="12" y2="17"/><line x1="12" y1="17" x2="5" y2="14"/><line x1="5" y1="10" x2="12" y2="7"/></svg>,
      },
      {
        name: 'PostgreSQL',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M17.128 0a10.134 10.134 0 0 0-2.755.403l-.063.02A10.922 10.922 0 0 0 12.6.258C11.422.238 10.41.524 9.594 1.1a.728.728 0 0 0-.074.063 7.9 7.9 0 0 0-.83-.07c-.853-.031-1.606.2-2.18.628-.737-.012-1.473.154-2.07.465a3.973 3.973 0 0 0-.199.117C2.883 3.106 2.038 4.608 2.038 6.4c0 1.407.582 2.555 1.397 3.496a.5.5 0 0 0 .157.123c.293.98.906 1.952 1.746 2.421l.013.008-.013.03c-.45 1.038-.525 2.06-.204 3.055.316.991 1.03 1.808 2.028 2.396-.408.57-.622 1.157-.622 1.76 0 .743.308 1.413.862 1.953.541.527 1.284.826 2.117.826.52 0 1.075-.125 1.619-.395.428.26.936.396 1.44.396.467 0 .93-.11 1.351-.317.526.303 1.096.46 1.669.46.796 0 1.564-.295 2.14-.855.591-.573.906-1.371.906-2.3 0-.27-.034-.54-.1-.807.618-.67.936-1.479.936-2.412 0-.467-.09-.928-.259-1.374.22-.25.414-.518.571-.793.429-.749.65-1.573.65-2.428a5.337 5.337 0 0 0-.194-1.411c.272-.518.42-1.093.42-1.69 0-1.374-.732-2.715-2.248-3.7a5.593 5.593 0 0 0-.448-.25z"/></svg>,
      },
      {
        name: 'MySQL',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7"/></svg>,
      },
    ],
  },
  {
    title: 'Tools & Platforms',
    color: 'from-dawn-500 to-dawn-600',
    items: [
      {
        name: 'Git & GitHub',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>,
      },
      {
        name: 'Vercel',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>,
      },
      {
        name: 'CodeRabbit',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M8 10 6.5 3.5c-.2-1 1-1.6 1.6-.6L12 9m4 1 1.5-6.5c.2-1-1-1.6-1.6-.6L12 9"/><ellipse cx="12" cy="15" rx="7" ry="6"/><circle cx="9.5" cy="14" r=".5"/><circle cx="14.5" cy="14" r=".5"/><path d="M11 17h2"/></svg>,
      },
      {
        name: 'Postman',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .877.877l-4.44 4.44-.877-.877zM7.46 19.088c-.24 0-.383-.107-.405-.273-.022-.168.09-.336.302-.432l.615-.287-.51-.516c-.305-.3-.218-.657.19-.793l.635-.214-.422-.59c-.231-.326-.12-.638.258-.712l1.405-.274-.003.013-.168.837-.3.084.456.638-.681.23.545.553-.66.307c.07.306-.013.56-.22.643l-.082.028c.047.09.07.19.063.293-.014.185-.141.337-.345.388-.067.018-.137.023-.204.021-.024.001-.043.004-.069.004zm2.179-3.405l-.002-.002.002.002zM13.11 8.569l-5.001 5.001c-.244.244-.244.642 0 .887l.012.012.291.293 5.001-5.001-.291-.293a.624.624 0 0 0-.012-.9zm1.994 11.252a.63.63 0 0 1-.627-.627.63.63 0 0 1 .627-.627.63.63 0 0 1 .627.627.63.63 0 0 1-.627.627z"/></svg>,
      },
      {
        name: 'Render',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M2.275 19.993C1.498 19.993 1 19.504 1 18.737V5.263C1 4.496 1.498 4 2.275 4h6.516c3.675 0 5.923 2.056 5.923 5.37 0 2.4-1.157 4.111-3.19 4.95L14.74 19.14c.238.286.355.572.355.8 0 .596-.498 1.06-1.157 1.06-.498 0-.855-.228-1.153-.686l-3.42-5.283H4.55v4.705c0 .768-.498 1.257-1.275 1.257h-1zm2.275-8.4h5.242c2.013 0 3.19-.997 3.19-2.794 0-1.767-1.177-2.766-3.19-2.766H4.55v5.56zM18.726 20.108c-3.123 0-5.726-2.68-5.726-5.956 0-3.278 2.603-5.957 5.726-5.957C21.849 8.195 24 10.336 24 13.3c0 .768-.498 1.228-1.275 1.228h-7.195c.278 1.682 1.636 2.68 3.196 2.68 1.016 0 1.814-.343 2.592-.997.219-.171.438-.257.657-.257.618 0 1.096.457 1.096 1.055 0 .343-.159.63-.498.886-.975.8-2.33 1.213-3.847 1.213zm-3.19-7.726h6.359c-.218-1.597-1.395-2.566-3.07-2.566-1.615 0-2.95.969-3.29 2.566z"/></svg>,
      },
      {
        name: 'Neon',
        icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M2 3.25C2 2.56 2.56 2 3.25 2H14.5c.19 0 .37.08.5.22l7 7.5c.12.13.19.3.19.47v3.56c0 .28-.17.54-.43.65-.26.11-.56.06-.76-.13L14 7.31V20.5c0 .47-.25.9-.65 1.14-.4.24-.9.24-1.3 0L2.65 15.9C2.25 15.66 2 15.23 2 14.76V3.25z"/></svg>,
      },
    ],
  },
];

const blogPreviews = [
  { slug: 'ai-for-health-innovation-hackathon', title: 'Building for Ethiopian Healthcare at the AI for Health Innovation Hackathon', date: '2026-11-12', readTime: '5 min read', tags: ['AI', 'Hackathon', 'Healthcare'], excerpt: 'Lessons from collaborating in a cross-functional team at BiT-BDU to tackle real local healthcare challenges under tight deadlines with mentorship from Alyah Innovation Hub and Iceaddis.' },
  { slug: 'modern-web-frameworks-type-safe-stack', title: 'Leveling Up My Stack: Embracing TypeScript, Next.js, and Modern Node.js', date: '2026-10-25', readTime: '4 min read', tags: ['TypeScript', 'Next.js', 'Node.js'], excerpt: 'Moving beyond vanilla JavaScript into a modern, type-safe full-stack workflow—what I learned adopting TypeScript, Next.js, Tailwind CSS, and relational backends.' },
  { slug: 'full-stack-summer-sprint', title: 'From Engineering Fundamentals to Full-Stack: How I Spent My Summer Shipping Apps', date: '2026-09-18', readTime: '4 min read', tags: ['Full-Stack', 'React', 'Node.js'], excerpt: 'What 37 hours and 368 lessons of intensive full-stack training taught me about moving from tutorials to deploying real React, Node.js, and PostgreSQL applications.' },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/Biruh-Tesfa', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/biruh-tesfa-245bb2444', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
  { label: 'Telegram', href: 'https://t.me/biruhT', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M23.91 3.79 20.4 20.35c-.27 1.18-.96 1.48-1.94.92l-5.36-3.95-2.59 2.49c-.29.29-.53.53-1.08.53l.38-5.45 9.91-8.95c.43-.38-.09-.59-.67-.21L6.8 13.41l-5.29-1.66c-1.15-.36-1.17-1.15.24-1.7L22.4 2.18c1.02-.38 1.91.25 1.51 1.61z"/></svg> },
];

/* ─── page ──────────────────────────────────────────────── */
export default function Home() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <main className="flex flex-col pb-16 lg:pb-0">
      <AiChat />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      {/* ══════ 1. HERO ══════════════════════════════════════ */}
      <section id="introduction" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        {/* Sunrise glow blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-hope-500/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-dawn-500/20 blur-[120px]" />
          <div className="absolute left-0 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-hope-300/15 blur-[100px]" />
        </div>

        <div className="mb-0 inline-flex items-center gap-2 rounded-full border border-hope-200 bg-hope-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-hope-600 dark:border-hope-800 dark:bg-hope-900/30 dark:text-hope-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hope-500" />
          Available for work
        </div>

        {/* Headline — name in solid hope-500 so it's always visible */}
        <h1 className="mb-4 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
          Hey, I&apos;m{' '}
          <span className="text-hope-500">
            Biruh Tesfa
          </span>
        </h1>
        <div className="mb-6 min-h-[1.2em] text-2xl font-bold sm:text-3xl lg:text-4xl">
          <TypingText />
        </div>

        <p className="mb-10 max-w-xl text-base text-zinc-500 sm:text-lg dark:text-zinc-400">
          I craft fast and accessible web apps that people enjoy using from pixel-perfect UIs to scalable back-end systems.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="rounded-xl bg-hope-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-hope-500/30 transition-all hover:-translate-y-0.5 hover:bg-hope-500 active:translate-y-0">
            View My Work
          </a>
          <div className="relative flex items-center">
            <a href="/Biruh_Tesfa_Resume.pdf" download="Biruh_Tesfa_Resume.pdf" className="flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-hope-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </a>
            <a href="#projects" aria-label="Scroll to projects" className="absolute left-1/2 top-full mt-2 -translate-x-1/2 animate-bounce text-hope-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
              </svg>
            </a>
          </div>
          <a href="#contact" className="rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-hope-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            Get in Touch
          </a>
        </div>

      </section>

      {/* ══════ 2. PROJECTS ══════════════════════════════════ */}
      <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-24">
        <ScrollReveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Curated Work</p>
          <h2 className="mb-12 text-3xl font-black tracking-tight sm:text-4xl">Featured Projects</h2>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 100}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                <div className={`h-32 bg-gradient-to-br ${p.color} opacity-90`} />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-1 text-base font-bold">{p.title}</h3>
                  <p className="mb-4 flex-1 text-sm text-zinc-500 dark:text-zinc-400">{p.desc}</p>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-hope-50 px-2.5 py-0.5 text-[11px] font-medium text-hope-700 dark:bg-hope-900/30 dark:text-hope-400">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <button type="button" onClick={() => setActiveProject(p)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-hope-50 px-3 py-2 text-xs font-semibold text-hope-600 transition-colors hover:bg-hope-100 dark:bg-hope-900/30 dark:text-hope-400 dark:hover:bg-hope-900/50">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
                      </svg>
                      Case Study
                    </button>
                    {p.live && (
                      <a href={p.live} className="flex items-center gap-1 px-2 text-xs font-medium text-zinc-500 hover:text-hope-600 dark:hover:text-hope-400">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                          <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                        </svg>
                        Live
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} className="flex items-center gap-1 px-2 text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ══════ 3. ABOUT ════════════════════════════════════ */}
      <section id="about" className="bg-hope-50/40 py-24 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">About Me</p>
          </ScrollReveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
            <ScrollReveal direction="left" className="mx-auto lg:mx-0">
              <div className="relative h-52 w-48 shrink-0 overflow-hidden rounded-3xl border-4 border-white bg-hope-100 shadow-xl dark:border-zinc-800">
                <Image
                  src={portraitImage}
                  alt="Biruh Tesfa"
                  fill
                  sizes="192px"
                  className="object-cover object-[center_top]"
                  priority
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={100}>
              <h2 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl">Who I Am</h2>
              <p className="mb-4 text-zinc-600 dark:text-zinc-300">
                I&apos;m Biruh Tesfa, a full-stack developer based in Bahir Dar, Ethiopia, with an engineering background and a focus on building fast, resilient web and mobile applications. From designing relational schemas in PostgreSQL and MySQL to shipping full-stack Next.js, React, and React Native apps, I build software that holds up under real-world use.
              </p>
              <p className="mb-6 text-zinc-600 dark:text-zinc-300">
                My approach is grounded in clean architecture and practical intelligence: pairing type-safe TypeScript back ends and smooth authentication flows with applied AI features that make complex tools intuitive. Outside of shipping products, I actively contribute to open-source repositories and explore emerging developer workflows.
              </p>
              <div className="mb-6 flex flex-wrap gap-6">
                {[{ value: '1+', label: 'Years Experience' }, { value: '6+', label: 'Projects Shipped' }, { value: '2', label: 'Production Stacks' }].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black text-hope-600 dark:text-hope-400">{s.value}</div>
                    <div className="text-xs text-zinc-500">{s.label}</div>
                  </div>
                ))}
              </div>
              <a href="/Biruh_Tesfa_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-hope-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-hope-500/30 transition-all hover:-translate-y-0.5 hover:bg-hope-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 8 9 8 11"/>
                </svg>
                View Resume
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {SHOW_EXPERIENCE && (
        <section id="experience" className="mx-auto w-full max-w-5xl px-6 py-24">
          <ScrollReveal>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Career</p>
            <h2 className="mb-12 text-3xl font-black tracking-tight sm:text-4xl">Experience</h2>
          </ScrollReveal>
          <div className="relative ml-4 border-l-2 border-hope-200 pl-8 dark:border-hope-900">
            {experience.map((job, i) => (
              <ScrollReveal key={job.role} delay={i * 120} className="mb-10 last:mb-0">
                <span className="absolute -left-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-hope-500 bg-[var(--background)] dark:bg-zinc-950" />
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{job.role}</h3>
                      <p className="text-sm font-medium text-hope-600 dark:text-hope-400">{job.company}</p>
                    </div>
                    <span className="rounded-full bg-hope-50 px-3 py-0.5 text-xs font-medium text-hope-700 dark:bg-hope-900/30 dark:text-hope-400">{job.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{job.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* ══════ 5. GITHUB HEATMAP ═══════════════════════════ */}
      <section className="bg-hope-50/40 py-16 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Open Source</p>
            <h2 className="mb-8 text-3xl font-black tracking-tight sm:text-4xl">Development Activity</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <GitHubHeatmap username="Biruh-Tesfa" />
          </ScrollReveal>
        </div>
      </section>

      {/* ══════ 6. SKILLS ═══════════════════════════════════ */}
      <section id="skills" className="mx-auto w-full max-w-5xl px-6 py-24">
        <ScrollReveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Skills &amp; Services</p>
          <h2 className="mb-12 text-3xl font-black tracking-tight sm:text-4xl">What I Bring</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <ScrollReveal key={skill.title} delay={i * 100}>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                {/* Card header gradient strip */}
                <div className={`-mx-6 -mt-6 mb-5 h-1.5 rounded-t-2xl bg-gradient-to-r ${skill.color}`} />
                <h3 className="mb-4 text-base font-bold">{skill.title}</h3>
                <ul className="space-y-3">
                  {skill.items.map((item) => (
                    <li key={item.name} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-hope-50 text-hope-600 dark:bg-hope-900/30 dark:text-hope-400">
                        {item.icon}
                      </span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ══════ 7. BLOG PREVIEW ═════════════════════════════ */}
      <section className="bg-hope-50/40 py-24 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Engineering Notes</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">From the Blog</h2>
            </div>
            <Link href="/blog" className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-hope-600 hover:underline dark:text-hope-400 sm:flex">
              View all posts
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogPreviews.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 80}>
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mb-2 flex items-center gap-2">
                    <time className="text-xs text-zinc-400">{post.date}</time>
                    <span className="text-zinc-200 dark:text-zinc-700">·</span>
                    <span className="text-xs text-zinc-400">{post.readTime}</span>
                  </div>
                  <h3 className="mb-2 flex-1 text-sm font-bold leading-snug group-hover:text-hope-600 dark:group-hover:text-hope-400">{post.title}</h3>
                  <p className="mb-3 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((t) => (
                      <span key={t} className="rounded-full bg-hope-50 px-2 py-0.5 text-[10px] font-medium text-hope-600 dark:bg-hope-900/30 dark:text-hope-400">{t}</span>
                    ))}
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200} className="mt-8 flex justify-center sm:hidden">
            <Link href="/blog" className="flex items-center gap-1.5 text-sm font-medium text-hope-600 dark:text-hope-400">
              View all posts
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════ 8. CONTACT ══════════════════════════════════ */}
      <section id="contact" className="mx-auto w-full max-w-xl px-6 pb-0 pt-24">
        <ScrollReveal className="text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-hope-600 dark:text-hope-400">Contacts</p>
          <h2 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl">Let&apos;s Work Together</h2>
          <p className="mb-10 text-zinc-500 dark:text-zinc-400">Have a project in mind or just want to say hi? My inbox is always open.</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <form action="https://formspree.io/f/xgakdnrk" method="POST" className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Name</label>
                <input type="text" name="name" required placeholder="Your name"
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-colors focus:border-hope-500 focus:ring-2 focus:ring-hope-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Email</label>
                <input type="email" name="email" required placeholder="you@example.com"
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-colors focus:border-hope-500 focus:ring-2 focus:ring-hope-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Subject</label>
              <input type="text" name="subject" placeholder="Project inquiry / collaboration / say hi"
                className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-colors focus:border-hope-500 focus:ring-2 focus:ring-hope-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Message</label>
              <textarea name="message" rows={5} required placeholder="Tell me about your project..."
                className="resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-colors focus:border-hope-500 focus:ring-2 focus:ring-hope-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100" />
            </div>
            <button type="submit"
              className="w-full rounded-xl bg-hope-600 py-3 text-sm font-semibold text-white shadow-lg shadow-hope-500/30 transition-all hover:-translate-y-0.5 hover:bg-hope-500 active:translate-y-0">
              Send Message
            </button>
          </form>
        </ScrollReveal>

        <ScrollReveal delay={150} className="mt-10 flex items-center justify-center gap-4">
          {socials.map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label}
              className="rounded-xl border border-zinc-200 bg-white p-2.5 text-zinc-500 transition-all hover:-translate-y-0.5 hover:border-hope-300 hover:text-hope-600 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-hope-700 dark:hover:text-hope-400">
              {s.icon}
            </a>
          ))}
        </ScrollReveal>
        <ScrollReveal delay={200} className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-hope-600 dark:text-hope-400" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>Bahirdar, Ethiopia</span>
        </ScrollReveal>
      </section>

      <footer className="flex flex-col items-center gap-4 py-8 text-xs text-zinc-400 dark:text-zinc-600">
        <BackToTop />
        <p>&copy; 2026 Biruh Tesfa  </p>
        <p className="leading-[0]">Build The Future With Bright Solutions.</p>
      </footer>
    </main>
  );
}
