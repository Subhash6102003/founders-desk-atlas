# Founder’s Desk Atlas

Interactive visual learning atlas covering **computer science, programming languages, DSA, system design, Docker/Kubernetes, cybersecurity, AI/RAG**, and **entrepreneurship/execution** — built for students, solo developers, and founders.

## What’s Inside

- **14 Schools · 129 Chapters** — Expandable recursive roadmap tree with `Prev / Next` sequential progression, depth lens (`Explorer` / `Builder` / `Engineer`), code snippets, prompts, and Q&A.
- **37 Interactive Language Books** — Lazy-loaded syntax & concept guides across 5 chunks (anchored by an 11-chapter **Java WORA + Full OOP** textbook).
- **22 Distinct Animated Workflows** — Hop-by-hop SVG packet flows (`Java WORA & JVM`, `API → Cache → DB`, `K8s Self-Heal`, `CPU Cache Hierarchy`, `Goroutines`, `Compiler AST`, `HashMap & Bloom`, `B+ Tree`, `Graph BFS`, `CAP & Raft`, `Token Bucket`, `TLS 1.3`, `AI / RAG`, and more).
- **Railway-Style Backend Canvas** — Draggable 2D service cards (`Web / Edge`, `API Service`, `Redis Cache`, `PostgreSQL 16`, `Async Worker`, `Analytics`) with outage/traffic toggles and inspector drawer.
- **Python Tutor-Style Code Tracer** — Step-by-step Stack ↔ Heap memory visualization.
- **10 “Why X, Not Y?” Decision Matrices** — Including **Google Analytics 4 (GA4) vs. Amplitude (+ PostHog)**, PostgreSQL vs. MongoDB, Redis vs. Memcached, Railway vs. Kubernetes, and Arrays vs. Linked Lists vs. HashMaps.
- **23 Interactive Labs** — Algorithm Player, RAM grid, Git DAG, IEEE-754 bits, 16 DSA patterns, SQL pipeline, `kubectl` simulator, OWASP/IDOR, AI attention, unit economics, double-entry ledger, and RAID critical path.
- **30-Day SDE-1 Interview Sprint**, **12 Prompt Studio blueprints**, **24 Frameworks**, **6 Themes** (3 light + 3 dark), and global `⌘K` search.

## Tech Stack

- **React 19** + **TypeScript 5.7** (strict) + **Vite 6**
- **GSAP** (`@gsap/react`), **Lucide Icons**
- Pure client-side SPA using hash routing (`#/...`) and `localStorage`

## Local Development

```bash
npm install
npm run check:graph   # validates schools, nodes, children & catalogs
npm run dev           # starts Vite dev server on http://localhost:5175
npm run build         # runs tsc --noEmit && vite build
```

## Important Notes

- Demo authentication, mastery progress, sprint checklist, and waitlist submissions live strictly in browser `localStorage` (no backend auth/database).
- Workflow latencies, Railway canvas RPS/p95/logs, and economic simulator metrics are **illustrative models**, not live benchmarks.
- Finance, tax, India compliance, and DPDP Rules 2025 sections are **educational only** and not legal or financial advice.
