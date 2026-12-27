export interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
}

export interface ToolComparison {
  id: string;
  shortTitle: string;
  category: 'Analytics' | 'Databases' | 'Infrastructure' | 'Architecture' | 'DSA' | 'Frontend / Mobile';
  question: string;
  headline: string;
  optionAName: string;
  optionBName: string;
  bonusOption?: { name: string; whenToUse: string };
  whyUseA: string[];
  whySkipA: string[];
  whyUseB: string[];
  whySkipB: string[];
  rows: ComparisonRow[];
  founderRule: string;
}

export const TOOL_COMPARISONS: ToolComparison[] = [
  {
    id: 'ga4-vs-amplitude',
    shortTitle: 'GA4 vs. Amplitude',
    category: 'Analytics',
    question: 'Why use Google Analytics 4 instead of Amplitude — or vice versa?',
    headline: 'GA4 answers "WHERE did visitors come from?" — Amplitude answers "WHY do logged-in users stay or churn?"',
    optionAName: 'Google Analytics 4 (GA4)',
    optionBName: 'Amplitude',
    bonusOption: {
      name: 'PostHog (All-in-One Alternative)',
      whenToUse: 'Use when a small team wants product analytics + session replay + feature flags + EU/self-host control in one open-source bill.',
    },
    whyUseA: [
      'Free at high traffic volume (no painful early monthly tracked-user invoice).',
      'Native 1-click attribution with Google Ads, Google Search Console, YouTube, and BigQuery export.',
      'Built for top-of-funnel acquisition: organic SEO keywords, UTM campaigns, landing pages, geo/device breakdowns.',
      'Feeds conversion events straight back into Google Ads Smart Bidding to lower paid CAC.',
    ],
    whySkipA: [
      '24–48 hour reporting lag and data sampling/thresholding frustrate rapid product debugging.',
      'Session-centric model makes logged-in multi-device SaaS retention & cohort analysis clunky.',
      'Weak individual user timelines: hard to trace exact actions of a single churned customer.',
      'Zero native feature flags, session replay, or product A/B experiment engine.',
    ],
    whyUseB: [
      'Real-time event- and user-centric data model designed for apps, SaaS, and learning platforms.',
      'Instant Day-1 / Day-7 / Day-30 retention curves, behavioral cohorts, and conversion funnel drop-offs.',
      'Pathfinder shows exact action sequences separating activated users from churned users.',
      'Supports strict event taxonomy, account/workspace-level B2B analytics, and fast individual user lookup.',
    ],
    whySkipB: [
      'Weak SEO/search-console/ad-network attribution — it cannot replace Google Ads or Search Console linking.',
      'Overkill pre-PMF when you have <500 weekly users (talking to 15 users beats configuring 40 events).',
      'Costs escalate sharply once past the free tier as MTU/event volume grows.',
      'Garbage-in/garbage-out: inconsistent event naming breaks every downstream cohort chart.',
    ],
    rows: [
      { dimension: 'Core Question', optionA: 'Which channel/ad brought traffic?', optionB: 'What do users do after signing up?' },
      { dimension: 'Data Model', optionA: 'Sessions, hits & page/screen views', optionB: 'User identity + rich behavioral events' },
      { dimension: 'Reporting Speed', optionA: '24–48h full processing (delayed)', optionB: 'Near real-time seconds/minutes' },
      { dimension: 'Google Ads / SEO', optionA: 'Native first-party integration', optionB: 'Manual/limited via external ETL' },
      { dimension: 'Retention & Cohorts', optionA: 'Basic exploration reports', optionB: 'Best-in-class behavioral cohorts' },
      { dimension: 'Pricing Reality', optionA: 'Free standard tier; huge headroom', optionB: 'Generous starter; steep scale pricing' },
      { dimension: 'Privacy / Consent', optionA: 'Shares Google ecosystem signals', optionB: 'First-party event warehouse control' },
    ],
    founderRule:
      'Day 1 (Content, SEO, Landing Page, Ads): install GA4 + Search Console. Day of Login & Repeat Usage (SaaS / Learning App): add Amplitude (or PostHog) using ONE shared event dictionary — and gate tracking cleanly behind consent for India DPDP Rules 2025 / GDPR.',
  },
  {
    id: 'postgres-vs-mongo',
    shortTitle: 'PostgreSQL vs. MongoDB',
    category: 'Databases',
    question: 'Why pick PostgreSQL over MongoDB for 90% of startups?',
    headline: 'Postgres gives you ACID transactions, relational joins, JSONB flexibility, AND vectors — MongoDB excels at nested document shards.',
    optionAName: 'PostgreSQL',
    optionBName: 'MongoDB',
    bonusOption: {
      name: 'pgvector + JSONB',
      whenToUse: 'Stay on Postgres longer before adding a second database — saves backups, auth, and ops burden.',
    },
    whyUseA: [
      'Strict ACID transactions & foreign keys protect payments, orders, ledgers, and bookings.',
      'JSONB column type supports flexible schemas without losing SQL joins or indexes.',
      'Rich extensions (PostGIS maps, pgvector embeddings, full-text search) prevent DB sprawl.',
      'Zero vendor lock-in with strong ecosystems (RDS, Supabase, Neon, Railway).',
    ],
    whySkipA: [
      'Horizontal write sharding across 10+ TB requires manual partitioning or Citus/Vitess.',
      'Requires explicit schema migrations when changing relational tables.',
    ],
    whyUseB: [
      'Natural fit for self-contained polymorphic documents (CMS blocks, product catalogs, logs).',
      'Built-in replica sets & horizontal sharding out of the box.',
      'Fast local prototyping when every object has radically different nested fields.',
    ],
    whySkipB: [
      'Cross-document joins ($lookup) get slow and verbose when data turns relational (and almost all business data does).',
      'Duplicated denormalized fields drift out of sync without strict discipline.',
    ],
    rows: [
      { dimension: 'Best Data Shape', optionA: 'Connected entities (users→orders→items)', optionB: 'Independent nested JSON documents' },
      { dimension: 'Integrity', optionA: 'Foreign keys, CHECK, strict ACID', optionB: 'App-level schema validation' },
      { dimension: 'Scaling Writes', optionA: 'Vertical first + read replicas', optionB: 'Native shard clusters' },
      { dimension: 'AI Vectors', optionA: 'Built-in via pgvector extension', optionB: 'Atlas Vector Search' },
    ],
    founderRule:
      'Default to PostgreSQL unless you have a concrete document-sharding or polymorphic-catalog reason. One well-indexed Postgres instance handles millions of users calmly.',
  },
  {
    id: 'redis-vs-memcached',
    shortTitle: 'Redis vs. Memcached',
    category: 'Databases',
    question: 'Why use Redis instead of Memcached?',
    headline: 'Redis is a versatile in-memory data-structure Swiss army knife; Memcached is a stripped-down multi-threaded KV cache.',
    optionAName: 'Redis / Valkey',
    optionBName: 'Memcached',
    whyUseA: [
      'Rich structures: Sorted Sets (leaderboards), Streams, Pub/Sub, HyperLogLog, Hash maps.',
      'Supports atomic Lua scripts for distributed locks and sliding-window rate limiters.',
      'Optional persistence (RDB/AOF snapshots) so sessions/queues survive restarts.',
    ],
    whySkipA: [
      'Single-threaded command execution can stall on accidental `KEYS *` or huge O(n) ops.',
    ],
    whyUseB: [
      'Ultra-simple multi-threaded pure key-value cache with minimal memory overhead per key.',
      'Zero persistence complexity when losing cache on restart is completely fine.',
    ],
    whySkipB: [
      'Strings only (max 1 MB per value) — no sets, sorted sets, queues, or Pub/Sub.',
      'Cold restarts wipe 100% of cached entries immediately.',
    ],
    rows: [
      { dimension: 'Data Structures', optionA: 'Strings, Hashes, Sets, ZSets, Streams', optionB: 'Plain key → bytes' },
      { dimension: 'Persistence', optionA: 'RDB snapshots + AOF log', optionB: 'Volatile RAM only' },
      { dimension: 'Rate Limiting / Locks', optionA: 'Built-in atomic commands + Lua', optionB: 'Awkward / unsafe' },
    ],
    founderRule: 'Pick Redis (or open-source Valkey) for modern apps — you get caching, rate limiting, sessions, and simple queues from one container.',
  },
  {
    id: 'railway-vs-k8s',
    shortTitle: 'Railway vs. Kubernetes',
    category: 'Infrastructure',
    question: 'Why deploy on Railway / PaaS instead of Kubernetes early on?',
    headline: 'Railway ships 10 services visually in 5 minutes; Kubernetes shines when multiple teams orchestrate hundreds of microservices.',
    optionAName: 'Railway / PaaS',
    optionBName: 'Docker + Kubernetes',
    bonusOption: {
      name: 'Single VPS + Docker Compose',
      whenToUse: 'Lowest predictable monthly bill for solo founders comfortable with Linux, Nginx/Caddy, and backups.',
    },
    whyUseA: [
      'Zero YAML boilerplate: visual canvas connects API, Worker, Redis, and Postgres with private DNS automatically.',
      'Instant Git push deploys, preview environments, rollbacks, and managed metrics/logs.',
      'Lets a 1–10 engineer team spend 95% of time shipping product instead of debugging cluster networking.',
    ],
    whySkipA: [
      'Higher per-vCPU/RAM price at very large scale compared to raw cloud/EC2/bare metal.',
      'Less granular kernel/mesh control (custom CNI, DaemonSets, GPU bin-packing).',
    ],
    whyUseB: [
      'Industry standard for multi-team scale, strict VPC/security isolation, and cloud portability.',
      'Declarative self-healing, canary rollouts, HPA autoscaling, and fine-grained resource quotas.',
    ],
    whySkipB: [
      'Steep learning curve (Ingress, RBAC, NetworkPolicy, etcd upgrades, cert-manager).',
      'Paying an engineer full-time for K8s maintenance before you have revenue kills velocity.',
    ],
    rows: [
      { dimension: 'Time to First Deploy', optionA: '~3 minutes from Git push', optionB: 'Days–weeks for prod cluster' },
      { dimension: 'Ops Headcount', optionA: '0 dedicated DevOps needed', optionB: 'Dedicated SRE/platform time' },
      { dimension: 'Scale Ceiling', optionA: 'Great through Series A/B traffic', optionB: 'Massive multi-region fleets' },
      { dimension: 'Mental Model', optionA: 'Visual connected service cards', optionB: 'YAML control-plane objects' },
    ],
    founderRule: 'Start on Railway (or Fly.io / Render / Docker Compose). Move to Kubernetes ONLY when team size, compliance, or raw cloud cost justifies a platform team.',
  },
  {
    id: 'array-vs-list-vs-hash',
    shortTitle: 'Array vs. Linked List vs. Map',
    category: 'DSA',
    question: 'Why pick Arrays over Linked Lists in real CPUs even when Big-O ties?',
    headline: 'Arrays pack elements side-by-side inside 64-byte L1 cache lines (~1 ns); Linked Lists chase random heap pointers (~100 ns per hop).',
    optionAName: 'Array / Dynamic Array',
    optionBName: 'Linked List',
    bonusOption: {
      name: 'HashMap / Dictionary',
      whenToUse: 'Use whenever you need O(1) lookup by arbitrary key (userId, email, word) instead of numeric position.',
    },
    whyUseA: [
      'O(1) instant random access (`base + i * size`) in one CPU arithmetic cycle.',
      'Blistering iteration speed because hardware prefetcher loads 64 bytes into L1 cache.',
      'Compact RAM footprint — zero 8-byte `next`/`prev` pointer overhead per element.',
    ],
    whySkipA: [
      'Inserting/deleting in the middle requires shifting trailing elements O(n).',
      'Occasional resize copy when dynamic array doubles capacity (still O(1) amortized).',
    ],
    whyUseB: [
      'O(1) splice/remove IF you already hold a direct pointer to the node (e.g., LRU Cache doubly-linked list).',
      'Never triggers a giant contiguous reallocation spike during writes.',
    ],
    whySkipB: [
      'O(n) traversal to read index `i` — impossible to binary search directly.',
      'Scatters nodes across the heap causing repeated CPU RAM cache misses.',
    ],
    rows: [
      { dimension: 'Read index [i]', optionA: 'O(1) · ~1 ns cache hit', optionB: 'O(n) · pointer hops' },
      { dimension: 'Insert at front', optionA: 'O(n) shift right', optionB: 'O(1) rewire head' },
      { dimension: 'Cache Locality', optionA: 'Excellent (contiguous)', optionB: 'Poor (scattered heap)' },
      { dimension: 'Classic Use', optionA: 'Default list, buffers, binary search', optionB: 'LRU Cache, undo deque, OS lists' },
    ],
    founderRule: 'Default to Dynamic Arrays (`vector` / `ArrayList` / JS array) 95% of the time, HashMap for key lookups, and Doubly Linked Lists only when combined with a HashMap (like LRU Cache).',
  },
  {
    id: 'rest-vs-graphql-vs-grpc',
    shortTitle: 'REST vs. GraphQL vs. gRPC',
    category: 'Architecture',
    question: 'When should you pick REST vs. GraphQL vs. gRPC?',
    headline: 'REST owns public HTTP APIs; GraphQL serves multi-client UIs; gRPC powers low-latency backend-to-backend microservices.',
    optionAName: 'REST (JSON / HTTP)',
    optionBName: 'gRPC (Protobuf / HTTP2)',
    bonusOption: {
      name: 'GraphQL',
      whenToUse: 'Use when mobile + web clients need wildly different nested slices of one data graph without 6 round-trips.',
    },
    whyUseA: [
      'Simple, cacheable via CDN/HTTP headers, debuggable directly in curl/browser DevTools.',
      'Universal tooling (OpenAPI/Swagger, webhooks, third-party developer familiarity).',
    ],
    whySkipA: [
      'Over-fetching/under-fetching on complex screens can force extra round-trips.',
    ],
    whyUseB: [
      'Binary Protobuf payloads are smaller & 5–10× faster to serialize than JSON.',
      'Strongly typed `.proto` contracts + bidirectional streaming between internal services.',
    ],
    whySkipB: [
      'Poor direct browser ergonomics (needs gRPC-Web proxy) and harder to eyeball in logs.',
    ],
    rows: [
      { dimension: 'Wire Format', optionA: 'Human-readable JSON', optionB: 'Compact binary Protobuf' },
      { dimension: 'CDN Caching', optionA: 'Native HTTP GET caching', optionB: 'Not CDN-cacheable by default' },
      { dimension: 'Best Boundary', optionA: 'Public & frontend APIs', optionB: 'Internal microservice mesh' },
    ],
    founderRule: 'Expose REST (+ OpenAPI) to browsers and partners. Introduce gRPC internally only when JSON serialization or service-to-service latency measurably bottlenecks you.',
  },
  {
    id: 'kafka-vs-bullmq',
    shortTitle: 'Kafka vs. Queue (BullMQ)',
    category: 'Architecture',
    question: 'Why pick a Job Queue (RabbitMQ/BullMQ) before Kafka?',
    headline: 'Task queues delete jobs after processing; Kafka keeps an immutable replayable event log for multiple consumers.',
    optionAName: 'RabbitMQ / BullMQ / SQS',
    optionBName: 'Apache Kafka',
    whyUseA: [
      'Dead-simple retries, delayed emails, cron jobs, PDFs, and dead-letter queues (DLQ).',
      'Minimal RAM & ops overhead — run BullMQ right on existing Redis or SQS serverless.',
    ],
    whySkipA: [
      'Once ACKed, a message is gone — you cannot replay 30 days of past events to a new analytics service.',
    ],
    whyUseB: [
      'Millions of events/sec throughput with partitioned horizontal scaling.',
      'Multiple independent teams (billing, analytics, ML, audit) read & replay the same log at their own pace.',
    ],
    whySkipB: [
      'Significant operational complexity (brokers, partitions, consumer lag rebalancing).',
    ],
    rows: [
      { dimension: 'Message Lifetime', optionA: 'Deleted after worker ACK', optionB: 'Retained for days/weeks/forever' },
      { dimension: 'Replayability', optionA: 'Manual DLQ retry only', optionB: 'Reset offset & replay stream' },
      { dimension: 'Best Fit', optionA: 'Emails, webhooks, image resize', optionB: 'Clickstreams, CDC, event backbone' },
    ],
    founderRule: 'Start with BullMQ/SQS for async background jobs. Adopt Kafka only when multiple downstream consumers need high-volume replayable event streams.',
  },
  {
    id: 'next-vs-vite-spa',
    shortTitle: 'Next.js SSR vs. Vite SPA',
    category: 'Frontend / Mobile',
    question: 'When does Next.js beat a Vite + React SPA — and when does Vite win?',
    headline: 'Next.js wins SEO-critical marketing/content pages; Vite SPA wins lightning-fast authenticated dashboards & interactive tools.',
    optionAName: 'Next.js (SSR / RSC / SSG)',
    optionBName: 'Vite + React SPA',
    whyUseA: [
      'HTML renders on the server immediately — great for Google SEO, Open Graph cards, and slower mobile devices.',
      'Built-in Server Actions, API routes, image optimization, and hybrid static/dynamic caching.',
    ],
    whySkipA: [
      'Requires a Node/serverless runtime server and careful Client/Server boundary discipline.',
    ],
    whyUseB: [
      'Pure static HTML/JS/CSS bundle deployed free on any CDN with near-zero server failure modes.',
      'Instant HMR dev experience and simple mental model for dense interactive canvas tools (like this Atlas!).',
    ],
    whySkipB: [
      'Empty initial `<div id="root">` hurts social preview crawlers & some SEO content workloads.',
    ],
    rows: [
      { dimension: 'SEO / Social Cards', optionA: 'Excellent (pre-rendered HTML)', optionB: 'Weak without prerendering' },
      { dimension: 'Hosting Cost', optionA: 'Server compute + CDN', optionB: 'Static CDN ($0/low tier)' },
      { dimension: 'Ideal Product', optionA: 'Marketplaces, blogs, SaaS landing', optionB: 'Dashboards, editors, visual apps' },
    ],
    founderRule: 'Many winning startups pair both: a static/SSR marketing site for SEO and a clean Vite SPA for the authenticated app workspace.',
  },
  {
    id: 'monolith-vs-micro',
    shortTitle: 'Monolith vs. Microservices',
    category: 'Architecture',
    question: 'Why start with a Modular Monolith instead of Microservices?',
    headline: 'Microservices solve organizational team-bottlenecks — they slow down solo founders and small engineering teams.',
    optionAName: 'Modular Monolith',
    optionBName: 'Microservices',
    whyUseA: [
      'One repo, one deploy, in-memory function calls (nanoseconds, not flaky HTTP hops).',
      'True database ACID transactions across modules without distributed sagas.',
      'Easy refactoring when product requirements change twice a week.',
    ],
    whySkipA: [
      'At 50+ engineers, merge conflicts and coupled deploy cadences slow parallel teams.',
    ],
    whyUseB: [
      'Independent scaling (e.g., GPU video encoder vs. lightweight billing API).',
      'Fault isolation and separate deploy pipelines per autonomous team.',
    ],
    whySkipB: [
      'Network retries, distributed tracing, contract skew, and partial failures multiply bug surface.',
    ],
    rows: [
      { dimension: 'Latency Inside App', optionA: 'Function call (~ns)', optionB: 'RPC/HTTP (~ms + timeouts)' },
      { dimension: 'Team Size Fit', optionA: '1–25 engineers', optionB: '50+ engineers / distinct orgs' },
      { dimension: 'Transactions', optionA: 'Single SQL BEGIN/COMMIT', optionB: 'Sagas / Outbox / eventual' },
    ],
    founderRule: 'Build a clean Modular Monolith with strict folder boundaries. Extract a single service ONLY when scaling, GPU hardware, or team ownership demands it.',
  },
  {
    id: 'native-vs-flutter-vs-rn',
    shortTitle: 'Native vs. Flutter vs. RN',
    category: 'Frontend / Mobile',
    question: 'How should founders pick Kotlin/Swift vs. Flutter vs. React Native?',
    headline: 'Match your mobile stack to team skills and hardware needs — cross-platform halves code cost for 85% of consumer apps.',
    optionAName: 'Flutter / React Native',
    optionBName: 'Native (Kotlin & Swift)',
    whyUseA: [
      'One codebase ships both Android and iOS twice as fast for small startup teams.',
      'Flutter paints consistent pixel-accurate UI; React Native lets TypeScript/React devs ship mobile immediately.',
    ],
    whySkipA: [
      'Bleed-edge OS APIs (AR, custom widgets, heavy camera/Bluetooth) require writing native bridge plugins.',
    ],
    whyUseB: [
      'Peak battery efficiency, instant day-0 iOS/Android APIs, and effortless platform-native feel.',
      'Mandatory for heavy games, camera editors, wearables, and deep OS launchers.',
    ],
    whySkipB: [
      'Double the engineering headcount to build, test, and maintain two separate UIs.',
    ],
    rows: [
      { dimension: 'Codebases', optionA: '1 shared codebase', optionB: '2 separate apps (Kotlin + Swift)' },
      { dimension: 'Team Ramp', optionA: 'Fastest for web/solo founders', optionB: 'Requires dedicated Android + iOS' },
      { dimension: 'Hardware / OS', optionA: 'Good via plugins / JSI', optionB: 'Direct unrestricted access' },
    ],
    founderRule: 'Solo web founder → React Native + Expo. Design-heavy unified brand app → Flutter. Deep hardware/camera/AR startup → Kotlin + Swift.',
  },
];
