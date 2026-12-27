import type { AtlasNode } from '../../types/atlas';

export const WEB_MOBILE_DESKTOP_NODES: AtlasNode[] = [
  {
    id: 'school-apps-dbms',
    schoolId: 'web-mobile-desktop',
    parentId: null,
    title: 'Web, Mobile, Desktop & DBMS',
    shortTitle: 'Apps & DBMS',
    tier: 'school',
    summary:
      'How real software ships across every screen: HTML/CSS/JS, React, Next.js, Vue.js, Node/Express, Laravel, Android (Kotlin), iOS (Swift), Flutter, Desktop (Electron/Tauri/Qt), APIs, and DBMS internals.',
    whyItExists:
      'A business without a reliable, crisp interface and durable database has nothing customers can touch, pay for, or return to.',
    beforeItBroke:
      'Raw HTML documents couldn’t support real-time state, offline mobile usage, cross-platform builds, or concurrent ACID transactions.',
    explorerNote:
      'Frontend is the storefront glass; Backend is the kitchen; Database is the permanent ledger; Mobile/Desktop are native branches on the user’s device.',
    engineerNote:
      'Choose rendering strategy (CSR/SSR/SSG/ISR), runtime (web/native/cross-platform), and storage engine based on latency, SEO, offline sync, and consistency contracts.',
    estMinutes: 140,
    tags: ['web', 'mobile', 'desktop', 'dbms', 'react', 'nextjs', 'vue', 'laravel'],
    children: ['web-core-pillar', 'web-frameworks-pillar', 'mobile-desktop-pillar', 'dbms-pillar'],
    prerequisites: ['school-cs-dsa'],
    relatedIds: ['school-sysdesign', 'school-design'],
    vizId: 'web-rendering',
    resources: [
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/', kind: 'Docs' },
      { title: 'web.dev Performance Guides', url: 'https://web.dev/explore/learn-core-web-vitals', kind: 'Guide' },
    ],
  },
  // Web Core
  {
    id: 'web-core-pillar',
    schoolId: 'web-mobile-desktop',
    parentId: 'school-apps-dbms',
    title: 'Web Fundamentals: HTML5, CSS3, JS & TS',
    shortTitle: 'HTML / CSS / JS',
    tier: 'pillar',
    summary: 'Semantics, layout engines (Flexbox/Grid), CSS animations, JS event loop/closures/async, DOM, and TypeScript safety.',
    whyItExists:
      'Every web framework—React, Vue, Next, Laravel Blade—ultimately compiles down to HTML, CSS, and JavaScript executed by the browser engine.',
    beforeItBroke:
      'Skipping fundamentals leaves developers helpless against hydration bugs, z-index wars, layout shift, and broken accessibility.',
    explorerNote:
      'HTML is the skeleton and meaning, CSS is the architecture and paint, JavaScript is the wiring and motion, TypeScript is the blueprint checker.',
    engineerNote:
      'Master browser rendering pipeline: Parse → Style → Layout → Paint → Composite. Animate transform/opacity on the GPU compositor thread.',
    tags: ['html', 'css', 'javascript', 'typescript'],
    children: ['web-html-css', 'web-js-eventloop'],
    prerequisites: [],
    relatedIds: ['design-ui-tokens', 'web-rendering-node'],
    resources: [
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/', kind: 'Docs' },
    ],
  },
  {
    id: 'web-html-css',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-core-pillar',
    title: 'HTML5 Semantics & CSS Layout (Flex, Grid, Motion)',
    shortTitle: 'HTML5 & CSS3',
    tier: 'endpoint',
    summary: 'Semantic landmarks (<nav>, <article>, <section>), Box Model, Flexbox 1D, CSS Grid 2D, custom properties, and GPU transforms.',
    whyItExists:
      'Accessible, responsive layouts used to require fragile table hacks and float clears.',
    beforeItBroke:
      'Div-soup broke screen readers, SEO indexing, keyboard navigation, and mobile responsiveness.',
    explorerNote:
      'Use Flexbox for a single row or column. Use CSS Grid for real 2D page layouts. Use custom properties (variables) for instant theming.',
    engineerNote:
      'Prefer intrinsic sizing (minmax, clamp, aspect-ratio) over brittle magic-pixel breakpoints; respect prefers-reduced-motion.',
    tags: ['html5', 'css3', 'flexbox', 'grid'],
    children: [],
    prerequisites: [],
    relatedIds: ['design-ui-tokens'],
    resources: [{ title: 'W3C WAI Accessibility Standards', url: 'https://www.w3.org/WAI/', kind: 'Spec' }],
  },
  {
    id: 'web-js-eventloop',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-core-pillar',
    title: 'JavaScript Event Loop, Closures & Promises',
    shortTitle: 'JS Event Loop',
    tier: 'endpoint',
    summary: 'How a single-threaded runtime handles thousands of async timers, network fetches, and clicks without blocking UI frames.',
    whyItExists:
      'Blocking the browser’s main thread freezes scrolling, clicks, and animations.',
    beforeItBroke:
      'Synchronous XHR locked entire browser tabs; nested callbacks created unmaintainable error paths.',
    explorerNote:
      'Microtasks (resolved Promises) always drain before the next macrotask (setTimeout / I/O) and paint frame.',
    engineerNote:
      'Avoid starving the microtask queue; offload heavy CPU parsing to Web Workers to stay under the 16.6 ms (60fps) frame budget.',
    tags: ['javascript', 'event-loop', 'async', 'promises'],
    children: [],
    prerequisites: ['cs-process-thread'],
    relatedIds: ['web-node-express'],
    resources: [{ title: 'MDN Event Loop Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model', kind: 'Docs' }],
  },

  // Frameworks
  {
    id: 'web-frameworks-pillar',
    schoolId: 'web-mobile-desktop',
    parentId: 'school-apps-dbms',
    title: 'Web Frameworks & API Ecosystems',
    shortTitle: 'Frameworks & APIs',
    tier: 'pillar',
    summary: 'React, Next.js, Vue.js, Node.js, Express.js, Laravel (PHP), Spring Boot, Django/FastAPI, and REST/GraphQL/gRPC/WebSockets.',
    whyItExists:
      'Teams repeatedly solved routing, state syncing, validation, auth, and rendering — frameworks standardize those seams so you ship product logic.',
    beforeItBroke:
      'Imperative DOM jQuery apps became tangled spaghetti once state lived across 10 interacting components.',
    explorerNote:
      'Pick one boring, well-documented stack and master it deeply before jumping frameworks every month.',
    engineerNote:
      'Decouple domain logic from HTTP/UI glue so frameworks remain replaceable edges.',
    tags: ['react', 'nextjs', 'vue', 'node', 'express', 'laravel'],
    children: ['web-rendering-node', 'web-react-next-vue', 'web-node-express', 'web-laravel', 'web-api-styles'],
    prerequisites: ['web-core-pillar'],
    relatedIds: ['school-sysdesign'],
    vizId: 'web-rendering',
    resources: [],
  },
  {
    id: 'web-rendering-node',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-frameworks-pillar',
    title: 'Rendering Strategies: CSR vs. SSR vs. SSG vs. ISR',
    shortTitle: 'CSR / SSR / SSG',
    tier: 'endpoint',
    summary: 'Where HTML is built and how TTFB, SEO, server load, and hydration interact across React, Next.js, Vue/Nuxt, and Laravel.',
    whyItExists:
      'Dashboards prioritize rich client interactivity; marketing and docs demand instant first paint and crawlable HTML.',
    beforeItBroke:
      'Shipping a 2 MB blank-HTML JS bundle hurt mobile users, Core Web Vitals, and search indexing.',
    explorerNote:
      'SSG pre-prints flyers before opening; SSR cooks each meal fresh on order; CSR delivers raw ingredients + a stove to the customer’s browser.',
    engineerNote:
      'Compare TTFB, FCP, hydration cost, CDN edge cacheability, and Streaming Server Components.',
    tags: ['ssr', 'csr', 'ssg', 'isr', 'nextjs'],
    children: [],
    prerequisites: ['web-core-pillar'],
    relatedIds: ['mkt-seo'],
    vizId: 'web-rendering',
    resources: [{ title: 'Next.js Rendering Docs', url: 'https://nextjs.org/docs/app/building-your-application/rendering', kind: 'Docs' }],
  },
  {
    id: 'web-react-next-vue',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-frameworks-pillar',
    title: 'React, Next.js & Vue.js Compared',
    shortTitle: 'React / Next / Vue',
    tier: 'endpoint',
    summary: 'Component trees, declarative UI, reactive signals vs. hooks, full-stack routing, and server actions.',
    whyItExists:
      'Declarative UI models state as a pure function (`UI = f(state)`), eliminating manual DOM patching bugs.',
    beforeItBroke:
      'Tracking which DOM nodes to update after every API call caused stale badges and ghost rows.',
    explorerNote:
      'React is the giant ecosystem engine; Next.js wraps React with full-stack routing & SSR; Vue offers ultra-approachable built-in ergonomics.',
    engineerNote:
      'Keep client state minimal, derive values during render, clean up effects, and measure re-renders before reaching for premature memoization.',
    tags: ['react', 'nextjs', 'vuejs'],
    children: [],
    prerequisites: ['web-js-eventloop'],
    relatedIds: ['web-rendering-node'],
    comparison: {
      leftLabel: 'React / Next.js',
      rightLabel: 'Vue.js / Nuxt',
      rows: [
        { dimension: 'Reactivity', left: 'Immutable hooks & re-render', right: 'Fine-grained Proxy reactivity' },
        { dimension: 'Templates', left: 'JSX (JS + markup unified)', right: 'SFC HTML-like template syntax' },
        { dimension: 'Ecosystem size', left: 'Largest hiring & lib pool', right: 'Curated cohesive official stack' },
        { dimension: 'Full-stack meta', left: 'Next.js (App Router/RSC)', right: 'Nuxt (Nitro/Auto-imports)' },
      ],
    },
    resources: [
      { title: 'React Official Docs', url: 'https://react.dev/', kind: 'Docs' },
      { title: 'Vue.js Official Docs', url: 'https://vuejs.org/guide/introduction.html', kind: 'Docs' },
    ],
  },
  {
    id: 'web-node-express',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-frameworks-pillar',
    title: 'Node.js & Express.js Backend Architecture',
    shortTitle: 'Node & Express',
    tier: 'endpoint',
    summary: 'Non-blocking V8 JavaScript on the server: middleware chains, routing, schema validation, structured logging, and graceful shutdown.',
    whyItExists:
      'Lets one team ship frontend and backend in TypeScript with blazing I/O throughput for APIs, gateways, and realtime apps.',
    beforeItBroke:
      'Splitting small teams across incompatible languages duplicated DTO validation and doubled onboarding friction.',
    explorerNote:
      'Express works like an airport security line: every request passes through middleware checkpoints (auth → rate limit → validator → route handler).',
    engineerNote:
      'Validate payloads at the boundary (Zod/JSON Schema), keep CPU-heavy work off the event loop, handle SIGTERM cleanly, and set HTTP timeouts.',
    tags: ['nodejs', 'express', 'backend', 'api'],
    children: [],
    prerequisites: ['web-js-eventloop'],
    relatedIds: ['sec-owasp', 'sys-rate-limiting'],
    resources: [
      { title: 'Node.js Official Docs', url: 'https://nodejs.org/docs/latest/api/', kind: 'Docs' },
      { title: 'Express.js Guide', url: 'https://expressjs.com/', kind: 'Docs' },
    ],
  },
  {
    id: 'web-laravel',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-frameworks-pillar',
    title: 'Laravel (PHP) — Batteries-Included SaaS Velocity',
    shortTitle: 'Laravel',
    tier: 'endpoint',
    summary: 'MVC architecture, Eloquent ORM, migrations, queues, auth, mail, and Blade/Inertia — built for rapid solo-founder shipping.',
    whyItExists:
      'JavaScript ecosystems force assembling 15 libraries before shipping day-1 features; Laravel ships cohesive conventions out of the box.',
    beforeItBroke:
      'Legacy ad-hoc PHP mixed SQL, HTML, and globals in single files with massive SQLi vulnerabilities.',
    explorerNote:
      'Laravel is a fully furnished workshop: queues, billing hooks, migrations, auth, and cron scheduling are already bolted in.',
    engineerNote:
      'Watch out for N+1 Eloquent queries (use eager loading `with()`), keep business logic in Action/Service classes, and pair with Horizon + Redis queues.',
    tags: ['laravel', 'php', 'mvc', 'saas'],
    children: [],
    prerequisites: ['dbms-pillar'],
    relatedIds: ['strategy-mvp', 'dbms-acid-node'],
    resources: [{ title: 'Laravel Official Documentation', url: 'https://laravel.com/docs', kind: 'Docs' }],
  },
  {
    id: 'web-api-styles',
    schoolId: 'web-mobile-desktop',
    parentId: 'web-frameworks-pillar',
    title: 'API Paradigms: REST, GraphQL, gRPC & WebSockets',
    shortTitle: 'APIs',
    tier: 'endpoint',
    summary: 'Choosing resource URLs, flexible client queries, binary HTTP/2 RPCs, or full-duplex live channels.',
    whyItExists:
      'Internal microservices, public developer APIs, mobile clients, and live chat all have wildly different bandwidth and latency constraints.',
    beforeItBroke:
      'Using REST polling every second melted servers for chat; exposing raw GraphQL publicly invited unbounded nested-query DoS.',
    explorerNote:
      'REST = fixed menu items; GraphQL = build-your-own salad bowl; gRPC = ultra-fast kitchen pneumatic tube; WebSockets = open phone call.',
    engineerNote:
      'Version public REST contracts cleanly, enforce idempotency keys on mutating payment endpoints, and add depth/cost limits on GraphQL.',
    tags: ['rest', 'graphql', 'grpc', 'websockets'],
    children: [],
    prerequisites: ['sys-networking'],
    relatedIds: ['sys-idempotency', 'sec-auth-node'],
    resources: [{ title: 'MDN HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', kind: 'Docs' }],
  },

  // Mobile & Desktop
  {
    id: 'mobile-desktop-pillar',
    schoolId: 'web-mobile-desktop',
    parentId: 'school-apps-dbms',
    title: 'Mobile & Desktop App Development',
    shortTitle: 'Mobile & Desktop',
    tier: 'pillar',
    summary: 'Native Android (Kotlin/Compose), iOS (Swift/SwiftUI), cross-platform (Flutter, React Native), and Desktop (Electron, Tauri, Qt/C++).',
    whyItExists:
      'Browsers restrict background work, deep OS hardware access, push reliability, and instant offline startup.',
    beforeItBroke:
      'Wrapping websites blindly gave sluggish scrolling, broken gestures, and high battery drain on mobile devices.',
    explorerNote:
      'Pick native (Kotlin/Swift) when platform feel and sensors matter most; pick Flutter/RN to ship iOS + Android with one small team.',
    engineerNote:
      'Design offline-first sync queues, handle app lifecycle termination, sign binaries cleanly, and plan phased store rollouts.',
    tags: ['mobile', 'desktop', 'kotlin', 'swift', 'flutter', 'tauri'],
    children: ['mobile-android-ios', 'mobile-flutter-rn', 'desktop-tauri'],
    prerequisites: ['web-core-pillar'],
    relatedIds: ['cs-languages-pillar'],
    resources: [],
  },
  {
    id: 'mobile-android-ios',
    schoolId: 'web-mobile-desktop',
    parentId: 'mobile-desktop-pillar',
    title: 'Native Mobile: Kotlin (Android) & Swift (iOS)',
    shortTitle: 'Kotlin & Swift',
    tier: 'endpoint',
    summary: 'Declarative Jetpack Compose & SwiftUI, OS permissions, lifecycle states, coroutines/async-await, and local SQLite/Room storage.',
    whyItExists:
      'First-party SDKs ship new OS capabilities on day zero with true 120Hz platform physics and minimal memory overhead.',
    beforeItBroke:
      'Legacy XML/Storyboards + callback hell caused crashes whenever users rotated screens or backgrounded apps.',
    explorerNote:
      'Both modern Android and iOS converged on the same clean pattern: state drives UI declaratively (Compose / SwiftUI).',
    engineerNote:
      'Follow unidirectional data flow (MVVM/MVI), keep main thread free of disk/network I/O, and use Keystore/Keychain for tokens.',
    tags: ['kotlin', 'android', 'swift', 'ios', 'compose', 'swiftui'],
    children: [],
    prerequisites: ['cs-languages-pillar'],
    relatedIds: ['mobile-flutter-rn'],
    prompt: {
      title: 'Single-Prompt Android / iOS App Scaffold',
      badPrompt: 'Build a Kotlin habit tracker app.',
      goodPrompt:
        'Generate a clean Android app architecture in Kotlin + Jetpack Compose (Material 3) using MVVM + Room SQLite + Coroutines/Flow. Feature: daily habit tracker with offline-first persistence, streak counter (tabular digits), empty state, and dark mode tokens. Output folder tree, Gradle deps, Entity/DAO, ViewModel, and Compose screen.',
      whyItWorks: [
        'Locks modern Compose + Room + Flow instead of deprecated XML/AsyncTask.',
        'Includes empty state, offline persistence, and exact deliverables.',
      ],
    },
    resources: [
      { title: 'Android Developers (Kotlin/Compose)', url: 'https://developer.android.com/compose', kind: 'Docs' },
      { title: 'Apple SwiftUI Documentation', url: 'https://developer.apple.com/documentation/swiftui/', kind: 'Docs' },
    ],
  },
  {
    id: 'mobile-flutter-rn',
    schoolId: 'web-mobile-desktop',
    parentId: 'mobile-desktop-pillar',
    title: 'Cross-Platform: Flutter (Dart) & React Native',
    shortTitle: 'Flutter & RN',
    tier: 'endpoint',
    summary: 'Ship iOS + Android from one codebase: Flutter’s custom Impeller rendering engine vs. React Native’s native views + JS/Hermes.',
    whyItExists:
      'Solo founders and seed startups rarely can hire and synchronize separate Swift, Kotlin, and Web engineering teams.',
    beforeItBroke:
      'Old WebView hybrids felt janky and failed app-store quality bars.',
    explorerNote:
      'Flutter paints every pixel identically everywhere like a game engine; React Native uses real OS buttons wired to JavaScript/TypeScript.',
    engineerNote:
      'Keep native bridge/platform-channel contracts tiny and benchmark cold start, memory footprint, and heavy list scrolling on low-end Android hardware.',
    tags: ['flutter', 'dart', 'react-native', 'cross-platform'],
    children: [],
    prerequisites: [],
    relatedIds: ['mobile-android-ios', 'web-react-next-vue'],
    resources: [
      { title: 'Flutter Documentation', url: 'https://docs.flutter.dev/', kind: 'Docs' },
      { title: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started', kind: 'Docs' },
    ],
  },
  {
    id: 'desktop-tauri',
    schoolId: 'web-mobile-desktop',
    parentId: 'mobile-desktop-pillar',
    title: 'Desktop Apps: Tauri (Rust), Electron & Qt (C++)',
    shortTitle: 'Desktop Dev',
    tier: 'endpoint',
    summary: 'Shipping macOS, Windows, and Linux apps: tiny OS-webview Tauri binaries vs. bundled Chromium Electron vs. native Qt.',
    whyItExists:
      'Power-user tools (editors, local AI apps, design suites) demand filesystem access, global hotkeys, tray icons, and offline reliability.',
    beforeItBroke:
      'Shipping a separate Chromium copy inside every small desktop utility bloated downloads to 150 MB+ and ate gigabytes of RAM.',
    explorerNote:
      'Electron brings its own browser (consistent, heavier); Tauri borrows the OS browser + Rust core (~5 MB binary); Qt renders native C++ widgets.',
    engineerNote:
      'Strict IPC capability permissions are critical whenever a webview talks to native filesystem/shell commands.',
    tags: ['desktop', 'tauri', 'electron', 'qt', 'rust'],
    children: [],
    prerequisites: ['lang-rust'],
    relatedIds: ['web-core-pillar'],
    resources: [
      { title: 'Tauri Documentation', url: 'https://tauri.app/start/', kind: 'Docs' },
      { title: 'Electron Documentation', url: 'https://www.electronjs.org/docs/latest', kind: 'Docs' },
    ],
  },

  // DBMS
  {
    id: 'dbms-pillar',
    schoolId: 'web-mobile-desktop',
    parentId: 'school-apps-dbms',
    title: 'DBMS, Storage Engines & Data Modeling',
    shortTitle: 'DBMS & Storage',
    tier: 'pillar',
    summary: 'Relational (PostgreSQL/MySQL), NoSQL (Mongo/Redis/Cassandra), Graph, Search, Vector DBs, Indexing, ACID, Isolation, and Normalization.',
    whyItExists:
      'In-memory app variables vanish on reboot; raw files corrupt on crashes and fail concurrent multi-user writes.',
    beforeItBroke:
      'Concurrent edits overwrote rows, power loss left half-written balances, and unindexed scans melted CPUs.',
    explorerNote:
      'Default to PostgreSQL for 90% of startups — add Redis (cache), Search, or Vector only when a measured bottleneck earns the complexity.',
    engineerNote:
      'Understand Write-Ahead Logging (WAL), MVCC snapshots, B+ Tree vs. LSM-Tree write amplification, and connection pooling (PgBouncer).',
    tags: ['dbms', 'sql', 'postgres', 'nosql', 'redis', 'acid'],
    children: ['dbms-acid-node', 'dbms-indexing', 'dbms-sql-pipeline', 'dbms-nosql-vector'],
    prerequisites: ['dsa-trees-heaps'],
    relatedIds: ['sys-sharding', 'ai-rag'],
    vizId: 'dbms-acid',
    resources: [
      { title: 'PostgreSQL Current Documentation', url: 'https://www.postgresql.org/docs/current/', kind: 'Docs' },
      { title: 'Redis Documentation', url: 'https://redis.io/docs/latest/', kind: 'Docs' },
    ],
  },
  {
    id: 'dbms-acid-node',
    schoolId: 'web-mobile-desktop',
    parentId: 'dbms-pillar',
    title: 'ACID Transactions & Isolation Levels',
    shortTitle: 'ACID & Isolation',
    tier: 'endpoint',
    summary: 'Atomicity, Consistency, Isolation, Durability — plus Read Committed, Repeatable Read, and Serializable anomalies.',
    whyItExists:
      'Transferring ₹500 must never debit Alice without crediting Bob, even if the server crashes mid-millisecond.',
    beforeItBroke:
      'Lost updates and double-spend race conditions destroyed financial balances and inventory counts.',
    explorerNote:
      'Think of ACID like a bank vault door: either the entire transaction clears cleanly or the ledger snaps back untouched.',
    engineerNote:
      'Postgres defaults to Read Committed (prevents dirty reads, allows non-repeatable reads); use SELECT FOR UPDATE or Serializable for strict ledgers.',
    tags: ['acid', 'transactions', 'mvcc', 'sql'],
    children: [],
    prerequisites: [],
    relatedIds: ['cs-primitives-vs-money', 'sys-idempotency'],
    vizId: 'dbms-acid',
    resources: [{ title: 'PostgreSQL Transaction Isolation', url: 'https://www.postgresql.org/docs/current/transaction-iso.html', kind: 'Docs' }],
  },
  {
    id: 'dbms-indexing',
    schoolId: 'web-mobile-desktop',
    parentId: 'dbms-pillar',
    title: 'SQL Indexing & Query Execution Plans',
    shortTitle: 'Indexing & EXPLAIN',
    tier: 'endpoint',
    summary: 'B+ Tree, Hash, GIN/Full-Text, Composite column order (leftmost prefix), covering indexes, and reading EXPLAIN ANALYZE.',
    whyItExists:
      'Scanning 10M rows sequentially takes seconds per query; an index turns it into ~3 page lookups (<1 ms).',
    beforeItBroke:
      'Every index speeds reads yet slows writes and uses disk/RAM — over-indexing degrades INSERT throughput silently.',
    explorerNote:
      'A textbook’s back-of-book index jumps straight to page 412 instead of reading pages 1–411.',
    engineerNote:
      'Order composite index columns equality-first, range-last. Verify with EXPLAIN (ANALYZE, BUFFERS) instead of guessing.',
    tags: ['indexing', 'explain', 'sql', 'btree'],
    children: [],
    prerequisites: ['dsa-btree'],
    relatedIds: ['dsa-btree'],
    vizId: 'heap-btree',
    resources: [{ title: 'PostgreSQL EXPLAIN Docs', url: 'https://www.postgresql.org/docs/current/using-explain.html', kind: 'Docs' }],
  },
  {
    id: 'dbms-nosql-vector',
    schoolId: 'web-mobile-desktop',
    parentId: 'dbms-pillar',
    title: 'NoSQL Families & Vector Databases',
    shortTitle: 'NoSQL & Vector',
    tier: 'endpoint',
    summary: 'Document, Key-Value, Wide-Column (LSM), Graph, Search (inverted index), and Vector DBs (HNSW approximate nearest neighbor).',
    whyItExists:
      'Time-series telemetry, semantic AI embeddings, social graphs, and sub-ms session caches hit physical limits in naive normalized joins.',
    beforeItBroke:
      'Running cosine similarity over 50M dense embeddings or high-cardinality logs with SQL joins stalls production.',
    explorerNote:
      'Each DB family optimizes one access pattern — match the engine to your hottest query, not your hype feed.',
    engineerNote:
      'Postgres + pgvector covers surprisingly large workloads before you justify operating a separate distributed vector cluster.',
    tags: ['nosql', 'redis', 'mongodb', 'cassandra', 'vector-db'],
    children: [],
    prerequisites: ['dbms-pillar'],
    relatedIds: ['ai-rag', 'sys-caching'],
    vizId: 'dbms-acid',
    resources: [],
  },
];
