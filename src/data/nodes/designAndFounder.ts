import type { AtlasNode } from '../../types/atlas';

export const DESIGN_FOUNDER_NODES: AtlasNode[] = [
  // School 06: Graphic Design, Brand & UI/UX
  {
    id: 'school-design',
    schoolId: 'design-uiux',
    parentId: null,
    title: 'Graphic Design, Brand & UI/UX',
    shortTitle: 'Design & UI/UX',
    tier: 'school',
    summary: 'Visual hierarchy, typography, 85/10/5 color tokens, logo craft, UX research, motion physics, and all web interface patterns — with exact AI prompts.',
    whyItExists:
      'Users judge trust in under 50 milliseconds. Strong taste turns identical code into a premium brand people willingly pay for and recommend.',
    beforeItBroke:
      'Generic centered templates, neon purple gradients, and cluttered card walls signal low craftsmanship immediately.',
    explorerNote:
      'Great design is removal and hierarchy: quiet surfaces, crisp typography, one purposeful accent, and generous alignment.',
    engineerNote:
      'Codify aesthetics into semantic tokens (surface, ink, hairline, accent, 4px spacing scale, WCAG AAA contrast) so UI scales cleanly across teams.',
    tags: ['design', 'uiux', 'brand', 'typography', 'motion'],
    children: ['design-brand-graphics', 'design-ui-tokens', 'design-ux-motion'],
    prerequisites: [],
    relatedIds: ['web-html-css', 'content-reels'],
    resources: [
      { title: 'WCAG 2.2 Contrast & Accessibility', url: 'https://www.w3.org/TR/WCAG22/', kind: 'Spec' },
      { title: 'Figma Help & Design Systems', url: 'https://help.figma.com/', kind: 'Guide' },
    ],
  },
  {
    id: 'design-brand-graphics',
    schoolId: 'design-uiux',
    parentId: 'school-design',
    title: 'Graphic Design, Logo Craft & Brand Identity',
    shortTitle: 'Brand & Logo',
    tier: 'endpoint',
    summary: 'Geometric mark construction, legibility at 16px favicon, serif/sans/mono pairing, grid posters, decks, and visual consistency.',
    whyItExists:
      'People forget taglines, yet instantly recognize a crisp mark, restrained palette, and consistent voice across social, web, and product.',
    beforeItBroke:
      'Over-detailed illustrated logos blur into unreadable smudges at favicon or app-icon scale.',
    explorerNote:
      'Test every logo in pure black and white at 16×16 px first — if it survives there, it works everywhere.',
    engineerNote:
      'Deliver master logos as clean minimal-path SVG viewBoxes with clear-space rules and monochrome dark/light variants.',
    tags: ['logo', 'branding', 'graphic-design', 'typography'],
    children: [],
    prerequisites: [],
    relatedIds: ['mkt-brand', 'content-youtube'],
    resources: [],
  },
  {
    id: 'design-ui-tokens',
    schoolId: 'design-uiux',
    parentId: 'school-design',
    title: 'UI Systems, 85/10/5 Surface Law & Web Interfaces',
    shortTitle: 'UI Systems',
    tier: 'endpoint',
    summary: 'Page vs. App Screen separation, hairline framing, tabular numerals, 4 states (ideal/loading/empty/error), and all interface archetypes.',
    whyItExists:
      'Marketing pages persuade and breathe; app screens prioritize density, speed, scanability, and tactile feedback.',
    beforeItBroke:
      'Applying fluffy hero landing layouts inside dashboards wasted screen space and slowed daily operators.',
    explorerNote:
      '85% calm solid background, 10% quiet 1px borders and text, 5% intentional accent — never shout everywhere.',
    engineerNote:
      'Design every async surface for all 4 states before coding; align spacing strictly on 4px/8px increments.',
    tags: ['tokens', 'ui', 'design-systems', 'wcag'],
    children: [],
    prerequisites: [],
    relatedIds: ['web-html-css'],
    prompt: {
      title: 'Anti-Slop UI Generation Prompt',
      badPrompt: 'Design a modern SaaS dashboard with cool gradients and icons.',
      goodPrompt:
        'Design a high-density editorial SaaS workspace using the 85/10/5 surface rule (#FAF9F5 solid canvas, 1px #DFDCD1 borders, single #B83B14 accent). No neon gradients, no centered 3-line hero, no pastel icon cards. Use tabular-nums for all metrics, semantic HTML5 (<nav>, <section>, <article>), 4px/8px spacing, and include ideal, skeleton, empty, and error states.',
      whyItWorks: [
        'Explicitly forbids the top generic AI clichés before generation starts.',
        'Pins concrete hex tokens, numeric alignment, and all 4 required states.',
      ],
    },
    resources: [],
  },
  {
    id: 'design-ux-motion',
    schoolId: 'design-uiux',
    parentId: 'school-design',
    title: 'UX Flows, Wireframes & Snappy Motion Physics',
    shortTitle: 'UX & Motion',
    tier: 'endpoint',
    summary: 'Reducing clicks-to-value, Fitts’s Law thumb zones, native 150–220ms easing curves, GPU-only transforms, and reduced-motion accessibility.',
    whyItExists:
      'Motion explains spatial transitions (where a drawer came from, what changed); slow bouncy animations waste user time.',
    beforeItBroke:
      'Animating layout `height`/`top` dropped frames; cartoon bounce fatigued repeat power users.',
    explorerNote:
      'Fast and smooth beats flashy: a drawer should snap open like a well-oiled cabinet in ~180 milliseconds.',
    engineerNote:
      'Stick to `cubic-bezier(0.32, 0.72, 0, 1)`, animate only `transform` and `opacity`, and wrap GSAP inside scoped `useGSAP()`.',
    tags: ['ux', 'motion', 'accessibility', 'usability'],
    children: [],
    prerequisites: ['design-ui-tokens'],
    relatedIds: ['web-html-css'],
    resources: [],
  },

  // School 07: Marketing & Distribution
  {
    id: 'school-marketing',
    schoolId: 'marketing',
    parentId: null,
    title: 'Marketing & Distribution',
    shortTitle: 'Marketing',
    tier: 'school',
    summary: 'Positioning, ICP, buyer psychology, SEO/GEO, paid acquisition, brand/PR, referral loops, and lifecycle retention analytics.',
    whyItExists:
      'Great products die silently without distribution — marketing builds the predictable stream of qualified attention.',
    beforeItBroke:
      'Spending months coding in stealth and launching once to silence.',
    explorerNote:
      'Marketing answers three questions: Who specifically hurts? Why should they care *now*? Where do they already hang out?',
    engineerNote:
      'Instrument end-to-end attribution (UTM → signup → activation → retained revenue), never optimize raw top-of-funnel clicks blindly.',
    tags: ['marketing', 'seo', 'ads', 'distribution', 'positioning'],
    children: ['mkt-positioning', 'mkt-seo', 'mkt-paid-ads', 'mkt-brand', 'mkt-lifecycle', 'mkt-analytics-stack'],
    prerequisites: [],
    relatedIds: ['school-sales', 'school-content', 'strategy-unit-econ'],
    vizId: 'growth-funnel',
    resources: [{ title: 'Y Combinator Startup Library', url: 'https://www.ycombinator.com/library', kind: 'Guide' }],
  },
  {
    id: 'mkt-positioning',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Positioning, ICP & Offer Design',
    shortTitle: 'Positioning & ICP',
    tier: 'endpoint',
    summary: 'Choosing who you are NOT for, naming the real alternative, and framing value clearly in one sentence.',
    whyItExists:
      'Products built "for everyone" sound generic and lose against focused niche alternatives.',
    beforeItBroke:
      'Running ads to vague audiences doubled CAC and attracted wrong-fit churners.',
    explorerNote:
      'Formula: For [specific person] stuck with [painful status quo], [Product] delivers [measurable outcome] without [hated trade-off].',
    engineerNote:
      'Re-test messaging against real customer call transcripts and churn exit reasons quarterly.',
    tags: ['positioning', 'icp', 'messaging'],
    children: [],
    prerequisites: [],
    relatedIds: ['sales-outbound', 'strategy-mvp'],
    resources: [],
  },
  {
    id: 'mkt-analytics-stack',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Google Analytics 4 vs. Amplitude vs. PostHog (Analytics Stack)',
    shortTitle: 'GA4 vs. Amplitude',
    tier: 'endpoint',
    summary: 'Specific reasons founders use GA4 for traffic/SEO/Google Ads attribution vs. Amplitude (or PostHog) for logged-in retention, cohorts, and activation funnels.',
    whyItExists:
      'Mixing up acquisition analytics (where visitors came from) and product analytics (what logged-in users do) causes blind ad spend, slow debugging, and surprise SaaS bills.',
    beforeItBroke:
      'Teams tried running cohort retention in GA4 (24–48h lag + session sampling) or tried bidding Google Ads from Amplitude (missing Search Console / native conversion sync).',
    explorerNote:
      'Think of GA4 as the highway billboard counter outside your store, and Amplitude as the camera tracking which aisle makes customers come back every week.',
    engineerNote:
      'Use ONE shared event dictionary (`user_signed_up`, `node_mastered`, `checkout_completed`), attach UTMs on signup, respect DPDP Rules 2025 / GDPR consent before firing non-essential tags, and avoid duplicate client+server event inflation.',
    tags: ['analytics', 'ga4', 'google-analytics', 'amplitude', 'posthog', 'retention', 'attribution'],
    children: [],
    prerequisites: ['mkt-positioning'],
    relatedIds: ['mkt-lifecycle', 'mkt-paid-ads', 'mkt-seo', 'strategy-unit-econ'],
    codeSample: {
      language: 'TypeScript',
      label: 'Shared Event Router (Acquisition → GA4, Product → Amplitude)',
      snippet: `export function trackEvent(name: string, props: Record<string, unknown>) {
  if (!hasAnalyticsConsent()) return; // DPDP 2025 / GDPR gate
  // 1) Free traffic & Google Ads conversion attribution
  if (['page_view', 'sign_up', 'purchase'].includes(name)) {
    window.gtag?.('event', name, props);
  }
  // 2) Logged-in product funnels, cohorts & Day-7 retention
  window.amplitude?.track(name, props);
}`,
    },
    comparison: {
      leftLabel: 'Google Analytics 4 (GA4)',
      rightLabel: 'Amplitude',
      rows: [
        { dimension: 'Answers', left: 'Where did traffic come from?', right: 'Why do logged-in users stay/churn?' },
        { dimension: 'Strength', left: 'Free + Google Ads/Search Console', right: 'Real-time cohorts, funnels & paths' },
        { dimension: 'Main Weakness', left: '24–48h lag, session-centric', right: 'Weak ad attribution, steep scale cost' },
      ],
    },
    prompt: {
      title: 'Design a Clean GA4 + Amplitude Event Taxonomy',
      badPrompt: 'Add Google Analytics and Amplitude to my app and track everything.',
      goodPrompt:
        'Create a minimal 12-event analytics schema (event_name, trigger, required_properties, owner_tool: GA4 | Amplitude | Both) for a SaaS learning platform. Include consent gating (DPDP 2025/GDPR), strict snake_case naming, dedupe event_id for checkout webhooks, and explain which events belong in GA4 vs. Amplitude and why.',
      whyItWorks: [
        'Prevents tracking 120 noisy garbage events that ruin cohorts and inflate MTU bills.',
        'Separates ad attribution events from product retention events cleanly.',
      ],
    },
    resources: [
      { title: 'Google Analytics 4 Documentation', url: 'https://developers.google.com/analytics/devguides/collection/ga4', kind: 'Docs' },
      { title: 'Amplitude Analytics Docs', url: 'https://amplitude.com/docs', kind: 'Docs' },
    ],
  },
  {
    id: 'mkt-seo',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Organic Search, SEO & AI Answer Optimization (GEO)',
    shortTitle: 'SEO & GEO',
    tier: 'endpoint',
    summary: 'Technical crawlability, intent-matched guides, interactive tools/atlases, internal linking, and structured factual answers cited by LLMs.',
    whyItExists:
      'Paid ads stop the second your budget stops; strong organic reference assets compound traffic for years.',
    beforeItBroke:
      'Keyword-stuffed thin blog posts dropped out of search rankings and got ignored by readers.',
    explorerNote:
      'Create the single best interactive answer on the web (like Founder’s Desk Atlas!) and people naturally bookmark and share it.',
    engineerNote:
      'Fast SSR/SSG HTML, semantic headings, clean canonical URLs, and Core Web Vitals drive both SEO and LLM citation.',
    tags: ['seo', 'organic', 'geo', 'content'],
    children: [],
    prerequisites: [],
    relatedIds: ['web-rendering-node'],
    resources: [{ title: 'Google Search SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', kind: 'Guide' }],
  },
  {
    id: 'mkt-paid-ads',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Paid Acquisition & Creative Testing (Meta/Google/YouTube)',
    shortTitle: 'Paid Ads',
    tier: 'endpoint',
    summary: 'Creative fatigue, hook-rate testing, bidding math, landing-page message match, retargeting, and payback period limits.',
    whyItExists:
      'Once an offer converts organically, paid ads let you purchase repeatable growth predictably.',
    beforeItBroke:
      'Boosting random posts without unit-economics caps burned runway in weeks.',
    explorerNote:
      'Creative is now your targeting: test 5 distinct hooks before blaming the ad platform algorithm.',
    engineerNote:
      'Only scale spend when LTV:CAC ≥ 3:1 and CAC payback fits comfortably inside cash runway.',
    tags: ['paid-ads', 'roas', 'cac', 'meta-ads'],
    children: [],
    prerequisites: ['mkt-positioning'],
    relatedIds: ['strategy-unit-econ', 'content-reels'],
    vizId: 'growth-funnel',
    resources: [],
  },
  {
    id: 'mkt-brand',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Brand, Community-Led Growth & PR Launches',
    shortTitle: 'Brand & Community',
    tier: 'endpoint',
    summary: 'Earned trust, founder voice, accountability communities, Product Hunt/waitlist launches, and creator partnerships.',
    whyItExists:
      'Features get cloned in a weekend; a trusted community and unmistakable point of view compound defensibly.',
    beforeItBroke:
      'Treating free communities as link dumps killed engagement overnight.',
    explorerNote:
      'As you noted: paying creates commitment and responsibility — design clear value loops so members show up and ship.',
    engineerNote:
      'Track active weekly contributors and cohort completion rate, not vanity member headcount.',
    tags: ['brand', 'community', 'pr', 'launch'],
    children: [],
    prerequisites: [],
    relatedIds: ['design-brand-graphics', 'content-reels'],
    resources: [],
  },
  {
    id: 'mkt-lifecycle',
    schoolId: 'marketing',
    parentId: 'school-marketing',
    title: 'Email, Lifecycle Retention & Funnel Diagnostics',
    shortTitle: 'Lifecycle & Funnels',
    tier: 'endpoint',
    summary: 'Activation onboarding, milestone nudges, newsletter trust engines, churn win-back, and step-by-step funnel drop-off math.',
    whyItExists:
      'Fixing a leaking retention bucket multiplies every rupee or dollar spent on acquisition.',
    beforeItBroke:
      'Pouring new traffic into a product that loses 80% of users after Day 1.',
    explorerNote:
      'Always optimize the biggest bottleneck leak in the funnel first — going from 2% → 4% landing conversion doubles total revenue without spending more on ads.',
    engineerNote:
      'Combine triggered event emails (welcome, stuck-user help, receipt) with cohort retention curves (D1/D7/D30/M6).',
    tags: ['lifecycle', 'email', 'retention', 'funnel'],
    children: [],
    prerequisites: [],
    relatedIds: ['ai-analytics-pillar'],
    vizId: 'growth-funnel',
    resources: [],
  },

  // School 08: Sales
  {
    id: 'school-sales',
    schoolId: 'sales',
    parentId: null,
    title: 'Sales & Revenue Architecture',
    shortTitle: 'Sales',
    tier: 'school',
    summary: 'Outbound prospecting, cold email/DMs, discovery (SPIN/BANT/MEDDIC), value-based demos, pricing, objection handling, negotiation, closing, and CRM ops.',
    whyItExists:
      'Marketing creates curiosity; sales diagnoses real urgency, removes risk, and closes cash in the bank.',
    beforeItBroke:
      'Pitching feature lists to uninterested leads produced polite "send me info" ghosting.',
    explorerNote:
      'Good sales feels like a doctor’s consultation — diagnose the pain and its cost thoroughly before prescribing your product.',
    engineerNote:
      'Run CRM stages off verifiable buyer commitments (champion, budget owner, mutual action plan), not rep optimism.',
    tags: ['sales', 'outbound', 'discovery', 'pricing', 'closing'],
    children: ['sales-outbound', 'sales-discovery-close'],
    prerequisites: ['mkt-positioning'],
    relatedIds: ['school-marketing', 'school-pitching'],
    vizId: 'growth-funnel',
    resources: [],
  },
  {
    id: 'sales-outbound',
    schoolId: 'sales',
    parentId: 'school-sales',
    title: 'Outbound: Cold Email, DMs, Calls & Warm Intros',
    shortTitle: 'Outbound',
    tier: 'endpoint',
    summary: 'Hyper-targeted prospect lists, 3-line personalized cold messages, trigger events, deliverability hygiene, and respectful follow-up.',
    whyItExists:
      'Waiting passively for inbound traffic takes months; outbound validates willingness to pay in days.',
    beforeItBroke:
      'Blasting 10,000 robotic templates burned domain reputation and got marked spam.',
    explorerNote:
      'Short, specific, human: Observation → Costly Pain → Simple Question (never pitch a whole brochure in message #1).',
    engineerNote:
      'Warm domains, configure SPF/DKIM/DMARC, cap daily volume, track reply quality over open pixels.',
    tags: ['outbound', 'cold-email', 'prospecting'],
    children: [],
    prerequisites: ['mkt-positioning'],
    relatedIds: ['sec-crypto-tls'],
    resources: [],
  },
  {
    id: 'sales-discovery-close',
    schoolId: 'sales',
    parentId: 'school-sales',
    title: 'Discovery (MEDDIC/SPIN), Demos, Objections & Closing',
    shortTitle: 'Discovery & Close',
    tier: 'endpoint',
    summary: 'Uncovering cost-of-inaction, tailoring live demos to buyer pain, neutralizing price/timing objections, and renewing/upselling accounts.',
    whyItExists:
      'Most lost deals aren’t lost to competitors — they’re lost to "do nothing" inertia.',
    beforeItBroke:
      'Showing every tab in a 45-minute monologue bored buyers and triggered instant discounting.',
    explorerNote:
      'Spend 70% of discovery listening. When a buyer states the problem in their own words, closing becomes a logical next step.',
    engineerNote:
      'Document every objection verbatim to feed back into landing pages, product onboarding, and sales playbooks.',
    tags: ['meddic', 'spin', 'demo', 'objections', 'closing'],
    children: [],
    prerequisites: ['sales-outbound'],
    relatedIds: ['strategy-unit-econ'],
    resources: [],
  },

  // School 09: Pitching & Fundraising
  {
    id: 'school-pitching',
    schoolId: 'pitching',
    parentId: null,
    title: 'Pitching, Storytelling & Fundraising',
    shortTitle: 'Pitching',
    tier: 'school',
    summary: 'Story arcs, pitch decks, delivery & Q&A, bootstrapping vs. angels/VCs, SAFEs, term sheets, cap tables, dilution pie charts, and data rooms.',
    whyItExists:
      'Whether raising ₹1 Cr / \$500K, recruiting a co-founder, or landing a flagship partner, clear storytelling compresses risk.',
    beforeItBroke:
      'Dense 30-slide decks buried insight under jargon and lost investor attention in slide 2.',
    explorerNote:
      'Every unforgettable pitch answers: Problem → Unique Insight → Product Proof → Why Now → Traction → Market → Team → Clear Ask.',
    engineerNote:
      'Model dilution across SAFE caps, option pool shuffles, and pro-rata rights before signing any term sheet.',
    tags: ['pitching', 'fundraising', 'deck', 'cap-table', 'vc'],
    children: ['pitch-deck-story', 'pitch-cap-table'],
    prerequisites: ['school-strategy'],
    relatedIds: ['school-finance-legal', 'school-sales'],
    vizId: 'unit-economics',
    resources: [{ title: 'YC Seed Deck Template Guide', url: 'https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck', kind: 'Guide' }],
  },
  {
    id: 'pitch-deck-story',
    schoolId: 'pitching',
    parentId: 'school-pitching',
    title: 'Narrative Arc, 10-Slide Deck & Q&A Defense',
    shortTitle: 'Decks & Delivery',
    tier: 'endpoint',
    summary: 'Visual slide clarity (1 takeaway/slide), vocal pacing, handling "what’s your moat?" questions calmly with honest numbers.',
    whyItExists:
      'A deck is a visual anchor for your voice — not a word document to read aloud.',
    beforeItBroke:
      'Defensiveness on risks signaled blind spots faster than the risks themselves.',
    explorerNote:
      'Own the hardest risk proactively and show the exact experiment retiring it.',
    engineerNote:
      'Prepare an appendix with unit economics, cohort retention, pipeline, and security/architecture docs.',
    tags: ['deck', 'storytelling', 'presentation'],
    children: [],
    prerequisites: [],
    relatedIds: ['design-brand-graphics'],
    resources: [],
  },
  {
    id: 'pitch-cap-table',
    schoolId: 'pitching',
    parentId: 'school-pitching',
    title: 'Valuation, SAFEs, Term Sheets & Dilution Math',
    shortTitle: 'Cap Table & SAFEs',
    tier: 'endpoint',
    summary: 'Pre-money vs. post-money equity, vesting/cliffs, option pools, liquidation preferences, and dilution across Seed → Series A.',
    whyItExists:
      'Small percentage wording shifts on a term sheet can cost founders millions or board control years later.',
    beforeItBroke:
      'Stacking unmodeled post-money SAFEs diluted founders below 45% before Series A even closed.',
    explorerNote:
      'You don’t want the biggest slice of a tiny pie — you want smart capital that multiplies the total pie without unfair traps.',
    engineerNote:
      'Track every grant in a live cap table model with 1x non-participating preference as standard benchmark.',
    tags: ['equity', 'safe', 'dilution', 'term-sheet'],
    children: [],
    prerequisites: ['fin-accounting'],
    relatedIds: ['fin-legal-ip'],
    vizId: 'unit-economics',
    resources: [],
  },

  // School 10: Content Creation, Reels & Video
  {
    id: 'school-content',
    schoolId: 'content-video',
    parentId: null,
    title: 'Content Creation, Reels & Video Engine',
    shortTitle: 'Content & Video',
    tier: 'school',
    summary: 'Content pillars, copywriting hooks, short-form reel retention curves, YouTube CTR/AVD packaging, lighting/audio/editing, repurposing, and AI media pipelines.',
    whyItExists:
      'A founder with an authentic media engine lowers CAC toward zero, attracts talent, builds authority, and sells courses/community on autopilot.',
    beforeItBroke:
      'Posting generic "5 tips" videos without tension or story gets scrolled past in 0.8 seconds.',
    explorerNote:
      'Every video lives on 3 seconds of hook, clear visual rhythm, honest payoff, and one unmistakable takeaway.',
    engineerNote:
      'Build a repeatable system: 1 deep anchor asset/week → cut into 5–8 short reels + carousels + newsletter dispatch + Atlas node.',
    tags: ['content', 'reels', 'youtube', 'copywriting', 'video'],
    children: ['content-reels', 'content-youtube'],
    prerequisites: [],
    relatedIds: ['school-marketing', 'school-design'],
    vizId: 'growth-funnel',
    resources: [],
  },
  {
    id: 'content-reels',
    schoolId: 'content-video',
    parentId: 'school-content',
    title: 'Short-Form Video & Reels (Hook → Retention → CTA)',
    shortTitle: 'Reels & Hooks',
    tier: 'endpoint',
    summary: 'Visual + verbal 3-second hooks, pattern interrupts every 3–5s, kinetic captions, pacing, loop endings, and reading drop-off graphs.',
    whyItExists:
      'Short-form feeds distribute purely on watch time, re-watches, saves, and shares — even with zero followers.',
    beforeItBroke:
      'Starting videos with "Hey guys, welcome back…" lost 65% of viewers before the topic even began.',
    explorerNote:
      'Start mid-action with tension or contrast ("Why arrays secretly beat linked lists even when Big-O ties").',
    engineerNote:
      'Inspect the retention curve inside our Growth & Reel Lab to see how hook strength and cut cadence move 30s completion.',
    tags: ['reels', 'shorts', 'hooks', 'retention'],
    children: [],
    prerequisites: [],
    relatedIds: ['mkt-paid-ads'],
    vizId: 'growth-funnel',
    resources: [],
  },
  {
    id: 'content-youtube',
    schoolId: 'content-video',
    parentId: 'school-content',
    title: 'Long-Form YouTube, Studio Craft & AI Media Workflows',
    shortTitle: 'YouTube & Editing',
    tier: 'endpoint',
    summary: 'Title + thumbnail packaging, clean audio (beats 4K video!), key/fill lighting, J/L cuts, motion overlays, and AI b-roll/script workflows.',
    whyItExists:
      'Short reels win discovery; long-form video builds deep trust that converts viewers into paying students and customers.',
    beforeItBroke:
      'Recording a brilliant explanation on echoing laptop audio made viewers click away in 15 seconds.',
    explorerNote:
      'Spend your first gear rupee on a clean microphone and a window/key light — viewers forgive 1080p, never muddy audio.',
    engineerNote:
      'Design thumbnail + title BEFORE filming so the opening 15 seconds visually confirm the promise clicked.',
    tags: ['youtube', 'editing', 'audio', 'lighting', 'ai-video'],
    children: [],
    prerequisites: [],
    relatedIds: ['design-brand-graphics'],
    resources: [],
  },

  // School 11: Entrepreneurship & Strategy 0->1B
  {
    id: 'school-strategy',
    schoolId: 'strategy',
    parentId: null,
    title: 'Entrepreneurship & Business Strategy (0 → 1B)',
    shortTitle: 'Strategy 0→1B',
    tier: 'school',
    summary: 'Problem discovery, MVP validation, business models, unit economics (CAC/LTV/margin/runway), moats, GTM, and scaling from Day 0 to category leader.',
    whyItExists:
      'Execution speed multiplied by the wrong market or broken unit economics only burns cash faster.',
    beforeItBroke:
      'Scaling marketing spend on negative gross margins or zero-retention products crashed fast-growing startups.',
    explorerNote:
      '0→1 proves someone pays. 1→10 makes acquisition repeatable. 10→100M scales org & distribution. 100M→1B compounds multi-product moats.',
    engineerNote:
      'Stress-test pricing, churn, margin, and burn inside the live Unit Economics Lab before locking annual budgets.',
    tags: ['strategy', 'startup', 'unit-economics', 'moats', 'mvp'],
    children: ['strategy-mvp', 'strategy-unit-econ', 'strategy-moats'],
    prerequisites: [],
    relatedIds: ['school-finance-legal', 'school-marketing', 'school-sales'],
    vizId: 'unit-economics',
    resources: [{ title: 'YC Startup School Library', url: 'https://www.ycombinator.com/library', kind: 'Guide' }],
  },
  {
    id: 'strategy-mvp',
    schoolId: 'strategy',
    parentId: 'school-strategy',
    title: 'Problem Discovery, Validation & Paid MVPs',
    shortTitle: 'Validation & MVP',
    tier: 'endpoint',
    summary: 'Jobs-to-be-Done interviews, smoke tests, concierge MVPs, pre-sales, and finding real Product-Market Fit signals.',
    whyItExists:
      'Compliments are free; only changed behavior (time, referral, or payment) proves a real problem exists.',
    beforeItBroke:
      'Building a 9-month "perfect" v1 nobody asked for drained savings and motivation.',
    explorerNote:
      'Test demand with a sharp landing page, live Loom walkthrough, or paid pilot before building complex infrastructure.',
    engineerNote:
      'Track Sean Ellis score / Day-30 cohort flattening / unprompted word-of-mouth as real PMF evidence.',
    tags: ['mvp', 'validation', 'pmf', 'jtbd'],
    children: [],
    prerequisites: [],
    relatedIds: ['web-laravel', 'mkt-positioning'],
    resources: [],
  },
  {
    id: 'strategy-unit-econ',
    schoolId: 'strategy',
    parentId: 'school-strategy',
    title: 'Business Models & Unit Economics (LTV, CAC, Margin, Runway)',
    shortTitle: 'Unit Economics',
    tier: 'endpoint',
    summary: 'SaaS, marketplaces, paid communities, usage pricing, LTV:CAC math, payback months, gross margin, burn rate, and break-even.',
    whyItExists:
      'Every scalable business must generate substantially more gross profit per customer than it costs to acquire and serve them.',
    beforeItBroke:
      'Revenue looked impressive on slides while every new user quietly widened net cash losses.',
    explorerNote:
      'Paid membership beats ad-funded chaos early: charging small fair fees proves value and funds relentless product quality.',
    engineerNote:
      'Always compute LTV using GROSS margin (not top-line revenue) divided by monthly logo/revenue churn.',
    tags: ['ltv', 'cac', 'margin', 'runway', 'saas'],
    children: [],
    prerequisites: [],
    relatedIds: ['fin-accounting', 'school-pitching'],
    vizId: 'unit-economics',
    resources: [],
  },
  {
    id: 'strategy-moats',
    schoolId: 'strategy',
    parentId: 'school-strategy',
    title: 'Competitive Strategy & Durable Moats (7 Powers)',
    shortTitle: 'Moats & Scale',
    tier: 'endpoint',
    summary: 'Network effects, switching costs, scale economies, proprietary data loops, brand trust, counter-positioning, and cornered resources.',
    whyItExists:
      'In the AI era, raw software features are copied rapidly — durable moats protect margin long term.',
    beforeItBroke:
      'Thin UI wrappers got undercut within weeks by incumbents or free open-source clones.',
    explorerNote:
      'Founder’s Desk compounds a triple moat: visual trust engine + community habit + cross-linked curriculum data.',
    engineerNote:
      'Plan the moat from Day 1, while executing ruthlessly on wedge velocity — moats emerge from compounding, not slogans.',
    tags: ['moats', 'strategy', 'network-effects'],
    children: [],
    prerequisites: ['strategy-unit-econ'],
    relatedIds: ['school-leadership'],
    resources: [],
  },

  // School 12: Finance, Legal, Tax & Compliance
  {
    id: 'school-finance-legal',
    schoolId: 'finance-legal',
    parentId: null,
    title: 'Finance, Legal, Tax & Compliance',
    shortTitle: 'Finance & Legal',
    tier: 'school',
    summary: 'Three financial statements, cash flow vs. profit, entity setup, co-founder vesting, IP/image licensing, privacy laws (GDPR/DPDP), contracts, and tax.',
    whyItExists:
      'Profitable companies still go bankrupt running out of cash; unvested equity splits or copyright claims derail entire startups.',
    beforeItBroke:
      'Co-founders leaving after 3 months with 50% unvested shares or scraping copyrighted images sparked lawsuits.',
    explorerNote:
      'Generate original visuals, sign written vesting agreements on Day 1, and separate personal vs. business bank accounts immediately.',
    engineerNote:
      'Map PII fields, retention deletion flows, consent logs, and tax invoice sequences directly inside your DB schema early.',
    tags: ['finance', 'legal', 'tax', 'compliance', 'ip'],
    children: ['fin-accounting', 'fin-double-entry', 'fin-legal-ip', 'fin-india-compliance'],
    prerequisites: [],
    relatedIds: ['school-strategy', 'school-security'],
    vizId: 'unit-economics',
    resources: [{ title: 'Open Source License Guide', url: 'https://choosealicense.com/', kind: 'Guide' }],
  },
  {
    id: 'fin-accounting',
    schoolId: 'finance-legal',
    parentId: 'school-finance-legal',
    title: 'Accounting: P&L, Balance Sheet & Cash Flow',
    shortTitle: 'Financial Statements',
    tier: 'endpoint',
    summary: 'Reading profit vs. actual bank cash, burn rate, working capital, deferred revenue (annual plans!), and tax obligations.',
    whyItExists:
      'An invoice marked "revenue" on a P&L doesn’t pay salaries until cash actually lands in the bank.',
    beforeItBroke:
      'Fast growth with net-60 enterprise invoices silently drained payroll cash.',
    explorerNote:
      'Cash is oxygen; profit is nutrition. You can survive a lean month without profit, never a single day without cash.',
    engineerNote:
      'Always reconcile bank feeds monthly and pair accounting software with integer minor-unit ledgers.',
    tags: ['accounting', 'pnl', 'cashflow', 'runway'],
    children: [],
    prerequisites: ['cs-primitives-vs-money'],
    relatedIds: ['strategy-unit-econ'],
    vizId: 'unit-economics',
    resources: [],
  },
  {
    id: 'fin-legal-ip',
    schoolId: 'finance-legal',
    parentId: 'school-finance-legal',
    title: 'Entity, Vesting, Contracts, Copyright & Privacy',
    shortTitle: 'Legal & IP',
    tier: 'endpoint',
    summary: '4-year vesting / 1-year cliff, IP assignment, open-source licenses (MIT vs GPL), image/content copyright safety, ToS, Privacy, GDPR/DPDP.',
    whyItExists:
      'Clean paperwork turns your startup investable, acquirable, and safe from preventable takedowns.',
    beforeItBroke:
      'Paid sites reusing scraped images or viral music faced DMCA strikes and payment-processor freezes.',
    explorerNote:
      'Always verify commercial rights for every font, icon, image, audio track, and code snippet you ship.',
    engineerNote:
      'Maintain an explicit SBOM for npm/pip/cargo dependencies so copyleft obligations never surprise enterprise buyers.',
    tags: ['legal', 'vesting', 'copyright', 'gdpr', 'dpdp'],
    children: [],
    prerequisites: [],
    relatedIds: ['school-security', 'pitch-cap-table'],
    resources: [],
  },

  // School 13: Program Management, Product & Ops (Explicit User Priority!)
  {
    id: 'school-program-mgmt',
    schoolId: 'program-mgmt',
    parentId: null,
    title: 'Program Management, Product & Execution',
    shortTitle: 'Program Mgmt',
    tier: 'school',
    summary: 'The hidden career-unlocking skill: multi-team dependency DAGs, Critical Path, RAID Logs, governance, release cutovers, Agile/Scrum/Kanban, PRDs, and SOP automation.',
    whyItExists:
      'Brilliant engineers and marketers plateau when they cannot orchestrate interdependent workstreams, spot risks early, and deliver predictable launches.',
    beforeItBroke:
      'Teams worked hard in silos for months only to discover design, backend, legal, and payments blocked each other 48 hours before launch.',
    explorerNote:
      'A Project delivers one thing. A Program aligns 5 connected projects toward one business outcome — managing the *seams* between them.',
    engineerNote:
      'Program management is literally a real-world DAG with critical-path scheduling, RAID state tracking, and executive exception reporting.',
    tags: ['program-management', 'raid', 'critical-path', 'product', 'ops'],
    children: ['pm-raid-node', 'pm-critical-path', 'pm-scrum-dora', 'pm-product-ops'],
    prerequisites: [],
    relatedIds: ['dsa-graphs', 'school-leadership'],
    vizId: 'program-raid',
    resources: [],
  },
  {
    id: 'pm-raid-node',
    schoolId: 'program-mgmt',
    parentId: 'school-program-mgmt',
    title: 'RAID Logs & Risk Governance (Risks, Assumptions, Issues, Dependencies)',
    shortTitle: 'RAID Logs',
    tier: 'endpoint',
    summary: 'Separating future threats (Risks), unverified beliefs (Assumptions), live fires (Issues), and cross-team blockers (Dependencies) with explicit owners.',
    whyItExists:
      'Without a living RAID log, bad news hides in Slack threads until it explodes into a missed deadline.',
    beforeItBroke:
      'Leaders wasted status meetings reciting completed tasks instead of unblocking the 2 red risks threatening launch.',
    explorerNote:
      'Report by exception: green needs 1 line, amber/red gets 80% of the room with Owner + Mitigation + Due Date.',
    engineerNote:
      'Review RAID weekly, tag severity × likelihood, and convert materialized risks into tracked Issues immediately.',
    tags: ['raid', 'risk', 'governance', 'program-management'],
    children: [],
    prerequisites: [],
    relatedIds: ['sys-devops-sre'],
    vizId: 'program-raid',
    resources: [],
  },
  {
    id: 'pm-critical-path',
    schoolId: 'program-mgmt',
    parentId: 'school-program-mgmt',
    title: 'Critical Path, Dependencies & Cutover Planning',
    shortTitle: 'Critical Path',
    tier: 'endpoint',
    summary: 'Identifying the longest chain of dependent tasks that dictates the true finish date — where 1 day of slip delays the whole launch.',
    whyItExists:
      'Adding extra polish to non-critical tasks doesn’t ship a launch 1 hour sooner; unblocking the critical path does.',
    beforeItBroke:
      'Over-allocating engineers onto low-impact side features left API migrations and security signoff stalling launch day.',
    explorerNote:
      'It’s topological sort (from DSA Graphs!) applied straight to teams, budgets, and launch dates.',
    engineerNote:
      'Test live task slips inside the interactive Program Management Critical Path simulator below.',
    tags: ['critical-path', 'dependencies', 'dag', 'launch'],
    children: [],
    prerequisites: ['dsa-graphs'],
    relatedIds: ['dsa-graphs'],
    vizId: 'program-raid',
    resources: [],
  },
  {
    id: 'pm-product-ops',
    schoolId: 'program-mgmt',
    parentId: 'school-program-mgmt',
    title: 'Product PRDs, Prioritization (RICE) & SOP Automation',
    shortTitle: 'PRDs & SOPs',
    tier: 'endpoint',
    summary: 'Concise problem-first PRDs, ruthless scope cutting, repeatable playbooks/SOPs, and eliminating repetitive manual bottlenecks.',
    whyItExists:
      'Clear written specs prevent 3 weeks of building the wrong feature; SOPs let new hires match founder quality fast.',
    beforeItBroke:
      'Founder became the human router approving every tweet, refund, and deployment personally.',
    explorerNote:
      'Write a 1-page spec BEFORE writing code: Problem, User, Metric, Out-of-Scope, Risks.',
    engineerNote:
      'Score bets with Reach × Impact × Confidence / Effort — and track actual post-launch outcomes to calibrate estimation.',
    tags: ['prd', 'rice', 'sop', 'operations'],
    children: [],
    prerequisites: [],
    relatedIds: ['school-leadership'],
    resources: [],
  },

  // School 14: Hiring, Leadership & Founder OS
  {
    id: 'school-leadership',
    schoolId: 'leadership',
    parentId: null,
    title: 'Hiring, Leadership & Founder OS',
    shortTitle: 'Leadership & OS',
    tier: 'school',
    summary: 'Role scorecards, structured hiring, OKRs, async written culture, executive memos, conflict resolution, and first-principles decision models.',
    whyItExists:
      'No founder scales to a billion-dollar company alone — multiplying output through A-players and clear writing unlocks the final ceiling.',
    beforeItBroke:
      'Hiring on gut vibe, fuzzy ownership, and meeting-heavy chaos stalled velocity past 10 people.',
    explorerNote:
      'Reversible decisions (2-way doors) should be made fast; irreversible decisions (1-way doors) deserve calm inversion and data.',
    engineerNote:
      'Replace status meetings with concise written memos; run 1:1s strictly for growth, blockers, and honest two-way feedback.',
    tags: ['hiring', 'leadership', 'okrs', 'decisions', 'memos'],
    children: ['lead-hiring-okrs', 'lead-decisions'],
    prerequisites: ['school-program-mgmt'],
    relatedIds: ['school-strategy'],
    resources: [],
  },
  {
    id: 'lead-hiring-okrs',
    schoolId: 'leadership',
    parentId: 'school-leadership',
    title: 'Scorecards, Hiring, Onboarding & OKRs',
    shortTitle: 'Hiring & OKRs',
    tier: 'endpoint',
    summary: 'Defining measurable 90-day outcomes before interviewing, structured work samples, fast feedback, and crisp quarterly goals.',
    whyItExists:
      'A single wrong senior hire sets a small startup back 6 months.',
    beforeItBroke:
      'Copying Big-Tech whiteboard trivia missed pragmatic builders who actually ship.',
    explorerNote:
      'Hire people who raise the bar in craft AND write clearly.',
    engineerNote:
      'OKRs should align outcomes (e.g., D30 retention 18% → 30%), never disguise a task checklist.',
    tags: ['hiring', 'okrs', 'culture'],
    children: [],
    prerequisites: [],
    relatedIds: ['pm-product-ops'],
    resources: [],
  },
  {
    id: 'lead-decisions',
    schoolId: 'leadership',
    parentId: 'school-leadership',
    title: 'Founder OS: Mental Models, Writing & Energy',
    shortTitle: 'Decision Models',
    tier: 'endpoint',
    summary: 'First principles, inversion, expected value, 1-way vs. 2-way doors, deep-work blocks, and sustainable pace.',
    whyItExists:
      'Startups are marathons of decision quality under uncertainty and incomplete information.',
    beforeItBroke:
      'Busy-work dopamine (checking Slack/analytics 40×/day) replaced compounding creative work.',
    explorerNote:
      'Protect 3 hours every morning for your single highest-leverage needle-mover before reacting to the world.',
    engineerNote:
      'Keep a short decision journal (decision, reasoning, expected result, review date) to sharpen calibration over time.',
    tags: ['mental-models', 'writing', 'focus'],
    children: [],
    prerequisites: [],
    relatedIds: ['school-strategy'],
    resources: [],
  },
];
