---
title: "3 TypeScript Patterns I Use Every Day"
date: "2025-07-05"
readTime: "5 min read"
tags: ["TypeScript", "Developer Experience"]
excerpt: "Not type gymnastics — just three patterns that actually reduce bugs in real codebases."
---

## 1. Discriminated unions for state

Instead of a pile of optional fields:

```ts
// ❌ hard to reason about
interface State {
  loading: boolean;
  data?: User;
  error?: string;
}

// ✅ each state is unambiguous
type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User }
  | { status: 'error'; message: string };
```

Now TypeScript narrows correctly inside `if (state.status === 'success')` and you can't accidentally access `data` when you're in an error state.

## 2. `satisfies` for config objects

```ts
const routes = {
  home: '/',
  about: '/about',
  blog: '/blog',
} satisfies Record<string, string>;

// routes.home is still typed as '/' not string
```

`satisfies` validates shape without widening the type. Useful for route maps, theme configs, and any object where you want both validation and literal inference.

## 3. Branded types for IDs

```ts
type UserId = string & { readonly __brand: 'UserId' };
type PostId = string & { readonly __brand: 'PostId' };

function getPost(id: PostId) { /* ... */ }

const userId = '123' as UserId;
getPost(userId); // ❌ Type error — catches real bugs
```

You can pass a `UserId` where a `PostId` is expected without branded types. With them, TypeScript catches the mix-up at compile time.
