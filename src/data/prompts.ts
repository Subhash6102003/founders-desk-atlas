import type { PromptRecipe } from '../types/atlas';

export const PROMPT_RECIPES: PromptRecipe[] = [
  {
    id: 'ui-command-bar',
    title: 'Editorial Cmd+K Command Bar',
    category: 'UI & Effects',
    targetTool: 'Cursor / Claude / Antigravity / v0',
    summary: 'Instant keyboard-first search palette with calm hairline framing, grouped hits, and snappy 160ms motion.',
    previewKind: 'command-bar',
    variables: [
      { key: 'surface', label: 'Surface Hex', defaultValue: '#FAF9F5' },
      { key: 'accent', label: 'Accent Hex', defaultValue: '#B83B14' },
      { key: 'items', label: 'Search Domains', defaultValue: 'Topics, Labs, Languages, Prompts' },
    ],
    badPrompt: 'Build a sleek glowing AI search command bar modal with blur effects.',
    template: `Build an accessible React 19 + TypeScript Cmd+K command palette searching across {{items}}.
Style: solid {{surface}} surface, 1px hairline border, single {{accent}} active marker — zero neon gradients or shadows thicker than soft elevation.
Interaction: Cmd/Ctrl+K toggles open, Escape closes, ArrowUp/Down moves active row, Enter navigates.
Transition: opacity + translate3d(0, -6px, 0) in 160ms cubic-bezier(0.32, 0.72, 0, 1).
States: empty query shows top 5 quick actions; zero hits shows clear reset button.`,
    annotations: [
      { clause: 'solid surface + 1px hairline + single accent', reason: 'Stops the model from dumping purple glassmorphism and fake neon glow.' },
      { clause: 'ArrowUp/Down + Escape + Cmd+K', reason: 'Guarantees real keyboard ergonomics rather than a static mouse-only mockup.' },
      { clause: 'zero hits shows clear reset button', reason: 'Forces complete empty-state handling upfront.' },
    ],
    relatedNodeId: 'design-ui-tokens',
  },
  {
    id: 'ui-pricing-split',
    title: 'Honest Two-Tier Pricing Comparison',
    category: 'UI & Effects',
    targetTool: 'Cursor / Claude / v0',
    summary: 'Free trust-engine vs. paid commitment membership split with tabular numerals and zero scammy countdown timers.',
    previewKind: 'pricing-split',
    variables: [
      { key: 'product', label: 'Product Name', defaultValue: "Founder's Desk" },
      { key: 'price', label: 'Paid Price', defaultValue: '$19/mo' },
    ],
    badPrompt: 'Make a 3-column SaaS pricing section with a pulsing Most Popular badge.',
    template: `Design a calm 2-column pricing comparison for {{product}}: Free Discovery vs Paid Builder Membership ({{price}}).
Typography: serif headings, monospace tabular-nums for all prices so toggles never shift layout horizontally.
Rule: NO fake scarcity timers, NO floating glow badges, NO rounded pastel icon boxes. State plainly what stays free forever and what paid commitment unlocks.`,
    annotations: [
      { clause: 'tabular-nums for all prices', reason: 'Eliminates horizontal jitter when switching Monthly/Annual.' },
      { clause: 'NO fake scarcity timers', reason: 'Protects founder credibility and long-term student trust.' },
    ],
    relatedNodeId: 'strategy-unit-econ',
  },
  {
    id: 'ui-kpi-strip',
    title: 'High-Density Tabular Metric Strip',
    category: 'UI & Effects',
    targetTool: 'Any Coding Agent',
    summary: 'Clean 1px-ruled dashboard telemetry strip built for real operators — zero decorative fluff.',
    previewKind: 'kpi-strip',
    variables: [
      { key: 'metrics', label: 'KPIs', defaultValue: 'QPS, p95 Latency, Cache Hit, Monthly Cost' },
    ],
    badPrompt: 'Create colorful gradient stat cards with big icon circles.',
    template: `Create a compact horizontal metric strip displaying {{metrics}}.
Each cell: uppercase monospace label (11px), crisp tabular-nums value (20px, weight 600), single delta text.
Use 1px hairline border dividers on solid neutral surface — zero pastel icon squares, zero chart junk.`,
    annotations: [
      { clause: 'uppercase monospace label + tabular-nums', reason: 'Mimics Bloomberg/Linear clarity so scanning takes <0.5s.' },
    ],
    relatedNodeId: 'design-ui-tokens',
  },
  {
    id: 'ui-skeleton-states',
    title: 'Complete 4-State Async Component',
    category: 'UI & Effects',
    targetTool: 'Any Coding Agent',
    summary: 'Ideal, Skeleton Loading, Empty First-Run, and Informative Retry Error states wired cleanly.',
    previewKind: 'skeleton-state',
    variables: [
      { key: 'entity', label: 'Resource Name', defaultValue: 'Saved Roadmaps' },
    ],
    badPrompt: 'Render the list of items from my API.',
    template: `Build a TypeScript React view for {{entity}} handling all 4 states explicitly:
1. Loading: dimension-matched subtle pulse skeleton (no spinning full-page wheel, respects prefers-reduced-motion).
2. Empty: plain-language explanation + single primary CTA to create the first item.
3. Error: exact failure message surfaced from boundary + working Retry button (never empty catch {}).
4. Loaded: semantic <ul> list with clean hairline rows.`,
    annotations: [
      { clause: 'dimension-matched skeleton', reason: 'Prevents Cumulative Layout Shift (CLS) when data resolves.' },
      { clause: 'never empty catch {}', reason: 'Guarantees loud failures instead of mysterious blank screens.' },
    ],
    relatedNodeId: 'design-ui-tokens',
  },
  {
    id: 'app-kotlin-android',
    title: 'Single-Prompt Kotlin Android App',
    category: 'Apps & Code',
    targetTool: 'Claude / Cursor / Gemini / Android Studio',
    summary: 'Production-grade Jetpack Compose + Material 3 + MVVM + Room offline-first scaffold.',
    previewKind: 'mobile-card',
    variables: [
      { key: 'appName', label: 'App Concept', defaultValue: 'Offline Habit Tracker' },
      { key: 'minSdk', label: 'Min SDK', defaultValue: '26' },
    ],
    badPrompt: 'Write me a Kotlin Android app.',
    template: `Build a complete {{appName}} in Kotlin + Jetpack Compose (Material 3, minSdk {{minSdk}}).
Architecture: clean MVVM + unidirectional StateFlow + Room SQLite offline-first DAO + Coroutines.
Include: folder tree, Gradle Version Catalog dependencies, Entity/DAO/Repository, ViewModel with sealed UIState (Loading/Empty/Ready/Error), and Compose screen with tabular streak counters.`,
    annotations: [
      { clause: 'Compose + MVVM + Room + sealed UIState', reason: 'Avoids deprecated XML/LiveData/AsyncTask tutorials from old training data.' },
    ],
    relatedNodeId: 'mobile-android-ios',
  },
  {
    id: 'app-flutter-swift',
    title: 'Cross-Platform Flutter / Native SwiftUI Prompt',
    category: 'Apps & Code',
    targetTool: 'Claude / Cursor / Gemini',
    summary: 'One clean prompt producing structured mobile screens with state management and dark/light tokens.',
    previewKind: 'progress-ring',
    variables: [
      { key: 'framework', label: 'Framework', defaultValue: 'Flutter (Dart + Riverpod)' },
      { key: 'feature', label: 'Feature', defaultValue: 'Daily Study Progress Ring' },
    ],
    badPrompt: 'Create a mobile app screen in Flutter.',
    template: `Generate a production-ready {{framework}} implementation for: {{feature}}.
Requirements: immutable models, strict null-safety, semantic accessibility labels, light/dark ColorScheme tokens (85% calm surface, single terracotta accent), tabular digits, and a widget unit test verifying empty + completed states.`,
    annotations: [
      { clause: 'immutable models + widget unit test', reason: 'Catches rebuild bugs and verifies behavior on first compile.' },
    ],
    relatedNodeId: 'mobile-flutter-rn',
  },
  {
    id: 'app-tauri-desktop',
    title: 'Lightweight Rust + Tauri Desktop App',
    category: 'Apps & Code',
    targetTool: 'Claude / Cursor / Gemini',
    summary: 'Ship a ~5 MB cross-platform macOS/Windows/Linux desktop utility instead of 150 MB+ Electron bloat.',
    previewKind: 'desktop-shell',
    variables: [
      { key: 'utility', label: 'Desktop Utility', defaultValue: 'Local Markdown Knowledge Vault' },
    ],
    badPrompt: 'Make a desktop app using web tech.',
    template: `Scaffold a Tauri v2 desktop app for {{utility}} using Rust backend commands + React 19 TypeScript frontend.
Security: strictly scoped capability permissions, path-traversal validation before reading local files, explicit Result<T, String> errors surfaced cleanly in UI. Output src-tauri/src/lib.rs, capabilities JSON, and typed invoke wrapper.`,
    annotations: [
      { clause: 'path-traversal validation + capabilities JSON', reason: 'Prevents a rogue webview script from reading arbitrary OS files.' },
    ],
    relatedNodeId: 'desktop-tauri',
  },
  {
    id: 'sys-k8s-prod',
    title: 'Hardened Kubernetes Production Manifest',
    category: 'System Design',
    targetTool: 'Any Coding Agent',
    summary: 'Deployment + Service + HPA + PDB + probes + resource limits without root container risks.',
    previewKind: 'architecture-flow',
    variables: [
      { key: 'service', label: 'Service Name', defaultValue: 'billing-api' },
      { key: 'replicas', label: 'Min–Max Replicas', defaultValue: '3–12' },
    ],
    badPrompt: 'Give me Kubernetes YAML to deploy my Node app.',
    template: `Author hardened Kubernetes manifests for {{service}} (replicas {{replicas}}).
Include: Deployment (non-root UID 10001, readOnlyRootFilesystem, drop ALL caps, cpu/mem requests & limits, separate readinessProbe/livenessProbe, preStop sleep 5s drain), ClusterIP Service, HorizontalPodAutoscaler (CPU 70%), and PodDisruptionBudget (minAvailable: 2). Add concise comments explaining why each setting prevents outages.`,
    annotations: [
      { clause: 'separate readiness vs liveness + preStop drain', reason: 'Stops zero-downtime deploy 502 spikes during pod rollouts.' },
    ],
    relatedNodeId: 'sys-kubernetes',
  },
  {
    id: 'dsa-pattern-coach',
    title: 'DSA Memory & Pattern Tutor Prompt',
    category: 'DSA & Debug',
    targetTool: 'Any LLM Tutor',
    summary: 'Forces visual RAM trace + pattern trigger + loop invariant BEFORE showing any code.',
    previewKind: 'memory-blocks',
    variables: [
      { key: 'topic', label: 'Problem / Structure', defaultValue: 'Minimum Window Substring' },
      { key: 'lang', label: 'Language', defaultValue: 'Go' },
    ],
    badPrompt: 'Solve Minimum Window Substring in Go.',
    template: `Teach me {{topic}} in {{lang}} as a first-principles visual mentor:
1. State WHY a brute-force approach breaks and which of the 16 DSA patterns fixes it (name the exact wording trigger).
2. Show the memory/pointer layout step-by-step on a tiny 6-element trace table.
3. State the exact loop invariant and one bug most students hit.
4. Provide clean idiomatic {{lang}} code with Time & Space Big-O.`,
    annotations: [
      { clause: 'trace table + invariant before code', reason: 'Builds durable intuition you can reuse on unseen interview problems.' },
    ],
    relatedNodeId: 'dsa-patterns-topic',
  },
  {
    id: 'growth-cold-email',
    title: '3-Line Personalized Outbound Email',
    category: 'Growth & Sales',
    targetTool: 'Any LLM Writer',
    summary: 'Human, low-friction cold outreach rooted in one real observation and measurable cost-of-inaction.',
    previewKind: 'data-table',
    variables: [
      { key: 'buyer', label: 'Target Buyer', defaultValue: 'Engineering Manager at a Series A SaaS' },
      { key: 'offer', label: 'Outcome Offered', defaultValue: 'cut onboarding ramp from 6 weeks to 10 days' },
    ],
    badPrompt: 'Write a persuasive cold email selling my course platform.',
    template: `Draft a 3-line cold email (<65 words) to a {{buyer}}.
Structure: (1) One specific observable trigger, (2) Concrete pain cost without hype words, (3) Soft yes/no question pitching the outcome: {{offer}}.
Forbidden phrases: "I hope this finds you well", "game-changer", "synergy", "revolutionary". Return 3 angle variants (risk, speed, cost).`,
    annotations: [
      { clause: '<65 words + forbidden fluff list', reason: 'Reads like a sharp peer, avoiding instant spam-folder deletion.' },
    ],
    relatedNodeId: 'sales-outbound',
  },
  {
    id: 'media-reel-script',
    title: '30-Second Visual Tech/Founder Reel Script',
    category: 'Reels & Video',
    targetTool: 'Any LLM Writer',
    summary: 'Hook → Visual Contrast → Mechanism → Proof → Loop ending crafted around 3-second retention.',
    previewKind: 'reel-hook',
    variables: [
      { key: 'topic', label: 'Concept Explained', defaultValue: 'Why Arrays Beat Linked Lists in Real CPUs' },
    ],
    badPrompt: 'Write a 30-second Instagram reel script about arrays vs linked lists.',
    template: `Write a tight 30-second vertical video script explaining: "{{topic}}".
Format as a 2-column table: [Second / Spoken Audio (<75 words total)] | [Exact On-Screen Visual / Pattern Interrupt every 3s].
Rule: First sentence must open mid-tension (NO "Hey guys, today we'll learn..."). End with a crisp takeaway that loops cleanly back into second 0 and a single save/comment CTA.`,
    annotations: [
      { clause: 'pattern interrupt every 3s + no Hey Guys', reason: 'Directly defends the steep 0–3s swipe-away cliff.' },
    ],
    relatedNodeId: 'content-reels',
  },
  {
    id: 'ops-raid-generator',
    title: 'Launch Program RAID Log Generator',
    category: 'Ops & Strategy',
    targetTool: 'Any LLM Strategist',
    summary: 'Converts messy feature plans into a structured cross-team Risk, Assumption, Issue & Dependency log.',
    previewKind: 'raid-mini',
    variables: [
      { key: 'launch', label: 'Initiative', defaultValue: 'Founder’s Desk Paid Cohort 01 Launch' },
      { key: 'date', label: 'Target Date', defaultValue: 'March 15' },
    ],
    badPrompt: 'Give me a launch checklist for my startup.',
    template: `Act as a Staff Program Manager preparing "{{launch}}" targeting {{date}}.
Produce: (1) Critical-path dependency chain (what delays launch day-for-day), (2) a RAID Log table (Type, Item, Severity H/M/L, Owner Role, Early Warning Signal, Concrete Mitigation), and (3) a 5-line executive status summary written by exception (red/amber first).`,
    annotations: [
      { clause: 'Early Warning Signal + Critical Path', reason: 'Catches seam failures weeks early instead of 48h before launch.' },
    ],
    relatedNodeId: 'pm-raid-node',
  },
];

export const PROMPT_CATEGORIES = [
  'All',
  'Apps & Code',
  'UI & Effects',
  'System Design',
  'DSA & Debug',
  'Growth & Sales',
  'Reels & Video',
  'Ops & Strategy',
] as const;
