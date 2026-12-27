import type { AtlasNode } from '../../types/atlas';

export const SYSDESIGN_SEC_NODES: AtlasNode[] = [
  // School 03: System Design, Cloud, Hosting & Kubernetes
  {
    id: 'school-sysdesign',
    schoolId: 'sysdesign-devops',
    parentId: null,
    title: 'System Design, Cloud & Kubernetes',
    shortTitle: 'SysDesign & K8s',
    tier: 'school',
    summary:
      'Every architecture primitive from DNS and load balancers through caching, sharding, queues, CAP theorem, hosting, Docker, Kubernetes end-to-end, CI/CD, and SRE.',
    whyItExists:
      'One server handles a demo; real startups face traffic spikes, dying disks, deploys mid-request, and multi-region latency.',
    beforeItBroke:
      'A single unmonitored box goes down silently, loses unbacked state, and cannot scale past one machine’s CPU or RAM.',
    explorerNote:
      'System design is city planning for software: roads (networks), warehouses (caches), queues (traffic lights), power backups (failover), and city dispatch (Kubernetes).',
    engineerNote:
      'Always start with concrete numbers: QPS, read/write ratio, payload size, p99 SLA, RPO/RTO, and cost ceiling before drawing distributed boxes.',
    estMinutes: 160,
    tags: ['system-design', 'kubernetes', 'docker', 'cloud', 'devops', 'sre'],
    children: ['sys-networking', 'sys-proxy-lb-gateway', 'sys-scaling', 'sys-lld-uml', 'sys-hosting-docker', 'sys-kubernetes', 'sys-aws-cloud', 'sys-devops-sre'],
    prerequisites: ['school-apps-dbms'],
    relatedIds: ['school-security', 'dbms-pillar'],
    vizId: 'system-scaling',
    resources: [
      { title: 'Kubernetes Official Documentation', url: 'https://kubernetes.io/docs/home/', kind: 'Docs' },
      { title: 'Docker Official Documentation', url: 'https://docs.docker.com/', kind: 'Docs' },
    ],
  },
  {
    id: 'sys-networking',
    schoolId: 'sysdesign-devops',
    parentId: 'school-sysdesign',
    title: 'Networking: DNS, TCP/UDP, HTTP/3, TLS & CDNs',
    shortTitle: 'Networking',
    tier: 'topic',
    summary: 'Every hop from typing a URL in a browser to packets arriving through DNS, BGP/IP, TCP/QUIC, TLS handshake, and edge CDNs.',
    whyItExists:
      'Distributed systems are literally computers exchanging packets over unreliable wires.',
    beforeItBroke:
      'Without DNS, users typed raw IPs; without TCP/QUIC congestion control, packets vanished; without CDNs, static assets crossed oceans.',
    explorerNote:
      'DNS is the phonebook, TCP is certified mail (with receipts), UDP is a fast postcard, TLS is a tamper-proof envelope, and CDN is a neighborhood warehouse.',
    engineerNote:
      'HTTP/3 over QUIC (UDP) eliminates TCP head-of-line blocking and merges transport + TLS 1.3 handshake to 1-RTT (or 0-RTT resume).',
    tags: ['dns', 'tcp', 'udp', 'http', 'tls', 'cdn'],
    children: [],
    prerequisites: [],
    relatedIds: ['sec-crypto-tls', 'web-api-styles'],
    vizId: 'system-scaling',
    resources: [{ title: 'RFC 9114: HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114', kind: 'Spec' }],
  },
  {
    id: 'sys-scaling',
    schoolId: 'sysdesign-devops',
    parentId: 'school-sysdesign',
    title: 'Core System Design Techniques (Complete Playbook)',
    shortTitle: 'Scaling Techniques',
    tier: 'pillar',
    summary: 'Load balancing, caching, rate limiting, consistent hashing, replication, sharding, async queues, CAP theorem, consensus, and idempotency.',
    whyItExists:
      'Scaling vertically hits physics and price walls fast; horizontal architecture distributes work safely across many commodity machines.',
    beforeItBroke:
      'Hotspots, database connection exhaustion, retry storms, and cascading timeouts took down entire products during launches.',
    explorerNote:
      'Don’t add all 10 techniques on day one — add each only when a specific bottleneck metric tells you to.',
    engineerNote:
      'Test live tradeoffs inside the interactive scaling simulator: toggle CDN, cache, horizontal API nodes, queues, and read replicas under traffic.',
    tags: ['scaling', 'caching', 'sharding', 'cap', 'queues'],
    children: ['sys-caching', 'sys-consistent-hashing', 'sys-sharding', 'sys-queues', 'sys-cap-consensus', 'sys-rate-limiting', 'sys-idempotency'],
    prerequisites: ['sys-networking'],
    relatedIds: ['dbms-pillar'],
    vizId: 'system-scaling',
    resources: [],
  },
  {
    id: 'sys-caching',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Caching Strategies (Cache-Aside, Write-Through, TTL)',
    shortTitle: 'Caching',
    tier: 'endpoint',
    summary: 'Serving hot reads in <1 ms from RAM/edge instead of hammering primary disks — and defeating cache stampedes.',
    whyItExists:
      'Most web traffic obeys the 80/20 rule: a tiny set of hot records receives the vast majority of reads.',
    beforeItBroke:
      'Repeatedly computing the same dashboard, feed, or profile query pinned database CPU at 100%.',
    explorerNote:
      'Keep the books people borrow hourly on the front counter (Redis/CDN) instead of walking into the basement vault every minute.',
    engineerNote:
      'Invalidate carefully ("two hard things"), add jitter to TTLs, use single-flight/request coalescing to stop thundering herds on expiry.',
    complexity: 'Hit ~0.3–1 ms vs. DB 5–50 ms',
    tags: ['cache', 'redis', 'cdn', 'ttl'],
    children: [],
    prerequisites: ['dsa-hashmap'],
    relatedIds: ['dbms-nosql-vector'],
    vizId: 'system-scaling',
    resources: [{ title: 'Redis Caching Patterns', url: 'https://redis.io/docs/latest/develop/use/patterns/', kind: 'Guide' }],
  },
  {
    id: 'sys-consistent-hashing',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Consistent Hashing (Minimal Rebalancing)',
    shortTitle: 'Consistent Hash',
    tier: 'endpoint',
    summary: 'Hash ring with virtual nodes so adding or losing one cache/shard node moves only ~K/N keys instead of invalidating everything.',
    whyItExists:
      'Naive `hash(key) % N` breaks catastrophically whenever N changes, triggering a total cache miss storm.',
    beforeItBroke:
      'Adding one server to a 10-node cluster remapped ~91% of keys and melted the origin database.',
    explorerNote:
      'Arrange servers around a clock face; each key walks clockwise to the nearest server. Removing one server only affects its immediate neighbor.',
    engineerNote:
      'Add 100–200 virtual nodes (vnodes) per physical node to prevent skewed hotspot partitions.',
    tags: ['hashing', 'distributed', 'sharding'],
    children: [],
    prerequisites: ['dsa-hashmap'],
    relatedIds: ['sys-sharding'],
    resources: [],
  },
  {
    id: 'sys-sharding',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Replication & Sharding (Horizontal Data Scale)',
    shortTitle: 'Sharding & Replicas',
    tier: 'endpoint',
    summary: 'Read replicas separate read traffic from primary writes; sharding splits massive write tables across independent DB nodes.',
    whyItExists:
      'One primary DB handles finite write IOPS and storage; read replicas handle reads, while sharding distributes writes.',
    beforeItBroke:
      'Cross-shard joins, distributed transactions, and "celebrity" hot shard keys explode complexity if sharded prematurely.',
    explorerNote:
      'Replication = photocopying the library for more readers. Sharding = splitting A–M and N–Z into two separate buildings.',
    engineerNote:
      'Scale vertically + optimize indexes + add read replicas FIRST. Shard only when single-primary write throughput or backup window genuinely breaks.',
    tags: ['sharding', 'replication', 'dbms'],
    children: [],
    prerequisites: ['dbms-pillar', 'sys-consistent-hashing'],
    relatedIds: ['dbms-acid-node'],
    vizId: 'system-scaling',
    resources: [],
  },
  {
    id: 'sys-queues',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Message Queues, Event Streams & Dead-Letter Queues',
    shortTitle: 'Queues & Kafka',
    tier: 'endpoint',
    summary: 'Decoupling bursty producers from slow workers (email, video transcoding, AI jobs) via RabbitMQ, SQS, or Kafka logs.',
    whyItExists:
      'Synchronous HTTP requests shouldn’t wait 12 seconds for PDF generation or collapse when a downstream API hiccups.',
    beforeItBroke:
      'A traffic spike dropped orders and starved web servers waiting on flaky third-party APIs.',
    explorerNote:
      'A ticket counter between customers and chefs absorbs sudden lunch rushes cleanly without kicking guests out.',
    engineerNote:
      'Expect at-least-once delivery → make consumers idempotent. Route poison pills to a Dead-Letter Queue (DLQ) with alerting and replay tooling.',
    tags: ['queues', 'kafka', 'async', 'dlq'],
    children: [],
    prerequisites: ['dsa-queue'],
    relatedIds: ['sys-idempotency'],
    vizId: 'system-scaling',
    resources: [{ title: 'Apache Kafka Documentation', url: 'https://kafka.apache.org/documentation/', kind: 'Docs' }],
  },
  {
    id: 'sys-cap-consensus',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'CAP Theorem, PACELC & Raft Consensus',
    shortTitle: 'CAP & Raft',
    tier: 'endpoint',
    summary: 'During a network partition (P), choose Consistency (CP: reject stale writes) or Availability (AP: stay responsive, reconcile later).',
    whyItExists:
      'Network cables get cut and packets vanish — distributed nodes must explicitly decide whether to freeze or diverge.',
    beforeItBroke:
      'Split-brain clusters accepted conflicting writes on both halves and silently corrupted truth.',
    explorerNote:
      'Raft elects one leader with a majority quorum (e.g., 3 of 5 nodes). Kubernetes’ brain (`etcd`) runs Raft so cluster state never splits.',
    engineerNote:
      'PACELC extends CAP: even with no partition (E), systems trade Latency (L) vs. Consistency (C) across replicas.',
    tags: ['cap', 'raft', 'consensus', 'etcd'],
    children: [],
    prerequisites: [],
    relatedIds: ['sys-kubernetes', 'dbms-acid-node'],
    vizId: 'system-scaling',
    resources: [{ title: 'etcd Architecture (Raft)', url: 'https://etcd.io/docs/', kind: 'Docs' }],
  },
  {
    id: 'sys-rate-limiting',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Rate Limiting, Backpressure & Circuit Breakers',
    shortTitle: 'Rate Limit & CB',
    tier: 'endpoint',
    summary: 'Token Bucket, Leaky Bucket, Sliding Window counters, and fail-fast circuit breakers that protect systems from abuse and retry storms.',
    whyItExists:
      'One runaway client script or DDoS spike shouldn’t exhaust API quota or melt databases for every paying user.',
    beforeItBroke:
      'Clients blindly retrying failed calls multiplied load 10× right when the backend was recovering.',
    explorerNote:
      'A circuit breaker works just like your home fuse box: trip temporarily on overload instead of burning down the house.',
    engineerNote:
      'Return HTTP 429 with `Retry-After`; use exponential backoff + full jitter on retries.',
    tags: ['rate-limit', 'resilience', 'circuit-breaker'],
    children: [],
    prerequisites: [],
    relatedIds: ['sec-network-cloud'],
    resources: [],
  },
  {
    id: 'sys-idempotency',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-scaling',
    title: 'Idempotency & Safe Retries',
    shortTitle: 'Idempotency',
    tier: 'endpoint',
    summary: 'Guaranteeing that calling a mutating operation twice (e.g. double-tapping Pay or retrying a timeout) executes the side effect exactly once.',
    whyItExists:
      'Networks drop responses after the server already succeeded — clients literally cannot tell failure from lost ACK.',
    beforeItBroke:
      'Mobile timeouts double-charged customers and duplicated webhook payouts.',
    explorerNote:
      'Elevator buttons are idempotent: pressing Floor 5 ten times doesn’t send the elevator to Floor 50.',
    engineerNote:
      'Require a client-generated `Idempotency-Key` stored uniquely in the same DB transaction as the ledger write.',
    tags: ['idempotency', 'payments', 'reliability'],
    children: [],
    prerequisites: ['dbms-acid-node'],
    relatedIds: ['web-api-styles'],
    resources: [{ title: 'Stripe Idempotent Requests Guide', url: 'https://docs.stripe.com/api/idempotent_requests', kind: 'Guide' }],
  },

  // Hosting & Docker
  {
    id: 'sys-hosting-docker',
    schoolId: 'sysdesign-devops',
    parentId: 'school-sysdesign',
    title: 'Hosting, Linux, Nginx & Docker Containers',
    shortTitle: 'Hosting & Docker',
    tier: 'topic',
    summary: 'Going from localhost to live URL: domains, DNS, VPS/PaaS/Serverless, Linux, Nginx reverse proxy, and immutable Docker images.',
    whyItExists:
      '"It works on my machine" breaks the instant you deploy across differing OS libraries, Node/Python versions, and runtime configs.',
    beforeItBroke:
      'Hand-configuring servers via SSH created fragile snowflakes that nobody dared reboot or rebuild.',
    explorerNote:
      'VMs ship an entire house per app. Docker ships a sealed shipping container sharing the host’s OS kernel — booting in milliseconds.',
    engineerNote:
      'Use multi-stage Docker builds, pin base image digests, run as non-root UID, and inject secrets at runtime — never bake `.env` into image layers.',
    tags: ['docker', 'hosting', 'linux', 'nginx'],
    children: ['sys-docker'],
    prerequisites: ['sys-networking'],
    relatedIds: ['sys-kubernetes'],
    resources: [{ title: 'Docker Overview', url: 'https://docs.docker.com/get-started/docker-overview/', kind: 'Docs' }],
  },
  {
    id: 'sys-docker',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-hosting-docker',
    title: 'VMs vs. Docker Containers (Linux Namespaces & cgroups)',
    shortTitle: 'Docker Internals',
    tier: 'endpoint',
    summary: 'Why containers are lightweight isolated processes — and the exact breaking point where Docker alone stops being enough.',
    whyItExists:
      'Namespaces isolate what a process sees (PID, net, fs); cgroups cap how much CPU/RAM it can consume.',
    beforeItBroke:
      'Running 1 container on 1 VPS is simple; running 200 containers across 15 servers breaks manual failover, rollout, secrets, and autoscaling.',
    explorerNote:
      'Docker packs the shipping container perfectly. Kubernetes is the port crane, cargo ship, and traffic controller that manages 1,000 containers at once.',
    engineerNote:
      'Know Dockerfile layer caching, `.dockerignore`, HEALTHCHECK probes, and read-only root filesystems.',
    tags: ['docker', 'containers', 'cgroups', 'namespaces'],
    children: [],
    prerequisites: ['cs-process-thread'],
    relatedIds: ['sys-kubernetes'],
    vizId: 'kubernetes',
    resources: [],
  },

  // Kubernetes End-to-End!
  {
    id: 'sys-kubernetes',
    schoolId: 'sysdesign-devops',
    parentId: 'school-sysdesign',
    title: 'Kubernetes — From Basic to Production',
    shortTitle: 'Kubernetes',
    tier: 'pillar',
    summary: 'Control Plane (API Server, etcd, Scheduler, Controller Manager), Worker Nodes (Kubelet, Kube-Proxy, Pods), Services, Ingress, HPA, Self-Healing, Helm & Failure Modes.',
    whyItExists:
      'When containers run across dozens of machines, machines die, traffic surges at 2 AM, and releases must happen with zero downtime.',
    beforeItBroke:
      'SSHing into servers to restart crashed Docker containers or swap ports manually broke completely beyond ~5–10 services.',
    explorerNote:
      'Instead of giving step-by-step orders ("start container here"), you declare desired state ("always keep 3 healthy copies running"). K8s continuously reconciles reality to match.',
    engineerNote:
      'Do NOT adopt K8s for a 1-person CRUD MVP — PaaS/VPS costs 10× less ops time. Adopt K8s once multi-service scheduling, isolation, GPU packs, or strict compliance justify the control-plane overhead.',
    estMinutes: 90,
    tags: ['kubernetes', 'k8s', 'pods', 'hpa', 'etcd', 'devops'],
    children: ['k8s-control-plane', 'k8s-workloads-net', 'k8s-autoscale-prod', 'sys-kubectl-terminal'],
    prerequisites: ['sys-docker', 'sys-cap-consensus'],
    relatedIds: ['lang-go', 'sec-k8s-hardening'],
    vizId: 'kubernetes',
    comparison: {
      leftLabel: 'Docker Compose (Single Host)',
      rightLabel: 'Kubernetes (Cluster)',
      rows: [
        { dimension: 'Scope', left: '1 machine', right: 'Multi-node fleet (1–5,000+)' },
        { dimension: 'Node dies', left: 'All containers down', right: 'Scheduler moves Pods automatically' },
        { dimension: 'Autoscaling', left: 'Manual replica bump', right: 'HPA / KEDA / Cluster Autoscaler' },
        { dimension: 'Ops complexity', left: 'Low (great for MVP)', right: 'High (RBAC, CNI, upgrades, Helm)' },
      ],
    },
    resources: [
      { title: 'Kubernetes Concepts Overview', url: 'https://kubernetes.io/docs/concepts/overview/', kind: 'Docs' },
      { title: 'Kubernetes Components Architecture', url: 'https://kubernetes.io/docs/concepts/overview/components/', kind: 'Spec' },
    ],
  },
  {
    id: 'k8s-control-plane',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-kubernetes',
    title: 'Control Plane: API Server, etcd, Scheduler & Controllers',
    shortTitle: 'Control Plane',
    tier: 'endpoint',
    summary: 'How Kubernetes stores truth in Raft-backed etcd, validates specs through kube-apiserver, assigns Pods, and loops until reality matches desired state.',
    whyItExists:
      'Every node must agree on which Pods should exist without a single fragile script running imperatively.',
    beforeItBroke:
      'Ad-hoc cron scripts drifted from reality whenever a step failed half-way.',
    explorerNote:
      'API Server = reception desk. etcd = vault ledger. Scheduler = dispatcher assigning rooms. Controller Manager = inspector fixing anything that breaks.',
    engineerNote:
      'Everything talks ONLY to kube-apiserver (never directly to etcd). etcd requires fast SSD fsync latency and automated encrypted backups.',
    tags: ['k8s', 'etcd', 'scheduler', 'control-plane'],
    children: [],
    prerequisites: ['sys-cap-consensus'],
    relatedIds: ['dsa-heap'],
    vizId: 'kubernetes',
    resources: [],
  },
  {
    id: 'k8s-workloads-net',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-kubernetes',
    title: 'Pods, Deployments, Services & Ingress',
    shortTitle: 'Pods & Services',
    tier: 'endpoint',
    summary: 'Ephemeral Pod IPs wrapped in stable Deployment controllers, virtual Service DNS/ClusterIP load balancers, and L7 Ingress routing.',
    whyItExists:
      'Pods crash and respawn with new IPs constantly — clients need a stable virtual name that tracks healthy replicas.',
    beforeItBroke:
      'Hardcoding container IP addresses broke traffic every single deploy.',
    explorerNote:
      'A Pod is a disposable worker; a Service is the permanent phone extension forwarding calls only to workers currently passing health checks.',
    engineerNote:
      'Always define readinessProbe (controls traffic) separately from livenessProbe (controls restart), plus resource requests and realistic limits.',
    tags: ['k8s', 'pods', 'services', 'ingress'],
    children: [],
    prerequisites: ['k8s-control-plane'],
    relatedIds: ['sys-networking'],
    vizId: 'kubernetes',
    resources: [],
  },
  {
    id: 'k8s-autoscale-prod',
    schoolId: 'sysdesign-devops',
    parentId: 'sys-kubernetes',
    title: 'HPA Autoscaling, Zero-Downtime Rollouts & Failure Modes',
    shortTitle: 'HPA & Production',
    tier: 'endpoint',
    summary: 'Horizontal Pod Autoscaler, PodDisruptionBudgets, Rolling/Canary deploys, CrashLoopBackOff, OOMKilled, and when NOT to use K8s.',
    whyItExists:
      'Traffic is spiky; paying for peak servers 24/7 wastes cash while under-provisioning drops requests.',
    beforeItBroke:
      'Bad deploys replaced 100% of instances simultaneously, causing full outages.',
    explorerNote:
      'Rolling updates swap one healthy Pod at a time — new versions prove they’re healthy before old ones step down.',
    engineerNote:
      'Set PodDisruptionBudgets (PDBs), grace periods (`preStop` sleep for load-balancer drain), and watch `OOMKilled` (exit code 137) vs. CPU throttling.',
    tags: ['k8s', 'hpa', 'canary', 'sre'],
    children: [],
    prerequisites: ['k8s-workloads-net'],
    relatedIds: ['sys-devops-sre'],
    vizId: 'kubernetes',
    resources: [{ title: 'Kubernetes HPA Walkthrough', url: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/', kind: 'Guide' }],
  },

  // DevOps & SRE
  {
    id: 'sys-devops-sre',
    schoolId: 'sysdesign-devops',
    parentId: 'school-sysdesign',
    title: 'CI/CD, IaC (Terraform), Observability & SRE',
    shortTitle: 'CI/CD & SRE',
    tier: 'endpoint',
    summary: 'Automated build/test/deploy pipelines, declarative cloud infrastructure, Logs/Metrics/Traces, SLIs/SLOs, and FinOps cost control.',
    whyItExists:
      'Shipping safely 10 times a day requires removing manual checklists and catching regressions before customers do.',
    beforeItBroke:
      'Manual Friday deploys without metrics or rollback plans turned tiny typos into multi-hour outages.',
    explorerNote:
      'Logs tell what happened, Metrics tell how much, Traces show where time vanished across services.',
    engineerNote:
      'Instrument the 4 Golden Signals (Latency, Traffic, Errors, Saturation) and tie alert pages strictly to user-impacting SLO burn rates.',
    tags: ['cicd', 'terraform', 'observability', 'slo', 'finops'],
    children: [],
    prerequisites: ['sys-hosting-docker'],
    relatedIds: ['pm-raid-node'],
    resources: [
      { title: 'Terraform Documentation', url: 'https://developer.hashicorp.com/terraform/docs', kind: 'Docs' },
      { title: 'Prometheus Monitoring Docs', url: 'https://prometheus.io/docs/', kind: 'Docs' },
    ],
  },

  // School 04: Cybersecurity & Network Security
  {
    id: 'school-security',
    schoolId: 'security',
    parentId: null,
    title: 'Cybersecurity & Network Security',
    shortTitle: 'Security',
    tier: 'school',
    summary: 'Zero Trust, CIA Triad, OWASP Top 10 (SQLi, XSS, CSRF, SSRF), cryptography, TLS/OAuth2/JWT, WAF/VPC, K8s hardening, and incident response.',
    whyItExists:
      'A single breached database, leaked API key, or ransomware outage destroys years of product engineering and customer trust overnight.',
    beforeItBroke:
      'Treating security as an afterthought "once we scale" exposed plain-text passwords, public S3 buckets, and injectable SQL routes.',
    explorerNote:
      'Security is defense in layers — never trust client input, store passwords hashed, give every key minimal permissions, and keep encrypted backups.',
    engineerNote:
      'Threat-model trust boundaries early (STRIDE), automate dependency/secret scanning in CI, and assume compromise when designing blast-radius containment.',
    tags: ['security', 'cybersecurity', 'owasp', 'cryptography', 'zero-trust'],
    children: ['sec-owasp', 'sec-idor-owasp2025', 'sec-crypto-tls', 'sec-auth-node', 'sec-network-cloud', 'sec-k8s-hardening'],
    prerequisites: ['sys-networking'],
    relatedIds: ['school-sysdesign', 'school-finance-legal'],
    vizId: 'security-auth',
    resources: [
      { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', kind: 'Spec' },
    ],
  },
  {
    id: 'sec-owasp',
    schoolId: 'security',
    parentId: 'school-security',
    title: 'Application Security & OWASP Top 10',
    shortTitle: 'OWASP Top 10',
    tier: 'endpoint',
    summary: 'SQL Injection, XSS, CSRF, SSRF, Broken Access Control (IDOR), and AuthN vs. AuthZ.',
    whyItExists:
      'The vast majority of real breaches exploit the same handful of predictable trust-boundary bugs.',
    beforeItBroke:
      'String-concatenating user input into SQL or innerHTML let attackers execute arbitrary commands inside databases and browsers.',
    explorerNote:
      'Never mix instructions and untrusted user text in the same bucket — use parameterized queries and context-aware escaping.',
    engineerNote:
      'Always enforce server-side object-level authorization checks (`WHERE id = $1 AND org_id = $2`), SameSite cookies, and strict CSP headers.',
    tags: ['owasp', 'sqli', 'xss', 'csrf', 'idor'],
    children: [],
    prerequisites: ['web-node-express'],
    relatedIds: ['dbms-acid-node'],
    vizId: 'security-auth',
    resources: [{ title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', kind: 'Guide' }],
  },
  {
    id: 'sec-crypto-tls',
    schoolId: 'security',
    parentId: 'school-security',
    title: 'Cryptography, Passwords, TLS 1.3 & OAuth2/JWT',
    shortTitle: 'Crypto & Auth',
    tier: 'endpoint',
    summary: 'Hashing (Argon2id) vs. Encryption (AES-GCM), Asymmetric signatures (Ed25519), TLS handshake, and Sessions vs. short-lived JWTs.',
    whyItExists:
      'Data crossing public Wi-Fi and internet routers can be intercepted or forged unless protected mathematically.',
    beforeItBroke:
      'Storing raw/MD5 passwords led to instant rainbow-table cracking; long-lived unrevocable JWTs left compromised accounts open for weeks.',
    explorerNote:
      'Hashing is a one-way blender (for passwords). Encryption is a locked box with a key (for data you must read back). Signatures prove who wrote it.',
    engineerNote:
      'Hash passwords with Argon2id (or bcrypt/scrypt), sign sessions with HttpOnly Secure SameSite cookies, use OAuth2 Authorization Code + PKCE.',
    tags: ['cryptography', 'tls', 'oauth2', 'jwt', 'argon2'],
    children: [],
    prerequisites: [],
    relatedIds: ['sec-auth-node'],
    vizId: 'security-auth',
    resources: [{ title: 'RFC 8446: TLS 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446', kind: 'Spec' }],
  },
  {
    id: 'sec-auth-node',
    schoolId: 'security',
    parentId: 'school-security',
    title: 'Identity: Zero Trust, RBAC, ABAC & Passkeys',
    shortTitle: 'IAM & Zero Trust',
    tier: 'endpoint',
    summary: 'Never trust by network location alone — verify every request cryptographically with least-privilege scopes.',
    whyItExists:
      'Remote work and cloud APIs erased the old "office castle wall" firewall model.',
    beforeItBroke:
      'Attackers who phished one VPN account roamed laterally across internal databases unchecked.',
    explorerNote:
      'A hotel keycard opens only your room until checkout — not the entire building forever.',
    engineerNote:
      'Prefer short-lived workload identity tokens (OIDC/mTLS) over static long-lived cloud access keys.',
    tags: ['zero-trust', 'rbac', 'iam', 'passkeys'],
    children: [],
    prerequisites: ['sec-crypto-tls'],
    relatedIds: ['web-api-styles'],
    resources: [],
  },
  {
    id: 'sec-network-cloud',
    schoolId: 'security',
    parentId: 'school-security',
    title: 'Network Defense: Firewalls, WAF, VPC & DDoS',
    shortTitle: 'Network Defense',
    tier: 'endpoint',
    summary: 'Private subnets, security groups, Web Application Firewalls, IDS/IPS, and volumetric DDoS absorption.',
    whyItExists:
      'Databases and admin consoles should never even be reachable directly from the public internet.',
    beforeItBroke:
      'Open database ports got scraped, brute-forced, and wiped by automated bots in minutes.',
    explorerNote:
      'Put only the front desk (CDN/WAF/Load Balancer) facing the street; keep the vault (DB) in a locked back room.',
    engineerNote:
      'Default-deny egress as well as ingress to curb data exfiltration after compromise.',
    tags: ['vpc', 'waf', 'firewall', 'ddos'],
    children: [],
    prerequisites: ['sys-networking'],
    relatedIds: ['sys-rate-limiting'],
    resources: [],
  },
  {
    id: 'sec-k8s-hardening',
    schoolId: 'security',
    parentId: 'school-security',
    title: 'Container, K8s Hardening & Incident Response',
    shortTitle: 'K8s Sec & IR',
    tier: 'endpoint',
    summary: 'Least-privilege RBAC, NetworkPolicies, non-root containers, SBOM signing, SIEM logging, and ransomware recovery playbooks.',
    whyItExists:
      'A single vulnerable container image running as root with cluster-admin permissions hands over the entire fleet.',
    beforeItBroke:
      'Teams lacked immutable off-site backups and rehearsed runbooks when incidents actually struck.',
    explorerNote:
      'Practice your fire drill while skies are calm: rotate secrets, isolate affected nodes, restore tested backups, run blameless post-mortems.',
    engineerNote:
      'Scan images in CI, enforce Pod Security Standards (`restricted`), encrypt Secrets at rest in etcd, and store audit logs off-cluster.',
    tags: ['k8s-security', 'incident-response', 'siem'],
    children: [],
    prerequisites: ['sys-kubernetes'],
    relatedIds: ['sys-kubernetes'],
    resources: [{ title: 'Kubernetes Security Overview', url: 'https://kubernetes.io/docs/concepts/security/', kind: 'Docs' }],
  },
];
