export interface AsciiSpec {
  heading: string;
  caption: string;
  diagram: string;
}

const NODE_ASCII: Record<string, AsciiSpec> = {
  'school-cs-dsa': {
    heading: 'Complete Computer Science & DSA Map',
    caption: 'How silicon, memory, programming languages, and algorithms stack together.',
    diagram: `+------------------------------------------------------------------------+
|  [4] DSA & 16 PATTERNS   Arrays · Lists · Trees · Heaps · Graphs · DP  |
+------------------------------------+-----------------------------------+
                                     | built using
                                     v
+------------------------------------------------------------------------+
|  [3] LANGUAGES & RUNTIMES  C · C++ · Rust · Go · Java (JVM) · Python   |
+------------------------------------+-----------------------------------+
                                     | stores
                                     v
+------------------------------------------------------------------------+
|  [2] DATA TYPES & RAM      int8..64 · IEEE-754 · UTF-8 · Stack vs Heap |
+------------------------------------+-----------------------------------+
                                     | executes on
                                     v
+------------------------------------------------------------------------+
|  [1] HARDWARE & OS         ALU · L1/L2/L3 Cache · Threads · Syscalls   |
+------------------------------------------------------------------------+`,
  },
  'cs-stack-vs-heap': {
    heading: 'Stack Frame vs. Heap Allocation Memory Layout',
    caption: 'Stack moves one SP register up/down (automatic); Heap tracks scattered live objects.',
    diagram: `HIGH ADDRESS  +-------------------------+
              |  main() STACK FRAME     |  <-- Auto-allocated, LIFO
              |   int x = 42            |      Single SP bump (~ns)
              |   ref r1 = 0xA1  -------+---+
              +-------------------------+   |
              |  pay() STACK FRAME      |   |  (popped instantly on return!)
              |   int fee = 10          |   |
              +-------------------------+   |
              |      |  grows DOWN      |   |
              |      v                  |   |
              |   (free gap)            |   |
              |      ^                  |   |
              |      |  grows UP        |   |
              +-------------------------+   |
              |  HEAP @0xA1             |<--+  Manual free / RAII / GC
              |   Restaurant{name:"M"}  |      Outlives creating function
LOW ADDRESS   +-------------------------+      Needs allocator metadata`,
  },
  'cs-cache-locality': {
    heading: '64-Byte CPU Cache Line Prefetch vs. Pointer Chase',
    caption: 'Reading index 0 automatically pulls indices 1..15 into blistering ~1 ns L1 SRAM.',
    diagram: `ARRAY (Contiguous — 1 L1 Fetch for 16 ints!)
+----+----+----+----+----+----+----+----+----+----+----+----+----+----+
| 14 | 28 | 42 | 56 | 70 | 84 | 98 |112 |126 |140 |154 |168 | .. | .. |
+----+----+----+----+----+----+----+----+----+----+----+----+----+----+
 <------------- ONE 64-byte L1 Cache Line (~1 ns per hit) ------------>

LINKED LIST (Scattered Heap — 1 DRAM Stall per hop!)
[14 | ptr] ---(~100 ns)---> [28 | ptr] ---(~100 ns)---> [42 | ptr] ---> NULL
  0x1004                      0x8A20                      0x4F18`,
  },
  'cs-process-thread': {
    heading: 'Process Isolation vs. Shared-Heap Threads vs. Goroutines',
    caption: 'Processes isolate memory; threads share heap; goroutines/virtual threads shrink stacks to ~2 KB.',
    diagram: `+--------------------------- PROCESS PID 1024 ---------------------------+
|  [Virtual Page Table]  [Open Files / Sockets]  [SHARED HEAP Memory]    |
|                                                                        |
|  +------------------+   +------------------+   +--------------------+  |
|  | OS Thread 1 (2MB)|   | OS Thread 2 (2MB)|   | M:N Work Scheduler |  |
|  | Stack + Regs     |   | Stack + Regs     |   | g1 g2 g3 ... g99k  |  |
|  +------------------+   +------------------+   | (2 KB stack each!) |  |
+------------------------------------------------------------------------+
WARNING: 2 threads mutating same heap slot without Mutex/Atomic = RACE!`,
  },
  'cs-git-github': {
    heading: 'Git Immutable Commit DAG (Merge vs. Rebase)',
    caption: 'Branches are just 41-byte movable pointers to commit snapshots.',
    diagram: `BEFORE:   A --- B --- C          <-- main
                 \\
                  D --- E        <-- feature

MERGE (preserves history):
          A --- B --- C --- M    <-- main (merge commit M has 2 parents)
                 \\         /
                  D --- E-+

REBASE (linear history — new hashes D', E'!):
          A --- B --- C --- D' --- E'  <-- feature (replayed on top of C)`,
  },
  'cs-compilers-ast': {
    heading: 'AST & Compilation Flow for `x = 2 + 3 * 4`',
    caption: 'Precedence lives in tree shape: Mul sits under Add so 3*4 runs before +2.',
    diagram: `"x = 2 + 3 * 4"
      |
      v  [LEXER]   [ID:x] [=] [2] [+] [3] [*] [4]
      |
      v  [PARSER]       (=)
                       /   \\
                     (x)   (+)
                          /   \\
                        (2)   (*)     <-- evaluated first!
                             /   \\
                           (3)   (4)
      |
      v  [OPTIMIZER]  Constant Fold -> x = 14
      v  [CODEGEN]    mov dword ptr [rbp-4], 14`,
  },
  'cs-ieee754-bits': {
    heading: 'IEEE-754 32-Bit Floating Point Bit Layout',
    caption: 'Exact reason decimal 0.1 + 0.2 produces 0.30000000000000004 in binary float!',
    diagram: `[ S | E E E E E E E E | M M M M M M M M M M M M M M M M M M M M M M M ]
  1        8 bits                         23 bits
 sign     exponent                      mantissa / fraction
 (+/-)   (bias 127)                     (hidden leading 1.xxx)

RULE: Money NEVER uses float/double! Always store integer minor units
      (e.g. 199900 paise) or BigDecimal / SQL NUMERIC(12, 2).`,
  },
  'cs-primitives-vs-money': {
    heading: 'Integer Bit Widths & Decimal Money Safety',
    caption: 'Pick exact width and avoid binary float rounding errors on invoices.',
    diagram: `int8   : [1B]  -128 .. +127              (flags, small deltas)
int16  : [2B]  -32,768 .. +32,767        (ports, compact counters)
int32  : [4B]  -2.14B .. +2.14B          (default loop/ID up to 2B)
int64  : [8B]  -9.22e18 .. +9.22e18      (timestamps, money in paise!)
float64: [8B]  binary approx -> 0.1+0.2 != 0.3  (OK for physics/ML)
DECIMAL: exact base-10 digits            (REQUIRED for billing/tax!)`,
  },
  'cs-utf8-strings': {
    heading: 'UTF-8 Variable-Width Character Encoding',
    caption: 'Byte length != Character count! Emoji takes 4 bytes; ASCII takes 1 byte.',
    diagram: `CHAR    CODE POINT   UTF-8 BYTES (Variable 1..4 bytes!)
'A'     U+0041       [01000001]                             (1 byte)
'₹'     U+20B9       [11100010] [10000010] [10111001]       (3 bytes)
'🚀'    U+1F680      [11110000] [10011111] [10011010] [...] (4 bytes)

TRAP: "🚀".length in JS (UTF-16) == 2 code units, NOT 1 glyph!`,
  },
  'lang-java': {
    heading: 'Java WORA Architecture (JDK ⊃ JRE ⊃ JVM)',
    caption: 'Write Once, Run Anywhere: .class bytecode is identical across every OS.',
    diagram: `  [App.java]
      |  javac (JDK)
      v
  [App.class]  <--- Platform-neutral Bytecode (0xCAFEBABE)
      |
  +---+---+------------------------------------------------+
  |   JVM |  ClassLoader -> Verifier -> Memory Areas       |
  |       |  (Heap · Stack · Metaspace · PC · Native)      |
  |       |  Interpreter  +  HotSpot JIT (C1 / C2)  +  GC  |
  +---+---+------------------------------------------------+
      |
      +---> Windows x64    +---> Linux ARM64    +---> macOS Silicon`,
  },
  'cs-java-oop-blueprint': {
    heading: 'Java Class Blueprint → Heap Object Instances',
    caption: 'One reusable class blueprint stamps out independent objects on the Heap.',
    diagram: `             +----------------------------------+
             |   CLASS: Restaurant (Metaspace)  |
             |   fields: String name, rating    |
             |   methods: acceptOrder()         |
             +----+------------------------+----+
                  | new Restaurant()       | new Restaurant()
                  v                        v
      +-----------------------+  +-----------------------+
      | HEAP @0xA1            |  | HEAP @0xB2            |
      | name   = "Meghana"    |  | name   = "Empire"     |
      | rating = 4.5          |  | rating = 4.1          |
      +-----------------------+  +-----------------------+
      STACK: r1 -> 0xA1   alias -> 0xA1   r2 -> 0xB2`,
  },
  'lang-rust': {
    heading: 'Rust Ownership & Borrow Checker Rules (Zero GC!)',
    caption: 'Compile-time proof guarantees zero use-after-free and zero data races.',
    diagram: `let s1 = String::from("desk");   // s1 OWNS heap buffer
let s2 = s1;                     // MOVE! s1 is now invalid (no double free!)

BORROWING (Checked at Compile Time — 0 Runtime Overhead):
  Many immutable readers:  &T  +  &T  +  &T   [ ALLOWED ]
  One exclusive writer:    &mut T  ONLY       [ ALLOWED ]
  Reader + Writer together: &T  +  &mut T     [ COMPILE ERROR! ]

Drop runs automatically at closing '}' -> deterministic memory free!`,
  },
  'lang-c': {
    heading: 'C Pointer Indirection & Manual Memory Map',
    caption: 'Direct raw address control — blazing fast, zero safety net.',
    diagram: `int x = 10;          // Lives at address 0x7FF0 -> [ 10 ]
int *p = &x;         // Pointer p at 0x7FE8     -> [ 0x7FF0 ] ----+
*p = 25;             // Follows arrow & writes 25 into 0x7FF0 <---+

char *buf = malloc(128);  // Heap allocation (may return NULL!)
if (!buf) return -1;
...
free(buf);                // Forgetting = LEAK | Using after = UB!
buf = NULL;               // Guards against dangling pointer reuse`,
  },
  'lang-go': {
    heading: 'Go M:N Goroutine Scheduler & Channels',
    caption: 'Share memory by communicating over typed channels.',
    diagram: `Goroutines (G1..G100k, ~2 KB each)
     [G1] [G2] [G3] [G4] [G5] ---> Local Run Queue (P)
                                          |
                              [OS Thread M] on CPU Core
                                          |
  Producer G --( ch <- job )--> [ Typed Channel ] --( job := <-ch )--> Worker G`,
  },
  'dsa-array': {
    heading: 'Dynamic Array Amortization (Double & Copy)',
    caption: 'O(1) reads via base + i * stride; occasional 2× resize averages to O(1) push.',
    diagram: `addr(a[i]) = base + (i * sizeof(T))
base=0x1000, T=int32 (4B):
  idx:   [ 0 ]  [ 1 ]  [ 2 ]  [ 3 ]  [ _ ]  [ _ ]
  val:   [ 14 ] [ 28 ] [ 42 ] [ 56 ] [free] [free]
  addr:  0x1000 0x1004 0x1008 0x100C   cap=6, len=4

Push #7 (full!) -> allocate cap=12 -> copy 6 items -> O(1) amortized!`,
  },
  'dsa-linked-list': {
    heading: 'In-Place Singly Linked List Reversal (3 Pointers)',
    caption: 'Save `next` before rewiring so you never orphan the tail of the list.',
    diagram: `BEFORE:  prev=NULL   curr=[14] ---> [28] ---> [42] ---> NULL
STEP 1:  nxt = curr.next            (saves [28]!)
STEP 2:  curr.next = prev           NULL <--- [14]   [28] ---> [42]
STEP 3:  prev = curr; curr = nxt    prev=[14], curr=[28]
END:     NULL <--- [14] <--- [28] <--- [42]=prev   (O(n) time, O(1) space!)`,
  },
  'dsa-stack': {
    heading: 'Stack (LIFO — Last In, First Out)',
    caption: 'Powers function call frames, Undo/Redo history, DFS, and bracket matching.',
    diagram: `  push(30)   pop() -> 30
     |          ^
     v          |
  +------+  +------+
  |  30  |  | (top)|  <-- ONLY top is touched (O(1)!)
  +------+  +------+
  |  20  |  |  20  |
  +------+  +------+
  |  10  |  |  10  |  (bottom)
  +------+  +------+`,
  },
  'dsa-queue': {
    heading: 'Circular Ring Buffer Queue (FIFO)',
    caption: 'Wraps head & tail indices around a fixed array — zero shifting!',
    diagram: `      dequeue <- [head]               [tail] <- enqueue
                   |                    |
        idx:   0   v   2    3    4    5 v    6    7
              [ ] [A] [B]  [C]  [D]  [E]    [ ]  [ ]
Wrap math: tail = (tail + 1) % capacity   (O(1) push & pop!)`,
  },
  'dsa-hashmap': {
    heading: 'Hash Table Bucket Array & Chaining',
    caption: 'Average O(1) lookup by turning keys into bucket indices.',
    diagram: `key "k1" -> hash % 8 = 2 ---> [0] NULL
key "k9" -> hash % 8 = 2 ---> [1] ("bob", 7)
                              [2] ("k1", 4) -> ("k9", 8) -> NULL  (collision!)
                              [3] NULL
Load factor = entries / buckets.  If > 0.75 -> double array & rehash!`,
  },
  'dsa-bloom-filter': {
    heading: 'Bloom Filter Bitset (Zero False Negatives!)',
    caption: 'Tiny RAM gatekeeper stops 95%+ of missing-key SSD lookups.',
    diagram: `Insert "alice":  h1=1, h2=4, h3=7
Bitset: [0] [1] [0] [0] [1] [0] [0] [1] [0]
Query "bob":   h1=1(1), h2=2(0!) -> DEFINITELY NOT IN SET (0% false neg!)
Query "carol": h1=1(1), h2=4(1), h3=7(1) -> MAYBE PRESENT (check DB!)`,
  },
  'dsa-heap': {
    heading: 'Binary Min-Heap Stored Inside a Flat Array',
    caption: 'Zero child pointers needed — pure index arithmetic.',
    diagram: `         (5) [0]              parent(i) = (i - 1) / 2
        /       \\             left(i)   = 2*i + 1
    (12) [1]   (9) [2]        right(i)  = 2*i + 2
     /    \\
  (20)[3] (15)[4]

Array:  [ 5 | 12 | 9 | 20 | 15 ]   peekMin = O(1), push/pop = O(log n)`,
  },
  'dsa-btree': {
    heading: 'B+ Tree Page Fan-Out & Sorted Leaf Links',
    caption: '10M rows stay only 3–4 pages deep instead of 24 binary BST seeks.',
    diagram: `             [    5000  |  12000    ]          <- Root (RAM)
            /           |            \\
   [100|2500]      [7000|9500]    [15000|22000] <- Internal
       |                |               |
  [sorted leaves] <=> [sorted leaves] <=> [sorted leaves]  <- Range Scan!`,
  },
  'dsa-trie': {
    heading: 'Trie (Prefix Tree) for O(L) Autocomplete',
    caption: 'Lookup depends only on word length L — NOT dictionary size N!',
    diagram: `         (root)
         /    \\
       [c]    [g]
       /        \\
     [a]        [o]*
    /   \\
  [r]*  [t]*    (* = complete word flag)  prefix("ca") -> {car, cat}`,
  },
  'dsa-union-find': {
    heading: 'Union-Find (Disjoint Set) with Path Compression',
    caption: 'Merges components & answers connectivity in near-O(1) inverse Ackermann time.',
    diagram: `BEFORE:  0 <- 1 <- 2 <- 3      find(3) compresses every node straight
                               to root 0!
AFTER:   0 <--- 1
         ^ <--- 2
         ^ <--- 3    (Union by rank keeps trees nearly flat!)`,
  },
  'dsa-patterns-topic': {
    heading: '16 DSA Patterns Decision Tree',
    caption: 'Match the problem clue to the right algorithmic pattern in 15 seconds.',
    diagram: `Sorted array / pair sum?     -> Two Pointers / Modified Binary Search
Contiguous subarray window?  -> Sliding Window (expand right, shrink left)
Cycle / middle of list?      -> Fast & Slow Pointers
Next greater / smaller?      -> Monotonic Stack / Deque
Top-K / median stream?       -> Two Heaps / Priority Queue
DAG dependencies?            -> Topological Sort (Kahn BFS)
Choices + overlapping subs?  -> Backtracking -> Memo -> Dynamic Programming`,
  },
  'sys-consistent-hashing': {
    heading: 'Consistent Hashing Ring (Minimal Key Rebalance)',
    caption: 'Adding/removing 1 shard moves only ~K/N keys instead of ~100% under `h % N`!',
    diagram: `              (0° / Node A)
           .---*----------*---.
         /   k1              k2 \\
 (Node D)*                        *(Node B)
         \\   k4              k3 /
           '---*----------*---'
              (180° / Node C)
Walk clockwise to first node. Virtual nodes (100+/server) smooth hot spots!`,
  },
  'sys-kubernetes': {
    heading: 'Kubernetes Cluster Control Plane & Worker Architecture',
    caption: 'Declarative reconciliation: controllers continuously drive Actual State -> Desired State.',
    diagram: `        [Ingress] ---> [ClusterIP Service] ---> Pod-1 | Pod-2 | Pod-3
+------------ CONTROL PLANE -------------+     +--- WORKER NODE ---+
|  kube-apiserver <---> etcd (Raft KV)   |     | kubelet           |
|  kube-scheduler  |  controller-manager |     | kube-proxy        |
+----------------------------------------+     | containerd Pods   |
   Every component talks ONLY to apiserver!    +-------------------+`,
  },
  'mkt-analytics-stack': {
    heading: 'Dual Analytics Pipeline: GA4 vs. Amplitude',
    caption: 'Route acquisition/ad attribution to GA4 and logged-in retention cohorts to Amplitude.',
    diagram: `User Click / Event (Gated by DPDP 2025 / GDPR Consent!)
         |
         v
   [ Shared Event Dictionary ]  (snake_case: page_view, sign_up, mastered)
    /                         \\
   v                           v
+--------------------------+  +------------------------------+
| GA4 (Acquisition / Free) |  | Amplitude (Product / Cohorts)|
| - UTM / SEO / Google Ads |  | - User ID event timeline     |
| - Search Console link    |  | - D1/D7/D30 retention curves |
| - 24-48h session lag     |  | - Real-time funnel drop-off  |
+--------------------------+  +------------------------------+`,
  },
  'ai-rag': {
    heading: 'Grounded RAG + Hybrid Retrieval Architecture',
    caption: 'Combine exact BM25 keyword + Vector HNSW search with ACL filtering & reranking.',
    diagram: `Question -> [Embed 1536d] -> [Hybrid: BM25 + Vector + ACL Filter] (Top 20)
                                      |
                                      v
                           [Cross-Encoder Reranker] (Top 4)
                                      |
                                      v
        [System Rules + <sources> + Question] -> [LLM] -> Cited Answer [S1][S2]`,
  },
  'sys-scaling': {
    heading: 'Progressive Scaling Blueprint (1 Box → Millions)',
    caption: 'Add each layer ONLY when a measured bottleneck forces it.',
    diagram: `Stage 1: [1 App + 1 DB]
Stage 2: [CDN] + [Load Balancer] -> [Stateless App x3] -> [Primary DB + Replica]
Stage 3: + [Redis Cache-Aside] + [Async Queue/Worker] + [Object Storage]
Stage 4: + [Read/Write Shards] + [Multi-AZ Failover] + [Tracing & SLO Alerts]`,
  },
  'sys-rate-limiting': {
    heading: 'Sliding-Window / Token Bucket Rate Limiter',
    caption: 'Atomic Redis Lua counter protects backend CPU from retry storms & scrapers.',
    diagram: `Refill: +10 tokens/sec (cap = 20 burst)
Req arrives -> Redis Lua:
   [ tokens > 0 ] ?  tokens-- -> Forward (200 OK + X-RateLimit-Remaining)
                  :  Reject   -> 429 Too Many Requests + Retry-After: 1`,
  },
  'sys-cap-consensus': {
    heading: 'CAP Theorem Under Network Partition (P)',
    caption: 'Partitions happen in real life — your real choice is Consistency (CP) vs. Availability (AP).',
    diagram: `        [Node A] ----X (link severed!) X---- [Node B]
If write arrives at isolated Node B:
  CP (etcd / Postgres / Bank): REJECT write -> stay consistent (zero drift)
  AP (DNS / Cart / Dynamo):    ACCEPT write -> stay online (reconcile later)`,
  },
  'sys-idempotency': {
    heading: 'Idempotency Key Safe Retry Pattern',
    caption: 'Double-clicks and network timeouts never double-charge a customer.',
    diagram: `POST /pay  Idempotency-Key: ord_991
  -> Unique index lookup on (key):
     [Not seen]     -> execute charge + store (ord_991, 200 JSON)
     [Already seen] -> return saved 200 JSON immediately (0 re-charge!)`,
  },
  'sys-queues': {
    heading: 'Async Queue + Retry + Dead-Letter Queue (DLQ)',
    caption: 'Decouple flaky slow SMTP/PDF/AI jobs from core checkout latency.',
    diagram: `[API] --(publish)--> [Queue Topic] ---> [Worker] --OK--> ACK
                                           |
                                     (5 failures)
                                           v
                                   [Dead-Letter Queue] -> Human Alert & Replay`,
  },
  'sys-caching': {
    heading: 'Cache-Aside Pattern + Thundering Herd Defense',
    caption: 'Warm RAM on miss with TTL jitter so 10,000 keys never expire together.',
    diagram: `READ:  App -> Redis HIT? -> Return (0.4 ms)
                     MISS? -> Query Postgres -> SET key val EX (300 + jitter)
WRITE: App -> COMMIT Postgres -> DEL key (invalidate; never race stale fill!)`,
  },
  'sys-docker': {
    heading: 'Virtual Machine vs. Docker Container Layer Stack',
    caption: 'Containers share the host Linux kernel via namespaces & cgroups (seconds vs. minutes).',
    diagram: `VIRTUAL MACHINE (Heavy)       CONTAINER (Lightweight)
+-----------+ +-----------+   +-----------+ +-----------+
| App A     | | App B     |   | App A     | | App B     |
| Guest OS  | | Guest OS  |   | Libs/Bins | | Libs/Bins |
+-----------+ +-----------+   +-----------+ +-----------+
|      Hypervisor         |   | Docker / containerd     |
+-------------------------+   +-------------------------+
|    Host OS & Kernel     |   | Shared Linux Kernel     |
+-------------------------+   +-------------------------+`,
  },
  'sys-proxy-lb-gateway': {
    heading: 'Reverse Proxy vs. Load Balancer vs. API Gateway',
    caption: 'Distinct edge duties stacked cleanly in front of backend containers.',
    diagram: `Internet -> [Reverse Proxy / TLS]  (SSL term, gzip, headers)
         -> [Load Balancer]        (Health probes, distribute across N pods)
         -> [API Gateway]          (JWT auth, rate limits, routing /v1/orders)
         -> [Microservices / API]`,
  },
  'sec-auth-node': {
    heading: 'Authentication (Who) vs. Authorization (What)',
    caption: 'Always pair parameterized SQL with strict object ownership checks.',
    diagram: `1. AuthN (Identity):  Argon2id password check -> HttpOnly Secure Cookie
2. AuthZ (Ownership): SELECT * FROM invoices
                      WHERE id = $1 AND owner_id = $2
   Missing AND owner_id = $2  ==>  IDOR Breach (OWASP Top 10:2025 #1!)`,
  },
  'school-sales': {
    heading: 'Founder-Led B2B Sales Conversion Loop',
    caption: 'Sell outcomes tied to quantified pain, never feature checklists.',
    diagram: `Tight ICP (20) -> Cold Proof Hook -> Discovery (80% Listen)
   -> Quantify Cost of Inaction -> 3-Workflow Demo -> Mutual Action Plan -> Win`,
  },
  'school-program': {
    heading: 'Critical Path DAG & RAID Exception Governance',
    caption: 'A 1-week slip on the zero-slack critical chain delays launch by 1 full week.',
    diagram: `[Discovery] -> [PRD + RICE] -> [Auth API (5d)] -> [Billing (6d)] -> [QA (3d)] -> LAUNCH
                              \\-> [Help Docs (2d) ... 9d slack, NOT critical!]
RAID Log tracks: Risks · Assumptions · Issues · Dependencies weekly.`,
  },
};

