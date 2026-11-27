---
title: "Why I Reach for Next.js on Every New Project"
date: "2025-10-12"
readTime: "4 min read"
tags: ["Next.js", "React", "Architecture"]
excerpt: "After building dozens of projects across different frameworks, I keep coming back to Next.js. Here's the honest reasoning."
---

After working with Create React App, Vite, Remix, and a couple of custom webpack setups, I keep reaching for Next.js when starting something new. Here's why.

## Server Components changed everything

The App Router's React Server Components let you fetch data right inside your component tree without waterfalls. No more `useEffect` → loading state → fetch → setState for content that doesn't change per user. The server renders it once; the client gets HTML.

## The routing model is intuitive

A file at `app/projects/[slug]/page.tsx` is a route. Layouts, error boundaries, and loading states all co-locate with the pages they affect. I spend less time wiring things together.

## Deployment is a non-event

Pushing to Vercel takes about 30 seconds. Edge functions, image optimization, and ISR come for free. For most projects I don't need a separate hosting configuration at all.

## The one caveat

The App Router is genuinely different from Pages Router and the mental model takes a weekend to internalize. The boundary between server and client components trips up almost everyone initially. Worth it though.
