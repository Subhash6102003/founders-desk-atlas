import { useEffect, useId, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Cpu,
  Database,
  Globe,
  Layers,
  RotateCcw,
  Server,
  Zap,
} from 'lucide-react';

interface ServiceNode {
  id: string;
  name: string;
  runtime: string;
  role: string;
  privateDns: string;
  region: string;
  kind: 'edge' | 'api' | 'redis' | 'queue' | 'db' | 'analytics';
  /** Percentage-like canvas coords inside virtual 920 x 430 workbench */
  x: number;
  y: number;
  ramMb: number;
  cpu: number;
  storageNote: string;
  whyExists: string;
  whatBreaks: string;
  envVars: { k: string; v: string }[];
  deployments: { sha: string; msg: string; status: 'SUCCESS' | 'ACTIVE'; time: string }[];
}

interface ServiceLink {
  from: string;
  to: string;
  protocol: string;
  color: string;
}

const CANVAS_W = 900;
const CANVAS_H = 460;
const CARD_W = 222;
const CARD_H = 102;

const INITIAL_SERVICES: ServiceNode[] = [
  {
    id: 'web',
    name: 'Web / Edge',
    runtime: 'Next.js + Vite',
    role: 'Public Domain · HTTPS',
    privateDns: 'app.foundersdesk.in',
    region: 'edge-global',
    kind: 'edge',
    x: 18,
    y: 176,
    ramMb: 256,
    cpu: 0.25,
    storageNote: 'Browser memory, cookies (HttpOnly), CDN static assets.',
    whyExists: 'Delivers fast UI, captures user clicks, and routes authenticated API requests safely over TLS 1.3.',
    whatBreaks: 'Users cannot interact with your product; static SEO pages lose crawlability without edge caching.',
    envVars: [
      { k: 'NEXT_PUBLIC_API_URL', v: 'https://api.foundersdesk.in' },
      { k: 'NEXT_PUBLIC_GA4_ID', v: 'G-DEMOXXXX' },
      { k: 'NEXT_PUBLIC_AMPLITUDE_KEY', v: 'amp_demo_pub_key' },
    ],
    deployments: [
      { sha: '9f4a21c', msg: 'feat: add railway canvas', status: 'ACTIVE', time: '2m ago' },
      { sha: '4d20e88', msg: 'fix: mobile topbar grid', status: 'SUCCESS', time: '1h ago' },
    ],
  },
  {
    id: 'api',
    name: 'API Service',
    runtime: 'Go / Node.js',
    role: '3 Replicas · Auth + Core',
    privateDns: 'api.railway.internal:8080',
    region: 'asia-south1',
    kind: 'api',
    x: 338,
    y: 176,
    ramMb: 512,
    cpu: 0.85,
    storageNote: 'Stateless CPU containers — zero durable data stored inside container disk.',
    whyExists: 'Enforces auth, ownership checks (blocks IDOR), validates inputs, hits Redis first, and commits ACID SQL.',
    whatBreaks: 'Every login, read, and write stops immediately. Never store user uploads or sessions only in container RAM.',
    envVars: [
      { k: 'DATABASE_URL', v: '${{Postgres.DATABASE_URL}}' },
      { k: 'REDIS_URL', v: '${{Redis.REDIS_URL}}' },
      { k: 'NODE_ENV', v: 'production' },
    ],
    deployments: [
      { sha: 'c81d44b', msg: 'perf: add Redis cache-aside', status: 'ACTIVE', time: '8m ago' },
      { sha: '2a11c9e', msg: 'sec: scope invoice owner_id', status: 'SUCCESS', time: '3h ago' },
    ],
  },
  {
    id: 'redis',
    name: 'Redis Cache',
    runtime: 'Redis 7 (RAM)',
    role: 'Cache + Rate Limiter',
    privateDns: 'redis.railway.internal:6379',
    region: 'asia-south1',
    kind: 'redis',
    x: 658,
    y: 26,
    ramMb: 128,
    cpu: 0.15,
    storageNote: 'In-memory hot keys with TTL + jitter; disposable acceleration layer.',
    whyExists: 'Serves 80%+ of repeated profile/catalog reads in <1 ms instead of slamming PostgreSQL SSD pages.',
    whatBreaks: 'Latency spikes 5×–10× and heavy read bursts hammer PostgreSQL CPU straight to 100%.',
    envVars: [
      { k: 'MAXMEMORY_POLICY', v: 'allkeys-lru' },
      { k: 'REDIS_PORT', v: '6379' },
    ],
    deployments: [{ sha: 'img-7.2', msg: 'redis:7.2-alpine healthy', status: 'ACTIVE', time: '4d ago' }],
  },
  {
    id: 'postgres',
    name: 'PostgreSQL 16',
    runtime: 'NVMe Volume · WAL',
    role: 'Primary Source of Truth',
    privateDns: 'postgres.railway.internal:5432',
    region: 'asia-south1',
    kind: 'db',
    x: 658,
    y: 176,
    ramMb: 1024,
    cpu: 0.55,
    storageNote: 'Durable 8 KB B+ Tree heap pages + sequential Write-Ahead Log (WAL) on SSD.',
    whyExists: 'Authoritative relational storage with ACID transactions so paid orders and user accounts never vanish.',
    whatBreaks: 'Total read/write outage unless a standby replica promotes cleanly. Always automate off-site backups!',
    envVars: [
      { k: 'POSTGRES_DB', v: 'foundersdesk' },
      { k: 'PGDATA', v: '/var/lib/postgresql/data/pgdata' },
    ],
    deployments: [{ sha: 'pg-16.4', msg: 'volume 4.2 GB · WAL synced', status: 'ACTIVE', time: '14d ago' }],
  },
  {
    id: 'worker',
    name: 'Async Worker',
    runtime: 'BullMQ / Queue',
    role: 'Emails · PDFs · Retries',
    privateDns: 'worker.railway.internal',
    region: 'asia-south1',
    kind: 'queue',
    x: 658,
    y: 330,
    ramMb: 192,
    cpu: 0.2,
    storageNote: 'Reads durable Redis/Kafka job queue; retries transient SMTP/webhook failures.',
    whyExists: 'Keeps checkout fast (~40 ms) by pushing slow 3-second emails, PDF invoices, and AI summaries off the API path.',
    whatBreaks: 'Users wait 5+ seconds per request or third-party email outages crash your checkout API.',
    envVars: [
      { k: 'QUEUE_URL', v: '${{Redis.REDIS_URL}}' },
      { k: 'DLQ_MAX_RETRIES', v: '5' },
    ],
    deployments: [{ sha: 'a77e12d', msg: 'feat: idempotent email worker', status: 'ACTIVE', time: '22m ago' }],
  },
  {
    id: 'analytics',
    name: 'Analytics',
    runtime: 'GA4 + Amplitude',
    role: 'Acquisition vs. Product',
    privateDns: 'events.internal → HTTPS',
    region: 'global-eu/us',
    kind: 'analytics',
    x: 338,
    y: 330,
    ramMb: 64,
    cpu: 0.1,
    storageNote: 'GA4 (free SEO/Ads attribution) + Amplitude (logged-in retention & cohorts).',
    whyExists: 'GA4 tells you WHERE traffic arrived from (Search, Ads, Reels); Amplitude tells you WHY logged-in builders stay or churn.',
    whatBreaks: 'Flying blind: spending money on ads that bring non-activating clicks, or losing users on step 2 silently.',
    envVars: [
      { k: 'GA4_MEASUREMENT_ID', v: 'G-DEMOXXXX' },
      { k: 'AMPLITUDE_API_KEY', v: 'amp_server_secret' },
      { k: 'CONSENT_MODE', v: 'dpdp-2025-required' },
    ],
    deployments: [{ sha: 'tax-v2', msg: 'shared event dictionary live', status: 'ACTIVE', time: '1h ago' }],
  },
];