function buildCustomFallbackAscii(nodeId: string, title: string): AsciiSpec {
  const cleanTitle = title.length > 48 ? `${title.slice(0, 45)}...` : title;
  const pad = Math.max(0, 52 - cleanTitle.length);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  const boxTitle = `${' '.repeat(left)}${cleanTitle}${' '.repeat(right)}`;

  const keyHash = nodeId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const variant = keyHash % 3;

  if (variant === 0) {
    return {
      heading: `${title} — Cause → Mechanism → Outcome`,
      caption: 'Core mental model: start from the failure mode, trace the mechanism, verify trade-offs.',
      diagram: `+------------------------------------------------------+
| ${boxTitle} |
+--------------------------+---------------------------+
                           |
   [1. Problem / Breakage] v    [2. Core Mechanism]
   What fails without it?  ===> Exact internal invariant
                                       |
                                       v
                         [3. Trade-off / Metric]
                         Cost, latency, or failure mode
                                       |
                                       v
                        [4. Production Check & AI Prompt]`,
    };
  }
  if (variant === 1) {
    return {
      heading: `${title} — Input → Processing → Output Flow`,
      caption: `Chapter blueprint for ${title} — trace data state cleanly at every step.`,
      diagram: `INPUT / TRIGGER
   |
   v
+------------------------------------------------------+
| ${boxTitle} |
+--------------------------+---------------------------+
   |                       |
   +--> Validate / Guard   +--> Apply Core Rule / Pattern
                           |
                           v
                  RESULT / OBSERVABLE PROOF
                  (Measure, test edge cases, ship)`,
    };
  }
  return {
    heading: `${title} — Layer Stack & Decision Loop`,
    caption: 'Keep fundamentals explicit so AI prompts produce reliable, maintainable output.',
    diagram: `[Layer 1] Intuition & Real-World Analogy
     |
     v
[Layer 2] +--------------------------------------------+
          | ${boxTitle.slice(0, 42).padEnd(42, ' ')} |
          +--------------------------------------------+
     |
     +---> Why use it?       (specific win)
     +---> When to skip it?  (avoid over-engineering)
     +---> Verify in lab!    (measure real behavior)`,
  };
}

export function getAsciiDiagramForNode(nodeId: string, title: string): AsciiSpec {
  return NODE_ASCII[nodeId] ?? buildCustomFallbackAscii(nodeId, title);
}
