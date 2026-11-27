---
title: "How I Fixed a Silent N+1 Query Killing Our API"
date: "2025-08-28"
readTime: "6 min read"
tags: ["PostgreSQL", "Node.js", "Performance"]
excerpt: "The endpoint looked fine in development. Under load it made 200+ queries per request. Here's how I found it and fixed it."
---

## The symptom

Our `/api/feed` endpoint took ~80ms locally but 2–4 seconds in production under moderate load. No errors, just slowness. Classic.

## Finding the culprit

I added `pg-query-logger` to log every query to stdout and hit the endpoint once. The terminal filled with 213 identical `SELECT * FROM users WHERE id = $1` queries — one per post in the feed.

The ORM was lazy-loading the author relation inside a `.map()`. Fine in dev with 10 rows. A disaster with 200+.

## The fix

Replace the loop with a single query that joins authors upfront:

```sql
SELECT posts.*, users.name, users.avatar
FROM posts
JOIN users ON posts.author_id = users.id
WHERE posts.published = true
ORDER BY posts.created_at DESC
LIMIT 50;
```

Response time dropped from 2.4s to 38ms. No other changes.

## The lesson

ORMs make N+1s invisible. Add query logging early, run it in staging with realistic data volumes, and treat any repeated query pattern as a red flag.
