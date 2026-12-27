import { EXTRA_WORKFLOWS } from './extraWorkflows.ts';

export type WorkflowId =
  | 'system-api'
  | 'k8s-request'
  | 'dbms-sql'
  | 'web-eventloop'
  | 'security-auth'
  | 'ai-rag'
  | 'git-cicd'
  | 'business-funnel'
  | 'program-launch'
  | 'dsa-memory'
  | 'java-wora-jvm'
  | 'cpu-cache-pipeline'
  | 'process-thread-go'
  | 'compiler-ast'
  | 'dsa-hash-bloom'
  | 'dsa-heap-btree'
  | 'dsa-graph-bfs'
  | 'cap-raft-consensus'
  | 'rate-limiter-bucket'
  | 'tls-handshake'
  | 'unit-econ-ledger'
  | 'sales-discovery-loop';

export type NodeZone =
  | 'USER'
  | 'EDGE'
  | 'SERVER'
  | 'CACHE'
  | 'QUEUE'
  | 'DB'
  | 'AI'
  | 'RESPONSE';

export interface WorkflowNode {
  id: string;
  label: string;
  sublabel: string;
  zone: NodeZone;
  /** X/Y coordinates inside 960 x 300 SVG viewBox */
  x: number;
  y: number;
  storageType: string;
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface WorkflowStep {
  nodeId: string;
  fromNodeId?: string;
  title: string;
  latencyMs: number;
  explanation: string;
  whyHere: string;
  payload: string;
  statusTag?: string;
}

export interface WorkflowScenario {
  id: string;
  label: string;
  badge: string;
  summary: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  steps: WorkflowStep[];
}

export interface WorkflowDef {
  id: WorkflowId;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  scenarios: WorkflowScenario[];
}

export const WORKFLOWS: WorkflowDef[] = [
  {
    id: 'system-api',
    title: 'System Design: Complete API Request Lifecycle',
    shortTitle: 'API → Cache → DB',
    category: 'System Design',
    description:
      'Trace where data lives and how a real API call travels from the user’s device through DNS, Edge Proxy, Load Balancer, App Server, Redis Cache, PostgreSQL DB — and back.',
    scenarios: [
      {
        id: 'cache-hit',
        label: 'GET Profile (Cache HIT)',
        badge: '14 ms · Fast',
        summary: 'Hot read served straight out of Redis RAM — PostgreSQL never even wakes up.',
        nodes: [
          { id: 'user', label: 'User Device', sublabel: 'Browser / App', zone: 'USER', x: 92, y: 122, storageType: 'Local RAM / Browser' },
          { id: 'dns', label: 'DNS & CDN', sublabel: 'Edge Lookup', zone: 'EDGE', x: 282, y: 64, storageType: 'Global Edge Cache' },
          { id: 'lb', label: 'Load Balancer', sublabel: 'TLS + Routing', zone: 'EDGE', x: 475, y: 122, storageType: 'Stateless L7' },
          { id: 'api', label: 'App Server', sublabel: 'Node / Go / Java', zone: 'SERVER', x: 665, y: 122, storageType: 'Stateless CPU' },
          { id: 'redis', label: 'Redis Cache', sublabel: 'Hot Key RAM', zone: 'CACHE', x: 855, y: 64, storageType: 'In-Memory RAM' },
          { id: 'db', label: 'PostgreSQL', sublabel: 'Disk Storage', zone: 'DB', x: 855, y: 196, storageType: 'SSD Disk + WAL' },
          { id: 'resp', label: 'User Screen', sublabel: 'JSON Rendered', zone: 'RESPONSE', x: 380, y: 236, storageType: 'Client State' },
        ],
        edges: [
          { from: 'user', to: 'dns', label: '1. DNS' },
          { from: 'dns', to: 'lb', label: 'IP + TLS' },
          { from: 'lb', to: 'api', label: 'HTTP/2' },
          { from: 'api', to: 'redis', label: 'GET key' },
          { from: 'redis', to: 'api', label: 'HIT', dashed: true },
          { from: 'api', to: 'db', label: 'skip', dashed: true },
          { from: 'api', to: 'resp', label: '200 JSON', dashed: true },
          { from: 'resp', to: 'user', label: 'Render', dashed: true },
        ],
        steps: [
          { nodeId: 'user', title: 'User taps "Open Profile"', latencyMs: 0, explanation: 'App builds an HTTPS GET request with session cookie/token attached.', whyHere: 'Every distributed journey starts at an unreliable client network.', payload: `GET /api/v1/users/42 HTTP/2\nHost: api.foundersdesk.in\nAuthorization: Bearer <short-jwt>` },
          { nodeId: 'dns', fromNodeId: 'user', title: 'DNS resolves domain → Edge IP', latencyMs: 6, explanation: 'Browser checks local DNS cache, then resolver finds nearest edge Anycast IP.', whyHere: 'Humans remember names; routers route numeric IPs.', payload: `QUERY: api.foundersdesk.in\nANSWER: 104.21.48.92 (TTL 300s)` },
          { nodeId: 'lb', fromNodeId: 'dns', title: 'Load Balancer terminates TLS & picks Server', latencyMs: 4, explanation: 'Terminates TLS 1.3 once at the edge, checks health probes, and forwards to a healthy App Server.', whyHere: 'Prevents single-server overload and keeps backend certs simple.', payload: `TLS 1.3 OK -> Round-Robin Pick: api-pod-02 (CPU 31%)` },
          { nodeId: 'api', fromNodeId: 'lb', title: 'App Server validates auth & checks Redis first', latencyMs: 2, explanation: 'Cache-Aside pattern: server checks fast RAM cache before touching disk database.', whyHere: '80% of reads hit 20% of hot profiles.', payload: `const key = "user:42:profile";\nconst hit = await redis.get(key);` },
          { nodeId: 'redis', fromNodeId: 'api', title: 'Redis CACHE HIT (0.4 ms RAM!)', latencyMs: 1, statusTag: 'HIT', explanation: 'Value found right in memory! PostgreSQL receives 0 load for this request.', whyHere: 'RAM lookup is ~50–100× faster than random disk I/O.', payload: `REDIS GET user:42:profile -> FOUND\n{"id":42,"name":"Aarav","streak":18}` },
          { nodeId: 'resp', fromNodeId: 'api', title: 'Response streams back (200 OK)', latencyMs: 1, statusTag: '200 OK', explanation: 'JSON response compresses (Brotli/gzip) and streams back over the open connection.', whyHere: 'Zero redundant DB work keeps p95 razor-low under traffic spikes.', payload: `HTTP/2 200 OK\nX-Cache: HIT | X-Latency: 14ms` },
          { nodeId: 'user', fromNodeId: 'resp', title: 'User Device paints Profile UI', latencyMs: 0, explanation: 'Client updates state and paints pixels on the user’s device in 14 ms total!', whyHere: 'Closing the full loop proves speed the user actually feels.', payload: `Rendered <Profile name="Aarav" streak={18} />` },
        ],
      },
      {
        id: 'cache-miss',
        label: 'GET Profile (Cache MISS → DB)',
        badge: '62 ms · Fill',
        summary: 'Key expired or cold — falls through to PostgreSQL B+ Tree on SSD, then warms Redis for the next 1,000 callers.',
        nodes: [
          { id: 'user', label: 'User Device', sublabel: 'Browser / App', zone: 'USER', x: 95, y: 115, storageType: 'Local RAM' },
          { id: 'lb', label: 'Load Balancer', sublabel: 'Edge TLS', zone: 'EDGE', x: 270, y: 115, storageType: 'Stateless L7' },
          { id: 'api', label: 'App Server', sublabel: 'Business Logic', zone: 'SERVER', x: 455, y: 115, storageType: 'Stateless CPU' },
          { id: 'redis', label: 'Redis Cache', sublabel: 'RAM Check', zone: 'CACHE', x: 645, y: 65, storageType: 'In-Memory RAM' },
          { id: 'db', label: 'PostgreSQL', sublabel: 'B+ Tree + Disk', zone: 'DB', x: 645, y: 190, storageType: 'SSD Pages + WAL' },
          { id: 'resp', label: 'User Screen', sublabel: 'JSON Returned', zone: 'RESPONSE', x: 840, y: 115, storageType: 'Client State' },
        ],
        edges: [
          { from: 'user', to: 'lb', label: 'HTTPS' },
          { from: 'lb', to: 'api', label: 'Forward' },
          { from: 'api', to: 'redis', label: 'GET key' },
          { from: 'redis', to: 'api', label: 'MISS', dashed: true },
          { from: 'api', to: 'db', label: 'SELECT' },
          { from: 'db', to: 'redis', label: 'Warm TTL', dashed: true },
          { from: 'api', to: 'resp', label: '200 OK', dashed: true },
        ],
        steps: [
          { nodeId: 'user', title: 'Request leaves User Device', latencyMs: 0, explanation: 'User opens a freshly created or expired profile.', whyHere: 'Cold keys happen after deploys, TTL expiry, or brand-new users.', payload: `GET /api/v1/users/99` },
          { nodeId: 'lb', fromNodeId: 'user', title: 'Edge LB routes request', latencyMs: 9, explanation: 'Routes over keep-alive internal connection pool to App Server.', whyHere: 'Avoids repeating TCP/TLS handshake internally.', payload: `Forward -> api-pod-01` },
          { nodeId: 'api', fromNodeId: 'lb', title: 'App Server queries Redis', latencyMs: 2, explanation: 'Checks fast RAM cache first.', whyHere: 'Cache-Aside keeps DB safe.', payload: `GET user:99:profile` },
          { nodeId: 'redis', fromNodeId: 'api', title: 'Redis returns NULL (MISS)', latencyMs: 1, statusTag: 'MISS', explanation: 'Key not in RAM. Server falls back to authoritative disk DB.', whyHere: 'Cache is disposable acceleration; DB is the source of truth.', payload: `(nil) — Cache MISS` },
          { nodeId: 'db', fromNodeId: 'api', title: 'PostgreSQL B+ Tree lookup on SSD', latencyMs: 44, statusTag: 'DISK I/O', explanation: 'Executes indexed primary-key lookup in ~3 page reads + MVCC visibility check.', whyHere: 'Durable storage guarantees data survives crashes and reboots.', payload: `SELECT id, name FROM users WHERE id = 99;\nIndex Scan using users_pkey (44ms cold page)` },
          { nodeId: 'redis', fromNodeId: 'db', title: 'Warm Redis with TTL + jitter', latencyMs: 2, explanation: 'Writes fetched JSON into Redis with `EX 300` (+ random jitter to avoid thundering herd).', whyHere: 'Next 1,000 requests become 14 ms Cache HITs.', payload: `SET user:99:profile '{...}' EX 317` },
          { nodeId: 'resp', fromNodeId: 'api', title: 'Return 200 OK to User Device', latencyMs: 4, statusTag: '200 OK', explanation: 'Full round-trip finishes in 62 ms with warm cache primed.', whyHere: 'Honest latency tracking shows the real cost of misses.', payload: `HTTP/2 200 OK | X-Cache: MISS | 62ms` },
        ],
      },
      {
        id: 'async-write',
        label: 'POST Order (Queue + DB Write)',
        badge: '41 ms · Safe',
        summary: 'Durable ACID write + Idempotency Key commits first; slow email/receipt jobs go asynchronously through a Queue so the user never waits.',
        nodes: [
          { id: 'user', label: 'User Device', sublabel: 'Taps Pay', zone: 'USER', x: 90, y: 120, storageType: 'Mobile/Web' },
          { id: 'gw', label: 'API Gateway', sublabel: 'Auth + Limit', zone: 'EDGE', x: 265, y: 120, storageType: 'Edge Policy' },
          { id: 'api', label: 'Order API', sublabel: 'Idempotent Tx', zone: 'SERVER', x: 450, y: 120, storageType: 'Stateless CPU' },
          { id: 'db', label: 'PostgreSQL', sublabel: 'ACID + WAL', zone: 'DB', x: 645, y: 65, storageType: 'SSD + WAL' },
          { id: 'q', label: 'Queue / Kafka', sublabel: 'Event Topic', zone: 'QUEUE', x: 645, y: 185, storageType: 'Durable Log' },
          { id: 'worker', label: 'Email Worker', sublabel: 'Async Job', zone: 'SERVER', x: 840, y: 185, storageType: 'Bg Worker' },
        ],
        edges: [
          { from: 'user', to: 'gw', label: 'POST + Key' },
          { from: 'gw', to: 'api', label: 'Verified' },
          { from: 'api', to: 'db', label: 'BEGIN/COMMIT' },
          { from: 'api', to: 'q', label: 'Publish' },
          { from: 'q', to: 'worker', label: 'Consume', dashed: true },
        ],
        steps: [
          { nodeId: 'user', title: 'User submits Payment', latencyMs: 0, explanation: 'Client attaches unique `Idempotency-Key` so double-tapping cannot charge twice.', whyHere: 'Networks drop ACKs; retries must be safe.', payload: `POST /orders\nIdempotency-Key: ord_9f8a1\n{"plan":"cohort-01","amount_paise":199900}` },
          { nodeId: 'gw', fromNodeId: 'user', title: 'API Gateway validates JWT & Rate Limit', latencyMs: 8, explanation: 'Rejects abusive bursts (HTTP 429) before hitting backend servers.', whyHere: 'Centralized guardrails protect every microservice equally.', payload: `JWT valid (user_42) | Token bucket: 19/20 left` },
          { nodeId: 'api', fromNodeId: 'gw', title: 'Order API runs atomic DB transaction', latencyMs: 5, explanation: 'Uses integer minor units (`199900` paise — never float!) inside SQL transaction.', whyHere: 'Money never allows floating-point drift or partial writes.', payload: `INSERT INTO orders (id, amount_paise, idem_key)\nVALUES (..., 199900, 'ord_9f8a1');` },
          { nodeId: 'db', fromNodeId: 'api', title: 'WAL fsync & ACID COMMIT on Disk', latencyMs: 22, statusTag: 'DURABLE', explanation: 'Write-Ahead Log flushes sequentially to SSD before returning success.', whyHere: 'Even if power fails 1 ms later, the paid order survives recovery.', payload: `WAL LSN 0/4F28A1 flushed -> COMMIT OK` },
          { nodeId: 'q', fromNodeId: 'api', title: 'Publish `order.paid` event to Queue', latencyMs: 6, statusTag: '201 CREATED', explanation: 'API immediately returns 201 to User Device while slow emails/PDFs wait in Queue.', whyHere: 'User never waits 5 seconds for an SMTP server.', payload: `TOPIC: order.paid -> {"orderId":"ord_9f8a1"}` },
          { nodeId: 'worker', fromNodeId: 'q', title: 'Background Worker sends receipt', latencyMs: 0, statusTag: 'ASYNC', explanation: 'Retries on transient SMTP failure; dead-letter queue (DLQ) catches poison messages.', whyHere: 'Decouples flaky third-party APIs from core checkout uptime.', payload: `Sent receipt PDF -> ACK offset 4102` },
        ],
      },
    ],
  },
  {
    id: 'k8s-request',
    title: 'Kubernetes: Live Traffic & Crash Self-Healing',
    shortTitle: 'K8s Request & Heal',
    category: 'Kubernetes',
    description: 'Watch how a request enters Ingress → Service → healthy Pod, and how Control Plane + etcd + Scheduler heal a crashed worker node.',
    scenarios: [
      {
        id: 'pod-heal',
        label: 'Pod Crash → Self-Heal Loop',
        badge: 'Auto-Recover',
        summary: 'When a container OOMKills, Kubelet detects it, Service drops traffic immediately, and Scheduler spawns a fresh healthy Pod.',
        nodes: [
          { id: 'crash', label: 'Pod-02 CRASH', sublabel: 'Exit 137 OOM', zone: 'SERVER', x: 110, y: 185, storageType: 'Worker Node 1' },
          { id: 'kubelet', label: 'Kubelet Agent', sublabel: 'Node Reporter', zone: 'SERVER', x: 290, y: 185, storageType: 'Node Daemon' },
          { id: 'apiserver', label: 'API Server', sublabel: 'Control Hub', zone: 'EDGE', x: 470, y: 80, storageType: 'Control Plane' },
          { id: 'etcd', label: 'etcd (Raft)', sublabel: 'Desired = 3', zone: 'DB', x: 660, y: 80, storageType: 'Quorum KV Store' },
          { id: 'sched', label: 'Scheduler', sublabel: 'Score Nodes', zone: 'SERVER', x: 660, y: 185, storageType: 'Control Plane' },
          { id: 'newpod', label: 'New Pod-04', sublabel: 'Ready Probe OK', zone: 'RESPONSE', x: 845, y: 185, storageType: 'Worker Node 2' },
        ],
        edges: [
          { from: 'crash', to: 'kubelet', label: 'Probe fail' },
          { from: 'kubelet', to: 'apiserver', label: 'Report' },
          { from: 'apiserver', to: 'etcd', label: 'Diff state' },
          { from: 'apiserver', to: 'sched', label: 'Schedule' },
          { from: 'sched', to: 'newpod', label: 'Bind Pod' },
        ],
        steps: [
          { nodeId: 'crash', title: 'Pod-02 hits OOMKilled (Exit 137)', latencyMs: 0, statusTag: 'CRASH', explanation: 'Container exceeded `limits.memory: 512Mi`; Linux kernel sent SIGKILL.', whyHere: 'Real workloads leak memory or spike unexpectedly.', payload: `State: Terminated | Reason: OOMKilled | ExitCode: 137` },
          { nodeId: 'kubelet', fromNodeId: 'crash', title: 'Kubelet detects failure & drops Ready', latencyMs: 50, explanation: 'Service stops routing traffic to Pod-02 immediately so users see zero 502s.', whyHere: 'Decoupling Readiness from Liveness protects live traffic.', payload: `Endpoints updated: removed 10.244.1.8` },
          { nodeId: 'apiserver', fromNodeId: 'kubelet', title: 'API Server receives Node status', latencyMs: 12, explanation: 'Every component talks ONLY to `kube-apiserver`, never directly to `etcd`.', whyHere: 'Central hub enforces RBAC, admission checks & audit logs.', payload: `PATCH /api/v1/pods/api-02/status` },
          { nodeId: 'etcd', fromNodeId: 'apiserver', title: 'etcd confirms Desired (3) ≠ Actual (2)', latencyMs: 8, statusTag: 'DRIFT', explanation: 'Raft consensus confirms authoritative cluster truth is short by 1 replica.', whyHere: 'Split-brain cannot occur even if one control node fails.', payload: `deployment/api: desired=3, running=2` },
          { nodeId: 'sched', fromNodeId: 'apiserver', title: 'Scheduler places replacement on Node 2', latencyMs: 15, explanation: 'Filters nodes with free RAM/CPU, scores balance, binds new Pod spec.', whyHere: 'Declarative loop replaces manual 2 AM SSH restarts.', payload: `Bound api-04 -> worker-node-2 (68% free RAM)` },
          { nodeId: 'newpod', fromNodeId: 'sched', title: 'New Pod-04 passes readinessProbe', latencyMs: 1200, statusTag: 'HEALTHY', explanation: 'Service re-adds Pod-04 IP to ClusterIP load-balancer pool. Fleet back at 3/3!', whyHere: 'Self-healing runs continuously without paging humans.', payload: `READY 1/1 | Active endpoints: 3/3` },
        ],
      },
    ],
  },
  {
    id: 'dbms-sql',
    title: 'DBMS: SQL Query & WAL Transaction Pipeline',
    shortTitle: 'SQL → B+ Tree → Disk',
    category: 'Databases',
    description: 'Trace how SQL travels from text string to Parser, Cost-Based Planner, Executor, Buffer Pool RAM, B+ Tree Index, Heap Pages, and WAL.',
    scenarios: [
      {
        id: 'index-scan',
        label: 'Indexed SELECT (0.4 ms)',
        badge: '3 Page I/Os',
        summary: 'B+ Tree jumps straight to the matching 8 KB heap page instead of scanning 50,000 pages.',
        nodes: [
          { id: 'sql', label: 'SQL Query', sublabel: 'Client Wire', zone: 'USER', x: 95, y: 120, storageType: 'TCP Socket' },
          { id: 'parser', label: 'Parser', sublabel: 'Syntax AST', zone: 'SERVER', x: 260, y: 120, storageType: 'Backend RAM' },
          { id: 'planner', label: 'Planner / Opt', sublabel: 'Stats Cost', zone: 'SERVER', x: 430, y: 120, storageType: 'Catalog Stats' },
          { id: 'buf', label: 'Buffer Pool', sublabel: '8 KB Cache', zone: 'CACHE', x: 610, y: 65, storageType: 'Shared RAM' },
          { id: 'btree', label: 'B+ Tree Index', sublabel: '3 Hops Deep', zone: 'DB', x: 610, y: 185, storageType: 'SSD Pages' },
          { id: 'out', label: 'Rows Result', sublabel: 'MVCC Filtered', zone: 'RESPONSE', x: 825, y: 120, storageType: 'Client Cursor' },
        ],
        edges: [
          { from: 'sql', to: 'parser', label: 'text' },
          { from: 'parser', to: 'planner', label: 'AST' },
          { from: 'planner', to: 'buf', label: 'Plan' },
          { from: 'buf', to: 'btree', label: 'Miss→Read' },
          { from: 'btree', to: 'out', label: 'Tuples', dashed: true },
        ],
        steps: [
          { nodeId: 'sql', title: 'Client sends SQL string', latencyMs: 0, explanation: 'Declarative query states WHAT data is wanted, not HOW to fetch it.', whyHere: 'Decouples app code from physical disk layout.', payload: `SELECT name FROM users WHERE email = 'a@fd.in';` },
          { nodeId: 'parser', fromNodeId: 'sql', title: 'Parser validates grammar → AST', latencyMs: 0.1, explanation: 'Checks syntax and verifies table/column names exist.', whyHere: 'Rejects malformed SQL before touching any memory pages.', payload: `SelectStmt(cols=[name], table=users, where=email)` },
          { nodeId: 'planner', fromNodeId: 'parser', title: 'Cost-Based Planner picks B+ Tree', latencyMs: 0.1, statusTag: 'INDEX PLAN', explanation: 'Uses histogram stats to compare Seq Scan (48,000 pages) vs Index Scan (3 pages).', whyHere: 'Right plan choice yields 100×–1,000× speedups.', payload: `Index Scan using users_email_idx (cost=0.43..8.45)` },
          { nodeId: 'buf', fromNodeId: 'planner', title: 'Check shared_buffers RAM Pool', latencyMs: 0.05, explanation: 'Hot index root & internal pages almost always reside in RAM.', whyHere: 'Minimizes expensive SSD reads.', payload: `shared_buffers HIT: root + internal pages` },
          { nodeId: 'btree', fromNodeId: 'buf', title: 'Leaf node returns TID pointer → Heap Page', latencyMs: 0.15, explanation: 'Reads matching tuple, verifies MVCC `xmin/xmax` transaction visibility.', whyHere: 'Readers never block writers in PostgreSQL MVCC.', payload: `TID (page 412, slot 7) -> visible to snapshot` },
          { nodeId: 'out', fromNodeId: 'btree', title: 'Stream matching row back', latencyMs: 0, statusTag: '0.4 ms', explanation: 'Returns clean row over TCP wire to app server.', whyHere: 'Done in 3 page reads instead of 48,000!', payload: `[{ "name": "Aarav Mehta" }]` },
        ],
      },
    ],
  },
  {
    id: 'ai-rag',
    title: 'GenAI & RAG: From User Question to Cited Answer',
    shortTitle: 'AI / RAG Pipeline',
    category: 'Data & AI',
    description: 'Watch how a question is tokenized, embedded into vectors, matched via Hybrid Search (BM25 + Vector DB), reranked, grounded, and evaluated.',
    scenarios: [
      {
        id: 'grounded-rag',
        label: 'Grounded RAG + Citations',
        badge: 'Anti-Hallucination',
        summary: 'Private docs never require retraining daily — hybrid search retrieves cited passages before the LLM writes a single token.',
        nodes: [
          { id: 'u', label: 'User Question', sublabel: 'Plain Text', zone: 'USER', x: 90, y: 120, storageType: 'Prompt Input' },
          { id: 'tok', label: 'Tokenizer & Embed', sublabel: 'Dense Vector', zone: 'AI', x: 285, y: 120, storageType: 'GPU Model' },
          { id: 'vdb', label: 'Hybrid Search', sublabel: 'BM25 + Vector', zone: 'DB', x: 480, y: 68, storageType: 'Vector DB' },
          { id: 'rr', label: 'Reranker', sublabel: 'Top-K Filter', zone: 'AI', x: 480, y: 202, storageType: 'Cross-Encoder' },
          { id: 'llm', label: 'LLM Context', sublabel: 'QKV Attention', zone: 'AI', x: 675, y: 120, storageType: 'GPU Inference' },
          { id: 'ans', label: 'Cited Answer', sublabel: '[S1] [S2] Verify', zone: 'RESPONSE', x: 862, y: 120, storageType: 'User Screen' },
        ],
        edges: [
          { from: 'u', to: 'tok', label: 'text' },
          { from: 'tok', to: 'vdb', label: 'vector' },
          { from: 'vdb', to: 'rr', label: 'top 20' },
          { from: 'rr', to: 'llm', label: 'top 4' },
          { from: 'llm', to: 'ans', label: 'tokens', dashed: true },
        ],
        steps: [
          { nodeId: 'u', title: 'User asks private domain question', latencyMs: 0, explanation: 'Query needs fresh, exact facts from internal documentation.', whyHere: 'Base LLM weights never saw private live company docs.', payload: `"What is our Cohort 01 refund rule?"` },
          { nodeId: 'tok', fromNodeId: 'u', title: 'Embed query into dense semantic vector', latencyMs: 45, explanation: 'Model converts meaning into e.g. 1,536 floating-point numbers.', whyHere: 'Enables semantic match even when wording differs.', payload: `[0.021, -0.448, 0.193, ... 1536 dims]` },
          { nodeId: 'vdb', fromNodeId: 'tok', title: 'Hybrid Search (BM25 + HNSW Vector) with ACLs', latencyMs: 32, explanation: 'Combines exact keyword match + cosine similarity filtered strictly by user permission!', whyHere: 'Vector-only misses exact SKUs/codes; missing ACL leaks other users’ docs.', payload: `Retrieved 20 candidate chunks (user_role filtered)` },
          { nodeId: 'rr', fromNodeId: 'vdb', title: 'Cross-Encoder reranks 20 → top 4', latencyMs: 95, explanation: 'Scores exact question-passage pairs deeply to drop noisy distractors.', whyHere: 'Saves context tokens and cuts hallucination drastically.', payload: `[S1] Refund Policy p.3 (0.94)\n[S2] FAQ §4 (0.87)` },
          { nodeId: 'llm', fromNodeId: 'rr', title: 'Self-Attention generates grounded tokens', latencyMs: 620, statusTag: 'LLM', explanation: 'System instruction forces inline citations or `INSUFFICIENT_EVIDENCE`.', whyHere: 'Separates data `<sources>` from instructions against prompt injection.', payload: `"Refunds allowed within 7 days [S1] if <2 modules completed [S2]."` },
          { nodeId: 'ans', fromNodeId: 'llm', title: 'Answer + Source Chips stream to User', latencyMs: 0, statusTag: 'EVAL OK', explanation: 'Logs trace, citation check, latency & token cost for automated evals.', whyHere: 'A demo is not production-ready without evals & cost tracking.', payload: `Total: 792ms | Cost: $0.0021 | Grounded: YES` },
        ],
      },
    ],
  },
  {
    id: 'security-auth',
    title: 'Security: Login, TLS 1.3 & IDOR Protection',
    shortTitle: 'Auth & OWASP 2025',
    category: 'Security',
    description: 'Trace a protected request verifying identity, hashing passwords safely with Argon2id, issuing HttpOnly sessions, and blocking IDOR tampering.',
    scenarios: [
      {
        id: 'idor-blocked',
        label: 'Tampered Invoice ID (Blocked)',
        badge: '403 Forbidden',
        summary: 'Authenticated user tries reading another user’s invoice (`1002`) — server ownership check stops the leak cold.',
        nodes: [
          { id: 'u', label: 'User A (id=42)', sublabel: 'Tampered Req', zone: 'USER', x: 95, y: 120, storageType: 'Browser' },
          { id: 'tls', label: 'TLS 1.3 + WAF', sublabel: 'Encrypted Edge', zone: 'EDGE', x: 280, y: 120, storageType: 'Edge Proxy' },
          { id: 'authn', label: 'AuthN Check', sublabel: 'HttpOnly Cookie', zone: 'SERVER', x: 470, y: 120, storageType: 'Session Store' },
          { id: 'authz', label: 'AuthZ Owner', sublabel: 'user_id == 42?', zone: 'SERVER', x: 660, y: 120, storageType: 'API Policy' },
          { id: 'db', label: 'PostgreSQL', sublabel: 'Scoped Query', zone: 'DB', x: 840, y: 70, storageType: 'SSD Disk' },
          { id: 'deny', label: '403 Blocked', sublabel: 'Audit Logged', zone: 'RESPONSE', x: 840, y: 195, storageType: 'SIEM Alert' },
        ],
        edges: [
          { from: 'u', to: 'tls', label: 'GET /1002' },
          { from: 'tls', to: 'authn', label: 'Decrypted' },
          { from: 'authn', to: 'authz', label: 'user=42' },
          { from: 'authz', to: 'db', label: 'AND user=42' },
          { from: 'authz', to: 'deny', label: '0 rows -> 403', dashed: true },
        ],
        steps: [
          { nodeId: 'u', title: 'Logged-in User A requests Invoice #1002', latencyMs: 0, explanation: 'Even with a valid login cookie, User A changed the URL from `1001` → `1002`.', whyHere: 'OWASP Top 10:2025 #1 risk is Broken Access Control (IDOR).', payload: `GET /api/invoices/1002\nCookie: sid=sess_valid_user_42` },
          { nodeId: 'tls', fromNodeId: 'u', title: 'TLS 1.3 decrypts safely; WAF checks rate', latencyMs: 11, explanation: 'Protects credentials in transit against Wi-Fi sniffing.', whyHere: 'Zero Trust begins at encrypted identity channels.', payload: `Cipher: TLS_AES_256_GCM_SHA384 OK` },
          { nodeId: 'authn', fromNodeId: 'tls', title: 'Authentication confirms WHO caller is', latencyMs: 2, explanation: 'Valid session confirms caller = `user_42`. Authentication passed!', whyHere: 'Proving WHO you are does NOT prove WHAT you can read.', payload: `Session verified -> caller.id = 42` },
          { nodeId: 'authz', fromNodeId: 'authn', title: 'Authorization enforces owner scope', latencyMs: 1, statusTag: 'GUARD', explanation: 'Never run bare `WHERE id = $1`. Always scope query with `AND owner_id = $2`.', whyHere: 'Parameterized + ownership check stops both SQLi and IDOR.', payload: `SELECT * FROM invoices\nWHERE id = $1 AND owner_id = $2  -- [1002, 42]` },
          { nodeId: 'db', fromNodeId: 'authz', title: 'Database returns 0 matching rows', latencyMs: 2, explanation: 'Invoice 1002 belongs to `user_99`, so scoped query matches nothing.', whyHere: 'Database layer itself prevents accidental data leakage.', payload: `Rows returned: 0` },
          { nodeId: 'deny', fromNodeId: 'authz', title: 'Return 403 Forbidden + log alert', latencyMs: 1, statusTag: '403 SAFE', explanation: 'Leak prevented cleanly; suspicious ID enumeration logged for SIEM monitoring.', whyHere: 'Attackers get zero confirmation of another user’s record.', payload: `HTTP/2 403 Forbidden | Alert logged` },
        ],
      },
    ],
  },
  {
    id: 'web-eventloop',
    title: 'Web & React: Click → Event Loop → GPU Paint',
    shortTitle: 'JS Event Loop & UI',
    category: 'Web & Frontend',
    description: 'How a single-threaded browser runs async fetches, drains microtasks, diffs React state, and paints 60fps pixels.',
    scenarios: [
      {
        id: 'click-to-paint',
        label: 'Async Fetch → Re-Render',
        badge: '16.6 ms Budget',
        summary: 'Main thread never freezes during HTTP calls because Promises yield to Web APIs and resume cleanly via queues.',
        nodes: [
          { id: 'click', label: 'User Click', sublabel: 'DOM Event', zone: 'USER', x: 95, y: 120, storageType: 'Input Hardware' },
          { id: 'stack', label: 'Call Stack', sublabel: 'LIFO Frame', zone: 'SERVER', x: 270, y: 120, storageType: 'JS Thread' },
          { id: 'webapi', label: 'Web APIs', sublabel: 'fetch / Timer', zone: 'EDGE', x: 455, y: 65, storageType: 'Browser C++' },
          { id: 'micro', label: 'Microtask Q', sublabel: 'Promises First', zone: 'QUEUE', x: 455, y: 190, storageType: 'FIFO Priority' },
          { id: 'vdom', label: 'React Render', sublabel: 'Diff + Commit', zone: 'CACHE', x: 660, y: 120, storageType: 'Virtual Tree' },
          { id: 'gpu', label: 'GPU Paint', sublabel: '60fps Frame', zone: 'RESPONSE', x: 845, y: 120, storageType: 'Compositor' },
        ],
        edges: [
          { from: 'click', to: 'stack', label: 'onClick' },
          { from: 'stack', to: 'webapi', label: 'fetch()' },
          { from: 'webapi', to: 'micro', label: 'resolve', dashed: true },
          { from: 'micro', to: 'vdom', label: 'setState' },
          { from: 'vdom', to: 'gpu', label: 'Commit', dashed: true },
        ],
        steps: [
          { nodeId: 'click', title: 'User clicks "Save Progress"', latencyMs: 0, explanation: 'Browser dispatches pointer event into JS event loop.', whyHere: 'Every interactive web app starts at an event.', payload: `event: MouseEvent("click")` },
          { nodeId: 'stack', fromNodeId: 'click', title: 'Handler pushes onto Call Stack', latencyMs: 1, explanation: 'Calls `fetch("/api/save")` and returns control immediately so UI never freezes.', whyHere: 'Blocking the Call Stack drops scroll & animations to 0fps.', payload: `Stack: [handleClick -> saveProgress]` },
          { nodeId: 'webapi', fromNodeId: 'stack', title: 'Browser runs network call off-thread', latencyMs: 38, explanation: 'C++ networking stack waits for HTTP response in parallel while JS paints frames.', whyHere: 'Concurrency without multi-thread JS data races.', payload: `Network thread awaiting 200 OK...` },
          { nodeId: 'micro', fromNodeId: 'webapi', title: 'Resolved Promise enters Microtask Queue', latencyMs: 1, statusTag: 'PRIORITY', explanation: 'Microtasks ALWAYS drain completely before the next `setTimeout` macrotask.', whyHere: 'Guarantees consistent Promise chains before repainting.', payload: `Microtask: () => setDone(true)` },
          { nodeId: 'vdom', fromNodeId: 'micro', title: 'React re-renders & diffs minimal DOM patch', latencyMs: 2, explanation: 'Updates ONLY the changed checkbox class & badge text (`UI = f(state)`).', whyHere: 'Avoids tearing down and rebuilding the whole DOM.', payload: `PATCH: button.text "Mark" -> "Mastered"` },
          { nodeId: 'gpu', fromNodeId: 'vdom', title: 'GPU composites transform/opacity at 60fps', latencyMs: 4, statusTag: 'PAINTED', explanation: 'Composite-only CSS animations avoid costly layout reflows.', whyHere: 'Feels crisp and tactile on phones and laptops alike.', payload: `Frame #1042 committed (6.8ms < 16.6ms budget)` },
        ],
      },
    ],
  },
  {
    id: 'git-cicd',
    title: 'DevOps: Code Commit → CI/CD → Live Production',
    shortTitle: 'Git → CI/CD → Prod',
    category: 'DevOps & K8s',
    description: 'How one developer commit travels through GitHub PR checks, Docker build, Container Registry, and zero-downtime Kubernetes rolling update.',
    scenarios: [
      {
        id: 'ship-flow',
        label: 'PR Merge → Zero-Downtime Deploy',
        badge: 'CI/CD Pipeline',
        summary: 'Automated tests + multi-stage non-root Docker build + rolling health probes eliminate manual Friday SSH deploys.',
        nodes: [
          { id: 'dev', label: 'Local Git', sublabel: 'git commit', zone: 'USER', x: 90, y: 120, storageType: 'Local Repo' },
          { id: 'gh', label: 'GitHub PR', sublabel: 'Code Review', zone: 'EDGE', x: 255, y: 120, storageType: 'Remote DAG' },
          { id: 'ci', label: 'CI Runner', sublabel: 'TSC + Tests', zone: 'SERVER', x: 430, y: 120, storageType: 'Ephemeral VM' },
          { id: 'img', label: 'Docker Registry', sublabel: 'Immutable Tag', zone: 'DB', x: 615, y: 120, storageType: 'Image Layers' },
          { id: 'k8s', label: 'K8s Rollout', sublabel: 'Canary / Probe', zone: 'CACHE', x: 785, y: 70, storageType: 'Cluster Pods' },
          { id: 'live', label: 'Live Users', sublabel: 'Zero Downtime', zone: 'RESPONSE', x: 785, y: 190, storageType: 'Prod Traffic' },
        ],
        edges: [
          { from: 'dev', to: 'gh', label: 'push' },
          { from: 'gh', to: 'ci', label: 'webhook' },
          { from: 'ci', to: 'img', label: 'build' },
          { from: 'img', to: 'k8s', label: 'pull v2' },
          { from: 'k8s', to: 'live', label: 'ready OK', dashed: true },
        ],
        steps: [
          { nodeId: 'dev', title: 'Developer creates snapshot commit', latencyMs: 0, explanation: 'Clean focused commit on a feature branch.', whyHere: 'Small diffs review faster and revert safely.', payload: `git commit -m "fix(auth): enforce invoice ownership"` },
          { nodeId: 'gh', fromNodeId: 'dev', title: 'PR opened & peer-reviewed', latencyMs: 0, explanation: 'Team reviews invariants, errors, and tests before merge.', whyHere: 'Second set of eyes catches blind spots cheaply.', payload: `PR #418 -> approved (2 checks pending)` },
          { nodeId: 'ci', fromNodeId: 'gh', title: 'CI runs typecheck, lint & tests', latencyMs: 42000, explanation: 'Fails fast if any test, vulnerability scan, or build check breaks.', whyHere: 'Never let known regressions enter `main`.', payload: `tsc OK | vitest 142/142 PASS | Trivy scan OK` },
          { nodeId: 'img', fromNodeId: 'ci', title: 'Multi-stage Docker image pushed', latencyMs: 28000, explanation: 'Produces lean, non-root, pinned SHA image artifact.', whyHere: 'Same exact bytes run in staging and production.', payload: `ghcr.io/fd/api:sha-9d12ab (48 MB)` },
          { nodeId: 'k8s', fromNodeId: 'img', title: 'Kubernetes rolling update starts v2 Pod', latencyMs: 14000, statusTag: 'ROLLING', explanation: 'Spins up v2 first, verifies `readinessProbe`, ONLY then drains v1.', whyHere: 'Bad v2 halts rollout automatically before hurting all users.', payload: `Pod api-v2 READY 1/1 -> draining api-v1` },
          { nodeId: 'live', fromNodeId: 'k8s', title: 'Traffic shifts cleanly to v2', latencyMs: 0, statusTag: 'LIVE', explanation: 'DORA metrics track deploy frequency & change failure rate.', whyHere: 'Shipping 10×/day becomes calm and boring.', payload: `Error rate: 0.01% | Rollout complete` },
        ],
      },
    ],
  },
  {
    id: 'business-funnel',
    title: 'Startup Growth: Reel Hook → Checkout → Ledger',
    shortTitle: 'Growth → Revenue',
    category: 'Business & Growth',
    description: 'Every founder skill wired into one compounding loop: short-form content → landing → demo → pricing → checkout → balanced accounting → retention.',
    scenarios: [
      {
        id: 'full-funnel',
        label: 'Zero → Paying Retained Customer',
        badge: 'LTV:CAC ≥ 3×',
        summary: 'Follow one student from scrolling an educational reel to becoming a retained paid member.',
        nodes: [
          { id: 'reel', label: '30s Reel Hook', sublabel: '0–3s Tension', zone: 'USER', x: 90, y: 120, storageType: 'Social Feed' },
          { id: 'lp', label: 'Landing Page', sublabel: 'Outcome Copy', zone: 'EDGE', x: 265, y: 120, storageType: 'SEO + Demo' },
          { id: 'auth', label: 'Free Atlas', sublabel: 'Aha Moment', zone: 'SERVER', x: 445, y: 120, storageType: 'PLG Trust' },
          { id: 'offer', label: 'Cohort Offer', sublabel: 'Value Pricing', zone: 'CACHE', x: 635, y: 70, storageType: 'Commitment' },
          { id: 'pay', label: 'Checkout', sublabel: 'Double-Entry', zone: 'DB', x: 635, y: 185, storageType: 'Cash + Ledger' },
          { id: 'ret', label: 'Retention Loop', sublabel: 'Referrals', zone: 'RESPONSE', x: 840, y: 120, storageType: 'Community' },
        ],
        edges: [
          { from: 'reel', to: 'lp', label: 'CTR 3%' },
          { from: 'lp', to: 'auth', label: 'Sign Up' },
          { from: 'auth', to: 'offer', label: 'Trust' },
          { from: 'offer', to: 'pay', label: 'Convert' },
          { from: 'pay', to: 'ret', label: 'Ship + Share', dashed: true },
        ],
        steps: [
          { nodeId: 'reel', title: '0–3s Hook stops the scroll', latencyMs: 0, explanation: 'Visual tension hook beats "Hey guys welcome back" every time.', whyHere: 'Free organic media drives CAC down toward zero.', payload: `"Why arrays beat linked lists even when Big-O ties"` },
          { nodeId: 'lp', fromNodeId: 'reel', title: 'Landing page communicates outcome in 5s', latencyMs: 0, explanation: 'Clear promise + live workflow demo converts cold clicks into signups.', whyHere: 'Features blur together; outcomes convert.', payload: `Result: Master CS, K8s, AI & Biz visually` },
          { nodeId: 'auth', fromNodeId: 'lp', title: 'Learner experiences immediate Aha Moment', latencyMs: 0, explanation: 'Tries live API/Cache/DB & Algorithm Player before ever paying.', whyHere: 'Proof earns trust better than sales hype.', payload: `Activation: completed 1st interactive lab` },
          { nodeId: 'offer', fromNodeId: 'auth', title: 'Paid Cohort 01 builds commitment', latencyMs: 0, explanation: 'Skin in the game transforms lurkers into builders who finish.', whyHere: 'Free gets ignored; paying funds deep quality.', payload: `Plan: Cohort 01 | Gross Margin ~82%` },
          { nodeId: 'pay', fromNodeId: 'offer', title: 'Payment recorded cleanly in Ledger', latencyMs: 0, statusTag: 'REVENUE', explanation: 'Integer paise + idempotency key + balanced double-entry + GST invoice.', whyHere: 'Clean unit economics keep the company profitable.', payload: `DR Bank Cash | CR Deferred Revenue` },
          { nodeId: 'ret', fromNodeId: 'pay', title: 'Student ships & refers friends', latencyMs: 0, statusTag: 'LOOP', explanation: 'Weekly critique + public showcase turns alumni into distribution.', whyHere: 'Compounding word-of-mouth creates a durable moat.', payload: `Churn down 2× -> LTV doubles!` },
        ],
      },
    ],
  },
  {
    id: 'program-launch',
    title: 'Program Management: Idea → Critical Path → Launch',
    shortTitle: 'PRD → DAG → Launch',
    category: 'Program Mgmt',
    description: 'How cross-functional workstreams synchronize Discovery, PRDs, RICE scoring, Critical Path DAG, RAID risks, QA gates, and DORA metrics.',
    scenarios: [
      {
        id: 'launch-dag',
        label: 'Cross-Team Launch Orchestration',
        badge: 'Zero-Blindspot',
        summary: 'Managing the seams between Design, Backend, Security, Legal, and Marketing so nothing breaks 48 hours pre-launch.',
        nodes: [
          { id: 'disc', label: 'Discovery', sublabel: 'JTBD Interviews', zone: 'USER', x: 90, y: 120, storageType: 'Evidence' },
          { id: 'prd', label: 'PRD + RICE', sublabel: 'Scope Cut', zone: 'EDGE', x: 260, y: 120, storageType: 'Written Spec' },
          { id: 'eng', label: 'Design & Eng', sublabel: 'Parallel Tracks', zone: 'SERVER', x: 450, y: 70, storageType: 'Critical Path' },
          { id: 'raid', label: 'RAID Review', sublabel: 'Risk & Deps', zone: 'QUEUE', x: 450, y: 190, storageType: 'Exception Log' },
          { id: 'qa', label: 'QA & Legal Gate', sublabel: 'Signoff', zone: 'DB', x: 660, y: 120, storageType: 'Go / No-Go' },
          { id: 'dora', label: 'Launch + DORA', sublabel: 'Metrics Live', zone: 'RESPONSE', x: 840, y: 120, storageType: 'Telemetry' },
        ],
        edges: [
          { from: 'disc', to: 'prd', label: 'Pain proof' },
          { from: 'prd', to: 'eng', label: 'Build' },
          { from: 'prd', to: 'raid', label: 'Risks' },
          { from: 'eng', to: 'qa', label: 'PRs' },
          { from: 'raid', to: 'qa', label: 'Cleared' },
          { from: 'qa', to: 'dora', label: 'Ship!', dashed: true },
        ],
        steps: [
          { nodeId: 'disc', title: 'Validate pain with 10 real users', latencyMs: 0, explanation: 'Confirm value, usability, feasibility & viability (SVPG).', whyHere: 'Prevents building exact specs nobody actually wants.', payload: `Top Pain: static roadmaps don't show data flow` },
          { nodeId: 'prd', fromNodeId: 'disc', title: '1-Page PRD & RICE Prioritization', latencyMs: 0, explanation: 'Locks Goals, Non-Goals, Acceptance Criteria, and effort budget.', whyHere: 'Cuts 3 weeks of mid-sprint guesswork.', payload: `RICE = (Reach × Impact × Conf) / Effort` },
          { nodeId: 'eng', fromNodeId: 'prd', title: 'Parallel Design & Eng tracks', latencyMs: 0, explanation: 'Tracks longest zero-slack dependency chain (Critical Path).', whyHere: 'Polishing non-critical screens never speeds launch day.', payload: `Critical Path: Auth API -> Billing -> QA` },
          { nodeId: 'raid', fromNodeId: 'prd', title: 'Weekly RAID Exception Check', latencyMs: 0, statusTag: 'GATE', explanation: 'Focus 80% of meeting time strictly on red Risks, Issues & Dependencies.', whyHere: 'Catches KYC/Legal delays weeks before launch.', payload: `R1: Payment KYC | Owner: Ops | Status: Amber` },
          { nodeId: 'qa', fromNodeId: 'eng', title: 'Go / No-Go Signoff Gate', latencyMs: 0, explanation: 'Verifies E2E tests, privacy policy, backup restore & rollback plan.', whyHere: 'No silent Friday outages.', payload: `Checklist: Sec OK · Legal OK · Rollback OK` },
          { nodeId: 'dora', fromNodeId: 'qa', title: 'Public Launch + DORA Monitoring', latencyMs: 0, statusTag: 'SHIPPED', explanation: 'Tracks deploy freq, lead time, change failure rate & recovery.', whyHere: 'System-level feedback compounds every release.', payload: `Change Failure Rate: <2% | MTTR: 12 min` },
        ],
      },
    ],
  },
  {
    id: 'dsa-memory',
    title: 'DSA & Memory: Array Jump vs. Linked List Hop',
    shortTitle: 'Array vs. Linked List',
    category: 'CS & DSA',
    description: 'Watch how a single CPU read request travels straight into L1 Cache for an Array versus stalling across scattered Heap misses for a Linked List.',
    scenarios: [
      {
        id: 'array-fast',
        label: 'Array a[3] (1 Jump · L1 Hit)',
        badge: '~1 ns',
        summary: 'Contiguous memory allows direct offset multiplication (`base + 3 × 4`) pulling neighboring elements into L1 cache automatically.',
        nodes: [
          { id: 'cpu', label: 'CPU Register', sublabel: 'Ask a[3]', zone: 'USER', x: 110, y: 120, storageType: 'ALU Math' },
          { id: 'math', label: 'Addr Formula', sublabel: '0x1000 + 12', zone: 'SERVER', x: 340, y: 120, storageType: '1 Cycle' },
          { id: 'l1', label: 'L1 Cache Line', sublabel: '64 Bytes Loaded', zone: 'CACHE', x: 590, y: 120, storageType: 'Ultra-Fast SRAM' },
          { id: 'res', label: 'Return 56', sublabel: 'Zero Misses', zone: 'RESPONSE', x: 830, y: 120, storageType: 'CPU Register' },
        ],
        edges: [
          { from: 'cpu', to: 'math', label: 'i = 3' },
          { from: 'math', to: 'l1', label: '0x100C' },
          { from: 'l1', to: 'res', label: 'HIT', dashed: true },
        ],
        steps: [
          { nodeId: 'cpu', title: 'CPU requests element at index 3', latencyMs: 0, explanation: 'All elements sit tightly side-by-side at 4-byte strides.', whyHere: 'Contiguous layout unlocks direct addressing.', payload: `int a[5] = {14, 28, 42, 56, 70}; // base 0x1000` },
          { nodeId: 'math', fromNodeId: 'cpu', title: 'Compute address directly (O(1))', latencyMs: 0, explanation: 'Single hardware instruction skips indices 0, 1, and 2 completely.', whyHere: 'Zero loop, zero pointer chasing.', payload: `addr = 0x1000 + (3 * 4) = 0x100C` },
          { nodeId: 'l1', fromNodeId: 'math', title: '64-byte L1 Cache Line HIT (~1 ns!)', latencyMs: 0, statusTag: 'CACHE HIT', explanation: 'CPU already prefetched elements 0..15 together on the first read.', whyHere: 'Spatial locality beats Big-O illusions in real life.', payload: `L1 Line: [14][28][42][56][70]... -> READ 56` },
          { nodeId: 'res', fromNodeId: 'l1', title: 'Value 56 delivered instantly', latencyMs: 0, statusTag: '~1 ns', explanation: 'Total work: 1 arithmetic op + 1 cache hit.', whyHere: 'This is why contiguous arrays dominate numerical & hot loops.', payload: `eax = 56` },
        ],
      },
      {
        id: 'list-hop',
        label: 'Linked List Pos #3 (4 RAM Hops)',
        badge: '~300+ ns',
        summary: 'Nodes sit scattered across Heap memory — each hop risks a CPU cache miss waiting on main RAM.',
        nodes: [
          { id: 'cpu', label: 'CPU Head Ptr', sublabel: '0x1004', zone: 'USER', x: 95, y: 120, storageType: 'Stack Var' },
          { id: 'n0', label: 'Node 0 (14)', sublabel: 'next→0x1028', zone: 'DB', x: 270, y: 65, storageType: 'Heap Slot' },
          { id: 'n1', label: 'Node 1 (28)', sublabel: 'next→0x1010', zone: 'DB', x: 455, y: 185, storageType: 'Heap Slot' },
          { id: 'n2', label: 'Node 2 (42)', sublabel: 'next→0x1038', zone: 'DB', x: 645, y: 65, storageType: 'Heap Slot' },
          { id: 'n3', label: 'Node 3 (56)', sublabel: 'FOUND!', zone: 'RESPONSE', x: 840, y: 120, storageType: 'Heap Slot' },
        ],
        edges: [
          { from: 'cpu', to: 'n0', label: 'hop 1' },
          { from: 'n0', to: 'n1', label: 'miss' },
          { from: 'n1', to: 'n2', label: 'miss' },
          { from: 'n2', to: 'n3', label: 'hop 4', dashed: true },
        ],
        steps: [
          { nodeId: 'cpu', title: 'Start ONLY at head pointer', latencyMs: 0, explanation: 'Cannot multiply `base + 3*size` because nodes are scattered.', whyHere: 'Flexibility of non-contiguous allocation costs direct indexing.', payload: `Node* curr = head; // 0x1004` },
          { nodeId: 'n0', fromNodeId: 'cpu', title: 'Hop 1 → 0x1004 (RAM miss)', latencyMs: 0, statusTag: 'MISS', explanation: 'Loads value 14 and discovers next lives far away at `0x1028`.', whyHere: 'Hardware prefetcher cannot guess random heap pointers.', payload: `curr = 0x1004 -> { val: 14, next: 0x1028 }` },
          { nodeId: 'n1', fromNodeId: 'n0', title: 'Hop 2 → 0x1028 (RAM miss)', latencyMs: 0, statusTag: 'MISS', explanation: 'CPU stalls ~100 ns fetching unrelated memory page.', whyHere: 'Pointer chasing serializes memory waits.', payload: `curr = 0x1028 -> { val: 28, next: 0x1010 }` },
          { nodeId: 'n2', fromNodeId: 'n1', title: 'Hop 3 → 0x1010 (RAM miss)', latencyMs: 0, statusTag: 'MISS', explanation: 'Reads 42, follows address to 0x1038.', whyHere: 'Each extra node adds another serial dependency.', payload: `curr = 0x1010 -> { val: 42, next: 0x1038 }` },
          { nodeId: 'n3', fromNodeId: 'n2', title: 'Hop 4 → 0x1038 FOUND 56', latencyMs: 0, statusTag: '~300× slower', explanation: 'Use Linked Lists for O(1) splicing at a KNOWN pointer (e.g., LRU), NOT random reads.', whyHere: 'Exact trade-off behind every data structure choice!', payload: `curr = 0x1038 -> { val: 56 } RETURN` },
        ],
      },
    ],
  },
];

export const ALL_WORKFLOWS: WorkflowDef[] = [...WORKFLOWS, ...EXTRA_WORKFLOWS];
export const WORKFLOW_MAP: ReadonlyMap<WorkflowId, WorkflowDef> = new Map(ALL_WORKFLOWS.map((w) => [w.id, w]));

export function getWorkflowForSchool(schoolId: string): WorkflowId {
  switch (schoolId) {
    case 'cs-dsa': return 'cpu-cache-pipeline';
    case 'web-mobile-desktop': return 'web-eventloop';
    case 'sysdesign-devops': return 'system-api';
    case 'security': return 'tls-handshake';
    case 'data-ai': return 'ai-rag';
    case 'design-uiux': return 'web-eventloop';
    case 'marketing': return 'business-funnel';
    case 'sales':
    case 'pitching': return 'sales-discovery-loop';
    case 'content-video': return 'business-funnel';
    case 'strategy':
    case 'finance-legal': return 'unit-econ-ledger';
    case 'program-mgmt':
    case 'leadership': return 'program-launch';
    default: return 'system-api';
  }
}

export function getWorkflowForNode(nodeId: string, schoolId: string): WorkflowId {
  // Exact chapter-specific mapping so every topic opens a genuinely matching workflow
  if (nodeId === 'lang-java' || nodeId === 'cs-java-oop-blueprint' || nodeId === 'cs-languages-pillar') return 'java-wora-jvm';
  if (nodeId === 'cs-cache-locality' || nodeId === 'cs-stack-vs-heap' || nodeId === 'cs-hardware-os' || nodeId === 'cs-ieee754-bits' || nodeId === 'cs-primitives-vs-money' || nodeId === 'cs-utf8-strings') return 'cpu-cache-pipeline';
  if (nodeId === 'cs-process-thread' || nodeId === 'lang-go') return 'process-thread-go';
  if (nodeId === 'cs-compilers-ast' || nodeId === 'lang-c' || nodeId === 'lang-cpp' || nodeId === 'lang-rust' || nodeId === 'lang-runtime-compare') return 'compiler-ast';
  if (nodeId === 'cs-git-github' || nodeId.includes('devops') || nodeId.includes('cicd') || nodeId.includes('docker')) return 'git-cicd';
  if (nodeId.includes('k8s') || nodeId.includes('kubernetes') || nodeId.includes('kubectl')) return 'k8s-request';
  if (nodeId === 'dsa-hashmap' || nodeId === 'dsa-bloom-filter' || nodeId === 'dsa-associative') return 'dsa-hash-bloom';
  if (nodeId === 'dsa-heap' || nodeId === 'dsa-btree' || nodeId === 'dsa-trees-heaps' || nodeId === 'dsa-trie') return 'dsa-heap-btree';
  if (nodeId === 'dsa-graphs' || nodeId === 'dsa-union-find' || nodeId === 'dsa-patterns-topic') return 'dsa-graph-bfs';
  if (nodeId.includes('array') || nodeId.includes('linked') || nodeId.includes('stack') || nodeId.includes('queue') || nodeId === 'dsa-linear' || nodeId === 'dsa-pillar') return 'dsa-memory';
  if (nodeId === 'sys-cap-consensus' || nodeId === 'sys-consistent-hashing' || nodeId === 'sys-sharding') return 'cap-raft-consensus';
  if (nodeId === 'sys-rate-limiting' || nodeId === 'sys-idempotency' || nodeId === 'sys-proxy-lb-gateway') return 'rate-limiter-bucket';
  if (nodeId.includes('dbms') || nodeId.includes('sql') || nodeId.includes('acid')) return 'dbms-sql';
  if (nodeId.includes('tls') || nodeId.includes('crypto') || nodeId === 'sys-networking') return 'tls-handshake';
  if (nodeId.includes('idor') || nodeId.includes('sec') || nodeId.includes('auth')) return 'security-auth';
  if (nodeId.includes('ai') || nodeId.includes('rag') || nodeId.includes('ml') || nodeId.includes('nlp') || nodeId.includes('attention') || nodeId.includes('token') || nodeId.includes('data')) return 'ai-rag';
  if (nodeId.includes('web') || nodeId.includes('react') || nodeId.includes('next') || nodeId.includes('js') || nodeId.includes('mobile') || nodeId.includes('flutter') || nodeId.includes('design')) return 'web-eventloop';
  if (nodeId.includes('fin') || nodeId.includes('unit-econ') || nodeId.includes('legal') || nodeId.includes('ledger')) return 'unit-econ-ledger';
  if (nodeId.includes('sales') || nodeId.includes('pitch') || nodeId.includes('outbound')) return 'sales-discovery-loop';
  if (nodeId.includes('mkt') || nodeId.includes('content') || nodeId.includes('reel') || nodeId.includes('seo')) return 'business-funnel';
  if (nodeId.includes('prog') || nodeId.includes('raid') || nodeId.includes('lead') || nodeId.includes('scrum')) return 'program-launch';
  return getWorkflowForSchool(schoolId);
}