const LINKS: ServiceLink[] = [
  { from: 'web', to: 'api', protocol: 'HTTPS / JWT', color: '#38bdf8' },
  { from: 'web', to: 'analytics', protocol: 'gtag / UTM', color: '#c084fc' },
  { from: 'api', to: 'redis', protocol: 'redis:// :6379', color: '#d4f25f' },
  { from: 'api', to: 'postgres', protocol: 'pg:// :5432', color: '#f87171' },
  { from: 'api', to: 'worker', protocol: 'enqueue job', color: '#fbbf24' },
  { from: 'worker', to: 'postgres', protocol: 'read order', color: '#fbbf24' },
  { from: 'api', to: 'analytics', protocol: 'track() event', color: '#c084fc' },
];

function ServiceIcon({ kind }: { kind: ServiceNode['kind'] }) {
  switch (kind) {
    case 'edge':
      return <Globe size={15} />;
    case 'api':
      return <Server size={15} />;
    case 'redis':
      return <Zap size={15} />;
    case 'db':
      return <Database size={15} />;
    case 'queue':
      return <Layers size={15} />;
    case 'analytics':
      return <BarChart3 size={15} />;
  }
}

export function RailwayBackendCanvas() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const dotId = `rw-dots-${uid}`;

  const [nodes, setNodes] = useState<ServiceNode[]>(INITIAL_SERVICES);
  const [selectedId, setSelectedId] = useState<string>('api');
  const [drawerTab, setDrawerTab] = useState<'arch' | 'deploys' | 'vars' | 'logs'>('arch');
  const [redisOnline, setRedisOnline] = useState(true);
  const [dbCrashed, setDbCrashed] = useState(false);
  const [trafficBurst, setTrafficBurst] = useState(false);
  const [copiedVar, setCopiedVar] = useState<string | null>(null);
  const [packetsPlaying, setPacketsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; offX: number; offY: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const activeNode = nodeMap.get(selectedId) ?? nodes[0];

  const metrics = useMemo(() => {
    const rps = trafficBurst ? 1420 : 142;
    let p95 = 24;
    let errRate = 0.02;
    let hitRate = redisOnline ? 94 : 0;
    if (!redisOnline) p95 += 58;
    if (trafficBurst) p95 += redisOnline ? 18 : 240;
    if (dbCrashed) {
      p95 = 820;
      errRate = redisOnline ? 34.5 : 98.4;
    }
    return { rps, p95, errRate, hitRate };
  }, [redisOnline, dbCrashed, trafficBurst]);

  const statusFor = (id: string): { label: string; color: string } => {
    if (id === 'redis' && !redisOnline) return { label: 'STOPPED', color: '#f59e0b' };
    if (id === 'postgres' && dbCrashed) return { label: 'CRASHED', color: '#ef4444' };
    if (id === 'api' && dbCrashed) return { label: 'DEGRADED', color: '#f59e0b' };
    if (id === 'api' && trafficBurst && !redisOnline) return { label: 'OVERLOAD', color: '#ef4444' };
    return { label: 'ONLINE', color: '#22c55e' };
  };

  const logLines = useMemo(() => {
    const lines = [
      `[INFO] edge -> GET /api/v1/users/42 · ${metrics.rps} req/s`,
      redisOnline
        ? `[HIT ] redis.railway.internal -> user:42:profile (${trafficBurst ? '1.2' : '0.4'}ms)`
        : `[WARN] redis unreachable -> falling back straight to postgres SSD!`,
      dbCrashed
        ? `[ERR ] postgres.railway.internal:5432 ECONNREFUSED — writes failing (503)!`
        : `[OK  ] postgres WAL flushed · B+ Tree index scan (${!redisOnline && trafficBurst ? '194ms' : '4.1ms'})`,
      `[JOB ] worker.internal -> order.paid email queued (retries: 0, DLQ: 0)`,
      `[EVNT] GA4 (UTM=youtube_reel) + Amplitude (node_mastered) emitted`,
    ];
    return lines;
  }, [metrics.rps, redisOnline, dbCrashed, trafficBurst]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>, node: ServiceNode) => {
    setSelectedId(node.id);
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;
    dragRef.current = { id: node.id, offX: px - node.x, offY: py - node.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    const nx = Math.max(8, Math.min(CANVAS_W - CARD_W - 8, (e.clientX - rect.left) * scaleX - drag.offX));
    const ny = Math.max(8, Math.min(CANVAS_H - CARD_H - 8, (e.clientY - rect.top) * scaleY - drag.offY));
    setNodes((prev) => prev.map((n) => (n.id === drag.id ? { ...n, x: nx, y: ny } : n)));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const copyEnv = async (k: string, v: string) => {
    try {
      await navigator.clipboard.writeText(`${k}=${v}`);
      setCopiedVar(k);
      window.setTimeout(() => setCopiedVar(null), 1500);
    } catch {
      setCopiedVar(null);
    }
  };

  return (
    <section className="railway-shell" aria-label="Railway-Style Interactive Backend Infrastructure Canvas">
      {/* Top Railway-style Environment Toolbar */}
      <header className="railway-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', minWidth: 0 }}>
          <span className="railway-env-pill">
            <span className="railway-dot" style={{ background: dbCrashed ? '#ef4444' : '#22c55e' }} />
            production
          </span>
          <span className="display" style={{ fontWeight: 700, fontSize: '0.96rem', color: '#f4f4f5' }}>
            foundersdesk-backend
          </span>
          <span className="mono tabular" style={{ fontSize: '0.72rem', color: '#9ca3af' }}>
            {nodes.filter((n) => statusFor(n.id).label === 'ONLINE').length}/{nodes.length} online · drag any service card
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`railway-ctrl-btn ${packetsPlaying ? 'active-warn' : ''}`}
            onClick={() => setPacketsPlaying((v) => !v)}
          >
            {packetsPlaying ? 'Pause Packets' : 'Play Packets'}
          </button>
          <button
            type="button"
            className={`railway-ctrl-btn ${trafficBurst ? 'active-warn' : ''}`}
            onClick={() => setTrafficBurst((v) => !v)}
          >
            <Activity size={13} /> {trafficBurst ? '10× Burst ON' : 'Traffic Burst'}
          </button>
          <button
            type="button"
            className={`railway-ctrl-btn ${!redisOnline ? 'active-warn' : ''}`}
            onClick={() => setRedisOnline((v) => !v)}
          >
            <Zap size={13} /> Redis: {redisOnline ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`railway-ctrl-btn ${dbCrashed ? 'active-bad' : ''}`}
            onClick={() => setDbCrashed((v) => !v)}
          >
            <Database size={13} /> {dbCrashed ? 'Restore DB' : 'Crash DB'}
          </button>
          <button
            type="button"
            className="railway-ctrl-btn"
            onClick={() => {
              setNodes(INITIAL_SERVICES);
              setRedisOnline(true);
              setDbCrashed(false);
              setTrafficBurst(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </header>

      {/* Live Model Telemetry Strip */}
      <div className="railway-metrics-strip mono tabular">
        <span><span style={{ color: '#9ca3af' }}>RPS (model):</span> <strong style={{ color: '#f4f4f5' }}>{metrics.rps}/s</strong></span>
        <span><span style={{ color: '#9ca3af' }}>p95 Latency:</span> <strong style={{ color: metrics.p95 > 120 ? '#f87171' : '#d4f25f' }}>{metrics.p95} ms</strong></span>
        <span><span style={{ color: '#9ca3af' }}>Cache Hit:</span> <strong style={{ color: metrics.hitRate > 0 ? '#d4f25f' : '#fbbf24' }}>{metrics.hitRate}%</strong></span>
        <span><span style={{ color: '#9ca3af' }}>Error Rate:</span> <strong style={{ color: metrics.errRate > 5 ? '#f87171' : '#4ade80' }}>{metrics.errRate}%</strong></span>
        <span style={{ marginLeft: 'auto', fontSize: '0.66rem', color: '#a1a1aa' }}>Simulated metrics &amp; logs</span>
      </div>

      {/* Main Split: Draggable Dot-Grid Canvas + Inspector Drawer */}
      <div className="railway-body">
        <div className="railway-canvas-scroll">
          <div
            ref={canvasRef}
            className="railway-canvas"
            style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* SVG Dot Grid + Dynamic Private Networking Bezier Cables */}
            <svg viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} className="railway-svg" aria-hidden="true">
              <defs>
                <pattern id={dotId} width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.2" fill="#2a2f3a" />
                </pattern>
              </defs>
              <rect width={CANVAS_W} height={CANVAS_H} fill={`url(#${dotId})`} />

              {LINKS.map((lnk) => {
                const a = nodeMap.get(lnk.from);
                const b = nodeMap.get(lnk.to);
                if (!a || !b) return null;

                const isDown = (lnk.to === 'redis' && !redisOnline) || (lnk.to === 'postgres' && dbCrashed);
                const isSelectedLink = lnk.from === selectedId || lnk.to === selectedId;

                const ax = a.x + CARD_W / 2;
                const ay = a.y + CARD_H / 2;
                const bx = b.x + CARD_W / 2;
                const by = b.y + CARD_H / 2;

                // Connect cleanly side-to-side or top-to-bottom depending on delta
                const horizontal = Math.abs(bx - ax) >= Math.abs(by - ay);
                const sx = horizontal ? (bx >= ax ? a.x + CARD_W : a.x) : ax;
                const sy = horizontal ? ay : by >= ay ? a.y + CARD_H : a.y;
                const ex = horizontal ? (bx >= ax ? b.x : b.x + CARD_W) : bx;
                const ey = horizontal ? by : by >= ay ? b.y : b.y + CARD_H;

                const c1x = horizontal ? (sx + ex) / 2 : sx;
                const c1y = horizontal ? sy : (sy + ey) / 2;
                const c2x = horizontal ? (sx + ex) / 2 : ex;
                const c2y = horizontal ? ey : (sy + ey) / 2;

                const d = `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`;
                const mx = (sx + ex) / 2;
                const my = (sy + ey) / 2;
                const pillW = Math.max(54, lnk.protocol.length * 5.8 + 12);

                return (
                  <g key={`${lnk.from}-${lnk.to}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke={isDown ? '#ef4444' : isSelectedLink ? lnk.color : 'rgba(148,163,184,0.34)'}
                      strokeWidth={isSelectedLink ? 2.6 : 1.7}
                      strokeDasharray={isDown ? '5 5' : undefined}
                    />
                    {!isDown && packetsPlaying && !reducedMotion && (
                      <circle r="4" fill={lnk.color}>
                        <animateMotion
                          dur={trafficBurst ? '0.85s' : '1.9s'}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    )}
                    <rect
                      x={mx - pillW / 2}
                      y={my - 8}
                      width={pillW}
                      height={16}
                      rx={8}
                      fill="#0f1115"
                      stroke={isDown ? '#ef4444' : isSelectedLink ? lnk.color : '#2f3542'}
                      strokeWidth={0.9}
                    />
                    <text
                      x={mx}
                      y={my + 3}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="8.2"
                      fill={isDown ? '#fca5a5' : isSelectedLink ? '#f8fafc' : '#94a3b8'}
                    >
                      {isDown ? 'DOWN' : lnk.protocol}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Draggable Railway Service Cards */}
            {nodes.map((n) => {
              const st = statusFor(n.id);
              const isSel = n.id === selectedId;
              return (
                <div
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  onPointerDown={(e) => handlePointerDown(e, n)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(n.id);
                    }
                  }}
                  className={`railway-node-card ${isSel ? 'selected' : ''}`}
                  style={{
                    left: `${(n.x / CANVAS_W) * 100}%`,
                    top: `${(n.y / CANVAS_H) * 100}%`,
                    width: `${(CARD_W / CANVAS_W) * 100}%`,
                    height: `${(CARD_H / CANVAS_H) * 100}%`,
                  }}
                  aria-label={`${n.name} (${st.label}) — click to inspect or drag to reposition`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#f4f4f5', minWidth: 0 }}>
                      <ServiceIcon kind={n.kind} />
                      <strong className="railway-node-title">{n.name}</strong>
                    </span>
                    <span className="railway-dot" style={{ background: st.color }} title={st.label} />
                  </div>
                  <div className="mono railway-node-sub">{n.runtime}</div>
                  <div className="mono railway-node-meta">
                    <span style={{ color: st.color, fontWeight: 700 }}>{st.label}</span>
                    <span className="tabular">{n.ramMb} MB</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Service Inspector Drawer */}
        <aside className="railway-drawer" aria-label="Service Inspector">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f4f4f5', minWidth: 0 }}>
              <ServiceIcon kind={activeNode.kind} />
              <div style={{ minWidth: 0 }}>
                <div className="display" style={{ fontWeight: 700, fontSize: '0.96rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {activeNode.name}
                </div>
                <div className="mono" style={{ fontSize: '0.67rem', color: '#94a3b8' }}>
                  {activeNode.privateDns}
                </div>
              </div>
            </div>
            <span className="mono" style={{ fontSize: '0.64rem', padding: '2px 7px', borderRadius: '99px', background: 'rgba(255,255,255,0.08)', color: statusFor(activeNode.id).color }}>
              {statusFor(activeNode.id).label}
            </span>
          </div>

          <div className="railway-drawer-tabs" role="tablist">
            {(
              [
                ['arch', 'Arch'],
                ['deploys', 'Deploys'],
                ['vars', 'Variables'],
                ['logs', 'Logs'],
              ] as const
            ).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={drawerTab === id}
                className={`railway-tab ${drawerTab === id ? 'active' : ''}`}
                onClick={() => setDrawerTab(id)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px', fontSize: '0.8rem', color: '#cbd5e1' }}>
            {drawerTab === 'arch' && (
              <>
                <div className="railway-info-box">
                  <div className="mono railway-label">WHERE DATA LIVES</div>
                  <p>{activeNode.storageNote}</p>
                </div>
                <div className="railway-info-box" style={{ borderLeft: '3px solid #d4f25f' }}>
                  <div className="mono railway-label" style={{ color: '#d4f25f' }}>WHY THIS SERVICE EXISTS</div>
                  <p>{activeNode.whyExists}</p>
                </div>
                <div className="railway-info-box" style={{ borderLeft: '3px solid #f87171' }}>
                  <div className="mono railway-label" style={{ color: '#fca5a5' }}>WHAT BREAKS IF REMOVED</div>
                  <p>{activeNode.whatBreaks}</p>
                </div>
                <div className="mono" style={{ fontSize: '0.68rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Cpu size={12} /> Region: {activeNode.region} · {activeNode.role}
                </div>
              </>
            )}

            {drawerTab === 'deploys' &&
              activeNode.deployments.map((d) => (
                <div key={d.sha} className="railway-info-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div>
                    <div style={{ color: '#f4f4f5', fontWeight: 600 }}>{d.msg}</div>
                    <div className="mono" style={{ fontSize: '0.66rem', color: '#94a3b8' }}>
                      {d.sha} · {d.time}
                    </div>
                  </div>
                  <span className="mono" style={{ fontSize: '0.62rem', color: '#4ade80' }}>{d.status}</span>
                </div>
              ))}

            {drawerTab === 'vars' &&
              activeNode.envVars.map((v) => (
                <div key={v.k} className="railway-info-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                  <div className="mono" style={{ minWidth: 0, overflowWrap: 'anywhere', fontSize: '0.68rem' }}>
                    <div style={{ color: '#d4f25f' }}>{v.k}</div>
                    <div style={{ color: '#94a3b8' }}>{v.v}</div>
                  </div>
                  <button
                    type="button"
                    className="railway-ctrl-btn"
                    style={{ flexShrink: 0, padding: '4px 6px' }}
                    onClick={() => copyEnv(v.k, v.v)}
                    aria-label={`Copy ${v.k}`}
                  >
                    {copiedVar === v.k ? <Check size={12} /> : <Copy size={12} />}
                  </button>
                </div>
              ))}

            {drawerTab === 'logs' && (
              <div className="railway-info-box mono" style={{ fontSize: '0.68rem', lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {logLines.map((ln) => (
                  <div
                    key={ln}
                    style={{
                      color: ln.startsWith('[ERR') ? '#fca5a5' : ln.startsWith('[WARN') ? '#fcd34d' : ln.startsWith('[HIT') ? '#d4f25f' : '#cbd5e1',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {ln}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
